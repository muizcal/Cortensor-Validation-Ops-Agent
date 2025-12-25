import { ValidationFlow } from "./ValidationFlow";
import { XCircle, CheckCircle2 } from "lucide-react";

export const HowItWorksSection = () => {
  const centralized = [
    "Single point of failure",
    "No redundancy checks",
    "Opaque processing",
    "Unverifiable outputs",
  ];

  const decentralized = [
    "Multi-worker inference",
    "PoI redundancy validation",
    "PoUW validator scoring",
    "Transparent evidence bundles",
  ];

  return (
    <section id="how-it-works" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The agent autonomously validates AI outputs through 
            Cortensor's decentralized infrastructure.
          </p>
        </div>

        {/* Validation Flow */}
        <div className="max-w-4xl mx-auto mb-16">
          <ValidationFlow />
        </div>

        {/* Comparison */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold text-foreground text-center mb-8">
            Why Decentralized Inference?
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Centralized */}
            <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-6 h-6 text-destructive" />
                <h4 className="text-lg font-semibold text-foreground">Centralized Inference</h4>
              </div>
              <ul className="space-y-3">
                {centralized.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-destructive/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Decentralized */}
            <div className="bg-success/5 border border-success/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-success" />
                <h4 className="text-lg font-semibold text-foreground">Cortensor Decentralized</h4>
              </div>
              <ul className="space-y-3">
                {decentralized.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-success/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Validation Methods */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-xl font-semibold text-foreground text-center mb-8">
            Validation Methods (PoI & PoUW)
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Redundancy", desc: "Cross-worker output comparison" },
              { title: "Embedding Distance", desc: "Semantic similarity scoring" },
              { title: "Outlier Detection", desc: "Statistical anomaly flagging" },
              { title: "Policy Rules", desc: "Deterministic pass/fail tests" },
            ].map((method, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-xl p-5 text-center animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-bold text-primary">{idx + 1}</span>
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-1">{method.title}</h4>
                <p className="text-xs text-muted-foreground">{method.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
