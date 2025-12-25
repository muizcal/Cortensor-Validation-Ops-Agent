import { Shield, Github, Twitter, FileText } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border py-12 bg-muted/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <div>
              <span className="font-semibold text-foreground">Cortensor Validation Ops</span>
              <p className="text-xs text-muted-foreground">Hackathon #3 — Agentic Trust</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/muizcal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/5eevaa19652"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <FileText className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            Built with decentralized trust
          </p>
        </div>
      </div>
    </footer>
  );
};
