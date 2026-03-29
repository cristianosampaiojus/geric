const FooterSection = () => (
  <footer className="border-t border-border py-8">
    <div className="container text-center text-sm text-muted-foreground">
      <p className="mb-2 font-display font-bold text-foreground">Consultoria GERIC — Especialistas em Aprovação</p>
      <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
      <p className="mt-2 text-xs">
        Este serviço não possui vínculo com a Caixa Econômica Federal. A consultoria visa maximizar as chances de aprovação, sem garantia de resultado.
      </p>
    </div>
  </footer>
);

export default FooterSection;
