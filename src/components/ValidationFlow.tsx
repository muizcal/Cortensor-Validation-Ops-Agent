import { ArrowRight, Bot, Server, Shield, CheckCircle2 } from "lucide-react";

export const ValidationFlow = () => {
  const steps = [
    {
      icon: Bot,
      title: "Agent Request",
      description: "Autonomous trigger",
    },
    {
      icon: Server,
      title: "Decentralized Inference",
      description: "Multi-worker execution",
    },
    {
      icon: Shield,
      title: "PoI/PoUW Validation",
      description: "Redundancy & scoring",
    },
    {
      icon: CheckCircle2,
      title: "Trust Artifact",
      description: "Verifiable evidence",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 py-8">
      {steps.map((step, idx) => (
        <div key={idx} className="flex items-center gap-2 md:gap-4">
          <div
            className="flex flex-col items-center text-center animate-fade-in"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl animate-pulse-slow" />
              <div className="relative w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
            </div>
            <h4 className="mt-3 text-sm font-semibold text-foreground">{step.title}</h4>
            <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
          </div>
          {idx < steps.length - 1 && (
            <ArrowRight className="hidden md:block w-5 h-5 text-muted-foreground/50" />
          )}
        </div>
      ))}
    </div>
  );
};
