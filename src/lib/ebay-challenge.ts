import { createHash } from 'crypto';

export function createEbayChallengeResponse(
  challengeCode: string,
  verificationToken: string,
  endpointUrl: string
): string {
  return createHash('sha256')
    .update(challengeCode)
    .update(verificationToken)
    .update(endpointUrl)
    .digest('hex');
}

export function isAuthorizedEbayNotification(
  providedToken: string | null,
  expectedToken: string
): boolean {
  if (!expectedToken || !providedToken) {
    return false;
  }
  if (providedToken.length !== expectedToken.length) {
    return false;
  }

  let mismatch = 0;
  for (let index = 0; index < expectedToken.length; index += 1) {
    mismatch |= providedToken.charCodeAt(index) ^ expectedToken.charCodeAt(index);
  }
  return mismatch === 0;
}
