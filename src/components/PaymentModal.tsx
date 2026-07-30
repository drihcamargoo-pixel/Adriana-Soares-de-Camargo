import React, { useState } from 'react';
import { 
  X, QrCode, CreditCard, ShieldCheck, Check, 
  Sparkles, Tag, Lock, ArrowRight
} from 'lucide-react';
import { Coupon } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  serviceTitle: string;
  coupons: Coupon[];
  onPaymentSuccess: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  amount,
  serviceTitle,
  coupons,
  onPaymentSuccess,
}) => {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);

  // Calculate discounts
  const discountAmount = appliedCoupon 
    ? Math.min((amount * appliedCoupon.discountPercentage) / 100, appliedCoupon.maxDiscount)
    : 0;
  const finalAmount = Math.max(0, amount - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const found = coupons.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (found) {
      setAppliedCoupon(found);
    } else {
      alert('Cupom inválido ou expirado! Tente CONECTA10');
    }
  };

  const handleConfirmPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaid(true);
      setTimeout(() => {
        onPaymentSuccess();
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden my-auto relative border border-slate-100">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#6C3BFF] flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold">Pagamento Seguro Conecta</h2>
              <p className="text-[11px] text-slate-300">Garantia de reembolso até a conclusão do serviço</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 bg-white/10 text-white rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {paid ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Pagamento Confirmado!</h3>
            <p className="text-xs text-slate-600">
              O valor de R$ {finalAmount.toFixed(2)} está seguro com o Conecta Serviços e só será liberado ao profissional após você aprovar a entrega!
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            
            {/* Service Summary */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
              <div className="text-xs text-slate-500 font-semibold uppercase">Resumo do Serviço</div>
              <div className="text-sm font-bold text-slate-900">{serviceTitle}</div>
              
              <div className="border-t border-slate-200 pt-2 space-y-1 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span>R$ {amount.toFixed(2)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Desconto ({appliedCoupon.code}):</span>
                    <span>- R$ {discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1 border-t border-slate-200">
                  <span>Total Final:</span>
                  <span className="text-[#6C3BFF]">R$ {finalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Apply Coupon Form */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cupom (Ex: CONECTA10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs uppercase font-bold text-slate-800"
                />
              </div>
              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors"
              >
                Aplicar
              </button>
            </form>

            {/* Payment Method Tabs */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Método de Pagamento
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                    paymentMethod === 'pix'
                      ? 'bg-[#F3EFFF] border-[#6C3BFF] text-[#6C3BFF] shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>PIX (Aprovação Instântanea)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-[#F3EFFF] border-[#6C3BFF] text-[#6C3BFF] shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão de Crédito</span>
                </button>
              </div>
            </div>

            {/* Method Content */}
            {paymentMethod === 'pix' ? (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-3">
                <div className="w-32 h-32 bg-white border border-slate-300 rounded-xl p-2 mx-auto flex items-center justify-center shadow-2xs">
                  <QrCode className="w-24 h-24 text-slate-800" />
                </div>
                <p className="text-[11px] text-slate-600">
                  Escaneie o QR Code no seu aplicativo do banco ou copie a chave PIX abaixo
                </p>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText('00020126580014br.gov.bcb.pix0136conecta-servicos-pix-key-sample');
                    setCopiedPix(true);
                    setTimeout(() => setCopiedPix(false), 2000);
                  }}
                  className="bg-white border border-slate-300 text-slate-800 text-xs font-bold px-4 py-2 rounded-xl transition-all hover:bg-slate-100"
                >
                  {copiedPix ? '✓ Chave Copiada!' : 'Copiar Chave PIX'}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Número do Cartão: 0000 0000 0000 0000"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-medium"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Validade: MM/AA"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-medium"
                  />
                  <input
                    type="text"
                    placeholder="CVV: 123"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-medium"
                  />
                </div>
              </div>
            )}

            {/* Action */}
            <button
              onClick={handleConfirmPayment}
              disabled={processing}
              className="w-full bg-[#6C3BFF] hover:bg-[#582AD8] text-white py-3 rounded-2xl font-bold text-xs shadow-md shadow-[#6C3BFF]/25 flex items-center justify-center gap-2 transition-all hover:scale-101"
            >
              {processing ? (
                <span>Confirmando Transação...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Pagar R$ {finalAmount.toFixed(2)} com Segurança</span>
                </>
              )}
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
