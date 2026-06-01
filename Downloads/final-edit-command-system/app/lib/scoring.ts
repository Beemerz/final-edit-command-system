export type ScoredIdea = {
  hookScore: number;
  rewatchScore: number;
  identityScore: number;
  commentScore: number;
  shareScore: number;
  conversionScore: number;
  storyProtectionScore: number;
  executionScore: number;
};

export function rawCreativeScore(i: ScoredIdea) {
  return (
    i.hookScore +
    i.rewatchScore +
    i.identityScore +
    i.commentScore +
    i.shareScore +
    i.conversionScore +
    i.storyProtectionScore +
    i.executionScore
  );
}

export function normalizedPostScore(i: ScoredIdea) {
  const raw = rawCreativeScore(i);
  return Math.round((raw / 80) * 100);
}

export function verdict(score: number) {
  if (score >= 85) return "Strong deploy";
  if (score >= 75) return "Okay to deploy";
  if (score >= 65) return "Revise";
  return "Block";
}

export function approvalReason(score: number) {
  if (score >= 85) {
    return "High-confidence post. Strong hook, identity fit, and deployment potential.";
  }

  if (score >= 75) {
    return "Usable post. Deployable, but not a top-tier campaign asset.";
  }

  if (score >= 65) {
    return "Needs revision before release. The core idea has potential, but one or more scoring areas are weak.";
  }

  return "Blocked. The post is not strong enough or risks confusion, weak identity, or poor campaign performance.";
}
