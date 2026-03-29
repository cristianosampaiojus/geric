import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, FileCheck, Compass, HeadphonesIcon, ArrowRight } from "lucide-react";

const benefits = [
  { icon: Search, text: "Diagnóstico completo da situação da empresa" },
  { icon: FileCheck, text: "Estruturação documental e financeira" },
  { icon: Compass, text: "Estratégia personalizada de aprovação" },
  { icon: HeadphonesIcon, text: "Acompanhamento até a aprovação final" },
];

const SolutionSection = () => {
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
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
            Consultoria Especializada em Aprovação GERIC
          </h2>
          <p className="mb-10 text-muted-foreground">
            Um serviço completo para construtoras e incorporadoras que precisam destravar o crédito na Caixa.
          </p>
        </motion.div>
        <div className="mx-auto grid max-w-2xl gap-4">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4 rounded-xl bg-background p-5 shadow-card"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-success/10">
                <b.icon className="h-5 w-5 text-success" />
              </div>
              <p className="font-medium">{b.text}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="cta" size="xl" onClick={scrollToCTA}>
            Fale com um especialista <ArrowRight className="ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
