import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const FinalCTASection = () => {
  const [form, setForm] = useState({ nome: "", empresa: "", whatsapp: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá! Sou ${form.nome} da ${form.empresa}. Gostaria de solicitar uma análise para aprovação no GERIC.`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="cta-final" className="bg-primary py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="mb-4 font-display text-2xl font-extrabold text-primary-foreground md:text-4xl">
            Não perca mais tempo e dinheiro com obras paradas
          </h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Fale com um especialista agora e descubra como aprovar seu GERIC.
          </p>
          <form onSubmit={handleSubmit} className="mx-auto max-w-sm space-y-4 rounded-2xl bg-background p-6 shadow-elevated text-left">
            <div>
              <Label htmlFor="nome">Nome</Label>
              <Input
                id="nome"
                placeholder="Seu nome"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="empresa">Empresa</Label>
              <Input
                id="empresa"
                placeholder="Nome da construtora"
                value={form.empresa}
                onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input
                id="whatsapp"
                placeholder="(11) 99999-9999"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                required
              />
            </div>
            <Button variant="cta" size="xl" type="submit" className="w-full">
              👉 Quero aprovar meu GERIC <ArrowRight className="ml-1" />
            </Button>
          </form>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-primary-foreground/60">
            <Phone className="h-4 w-4" />
            <span>Atendimento via WhatsApp</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
