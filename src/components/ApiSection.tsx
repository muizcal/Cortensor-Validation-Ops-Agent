import { ApiEndpoint } from "./ApiEndpoint";

export const ApiSection = () => {
  const endpoints = [
    {
      method: "POST" as const,
      path: "/infer",
      description: "Trigger decentralized inference",
      requestBody: {
        prompt: "Summarize the key features...",
        model: "cortensor-v1",
        workers: 3,
      },
      responseBody: {
        task_id: "task_7f3a8c2e",
        status: "processing",
        estimated_time_ms: 2000,
      },
    },
    {
      method: "POST" as const,
      path: "/validate",
      description: "Validate and get trust score",
      requestBody: {
        task_id: "task_7f3a8c2e",
        validation_methods: ["redundancy", "embedding_distance"],
      },
      responseBody: {
        task_id: "task_7f3a8c2e",
        input_hash: "0x7a8b9c...",
        outputs: [
          { worker_id: "Worker_A", hash: "0x1a2b3c..." },
          { worker_id: "Worker_B", hash: "0x4d5e6f..." },
        ],
        validation: {
          method: ["redundancy", "embedding_distance"],
          validator_scores: [82, 90, 87],
          final_trust_score: 86,
        },
        timestamp: "2025-12-25T10:30:00Z",
      },
    },
    {
      method: "GET" as const,
      path: "/status/:task_id",
      description: "Check task status",
      responseBody: {
        task_id: "task_7f3a8c2e",
        status: "completed",
        trust_score: 86,
        created_at: "2025-12-25T10:29:55Z",
        completed_at: "2025-12-25T10:30:00Z",
      },
    },
  ];

  return (
    <section id="api" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            API Reference
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Simple REST endpoints to integrate validation into your workflow.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {endpoints.map((endpoint, idx) => (
            <ApiEndpoint key={idx} {...endpoint} />
          ))}
        </div>

        {/* Evidence Bundle Schema */}
        <div className="max-w-3xl mx-auto mt-12">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Evidence Bundle Schema
          </h3>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="bg-muted/50 px-4 py-2 border-b border-border flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/50" />
              <div className="w-3 h-3 rounded-full bg-warning/50" />
              <div className="w-3 h-3 rounded-full bg-success/50" />
              <span className="text-xs text-muted-foreground font-mono ml-2">
                evidence_bundle.json
              </span>
            </div>
            <pre className="p-4 overflow-x-auto">
              <code className="text-sm font-mono text-foreground/80">
{`{
  "task_id": "uuid",
  "input_hash": "0x...",
  "outputs": [
    {"worker_id": "A", "hash": "0x..."},
    {"worker_id": "B", "hash": "0x..."}
  ],
  "validation": {
    "method": ["redundancy", "embedding_distance"],
    "validator_scores": [82, 90, 87],
    "final_trust_score": 86
  },
  "timestamp": "ISO-8601"
}`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
