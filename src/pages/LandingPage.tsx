import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  DatabaseZap,
  MessageCircle,
  MousePointerClick,
  PackageSearch,
  Workflow
} from "lucide-react";

const proofItems = [
  "Movimentacoes por linguagem natural no WhatsApp",
  "Dashboard operacional para estoque, alertas e historico",
  "Fluxos n8n para qualificar, executar e responder",
  "IA aplicada com tools seguras e contexto por empresa"
];

const capabilities = [
  {
    title: "Controle operacional em tempo real",
    text: "O time registra entradas, saidas, perdas, pedidos e alertas sem depender de planilhas soltas.",
    icon: PackageSearch
  },
  {
    title: "WhatsApp como interface de trabalho",
    text: "O cliente conversa com o agente, consulta saldo e movimenta estoque no canal que ja usa todo dia.",
    icon: MessageCircle
  },
  {
    title: "Workflows inteligentes",
    text: "n8n orquestra WhatsApp, IA, APIs e rotinas recorrentes para reduzir suporte manual.",
    icon: Workflow
  },
  {
    title: "Base pronta para SaaS",
    text: "Multiusuario, planos, limites, billing, admin e isolamento por empresa fazem parte da arquitetura.",
    icon: DatabaseZap
  }
];

const funnelSteps = [
  {
    title: "Captacao",
    text: "Trafego pago, outbound ou landing page captam nome, telefone e e-mail."
  },
  {
    title: "Abordagem no WhatsApp",
    text: "Automacao inicia conversa, entende operacao e coleta sinais de dor."
  },
  {
    title: "Qualificacao",
    text: "IA e workflow separam curiosos de negocios com estoque, equipe e processo real."
  },
  {
    title: "Reuniao consultiva",
    text: "Meeting para entender contexto, mapear objecoes e propor implantacao."
  },
  {
    title: "Contrato",
    text: "Fechamento como prestacao de servico com setup, recorrencia e ticket medio maior."
  }
];

