import { useState } from "react";
import { ChevronDown, ChevronUp, Copy, Play } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface ApiEndpointProps {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: string;
  requestBody?: object;
  responseBody?: object;
}

export const ApiEndpoint = ({
  method,
  path,
  description,
  requestBody,
  responseBody,
}: ApiEndpointProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const methodColors = {
    GET: "bg-success/10 text-success border-success/20",
    POST: "bg-primary/10 text-primary border-primary/20",
    PUT: "bg-warning/10 text-warning border-warning/20",
    DELETE: "bg-destructive/10 text-destructive border-destructive/20",
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors"
      >
        <span
          className={`px-3 py-1 text-xs font-bold rounded-md border ${methodColors[method]}`}
        >
          {method}
        </span>
        <code className="text-sm font-mono text-foreground flex-1 text-left">{path}</code>
        <span className="text-sm text-muted-foreground hidden sm:block">{description}</span>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-border p-4 space-y-4 animate-fade-in">
          <p className="text-sm text-muted-foreground sm:hidden">{description}</p>

          {requestBody && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Request Body
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-xs"
                  onClick={() => copyCode(JSON.stringify(requestBody, null, 2))}
                >
                  <Copy className="w-3 h-3 mr-1" />
                  Copy
                </Button>
              </div>
              <pre className="bg-muted/50 rounded-lg p-4 overflow-x-auto">
                <code className="text-xs font-mono text-foreground/80">
                  {JSON.stringify(requestBody, null, 2)}
                </code>
              </pre>
            </div>
          )}

          {responseBody && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Response
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-xs"
                  onClick={() => copyCode(JSON.stringify(responseBody, null, 2))}
                >
                  <Copy className="w-3 h-3 mr-1" />
                  Copy
                </Button>
              </div>
              <pre className="bg-muted/50 rounded-lg p-4 overflow-x-auto">
                <code className="text-xs font-mono text-foreground/80">
                  {JSON.stringify(responseBody, null, 2)}
                </code>
              </pre>
            </div>
          )}

          <div className="flex justify-end">
            <Button variant="outline" size="sm">
              <Play className="w-3 h-3 mr-1" />
              Try it
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
