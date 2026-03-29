import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Gift } from "lucide-react";

const included = [
  "Diagnóstico completo da sua empresa",
  "Estruturação documental e financeira",
  "Estratégia personalizada de aprovação",
  "Acompanhamento até a liberação do crédito",
];

const bonuses = [
  "Checklist completo de documentação GERIC",
  "Relatório de diagnóstico prévio gratuito",
];

const OfferSection = () => {
  const scrollToCTA = () => {
    document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="section-alt py-16 md:py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <h2 className="mb-10 text-center font-display text-2xl font-bold md:text-4xl">
            O que está incluso na consultoria
          </h2>
          <div className="rounded-2xl bg-background p-8 shadow-elevated">
            <div className="mb-6 space-y-3">
              {included.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-success" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="mb-6 rounded-xl bg-accent/10 p-5">
              <div className="mb-3 flex items-center gap-2">
                <Gift className="h-5 w-5 text-primary" />
                <span className="font-display font-bold text-primary">Bônus exclusivos</span>
              </div>
              {bonuses.map((b, i) => (
                <div key={i} className="mb-2 flex items-center gap-3 text-sm">
                  <Check className="h-4 w-4 shrink-0 text-primary" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <Button variant="cta" size="xl" className="w-full" onClick={scrollToCTA}>
              Fale com um especialista agora <ArrowRight className="ml-1" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OfferSection;
