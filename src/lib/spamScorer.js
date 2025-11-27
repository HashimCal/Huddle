// Pure rule-based spam detection, based on your scoring spec.
// No paid APIs required. Ready to swap out later for Hugging Face if desired.

/**
 * Normalize text for easier pattern matching
 */
function normalize(text) {
  return text.toLowerCase();
}

/**
 * Count emojis very roughly by matching characters outside basic ASCII.
 * Not perfect, but good enough for spam heuristics (lots of emojis = sales-y).
 */
function countEmojis(text) {
  return (text.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}]/gu) || []).length;
}

/**
 * Determine risk level from score.
 */
function getRiskLevel(score) {
  if (score <= 30) return { level: "low", label: "Likely Legitimate" };
  if (score <= 60) return { level: "medium", label: "Suspicious" };
  return { level: "high", label: "High Probability Spam" };
}

/**
 * Build a human-readable explanation based on triggered indicators.
 */
function buildExplanation(indicators, score) {
  if (!indicators.length) {
    return "No strong spam signals were detected. This message looks reasonably normal, but always trust your judgment.";
  }

  const high = indicators.filter((i) => i.severity === "high");
  const medium = indicators.filter((i) => i.severity === "medium");
  const low = indicators.filter((i) => i.severity === "low");

  let parts = [];

  if (high.length) {
    parts.push(
      "This message contains several strong spam signals, including: " +
        high.map((i) => i.label).join(", ") +
        "."
    );
  }

  if (medium.length) {
    parts.push(
      "It also uses common marketing or agency-style phrasing such as: " +
        medium.map((i) => i.label).join(", ") +
        "."
    );
  }

  if (low.length) {
    parts.push(
      "There are minor signals like: " +
        low.map((i) => i.label).join(", ") +
        "."
    );
  }

  if (score >= 61) {
    parts.push(
      "Overall, this strongly resembles unsolicited outreach from a course seller or marketing agency."
    );
  } else if (score >= 31) {
    parts.push(
      "Overall, this message is suspicious and worth reviewing before replying."
    );
  } else {
    parts.push(
      "Overall, the spam score is relatively low, but stay cautious if the sender is unknown."
    );
  }

  return parts.join(" ");
}

/**
 * Get suggested responses based on risk level.
 */
function getSuggestedResponses(riskLevel) {
  const highSpam = {
    title: "Hard Decline (Recommended)",
    text: "Thanks for reaching out, but I'm not interested in services at the moment. Please remove me from your outreach list."
  };

  const mediumSpam = {
    title: "Soft Decline",
    text: "I appreciate you reaching out. I'm currently focused on my existing business operations and not looking for new partnerships right now."
  };

  const clarify = {
    title: "Ask for Clarification",
    text: "Hi! I receive a lot of messages like this. If you're selling a service, I'm not interested. If this is about something else, could you please clarify?"
  };

  if (riskLevel === "high") {
    return [highSpam, mediumSpam, clarify];
  }
  if (riskLevel === "medium") {
    return [mediumSpam, highSpam, clarify];
  }
  return [
    {
      title: "Polite Clarification",
      text: clarify.text
    },
    mediumSpam,
    highSpam
  ];
}

/**
 * Main analysis function.
 */
export function analyzeMessage(text) {
  const normalized = normalize(text);
  const indicators = [];
  let score = 0;

  const addIndicator = (label, severity, points) => {
    indicators.push({ label, severity, points });
    score += points;
  };

  // === HIGH RISK (+30) ===
  if (normalized.includes("free course") || normalized.includes("free training")) {
    addIndicator("Mentions a 'free course' or 'free training'", "high", 30);
  }

  if (/10x.*(sales|revenue|roas|profit|results)/.test(normalized)) {
    addIndicator("Promises to '10x' sales or results", "high", 30);
  }

  if (normalized.includes("dm me") || normalized.includes("message me for")) {
    addIndicator("Asks you to 'DM me' or 'message me for details'", "high", 30);
  }

  if (/calendly\.com|tidycal\.com|oncehub\.com|youcanbook\.me|zoho\.bookings/.test(normalized)) {
    addIndicator("Includes a booking/scheduling link (Calendly etc.)", "high", 30);
  }

  if (normalized.includes("limited spots") || normalized.includes("closing soon")) {
    addIndicator("Fake urgency like 'limited spots' or 'closing soon'", "high", 30);
  }

  // === MEDIUM RISK (+20) ===
  if (normalized.includes("scale your business") || normalized.includes("scale your store")) {
    addIndicator("Talks about 'scaling' your business/store", "medium", 20);
  }

  if (normalized.includes("guaranteed results") || normalized.includes("proven system")) {
    addIndicator("Claims 'guaranteed results' or a 'proven system'", "medium", 20);
  }

  if (
    normalized.includes("book a call") ||
    normalized.includes("hop on a call") ||
    normalized.includes("schedule a call")
  ) {
    addIndicator("Asks you to 'book' or 'hop on' a call", "medium", 20);
  }

  if (normalized.includes("case study") || normalized.includes("case studies")) {
    addIndicator("Mentions 'case study' to prove results", "medium", 20);
  }

  if (
    normalized.includes("work with brands like") ||
    normalized.includes("brands like") ||
    normalized.includes("stores like yours")
  ) {
    addIndicator("Flexing by 'working with brands like...'", "medium", 20);
  }

  // === LOW RISK (+10) ===
  const hasGenericGreeting =
    /^hey[!\s,]/.test(normalized) ||
    /^hi[!\s,]/.test(normalized) ||
    /^hello[!\s,]/.test(normalized) ||
    normalized.startsWith("hey there");

  if (hasGenericGreeting && normalized.length < 260) {
    addIndicator("Generic 'Hey/Hi' greeting with quick pitch", "low", 10);
  }

  const emojis = countEmojis(text);
  if (emojis >= 3) {
    addIndicator("Heavy use of emojis, common in sales DMs", "low", 10);
  }

  const hasLink = /(https?:\/\/|www\.)\S+/.test(normalized);
  if (hasLink && normalized.length < 200) {
    addIndicator("Very short message that includes a link", "low", 10);
  }

  // Clamp score between 0 and 100
  if (score > 100) score = 100;
  if (score < 0) score = 0;

  const { level, label } = getRiskLevel(score);
  const explanation = buildExplanation(indicators, score);
  const suggestedResponses = getSuggestedResponses(level);

  return {
    score,
    riskLevel: level,
    riskLabel: label,
    explanation,
    indicators,
    suggestedResponses
  };
}