export function LandingPage() {
  const [lead, setLead] = useState({ name: "", phone: "", email: "" });
  const [sent, setSent] = useState(false);

  function submitLead(event: FormEvent) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className="landing-page">
      <section className="sales-hero" style={{ backgroundImage: "url('/stockzap-hero.png')" }}>
        <div className="sales-hero__overlay" />
        <nav className="landing-nav" aria-label="Navegacao principal">
          <a className="landing-brand" href="/">
            <span>SZ</span>
            <strong>StockZap AI</strong>
          </a>
          <div>
            <a href="#produto">Produto</a>
            <a href="#automacoes">Automacoes</a>
            <a href="#demo">Demo</a>
            <a href="/dashboard" className="nav-demo-link">Ver painel</a>
          </div>
        </nav>

        <div className="sales-hero__content">
          <span className="sales-eyebrow">SaaS operacional com WhatsApp, IA e workflows</span>
          <h1>Transforme mensagens de WhatsApp em operacoes de estoque executadas em tempo real.</h1>
          <p>
            StockZap AI conecta painel web, automacoes e agente de IA para empresas que precisam controlar estoque,
            registrar movimentacoes e tomar decisao sem depender de planilhas, suporte ou retrabalho manual.
          </p>
          <div className="hero-actions">
            <a className="primary-button landing-cta" href="#lead">
              Quero vender essa automacao
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button landing-secondary" href="/dashboard">
              Abrir demo do produto
            </a>
          </div>
          <div className="hero-proof">
            {proofItems.map((item) => (
              <span key={item}>
                <CheckCircle2 size={16} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="sales-section problem-section" id="produto">
        <div className="sales-section__intro">
          <span className="sales-eyebrow">Problema</span>
          <h2>Pequenas empresas perdem margem porque a operacao acontece fora do sistema.</h2>
          <p>
            Vendas acontecem no WhatsApp, compras ficam em conversa, reposicoes dependem de memoria e o estoque so
            aparece quando alguem para para atualizar uma planilha.
          </p>
        </div>
        <div className="problem-grid">
          {["Estoque desatualizado", "Pedidos esquecidos", "Alertas manuais", "Historico incompleto"].map((item) => (
            <div className="problem-item" key={item}>
              <strong>{item}</strong>
              <span>Processo lento, pouca rastreabilidade e decisao sem dado confiavel.</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sales-section solution-band">
        <div>
          <span className="sales-eyebrow">Solucao</span>
          <h2>Um sistema operacional leve para negocios que vivem no WhatsApp.</h2>
        </div>
        <div className="capability-grid">
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <article className="capability-card" key={capability.title}>
                <Icon size={22} />
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="sales-section product-snapshot" id="demo">
        <div className="sales-section__intro">
          <span className="sales-eyebrow">Demo</span>
          <h2>Dashboard, automacoes e IA trabalhando na mesma operacao.</h2>
          <p>
            O repositorio publico usa APIs mockadas para mostrar a experiencia do produto sem expor backend real,
            credenciais, prompts privados ou dados de clientes.
          </p>
        </div>
        <div className="snapshot-grid">
          <img src="/stockzap-hero.png" alt="StockZap AI rodando com WhatsApp e dashboard operacional" />
          <div className="snapshot-panel">
            <Bot size={28} />
            <h3>IA aplicada, nao IA decorativa.</h3>
            <p>
              O agente interpreta pedidos, consulta contexto curto, chama tools da API e respeita regras operacionais
              como estoque nao negativo e isolamento por empresa.
            </p>
            <a className="primary-button" href="/dashboard">
              Testar demo navegavel
            </a>
          </div>
        </div>
      </section>

      <section className="sales-section automation-section" id="automacoes">
        <div className="sales-section__intro">
          <span className="sales-eyebrow">Maquina comercial</span>
          <h2>O produto ja nasce pensado para vender como implantacao consultiva.</h2>
          <p>
            A estrategia recomendada combina trafego, WhatsApp, qualificacao automatizada e reuniao para fechar contratos
            com ticket medio mais alto que uma assinatura simples.
          </p>
        </div>
        <div className="funnel-grid">
          {funnelSteps.map((step, index) => (
            <article className="funnel-step" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sales-section lead-section" id="lead">
        <div className="lead-copy">
          <span className="sales-eyebrow">Proxima etapa</span>
          <h2>Capture leads e leve a conversa para o WhatsApp.</h2>
          <p>
            Esta landing pode ser conectada a n8n, CRM, WhatsApp API ou Supabase para iniciar uma cadencia comercial:
            captar, qualificar, agendar meeting e fechar contrato.
          </p>
          <div className="lead-stats">
            <span><strong>5 min</strong> para entender a dor</span>
            <span><strong>1 demo</strong> para mostrar valor</span>
            <span><strong>1 contrato</strong> com setup e recorrencia</span>
          </div>
        </div>
        <form className="lead-form" onSubmit={submitLead}>
          <label>
            Nome
            <input value={lead.name} onChange={(event) => setLead({ ...lead, name: event.target.value })} required />
          </label>
          <label>
            WhatsApp
            <input value={lead.phone} onChange={(event) => setLead({ ...lead, phone: event.target.value })} required />
          </label>
          <label>
            E-mail
            <input type="email" value={lead.email} onChange={(event) => setLead({ ...lead, email: event.target.value })} required />
          </label>
          <button className="primary-button landing-cta">
            Receber previa no WhatsApp
            <MousePointerClick size={18} />
          </button>
          {sent ? (
            <div className="success-box">
              Lead captado na demonstracao. Em producao, este evento pode abrir uma automacao no n8n.
            </div>
          ) : null}
        </form>
      </section>

      <section className="sales-section final-cta">
        <CalendarCheck size={34} />
        <h2>Venda automacao operacional, nao apenas controle de estoque.</h2>
        <p>
          StockZap AI vira uma oferta de melhoria operacional: diagnostico, implantacao, WhatsApp IA, dashboard e
          acompanhamento mensal.
        </p>
        <a className="primary-button landing-cta" href="/dashboard">
          Ver produto por dentro
        </a>
      </section>
    </main>
  );
}
