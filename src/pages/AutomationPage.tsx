import { useMemo } from "react";
import { SectionCard } from "../components/SectionCard";

export function AutomationPage() {
  const apiBase = useMemo(() => {
    const configured = import.meta.env.VITE_API_URL as string | undefined;
    return configured || `${window.location.origin}/api`;
  }, []);

  return (
    <div className="stack gap-16">
      <SectionCard title="Acesso por API" subtitle="Use em outros sistemas da sua empresa">
        <div className="support-copy">
          <p>
            Este e o endereco base para integrar o StockZap com outros sistemas. Use o mesmo e-mail e senha do painel
            para autenticar e gerar um token.
          </p>
          <div className="code-block">
            <strong>Link da API</strong>
            <code>{apiBase}</code>
          </div>
          <div className="code-block">
            <strong>Login da API</strong>
            <code>POST {apiBase}/auth/login</code>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Suporte para integracao" subtitle="Quando precisar conectar ERP, planilha ou sistema externo">
        <div className="support-copy">
          <p>
            Abra um chamado na tela Suporte informando qual sistema deseja conectar. Nossa equipe retorna com as rotas
            recomendadas e o formato dos dados.
          </p>
        </div>
      </SectionCard>
    </div>
  );
}
