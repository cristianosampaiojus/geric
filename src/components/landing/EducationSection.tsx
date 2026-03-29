import { motion } from "framer-motion";
import { Info, ShieldCheck, DollarSign } from "lucide-react";

const EducationSection = () => (
  <section className="py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl"
      >
        <div className="mb-10 text-center">
          <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
            O que é o GERIC e por que ele é essencial?
          </h2>
          <p className="text-muted-foreground">
            Entenda como essa análise impacta diretamente o crescimento da sua empresa.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card md:p-10">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Info,
                title: "Análise da Caixa",
                desc: "O GERIC avalia a capacidade financeira, técnica e de gestão da sua construtora para liberar crédito imobiliário.",
              },
              {
                icon: ShieldCheck,
                title: "Requisito obrigatório",
                desc: "Sem aprovação no GERIC, sua empresa não consegue financiar obras nem vender imóveis na planta pela Caixa.",
              },
              {
                icon: DollarSign,
                title: "Acesso a milhões",
                desc: "Empresas aprovadas liberam crédito para construir, vendem na planta e recebem por medições — acelerando o crescimento.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-xl bg-primary/5 p-6 text-center"
        >
          <p className="font-display text-lg font-bold text-primary">
            "Aprovamos empresas com estratégia, não com tentativa e erro"
          </p>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default EducationSection;
