import { ArrowRight, Zap, Lock, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { TrustScoreGauge } from "./TrustScoreGauge";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_70%)]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                         linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm text-primary font-medium">Hackathon #3 — Agentic Trust</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight animate-fade-in" style={{ animationDelay: "100ms" }}>
            Validate AI with
            <br />
            <span className="gradient-text">Decentralized Trust</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "200ms" }}>
            An agentic assistant that uses Cortensor's decentralized inference and 
            PoI/PoUW scoring to turn AI outputs into verifiable, trust-scored artifacts.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{ animationDelay: "300ms" }}>
            <Button variant="glow" size="xl">
              Try Live Demo
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="xl">
              View Documentation
            </Button>
          </div>

          {/* Trust score preview */}
          <div className="flex justify-center animate-fade-in" style={{ animationDelay: "400ms" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-2xl animate-pulse-slow" />
              <div className="relative bg-card border border-border rounded-3xl p-8 flex items-center gap-8">
                <TrustScoreGauge score={86} size="lg" />
                <div className="text-left hidden sm:block">
                  <div className="text-sm text-muted-foreground mb-1">Latest Validation</div>
                  <div className="font-mono text-xs text-foreground/70 mb-2">
                    task_7f3a8c2e...
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 bg-success/10 text-success text-xs rounded-full">
                      redundancy ✓
                    </span>
                    <span className="px-2 py-0.5 bg-success/10 text-success text-xs rounded-full">
                      embedding ✓
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-12 animate-fade-in" style={{ animationDelay: "500ms" }}>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Autonomous Agent</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full">
              <Lock className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">PoI/PoUW Validation</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full">
              <Eye className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Verifiable Evidence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
