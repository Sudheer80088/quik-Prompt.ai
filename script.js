/**
 * ✅ AI Prompt Optimizer - FINAL POLISHED VERSION
 * Fixes and enhances user prompts using structured AI prompt engineering rules
 */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("promptForm");
  const userPromptInput = document.getElementById("userPrompt");
  const originalText = document.getElementById("originalText");
  const optimizedText = document.getElementById("optimizedText");
  const resultsSection = document.getElementById("results");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const rawPrompt = userPromptInput.value.trim();
    if (!rawPrompt) return;

    // Display original prompt
    originalText.textContent = rawPrompt;

    // Display optimized prompt
    optimizedText.textContent = optimizePrompt(rawPrompt);

    // Show results section
    resultsSection.classList.remove("hidden");
  });

  /**
   * Enhances a prompt using rule-based prompt engineering
   * @param {string} prompt
   * @returns {string}
   */
  function optimizePrompt(prompt) {
    let improved = prompt.trim();

    // 1. Capitalize the first letter
    if (improved.length > 0) {
      improved = improved[0].toUpperCase() + improved.slice(1);
    }

    // 2. Replace weak verbs at start
    const verbMap = {
      "write": "Write a well-structured and engaging",
      "make": "Create a clear and detailed",
      "tell": "Tell a compelling and vivid",
      "explain": "Explain in a clear, step-by-step manner",
      "summarize": "Provide a concise yet comprehensive summary of",
      "describe": "Describe in rich detail",
      "generate": "Generate a high-quality, accurate",
      "give": "Provide a clear and complete"
    };

    for (const [weakVerb, strongPhrase] of Object.entries(verbMap)) {
      const regex = new RegExp(`^\s*${weakVerb}\b`, 'i');
      if (regex.test(improved)) {
        improved = improved.replace(regex, strongPhrase);
        break; // Only replace first matching verb
      }
    }

    // 3. Add details if vague or short
    const vagueIndicators = ["something", "stuff", "thing", "maybe", "a bit"];
    const isVague = vagueIndicators.some(word => improved.toLowerCase().includes(word));

    if (improved.length < 40 || isVague) {
      improved += " Use specific examples, clear structure, and detailed explanations.";
    }

    // 4. Add chain-of-thought instruction if missing
    const thinkingKeywords = ["step by step", "explain why", "reasoning"];
    const hasReasoning = thinkingKeywords.some(kw => improved.toLowerCase().includes(kw));

    if (!hasReasoning) {
      improved += " Think step by step before providing the final answer.";
    }

    // 5. Add expert role if missing
    if (!/as an? [a-zA-Z\s]+expert/i.test(improved)) {
      improved = "Act as an expert in the subject. " + improved;
    }

    // 6. Ensure final punctuation
    if (!/[.?!]$/.test(improved)) {
      improved += ".";
    }

    // 7. Final cleanup
    return improved.replace(/\s+/g, " ").trim();
  }
});