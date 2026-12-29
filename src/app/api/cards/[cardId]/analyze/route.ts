import { NextResponse } from 'next/server';
import { analyzeImage, detectCardText, detectCardQuality } from '@/lib/vision/client';
import { createClient } from '@/lib/supabase/client';
import { requireClerkOwnerIds } from '@/lib/authz';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ cardId: string }> }
) {
  try {
    const { cardId } = await params;
    const supabase = await createClient();

    const authResult = await requireClerkOwnerIds();
    if ('error' in authResult) {
      return authResult.error;
    }

    // Get card details to ensure ownership
    const { data: card, error: cardError } = await supabase
      .from('cards')
      .select('*')
      .eq('id', cardId)
      .in('owner_id', authResult.ownerIds)
      .single();

    if (cardError || !card) {
      return NextResponse.json(
        { error: 'Card not found or unauthorized' },
        { status: 404 }
      );
    }

    // Get image URL from request body
    const { imageUrl } = await request.json();
    if (!imageUrl) {
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      );
    }

    // Run image analysis in parallel
    const [analysis, cardText, qualityAssessment] = await Promise.all([
      analyzeImage(imageUrl),
      detectCardText(imageUrl),
      detectCardQuality(imageUrl),
    ]);

    // Store analysis results
    const { error: insertError } = await supabase
      .from('card_analyses')
      .insert({
        card_id: cardId,
        image_url: imageUrl,
        detected_text: cardText,
        quality_assessment: qualityAssessment,
        vision_analysis: analysis,
        analyzed_at: new Date().toISOString(),
      });

    if (insertError) {
      console.error('Error storing analysis results:', insertError);
      return NextResponse.json(
        { error: 'Failed to store analysis results' },
        { status: 500 }
      );
    }

    // Extract key insights
    const insights = {
      detectedText: cardText,
      quality: qualityAssessment.quality,
      qualityIssues: qualityAssessment.issues,
      confidence: qualityAssessment.confidence,
      detectedLabels: analysis.labels
        .filter(label => label.confidence > 0.7)
        .map(label => label.description),
      dominantColors: analysis.colors
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(color => color.rgb),
    };

    return NextResponse.json({
      data: {
        analysis,
        insights,
      },
    });
  } catch (error) {
    console.error('Error in image analysis route:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 