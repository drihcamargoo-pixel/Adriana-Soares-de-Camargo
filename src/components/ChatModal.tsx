import React, { useState } from 'react';
import { 
  X, Send, Paperclip, CheckCircle2, ShieldCheck, 
  DollarSign, Sparkles, Image, Clock, Check
} from 'lucide-react';
import { ChatSession, UserRole, QuoteProposal } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: ChatSession | null;
  currentUserRole: UserRole;
  onSendMessage: (sessionId: string, text: string, proposal?: QuoteProposal) => void;
  onAcceptProposal: (proposal: QuoteProposal) => void;
  onOpenPayment: (amount: number, serviceTitle: string) => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  session,
  currentUserRole,
  onSendMessage,
  onAcceptProposal,
  onOpenPayment,
}) => {
  if (!isOpen || !session) return null;

  const [messageText, setMessageText] = useState('');
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [proposalAmount, setProposalAmount] = useState<number>(450);
  const [proposalNotes, setProposalNotes] = useState<string>('');

  const otherPersonName = currentUserRole === 'provider' ? session.clientName : session.providerName;
  const otherPersonAvatar = currentUserRole === 'provider' ? session.clientAvatar : session.providerAvatar;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    onSendMessage(session.id, messageText);
    setMessageText('');
  };

  const handleSendCustomProposal = (e: React.FormEvent) => {
    e.preventDefault();
    const newProp: QuoteProposal = {
      id: `prop-${Date.now()}`,
      providerId: session.providerId,
      providerName: session.providerName,
      providerAvatar: session.providerAvatar,
      amount: proposalAmount,
      estimatedDays: 1,
      notes: proposalNotes || 'Proposta personalizada de atendimento.',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'pending',
    };

    onSendMessage(session.id, `Enviei uma proposta de orçamento no valor de R$ ${proposalAmount},00.`, newProp);
    setShowProposalForm(false);
    setProposalNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden my-auto h-[600px] flex flex-col relative border border-slate-100">
        
        {/* Chat Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={otherPersonAvatar}
                alt={otherPersonName}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-white">{otherPersonName}</h3>
                <ShieldCheck className="w-4 h-4 text-[#8553FF]" />
              </div>
              <p className="text-[11px] text-slate-300">
                {currentUserRole === 'provider' ? 'Cliente' : 'Prestador de Serviço Verificado'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentUserRole === 'provider' && (
              <button
                onClick={() => setShowProposalForm(!showProposalForm)}
                className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 transition-all"
              >
                <DollarSign className="w-3.5 h-3.5" />
                <span>Enviar Proposta</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Custom Proposal Creation Form Toggle for Provider */}
        {showProposalForm && currentUserRole === 'provider' && (
          <form onSubmit={handleSendCustomProposal} className="p-4 bg-[#F3EFFF] border-b border-[#6C3BFF]/20 space-y-3 shrink-0 animate-in slide-in-from-top duration-200">
            <div className="flex justify-between items-center text-xs font-bold text-[#6C3BFF]">
              <span>Criar Proposta de Orçamento</span>
              <button type="button" onClick={() => setShowProposalForm(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700">Valor Total (R$)</label>
                <input
                  type="number"
                  value={proposalAmount}
                  onChange={(e) => setProposalAmount(Number(e.target.value))}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700">Observações de Execução</label>
                <input
                  type="text"
                  placeholder="Incluso peças, transporte..."
                  value={proposalNotes}
                  onChange={(e) => setProposalNotes(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#6C3BFF] text-white text-xs font-bold py-2 rounded-xl"
            >
              Enviar Proposta de R$ {proposalAmount},00
            </button>
          </form>
        )}

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50">
          <div className="text-center my-2">
            <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Mensagens Protegidas pelo Conecta Serviços
            </span>
          </div>

          {session.messages.map((msg) => {
            const isMe = (currentUserRole === 'client' && msg.senderRole === 'client') ||
                         (currentUserRole === 'provider' && msg.senderRole === 'provider');

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-3.5 rounded-2xl text-xs space-y-2 shadow-2xs ${
                    isMe
                      ? 'bg-[#6C3BFF] text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-none'
                  }`}
                >
                  <div className="font-semibold">{msg.text}</div>

                  {/* Proposal Embed Card inside message */}
                  {msg.isProposal && msg.proposalData && (
                    <div className="mt-2 p-3 bg-white/90 text-slate-900 rounded-xl border border-slate-200 shadow-xs space-y-2 text-xs">
                      <div className="flex items-center justify-between text-[#6C3BFF] font-bold">
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" /> Proposta de Orçamento
                        </span>
                        <span className="text-base font-extrabold text-slate-900">
                          R$ {msg.proposalData.amount},00
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 font-medium">
                        {msg.proposalData.notes}
                      </p>

                      {/* Client Action Button on Proposal */}
                      {currentUserRole === 'client' && (
                        <div className="pt-2 flex gap-2">
                          <button
                            onClick={() => {
                              onAcceptProposal(msg.proposalData!);
                              onOpenPayment(msg.proposalData!.amount, 'Serviço Agendado');
                            }}
                            className="w-full bg-[#6C3BFF] hover:bg-[#582AD8] text-white py-2 rounded-lg font-bold flex items-center justify-center gap-1 shadow-xs"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Aceitar e Pagar (R$ {msg.proposalData.amount},00)</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div className={`text-[9px] text-right ${isMe ? 'text-white/70' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
          <input
            type="text"
            placeholder="Digite sua mensagem ou tire dúvidas..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            className="flex-1 bg-slate-100 border border-slate-200 rounded-full px-4 py-2.5 text-xs text-slate-800 focus:outline-hidden focus:border-[#6C3BFF] focus:bg-white"
          />
          <button
            type="submit"
            disabled={!messageText.trim()}
            className="bg-[#6C3BFF] hover:bg-[#582AD8] disabled:opacity-50 text-white p-2.5 rounded-full transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
