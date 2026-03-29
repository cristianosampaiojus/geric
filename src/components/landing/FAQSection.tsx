import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "E se minha empresa já foi reprovada no GERIC?",
    a: "Muitos dos nossos clientes chegam após uma ou mais reprovações. Identificamos exatamente o que causou a negativa e reestruturamos o processo para uma nova submissão com muito mais chances de sucesso.",
  },
  {
    q: "Funciona para empresas pequenas?",
    a: "Sim. Atendemos construtoras e incorporadoras de todos os portes. Nosso método se adapta à realidade de cada empresa, independente do tamanho.",
  },
  {
    q: "Quanto tempo leva o processo de aprovação?",
    a: "Depende da situação da empresa, mas em média nossos clientes conseguem aprovação entre 30 e 60 dias após o início da consultoria. Casos mais complexos podem levar um pouco mais.",
  },
  {
    q: "Vocês garantem a aprovação?",
    a: "A decisão final é da Caixa. O que fazemos é maximizar suas chances com estratégia profissional, diagnóstico preciso e reestruturação completa. Nossa taxa de sucesso é de 95%.",
  },
  {
    q: "Qual o investimento para a consultoria?",
    a: "O valor varia conforme a complexidade do caso. Oferecemos uma análise inicial gratuita para entender sua situação e apresentar a melhor proposta.",
  },
  {
    q: "Atendem em todo o Brasil?",
    a: "Sim, atendemos construtoras e incorporadoras em todo o território nacional, com processo 100% remoto e eficiente.",
  },
];

const FAQSection = () => (
  <section className="py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-3 font-display text-2xl font-bold md:text-4xl">
          Perguntas Frequentes
        </h2>
        <p className="mb-10 text-muted-foreground">Tire suas dúvidas sobre o GERIC e nossa consultoria.</p>
      </motion.div>
      <div className="mx-auto max-w-2xl">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left font-display font-semibold">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQSection;
