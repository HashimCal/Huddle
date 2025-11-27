import React, { useState } from "react";
import MessageInput from "../components/MessageInput.jsx";
import ResultCard from "../components/ResultCard.jsx";
import ExampleMessages from "../components/ExampleMessages.jsx";
import { analyzeMessage } from "../lib/spamScorer.js";

const Analyzer = () => {
  const [message, setMessage] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!message.trim()) return;
    setIsAnalyzing(true);

    const result = analyzeMessage(message);
    setAnalysis(result);
    setHasAnalyzed(true);
    setIsAnalyzing(false);
  };

  const handleUseExample = (exampleText, autoAnalyze = true) => {
    setMessage(exampleText);
    setHasAnalyzed(false);
    if (autoAnalyze) {
      setTimeout(() => {
        const result = analyzeMessage(exampleText);
        setAnalysis(result);
        setHasAnalyzed(true);
      }, 0);
    }
  };

  return (
    <>
      <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1.1fr)]">
        <MessageInput
          value={message}
          onChange={setMessage}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
        />
        <ResultCard
          analysis={analysis}
          hasAnalyzed={hasAnalyzed}
          originalMessage={message}
        />
      </section>

      <section className="mt-4">
        <ExampleMessages onUseExample={handleUseExample} />
      </section>
    </>
  );
};

export default Analyzer;
