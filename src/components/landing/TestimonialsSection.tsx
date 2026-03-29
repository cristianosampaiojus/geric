import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Roberto M.",
    company: "RCM Construtora",
    text: "Estávamos há 6 meses tentando aprovação no GERIC sem sucesso. Com a consultoria, aprovamos em 45 dias e já liberamos R$ 12 milhões em crédito.",
  },
  {
    name: "Fernanda L.",
    company: "FL Incorporações",
    text: "O diagnóstico prévio identificou problemas que nem sabíamos que existiam. Após os ajustes, a aprovação veio de primeira. Resultado incrível.",
  },
  {
    name: "Eduardo S.",
    company: "Grupo Constru+",
    text: "Tinham nos reprovado 2 vezes. A equipe reestruturou toda a documentação e a estratégia. Aprovamos e já temos 3 empreendimentos financiados.",
  },
];

const TestimonialsSection = () => (
  <section className="section-alt py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
          Resultados reais de quem confiou na nossa consultoria
        </h2>
        <p className="mb-4 text-muted-foreground">Construtoras que destravaram milhões em crédito.</p>
        <p className="mb-10 font-display text-2xl font-bold text-success">+R$ 500 milhões liberados em financiamentos</p>
      </motion.div>
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col rounded-2xl bg-background p-6 shadow-card"
          >
            <Quote className="mb-3 h-6 w-6 text-primary/30" />
            <p className="mb-4 flex-1 text-sm leading-relaxed">{t.text}</p>
            <div className="mb-2 flex items-center gap-1">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="font-display text-sm font-bold">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.company}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
