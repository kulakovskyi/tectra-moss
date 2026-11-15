export interface WebhookSigning {
  endpointUrl: string;
  secretHint: string;
  rotatedAt: string;
}

export interface WebhookSigningDraft {
  secret: string;
}
