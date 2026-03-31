export interface CreditResponse {
  credit_score: number;
  risk_band: "Low" | "Medium" | "High";
  loan_limit_suggestion: {
    min: number;
    max: number;
    currency: string;
  };
  confidence: number;
  top_reasons: Array<{
    feature: string;
    impact: "positive" | "negative";
    explanation: string;
  }>;
  alerts: string[];
  next_best_action: string;
  summary_for_user: string;
}
