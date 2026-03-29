import { motion } from "framer-motion";
import { TrendingUp, Target, Users, Award } from "lucide-react";

const AuthoritySection = () => (
  <section className="py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
          Por que confiar na nossa consultoria?
        </h2>
        <p className="mb-10 text-muted-foreground">
          Somos especialistas com experiência direta nos critérios da Caixa. Nosso método reduz drasticamente o risco de reprovação.
        </p>
      </motion.div>
      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
        {[
          { icon: Users, title: "+150 empresas aprovadas", desc: "Construtoras e incorporadoras de diversos portes em todo o Brasil." },
          { icon: Target, title: "Diagnóstico estratégico prévio", desc: "Identificamos gaps antes de submeter à análise da Caixa." },
          { icon: TrendingUp, title: "Método validado", desc: "Processo estruturado que maximiza as chances de aprovação." },
          { icon: Award, title: "Experiência com a Caixa", desc: "Especialistas que conhecem os critérios e exigências em detalhes." },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex gap-4 rounded-xl bg-card p-6 shadow-card"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <item.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 font-display font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AuthoritySection;
