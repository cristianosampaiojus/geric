import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CaseStudySection = () => (
  <section className="py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl"
      >
        <h2 className="mb-10 text-center font-display text-2xl font-bold md:text-4xl">
          Case de Sucesso
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: "Antes", color: "bg-destructive/10 border-destructive/20", text: "Construtora com 2 reprovações no GERIC. Obras paradas e impossibilidade de vender na planta. Perda estimada de R$ 8M em faturamento." },
            { label: "Durante", color: "bg-primary/10 border-primary/20", text: "Diagnóstico identificou falhas na estruturação financeira e documental. Reestruturação completa do processo com estratégia personalizada." },
            { label: "Resultado", color: "bg-success/10 border-success/20", text: "Aprovação em 40 dias. R$ 15 milhões liberados em crédito. 2 empreendimentos financiados no primeiro ano após aprovação." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-xl border p-6 ${item.color}`}
            >
              <span className="mb-2 inline-block font-display text-sm font-bold uppercase tracking-wider">
                {item.label}
              </span>
              <p className="text-sm leading-relaxed">{item.text}</p>
              {i < 2 && (
                <ArrowRight className="mx-auto mt-4 hidden h-5 w-5 text-muted-foreground md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default CaseStudySection;
