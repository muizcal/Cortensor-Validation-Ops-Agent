import { CheckCircle2, AlertTriangle, Copy, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface WorkerOutput {
  worker_id: string;
  hash: string;
  status: "verified" | "divergent" | "pending";
}

interface ValidationResult {
  method: string[];
  validator_scores: number[];
  final_trust_score: number;
}

interface EvidenceBundleProps {
  taskId: string;
  inputHash: string;
  outputs: WorkerOutput[];
  validation: ValidationResult;
  timestamp: string;
}

export const EvidenceBundle = ({
  taskId,
  inputHash,
  outputs,
  validation,
  timestamp,
}: EvidenceBundleProps) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const truncateHash = (hash: string) => {
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 card-glow animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Evidence Bundle</h3>
        <span className="text-xs text-muted-foreground font-mono">{timestamp}</span>
      </div>

      {/* Task ID */}
      <div className="mb-4">
        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
          Task ID
        </label>
        <div className="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2">
          <code className="text-sm font-mono text-foreground flex-1">{taskId}</code>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => copyToClipboard(taskId)}
          >
            <Copy className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Input Hash */}
      <div className="mb-4">
        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
          Input Hash
        </label>
        <div className="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2">
          <code className="text-sm font-mono text-primary flex-1">{truncateHash(inputHash)}</code>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => copyToClipboard(inputHash)}
          >
            <Copy className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Worker Outputs */}
      <div className="mb-4">
        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
          Worker Outputs
        </label>
        <div className="space-y-2">
          {outputs.map((output, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 bg-muted/30 rounded-lg px-3 py-2"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {output.status === "verified" ? (
                <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
              ) : output.status === "divergent" ? (
                <AlertTriangle className="h-4 w-4 text-warning shrink-0" />
              ) : (
                <div className="h-4 w-4 rounded-full bg-muted-foreground/30 animate-pulse shrink-0" />
              )}
              <span className="text-xs font-mono text-muted-foreground w-16">
                {output.worker_id}
              </span>
              <code className="text-xs font-mono text-foreground/80 flex-1">
                {truncateHash(output.hash)}
              </code>
            </div>
          ))}
        </div>
      </div>

      {/* Validation Methods */}
      <div className="mb-4">
        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
          Validation Methods
        </label>
        <div className="flex flex-wrap gap-2">
          {validation.method.map((method, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-medium rounded-full"
            >
              {method}
            </span>
          ))}
        </div>
      </div>

      {/* Validator Scores */}
      <div className="mb-4">
        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
          Validator Scores
        </label>
        <div className="flex gap-2">
          {validation.validator_scores.map((score, idx) => (
            <div
              key={idx}
              className="flex-1 bg-muted/50 rounded-lg p-3 text-center"
            >
              <div className="text-xl font-bold font-mono text-foreground">{score}</div>
              <div className="text-[10px] text-muted-foreground uppercase">V{idx + 1}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Score */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-sm font-medium text-muted-foreground">Final Trust Score</span>
        <div className="flex items-center gap-2">
          <span
            className="text-2xl font-bold font-mono"
            style={{
              color:
                validation.final_trust_score >= 80
                  ? "hsl(var(--success))"
                  : validation.final_trust_score >= 60
                  ? "hsl(var(--primary))"
                  : "hsl(var(--warning))",
            }}
          >
            {validation.final_trust_score}
          </span>
          <span className="text-muted-foreground">/100</span>
        </div>
      </div>
    </div>
  );
};
