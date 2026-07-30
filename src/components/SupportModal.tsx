import React, { useState } from 'react';
import { X, MessageSquare, Phone, HelpCircle, Send, Sparkles, ShieldCheck } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [aiMessage, setAiMessage] = useState('');
  const [chatLog, setChatLog] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: 'Olá! Sou o assistente virtual do Conecta Serviços. Como posso te ajudar com seu projeto ou contratação hoje?' }
  ]);

  const handleSendAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiMessage.trim()) return;

    const userText = aiMessage;
    setChatLog(prev => [...prev, { sender: 'user', text: userText }]);
    setAiMessage('');

    setTimeout(() => {
      let botResponse = 'Entendido! Para esse tipo de serviço, recomendo solicitar um orçamento grátis na nossa aba Explorar. Todos os profissionais possuem selo de verificação e garantia de pagamento seguro!';
      if (userText.toLowerCase().includes('pagamento') || userText.toLowerCase().includes('pix')) {
        botResponse = 'Seu pagamento fica seguro na plataforma até você confirmar que a obra foi concluída com sucesso!';
      } else if (userText.toLowerCase().includes('urgente') || userText.toLowerCase().includes('emergencia')) {
        botResponse = 'Para atendimento imediato 24h, filtre os profissionais pelo selo "Atendimento 24h" ou solicite orçamento emergencial!';
      }
      setChatLog(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden my-auto relative border border-slate-100 flex flex-col h-[520px]">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8553FF]" />
            <h3 className="font-bold text-sm">Suporte Online & WhatsApp</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Support Options */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-around text-xs">
          <a
            href="https://wa.me/5511988776655?text=Olá,%20preciso%20de%20ajuda%20no%20Conecta%20Serviços!"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Falar no WhatsApp</span>
          </a>
          <span className="text-slate-400">ou converse com a IA abaixo</span>
        </div>

        {/* AI Support Chat */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-slate-50/50">
          {chatLog.map((m, idx) => (
            <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  m.sender === 'user' ? 'bg-[#6C3BFF] text-white rounded-tr-none' : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-2xs'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendAi} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            placeholder="Tire suas dúvidas com o assistente..."
            value={aiMessage}
            onChange={(e) => setAiMessage(e.target.value)}
            className="flex-1 bg-slate-100 border border-slate-200 rounded-full px-4 py-2 text-xs focus:bg-white focus:outline-hidden"
          />
          <button
            type="submit"
            className="bg-[#6C3BFF] text-white p-2 rounded-full"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
