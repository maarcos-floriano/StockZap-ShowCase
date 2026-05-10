import { FormEvent, useEffect, useState } from "react";
import { SectionCard } from "../components/SectionCard";
import { apiRequest } from "../services/api";

type Ticket = {
  id: string;
  subject: string;
  message: string;
  priority: string;
  status: string;
  createdAt: string;
};

export function SupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("NORMAL");

  async function loadTickets() {
    setTickets(await apiRequest<Ticket[]>("/support/tickets"));
  }

  useEffect(() => {
    loadTickets();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await apiRequest<Ticket>("/support/tickets", {
      method: "POST",
      body: JSON.stringify({ subject, message, priority })
    });
    setSubject("");
    setMessage("");
    setPriority("NORMAL");
    await loadTickets();
  }

  return (
    <div className="content-grid">
      <SectionCard title="Pedir suporte" subtitle="Abra um chamado com o maximo de contexto para acelerar o atendimento.">
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="form-grid__full">
            Assunto
            <input value={subject} onChange={(event) => setSubject(event.target.value)} required />
          </label>
          <label>
            Prioridade
            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="LOW">Baixa</option>
              <option value="NORMAL">Normal</option>
              <option value="HIGH">Alta</option>
              <option value="URGENT">Urgente</option>
            </select>
          </label>
          <label className="form-grid__full">
            Mensagem
            <textarea rows={6} value={message} onChange={(event) => setMessage(event.target.value)} required />
          </label>
          <button className="primary-button">Abrir chamado</button>
        </form>
      </SectionCard>

      <SectionCard title="Como pedir ajuda" subtitle="Canais e combinados para suporte mensal.">
        <div className="support-copy">
          <p>Use os chamados para erros, duvidas de uso, ajustes de acesso e ajuda com movimentacoes.</p>
          <p>Inclua produto, tela, horario aproximado e o que voce esperava que acontecesse.</p>
          <p>Os chamados ficam registrados aqui e tambem aparecem na tela ADM do StockZap.</p>
        </div>
      </SectionCard>

      <SectionCard title="Meus chamados" subtitle="Historico de solicitacoes desta conta.">
        <div className="stack gap-12">
          {tickets.map((ticket) => (
            <article className="alert-card" key={ticket.id}>
              <div>
                <strong>{ticket.subject}</strong>
                <p>{ticket.message}</p>
                <small>{new Date(ticket.createdAt).toLocaleString("pt-BR")}</small>
              </div>
              <span className="status-pill baixo">{ticket.status}</span>
            </article>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
