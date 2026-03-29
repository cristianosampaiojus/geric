import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Building2, TrendingUp, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/hero-family.jpg";

const HeroSection = () => {
  const scrollToCTA = () => {
    document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="container py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary-foreground"
          >
            <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium">
              Consultoria Especializada GERIC
            </span>
            <h1 className="mb-6 font-display text-3xl font-extrabold leading-tight md:text-5xl">
              Destrave o crédito da Caixa e financie suas obras com{" "}
              <span className="text-success">segurança</span>
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-primary-foreground/85">
              Ajudamos construtoras e incorporadoras a conquistar aprovação no GERIC
              e liberar milhões em financiamento imobiliário.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button variant="cta" size="xl" onClick={scrollToCTA}>
                Quero aprovar meu GERIC <ArrowRight className="ml-1" />
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: Building2, label: "+150 empresas atendidas" },
                { icon: TrendingUp, label: "+R$ 500M liberados" },
                { icon: ShieldCheck, label: "8 anos de experiência" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-1 text-center">
                  <item.icon className="h-5 w-5 text-success" />
                  <span className="text-xs font-medium text-primary-foreground/75">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img
              src={heroImage}
              alt="Obras e construção civil financiadas"
              className="w-full rounded-2xl shadow-elevated object-cover"
              loading="eager"
            />
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-background p-4 shadow-elevated md:-bottom-6 md:-left-6">
              <p className="font-display text-2xl font-bold text-success">95%</p>
              <p className="text-xs text-muted-foreground">taxa de aprovação</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
