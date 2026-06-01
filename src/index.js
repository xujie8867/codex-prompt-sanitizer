function sanitizePrompt(input) {
  const s = String(input || "").normalize("NFKC");
  return s
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

module.exports = { sanitizePrompt };
