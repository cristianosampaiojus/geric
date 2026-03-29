import { motion } from "framer-motion";
import { Search, FileText, ShieldCheck, Handshake } from "lucide-react";

const steps = [
  { icon: Search, num: "01", title: "Diagnóstico da empresa", desc: "Avaliamos a situação financeira, técnica e documental da sua construtora." },
  { icon: FileText, num: "02", title: "Estruturação completa", desc: "Organizamos toda a documentação e ajustamos o que for necessário." },
  { icon: ShieldCheck, num: "03", title: "Preparação para o GERIC", desc: "Preparamos sua empresa para a análise com estratégia e segurança." },
  { icon: Handshake, num: "04", title: "Acompanhamento até aprovação", desc: "Ficamos ao seu lado durante todo o processo até a liberação do crédito." },
];

const StepsSection = () => (
  <section className="py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
          Como funciona o processo?
        </h2>
        <p className="mb-10 text-muted-foreground">4 etapas simples até a aprovação do seu GERIC.</p>
      </motion.div>
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="relative rounded-2xl bg-card p-6 text-center shadow-card"
          >
            <span className="mb-3 inline-block font-display text-3xl font-extrabold text-primary/15">
              {s.num}
            </span>
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 font-display text-base font-bold">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StepsSection;
