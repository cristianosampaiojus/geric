import { motion } from "framer-motion";
import { DollarSign, Home, BarChart3, ShieldCheck, TrendingDown } from "lucide-react";

const benefits = [
  { icon: DollarSign, text: "Liberação de crédito para financiar obras" },
  { icon: Home, text: "Venda de imóveis na planta pela Caixa" },
  { icon: BarChart3, text: "Recebimento por medições durante a obra" },
  { icon: ShieldCheck, text: "Mais credibilidade no mercado imobiliário" },
  { icon: TrendingDown, text: "Acesso a taxas de juros mais competitivas" },
];

const BenefitsSection = () => (
  <section className="py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
          O que sua empresa ganha com a aprovação no GERIC
        </h2>
        <p className="mb-10 text-muted-foreground">A transformação que a aprovação traz para o seu negócio.</p>
      </motion.div>
      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        {benefits.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-4 rounded-xl bg-card p-5 shadow-card"
          >
            <b.icon className="h-5 w-5 shrink-0 text-success" />
            <p className="text-sm font-medium">{b.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
