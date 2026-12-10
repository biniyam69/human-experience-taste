export const DIMENSIONS = Object.freeze({
  intent_fit: { label: "Intent fit", weight: 15 },
  clarity: { label: "Clarity", weight: 12 },
  usability_accessibility: { label: "Usability and accessibility", weight: 14 },
  trust_and_agency: { label: "Trust and agency", weight: 12 },
  emotional_resonance: { label: "Emotional resonance", weight: 10 },
  aesthetic_coherence: { label: "Aesthetic coherence", weight: 12 },
  craftsmanship: { label: "Craftsmanship", weight: 12 },
  contextual_coherence: { label: "Contextual coherence", weight: 7 },
  delight_and_memorability: { label: "Delight and memorability", weight: 6 }
});

export function evaluateScorecard(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Scorecard must be a JSON object.");
  }
  if (typeof input.artifact !== "string" || !input.artifact.trim()) {
    throw new Error("Scorecard needs a non-empty artifact field.");
  }
  if (!input.ratings || typeof input.ratings !== "object" || Array.isArray(input.ratings)) {
    throw new Error("Scorecard needs a ratings object.");
  }

  const rows = [];
  let weightedTotal = 0;
  let availableWeight = 0;

  for (const [key, definition] of Object.entries(DIMENSIONS)) {
    const rating = input.ratings[key];
    if (!rating) throw new Error("Missing rating for " + key + ".");
    const score = Number(rating.score);
    if (!Number.isFinite(score) || score < 1 || score > 5) {
      throw new Error("Score for " + key + " must be between 1 and 5.");
    }
    if (typeof rating.evidence !== "string" || !rating.evidence.trim()) {
      throw new Error("Evidence is required for " + key + ".");
    }
    weightedTotal += score * definition.weight;
    availableWeight += definition.weight;
    rows.push({
      key,
      label: definition.label,
      score,
      weight: definition.weight,
      evidence: rating.evidence.trim()
    });
  }

  const average = weightedTotal / availableWeight;
  return {
    artifact: input.artifact.trim(),
    audience: typeof input.audience === "string" ? input.audience : "",
    experienceDirection: Array.isArray(input.experience_direction) ? input.experience_direction : [],
    average,
    percentage: average / 5 * 100,
    rows,
    interpretation: interpret(average)
  };
}

export function interpret(score) {
  if (score >= 4.5) return "Exceptionally resolved; validate with people where the stakes justify it.";
  if (score >= 3.8) return "Strong; address the most meaningful remaining gap.";
  if (score >= 3.0) return "Functional, but noticeably uneven.";
  if (score >= 2.0) return "Significant experience problems remain.";
  return "Reconsider the approach before polishing.";
}

export function renderReport(result) {
  const direction = result.experienceDirection.length
    ? result.experienceDirection.join(", ")
    : "Not specified";
  const lines = [
    "# Human Experience Review",
    "",
    "**Artifact:** " + result.artifact,
    "**Audience:** " + (result.audience || "Not specified"),
    "**Experience direction:** " + direction,
    "",
    "## Overall",
    "",
    "**" + result.average.toFixed(2) + " / 5** (" + result.percentage.toFixed(0) + "%)",
    "",
    result.interpretation,
    "",
    "## Evidence",
    "",
    "| Dimension | Score | Weight | Evidence |",
    "| --- | ---: | ---: | --- |",
    ...result.rows.map(row =>
      "| " + row.label + " | " + row.score.toFixed(1) + " | " + row.weight + "% | " +
      row.evidence.replaceAll("|", "\\|").replaceAll("\n", " ") + " |"
    ),
    "",
    "> A score is a discussion aid, not proof of user satisfaction, accessibility, safety, or emotional impact.",
    ""
  ];
  return lines.join("\n");
}
