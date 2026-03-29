import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

const errors = [
  "Enviar documentação sem preparo estratégico e ser reprovado",
  "Acreditar que basta cumprir os requisitos mínimos para aprovação",
  "Não corrigir as falhas antes de tentar novamente na Caixa",
  "Deixar que a falta de crédito paralise o crescimento da empresa",
];

const BeliefBreakSection = () => (
  <section className="section-alt py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
          Os erros que mais reprovam construtoras no GERIC
        </h2>
        <p className="mb-10 text-muted-foreground">
          A maioria das empresas comete esses erros — e perde tempo e dinheiro por isso.
        </p>
      </motion.div>
      <div className="mx-auto grid max-w-2xl gap-4">
        {errors.map((err, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4 rounded-xl bg-destructive/5 p-5"
          >
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <p className="font-medium">{err}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BeliefBreakSection;
