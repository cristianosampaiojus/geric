import { motion } from "framer-motion";
import { AlertCircle, XCircle, HelpCircle, Clock, Building } from "lucide-react";

const items = [
  { icon: XCircle, text: "Já foi reprovado no GERIC e não sabe o que fazer" },
  { icon: Clock, text: "Tem processos travados na Caixa sem resposta" },
  { icon: AlertCircle, text: "Não consegue liberar crédito para construir" },
  { icon: Building, text: "Tem obras paradas ou crescimento limitado" },
  { icon: HelpCircle, text: "Não entende os critérios de aprovação do GERIC" },
];

const IdentificationSection = () => (
  <section className="section-alt py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
          Sua construtora enfrenta algum desses problemas?
        </h2>
        <p className="mb-10 text-muted-foreground">
          Se você se identificou com alguma dessas situações, podemos ajudar.
        </p>
      </motion.div>
      <div className="mx-auto grid max-w-3xl gap-4">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-4 rounded-xl bg-background p-5 shadow-card"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
              <item.icon className="h-5 w-5 text-destructive" />
            </div>
            <p className="font-medium">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default IdentificationSection;
