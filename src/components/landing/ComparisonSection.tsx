import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const ComparisonSection = () => (
  <section className="section-alt py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-10 font-display text-2xl font-bold md:text-4xl">
          Com ou sem consultoria especializada?
        </h2>
      </motion.div>
      <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-destructive/20 bg-destructive/5 p-8"
        >
          <h3 className="mb-6 font-display text-lg font-bold text-destructive">Sem consultoria</h3>
          {[
            "Submissão sem estratégia",
            "Alto risco de reprovação",
            "Obras paradas por meses",
            "Perda de oportunidades de crédito",
            "Retrabalho e custos extras",
          ].map((item, i) => (
            <div key={i} className="mb-3 flex items-center gap-3">
              <X className="h-4 w-4 shrink-0 text-destructive" />
              <span className="text-sm">{item}</span>
            </div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-success/20 bg-success/5 p-8"
        >
          <h3 className="mb-6 font-display text-lg font-bold text-success">Com consultoria</h3>
          {[
            "Estratégia validada por especialistas",
            "Redução drástica do risco de reprovação",
            "Processo organizado e eficiente",
            "Liberação rápida de crédito",
            "Acompanhamento completo até aprovação",
          ].map((item, i) => (
            <div key={i} className="mb-3 flex items-center gap-3">
              <Check className="h-4 w-4 shrink-0 text-success" />
              <span className="text-sm">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default ComparisonSection;
