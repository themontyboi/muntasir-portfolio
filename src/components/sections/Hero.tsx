import { ArrowDownRight, Link2, Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { SingleWarriorEye } from "@/components/hero/SingleWarriorEye";
import { GlitchName } from "@/components/hero/GlitchName";
import { ResumeButton } from "@/components/ui/ResumeButton";

export function Hero() {
  return (
    <section id="top" className="exhibit-hero" aria-labelledby="hero-name">
      <div className="exhibit-stage">
        <div className="exhibit-intro">
          <p className="exhibit-imprint"><span aria-hidden="true" />Greeneyed / Independent studio</p>
          <h1 id="hero-name" className="display-heading"><GlitchName name={siteConfig.name} /></h1>
          <p className="exhibit-headline">I build software, local AI systems and interactive experiences.</p>
          <p className="exhibit-location">Cybersecurity undergraduate in Melbourne, Australia.</p>
        </div>
        <div className="exhibit-eye"><SingleWarriorEye /></div>
        <div className="exhibit-actions">
          <a href="#projects" className="btn-primary">Explore Projects <ArrowDownRight size={17} aria-hidden="true" /></a>
          <ResumeButton className="btn-secondary">View Résumé</ResumeButton>
          <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer"><Link2 size={16} aria-hidden="true" />LinkedIn</a>
          <a href={`mailto:${siteConfig.email}`}><Mail size={16} aria-hidden="true" />Email</a>
        </div>
      </div>
    </section>
  );
}
