export const SportType = {
  Baseball: 'Baseball',
  Basketball: 'Basketball',
  Football: 'Football',
  Hockey: 'Hockey',
  Pokemon: 'Pokemon',
  WNBA: 'WNBA',
  Soccer: 'Soccer',
} as const;

export type SportType = typeof SportType[keyof typeof SportType];

export const CardStatus = {
  Purchased: 'Purchased',
  Watchlist: 'Watchlist',
  'Sent for Grading': 'Sent for Grading',
  Listed: 'Listed',
  Sold: 'Sold',
} as const;

export type CardStatus = typeof CardStatus[keyof typeof CardStatus];

export const GradingCompany = {
  PSA: 'PSA',
  BGS: 'BGS',
  SGC: 'SGC',
  HGA: 'HGA',
  CSG: 'CSG',
} as const;

export type GradingCompany = typeof GradingCompany[keyof typeof GradingCompany];

export const CardGrade = {
  '1': '1',
  '1.5': '1.5',
  '2': '2',
  '2.5': '2.5',
  '3': '3',
  '3.5': '3.5',
  '4': '4',
  '4.5': '4.5',
  '5': '5',
  '5.5': '5.5',
  '6': '6',
  '6.5': '6.5',
  '7': '7',
  '7.5': '7.5',
  '8': '8',
  '8.5': '8.5',
  '9': '9',
  '9.5': '9.5',
  '10': '10',
} as const;

export type CardGrade = typeof CardGrade[keyof typeof CardGrade];

export type BuyingFormat = 'Auction' | 'Buy_It_Now' | 'Accepts_Offers';
export type LocationType = 'North_America' | 'US' | 'Worldwide';
export type UserRole = 'user' | 'admin' | 'va';
export type TaskStatus = 'pending' | 'in_progress' | 'completed';
export type DataSource = 'ebay' | 'psa' | 'other';
export type SnipeStatus = 'active' | 'processing' | 'completed' | 'error' | 'cancelled';
export type PSAOrderStatus = 'Order Received' | 'Processing' | 'Shipped' | 'Completed';

export const PurchaseSource = {
  Ebay: 'Ebay',
  Facebook: 'Facebook',
  'In-person': 'In-person',
  'Tik-Tok': 'Tik-Tok',
  Whatnot: 'Whatnot',
  Instagram: 'Instagram',
  Other: 'Other',
} as const;

export type PurchaseSource = typeof PurchaseSource[keyof typeof PurchaseSource];

