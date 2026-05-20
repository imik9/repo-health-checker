export function calculateScore(checks) {
  const totalWeight = checks.reduce((sum, check) => sum + check.weight, 0);
  const passedWeight = checks
    .filter((check) => check.passed)
    .reduce((sum, check) => sum + check.weight, 0);

  if (totalWeight === 0) {
    return 0;
  }

  return Math.round((passedWeight / totalWeight) * 100);
}

export function summarizeStatus(score) {
  if (score >= 85) {
    return "Excellent";
  }

  if (score >= 70) {
    return "Strong";
  }

  if (score >= 50) {
    return "Needs work";
  }

  return "At risk";
}
