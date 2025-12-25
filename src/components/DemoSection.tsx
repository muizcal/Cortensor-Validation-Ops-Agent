import { useState } from "react";
import { Play, RefreshCw, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { TrustScoreGauge } from "./TrustScoreGauge";
import { EvidenceBundle } from "./EvidenceBundle";

const generateMockValidation = () => {
  const taskId = `task_${Math.random().toString(36).substring(2, 10)}`;
  const inputHash = `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`;
  
  const workers = ["Worker_A", "Worker_B", "Worker_C"];
  const outputs = workers.map((worker_id) => ({
    worker_id,
    hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
    status: (Math.random() > 0.15 ? "verified" : "divergent") as "verified" | "divergent" | "pending",
  }));

  const validator_scores = [
    75 + Math.floor(Math.random() * 20),
    75 + Math.floor(Math.random() * 20),
    75 + Math.floor(Math.random() * 20),
  ];
  
  const final_trust_score = Math.floor(
    validator_scores.reduce((a, b) => a + b, 0) / validator_scores.length
  );

  return {
    taskId,
    inputHash,
    outputs,
    validation: {
      method: ["redundancy", "embedding_distance"],
      validator_scores,
      final_trust_score,
    },
    timestamp: new Date().toISOString(),
  };
};

export const DemoSection = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof generateMockValidation> | null>(null);
  const [prompt, setPrompt] = useState("Summarize the key features of Cortensor's decentralized inference network.");

  const runValidation = async () => {
    setIsRunning(true);
    setResult(null);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const mockResult = generateMockValidation();
    setResult(mockResult);
    setIsRunning(false);
  };

  return (
    <section id="demo" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Live Validation Demo
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how the agent validates AI outputs in real-time using 
            Cortensor's decentralized inference and multi-validator scoring.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Input area */}
          <div className="bg-card border border-border rounded-xl p-6 mb-6">
            <label className="text-sm text-muted-foreground mb-2 block">
              Input Prompt (to be validated)
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-muted/50 border border-border rounded-lg p-4 text-foreground font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              rows={3}
            />
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <AlertCircle className="w-3 h-3" />
                <span>Demo uses simulated worker outputs</span>
              </div>
              <Button
                variant="hero"
                onClick={runValidation}
                disabled={isRunning || !prompt.trim()}
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Validating...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Run Validation
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Loading state */}
          {isRunning && (
            <div className="bg-card border border-border rounded-xl p-12 text-center animate-fade-in">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                <RefreshCw className="w-8 h-8 text-primary animate-spin" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Agent Processing
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Triggering inference across decentralized workers, collecting outputs, 
                and running PoI/PoUW validation...
              </p>
              <div className="flex justify-center gap-3 mt-6">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}

          {/* Results */}
          {result && !isRunning && (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Trust Score */}
              <div className="bg-card border border-border rounded-xl p-8 flex flex-col items-center justify-center animate-scale-in">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Trust Score
                </h3>
                <TrustScoreGauge score={result.validation.final_trust_score} size="lg" />
                <p className="text-sm text-muted-foreground mt-6 text-center">
                  Based on {result.outputs.length} worker outputs and {result.validation.validator_scores.length} validators
                </p>
              </div>

              {/* Evidence Bundle */}
              <EvidenceBundle {...result} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