export interface Database {
  public: {
    Tables: {
      sports: {
        Row: {
          sport_id: number;
          sport_name: string;
          notes: string | null;
        };
        Insert: Omit<Database['public']['Tables']['sports']['Row'], 'sport_id'>;
        Update: Partial<Database['public']['Tables']['sports']['Row']>;
        Relationships: [];
      };
      players: {
        Row: {
          player_id: number;
          sport_id: number;
          player_name: string;
          is_rookie: boolean;
          rookie_year: number | null;
          notes: string | null;
          sports: {
            sport_name: string;
          };
        };
        Insert: Omit<Database['public']['Tables']['players']['Row'], 'player_id' | 'sports'>;
        Update: Partial<Database['public']['Tables']['players']['Row']>;
        Relationships: [];
      };
      products: {
        Row: {
          product_id: number;
          product_name: string;
          notes: string | null;
        };
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'product_id'>;
        Update: Partial<Database['public']['Tables']['products']['Row']>;
        Relationships: [];
      };
      sport_product_mapping: {
        Row: {
          mapping_id: number;
          sport_id: number;
          product_id: number;
          products: {
            product_id: number;
            product_name: string;
            notes: string | null;
          };
          sports: {
            sport_name: string;
          };
        };
        Insert: Omit<Database['public']['Tables']['sport_product_mapping']['Row'], 'mapping_id' | 'products' | 'sports'>;
        Update: Partial<Database['public']['Tables']['sport_product_mapping']['Row']>;
        Relationships: [];
      };
      users: {
        Row: {
          id: string;
          clerk_id: string;
          email: string | null;
          role: UserRole;
          name: string | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['users']['Row']> & { clerk_id: string };
        Update: Partial<Database['public']['Tables']['users']['Row']>;
        Relationships: [];
      };
      cards: {
        Row: {
          id: string;
          name: string;
          player: string | null;
          year: number | null;
          manufacturer: string | null;
          grade: CardGrade | string | null;
          grading_company: GradingCompany | null;
          purchase_price: number | null;
          status: CardStatus | string | null;
          image_url: string | null;
          owner_id: string;
          created_at: string | null;
          updated_at: string | null;
          is_graded: boolean | null;
          sport: SportType | null;
          buying_format: string | null;
          location: string | null;
          is_sold: boolean | null;
          selling_fees: number | null;
          sales_price: number | null;
          sale_price: number | null;
          purchase_link: string | null;
          source: PurchaseSource | null;
          current_value: number | null;
          user_id: string | null;
          grading_cost: number | null;
          taxes: number | null;
          shipping: number | null;
          all_in_cost: number | null;
          profit: number | null;
          roi: number | null;
          thumbnail_url: string | null;
          sales_date: string | null;
          date_shipped_to_grade: string | null;
          date_received_from_grade: string | null;
          grading_submission_date: string | null;
          grading_returned_date: string | null;
          days_to_grade: number | null;
          days_held: number | null;
          is_watchlist: boolean | null;
          target_price: number | null;
          watchlist_notes: string | null;
        };
        Insert: Partial<Database['public']['Tables']['cards']['Row']> & { name: string; owner_id: string };
        Update: Partial<Database['public']['Tables']['cards']['Row']>;
        Relationships: [
          {
            foreignKeyName: 'card_analyses_card_id_fkey';
            columns: ['card_id'];
            isOneToOne: false;
            referencedRelation: 'cards';
            referencedColumns: ['id'];
          },
        ];
      };
      card_features: {
        Row: {
          id: string;
          name: string;
        };
        Insert: Omit<Database['public']['Tables']['card_features']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['card_features']['Row']>;
        Relationships: [];
      };
      cards_to_features: {
        Row: {
          card_id: string;
          feature_id: string;
        };
        Insert: Database['public']['Tables']['cards_to_features']['Row'];
        Update: Partial<Database['public']['Tables']['cards_to_features']['Row']>;
        Relationships: [];
      };
      tasks: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          status: TaskStatus;
          assigned_to: string;
          assigned_by: string;
          card_id: string | null;
          due_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['tasks']['Row']> & {
          title: string;
          assigned_to: string;
          assigned_by: string;
        };
        Update: Partial<Database['public']['Tables']['tasks']['Row']>;
        Relationships: [
          {
            foreignKeyName: 'tasks_assigned_to_fkey';
            columns: ['assigned_to'];
            isOneToOne: false;
            referencedRelation: 'vas';
            referencedColumns: ['id'];
          },
        ];
      };
      deal_analyses: {
        Row: {
          id: string;
          card_id: string;
          predicted_grade: number;
          confidence_score: number;
          estimated_value: number;
          potential_profit: number;
          roi: number;
          user_id: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['deal_analyses']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['deal_analyses']['Row']>;
        Relationships: [];
      };
      market_data: {
        Row: {
          id: string;
          card_name: string;
          average_price: number;
          min_price: number;
          max_price: number;
          total_sales: number;
          data_source: DataSource;
          created_at: string;
          card_id: string | null;
          platform: string | null;
          sale_price: number | null;
          condition: string | null;
          sale_date: string | null;
          listing_url: string | null;
        };
        Insert: Partial<Database['public']['Tables']['market_data']['Row']>;
        Update: Partial<Database['public']['Tables']['market_data']['Row']>;
        Relationships: [];
      };
      saved_searches: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          query: string | null;
          sport: SportType | null;
          is_graded: boolean | null;
          buying_format: BuyingFormat | null;
          location: LocationType | null;
          min_price: number | null;
          max_price: number | null;
          show_sold: boolean;
          auto_populate: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['saved_searches']['Row']> & {
          user_id: string;
          name: string;
        };
        Update: Partial<Database['public']['Tables']['saved_searches']['Row']>;
        Relationships: [];
      };
      saved_searches_features: {
        Row: {
          saved_search_id: string;
          feature_id: string;
        };
        Insert: Database['public']['Tables']['saved_searches_features']['Row'];
        Update: Partial<Database['public']['Tables']['saved_searches_features']['Row']>;
        Relationships: [];
      };
      watchlist: {
        Row: {
          id: string;
          user_id: string;
          ebay_item_id: string;
          item_id: string | null;
          title: string;
          price: number;
          price_value: number | null;
          price_currency: string | null;
          condition: string | null;
          is_auction: boolean | null;
          image_url: string | null;
          listing_url: string;
          end_time: string;
          notes: string | null;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['watchlist']['Row']> & {
          user_id: string;
          title: string;
        };
        Update: Partial<Database['public']['Tables']['watchlist']['Row']>;
        Relationships: [];
      };
      snipes: {
        Row: {
          id: string;
          user_id: string;
          item_id: string;
          item_title: string;
          current_price: number;
          max_bid: number;
          status: SnipeStatus;
          bid_strategy: 'early' | 'last';
          snipe_time_seconds: number | null;
          bid_placed_at: string | null;
          error_message: string | null;
          bid_response: Record<string, unknown> | null;
          end_time: string;
          created_at: string;
          updated_at: string;
          image_url: string | null;
          item_url: string | null;
          marketplace: string;
        };
        Insert: Partial<Database['public']['Tables']['snipes']['Row']> & {
          user_id: string;
          item_id: string;
          item_title: string;
          current_price: number;
          max_bid: number;
        };
        Update: Partial<Database['public']['Tables']['snipes']['Row']>;
        Relationships: [];
      };
      user_tokens: {
        Row: {
          id: string;
          user_id: string;
          provider: string;
          access_token: string;
          refresh_token: string;
          expires_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['user_tokens']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['user_tokens']['Row']>;
        Relationships: [];
      };
      card_psa_data: {
        Row: {
          id: string;
          cert_number: string;
          grade: string;
          grade_description: string | null;
          total_population: number | null;
          population_higher: number | null;
          spec_id: string | null;
          year: string | null;
          brand: string | null;
          series: string | null;
          card_number: string | null;
          description: string | null;
          psa10_count: number;
          psa9_count: number;
          card_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['card_psa_data']['Row']> & {
          cert_number: string;
          grade: string;
        };
        Update: Partial<Database['public']['Tables']['card_psa_data']['Row']>;
        Relationships: [];
      };
      psa_grading_orders: {
        Row: {
          id: string;
          user_id: string;
          order_number: string;
          status: PSAOrderStatus | null;
          cards_count: number;
          order_is_pending: boolean | null;
          order_in_assembly: boolean | null;
          order_is_in_progress: boolean | null;
          grades_ready: boolean | null;
          shipped: boolean | null;
          ship_tracking_number: string | null;
          ship_date: string | null;
          estimated_completion_date: string | null;
          last_checked: string | null;
          created_at: string;
          updated_at: string;
          received_at: string | null;
          processing_at: string | null;
          shipped_at: string | null;
          completed_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['psa_grading_orders']['Row']> & {
          user_id: string;
          order_number: string;
        };
        Update: Partial<Database['public']['Tables']['psa_grading_orders']['Row']>;
        Relationships: [];
      };

      card_analyses: {
        Row: {
          id: string;
          card_id: string;
          analyzed_at: string;
          quality_assessment: Record<string, unknown> | null;
          detected_text: string[] | null;
          vision_analysis: Record<string, unknown> | null;
          image_url: string | null;
        };
        Insert: Partial<Database['public']['Tables']['card_analyses']['Row']> & { card_id: string };
        Update: Partial<Database['public']['Tables']['card_analyses']['Row']>;
        Relationships: [
          {
            foreignKeyName: 'card_analyses_card_id_fkey';
            columns: ['card_id'];
            isOneToOne: false;
            referencedRelation: 'cards';
            referencedColumns: ['id'];
          },
        ];
      };
      vas: {
        Row: {
          id: string;
          name: string;
          email: string;
          role: 'grader' | 'lister' | 'researcher';
        };
        Insert: Partial<Database['public']['Tables']['vas']['Row']> & { name: string; email: string };
        Update: Partial<Database['public']['Tables']['vas']['Row']>;
        Relationships: [
          {
            foreignKeyName: 'tasks_assigned_to_fkey';
            columns: ['assigned_to'];
            isOneToOne: false;
            referencedRelation: 'vas';
            referencedColumns: ['id'];
          },
        ];
      };
      ebay_tokens: {
        Row: {
          id: string;
          user_id: string;
          access_token: string;
          refresh_token: string;
          expires_at: string;
          scope: string | null;
          token_type: string | null;
          oauth_state: string | null;
          ebay_user_id: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['ebay_tokens']['Row']> & { user_id: string };
        Update: Partial<Database['public']['Tables']['ebay_tokens']['Row']>;
        Relationships: [];
      };
      user_sessions: {
        Row: {
          id: string;
          user_id: string;
          oauth_state: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['user_sessions']['Row']> & { user_id: string };
        Update: Partial<Database['public']['Tables']['user_sessions']['Row']>;
        Relationships: [];
      };
      user_connections: {
        Row: {
          id: string;
          user_id: string;
          provider: string;
          access_token: string | null;
          refresh_token: string | null;
          expires_at: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['user_connections']['Row']> & { user_id: string; provider: string };
        Update: Partial<Database['public']['Tables']['user_connections']['Row']>;
        Relationships: [];
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          price: number;
          type: 'purchase' | 'sale';
          platform: string;
          date: string;
          transaction_date: string | null;
          notes: string | null;
          created_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['transactions']['Row']> & { user_id: string; title: string; price: number };
        Update: Partial<Database['public']['Tables']['transactions']['Row']>;
        Relationships: [];
      };
      ebay_card_analytics: {
        Row: {
          id: number;
          sport: string;
          card_id: string;
          raw_avg: number;
          psa_9_avg: number | null;
          psa_10_avg: number;
          raw_count: number;
          psa_9_count: number;
          psa_10_count: number;
          psa_10_multiplier: number;
          psa_9_multiplier: number | null;
          potential_profit_psa_10: number;
          potential_profit_psa_9: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['ebay_card_analytics']['Row']>;
        Update: Partial<Database['public']['Tables']['ebay_card_analytics']['Row']>;
        Relationships: [];
      };
      _health: {
        Row: { id: string };
        Insert: { id?: string };
        Update: { id?: string };
        Relationships: [];
      };
      deletion_logs: {
        Row: {
          id: number;
          notification_id: string;
          event_date: string;
          ebay_user_id: string;
          ebay_username: string;
          status: 'received' | 'completed' | 'failed';
          created_at: string;
          completed_at: string | null;
          error_message: string | null;
        };
        Insert: {
          id?: number;
          notification_id: string;
          event_date: string;
          ebay_user_id: string;
          ebay_username: string;
          status: 'received' | 'completed' | 'failed';
          created_at?: string;
          completed_at?: string | null;
          error_message?: string | null;
        };
        Update: {
          id?: number;
          notification_id?: string;
          event_date?: string;
          ebay_user_id?: string;
          ebay_username?: string;
          status?: 'received' | 'completed' | 'failed';
          created_at?: string;
          completed_at?: string | null;
          error_message?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      get_table_info: {
        Args: { table_name: string };
        Returns: Record<string, unknown>;
      };
    };
    CompositeTypes: {
      [_ in never]: never;
    };
    Enums: {
      user_role: UserRole;
      card_status: CardStatus;
      task_status: TaskStatus;
      data_source: DataSource;
      sport_type: SportType;
      buying_format: BuyingFormat;
      location_type: LocationType;
      snipe_status: SnipeStatus;
      psa_order_status: PSAOrderStatus;
    };
  };
} 