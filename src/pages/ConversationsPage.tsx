import { FormEvent, useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { ConversationDetails, ConversationListItem } from "../types";
import { SectionCard } from "../components/SectionCard";

const SCENARIOS = [
  "Chegou 3 caixas de arroz tio joao 5kg, 50 pacotes de feijao preto 1kg e 24 garrafas de oleo soja 900ml",
  "Quanto de oleo soja eu tenho e quais produtos estão com estoque baixo?",
  "Saiu 5 arroz tio joao e 3 oleo soja pra venda",
  "Quero ver alertas e gerar pedido"
];

export function ConversationsPage() {
  const [conversations, setConversations] = useState<ConversationListItem[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [selectedConversation, setSelectedConversation] = useState<ConversationDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [contactName, setContactName] = useState("Rodrigo");
  const [phone, setPhone] = useState("5511999999999");

  async function load() {
    const data = await apiRequest<ConversationListItem[]>("/conversations");
    setConversations(data);
    const firstId = selectedId || data[0]?.id || "";
    setSelectedId(firstId);
    if (firstId) {
      const details = await apiRequest<ConversationDetails>(`/conversations/${firstId}`);
      setSelectedConversation(details);
      setPhone(details.phone);
      setContactName(details.contactName ?? "Rodrigo");
    }
  }

  useEffect(() => {
    load().catch((reason: Error) => setError(reason.message));
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    apiRequest<ConversationDetails>(`/conversations/${selectedId}`)
      .then(setSelectedConversation)
      .catch((reason: Error) => setError(reason.message));
  }, [selectedId]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    await apiRequest("/conversations/simulate", {
      method: "POST",
      body: JSON.stringify({
        phone,
        contactName,
        text
      })
    });

    setText("");
    await load();
  }

  return (
    <section className="content-grid content-grid--wide">
      <SectionCard title="Conversas" subtitle="Lista de contatos sincronizados">
        {error ? <div className="error-box">{error}</div> : null}
        <div className="conversation-list">
          {conversations.map((conversation) => (
            <button
              key={conversation.id}
              className={`conversation-list__item ${selectedId === conversation.id ? "active" : ""}`}
              onClick={() => setSelectedId(conversation.id)}
            >
              <strong>{conversation.contactName ?? conversation.phone}</strong>
              <span>{conversation.lastMessage}</span>
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Simulador WhatsApp" subtitle="Perfeito para testar local antes de ligar o n8n">
        <div className="whatsapp-shell">
          <div className="whatsapp-header">
            <div className="whatsapp-avatar">SZ</div>
            <div>
              <strong>StockZap Bot</strong>
              <span>online agora</span>
            </div>
          </div>

          <div className="conversation-bubbles">
            {selectedConversation?.messages.map((message) => (
              <div
                key={message.id}
                className={`bubble ${message.author === "USER" ? "bubble--user" : "bubble--bot"}`}
              >
                <p>{message.text}</p>
                <small>{new Date(message.createdAt).toLocaleTimeString("pt-BR")}</small>
              </div>
            ))}
          </div>

          <div className="scenario-row">
            {SCENARIOS.map((scenario) => (
              <button key={scenario} className="chip" onClick={() => setText(scenario)}>
                {scenario}
              </button>
            ))}
          </div>

          <form className="simulator-form" onSubmit={handleSubmit}>
            <input value={contactName} onChange={(event) => setContactName(event.target.value)} />
            <input value={phone} onChange={(event) => setPhone(event.target.value)} />
            <textarea
              rows={3}
              placeholder="Digite como se estivesse no WhatsApp..."
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <button type="submit" className="primary-button">
              Enviar mensagem
            </button>
          </form>
        </div>
      </SectionCard>
    </section>
  );
}
