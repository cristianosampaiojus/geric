import { motion } from "framer-motion";
import { Clock, AlertTriangle } from "lucide-react";

const UrgencySection = () => (
  <section className="bg-primary/5 py-12 md:py-16">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-2xl text-center"
      >
        <AlertTriangle className="mx-auto mb-4 h-8 w-8 text-primary" />
        <h2 className="mb-3 font-display text-xl font-bold md:text-3xl">
          Vagas limitadas por mês
        </h2>
        <p className="mb-4 text-muted-foreground">
          Para garantir qualidade no atendimento, aceitamos apenas um número limitado de novos clientes por mês.
        </p>
        <div className="inline-flex items-center gap-2 rounded-full bg-success/10 px-5 py-2 text-sm font-medium text-success">
          <Clock className="h-4 w-4" />
          Análise inicial gratuita por tempo limitado
        </div>
      </motion.div>
    </div>
  </section>
);

export default UrgencySection;
