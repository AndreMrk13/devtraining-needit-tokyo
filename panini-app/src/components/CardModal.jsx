import { useState, useEffect } from 'react';
import { CATEGORIES, COUNTRY_FLAGS } from '../data/initialCards';

export default function CardModal({ card, onClose, onUpdate }) {
  const [qty, setQty] = useState(card.quantity);

  useEffect(() => {
    setQty(card.quantity);
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [card, onClose]);

  const apply = (newQty) => {
    const v = Math.max(0, newQty);
    setQty(v);
    onUpdate(v);
  };

  const statusInfo =
    qty === 0
      ? { label: 'Me falta', cls: 'bg-red-100 text-red-800 border-red-300' }
      : qty === 1
      ? { label: 'La tengo', cls: 'bg-green-100 text-green-800 border-green-300' }
      : { label: `Repetida ×${qty}`, cls: 'bg-amber-100 text-amber-800 border-amber-300' };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-brand-blue text-white px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-blue-200">#{card.number} · {CATEGORIES[card.category]}</div>
            <div className="text-xl font-bold leading-tight mt-0.5">
              {COUNTRY_FLAGS[card.country] ?? '🌍'} {card.name}
            </div>
            <div className="text-sm text-blue-200">{card.country}</div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white text-2xl leading-none ml-3">×</button>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Status */}
          <div className={`inline-block border rounded-full px-3 py-1 text-sm font-medium mb-5 ${statusInfo.cls}`}>
            {statusInfo.label}
          </div>

          {/* Quantity control */}
          <div className="flex items-center justify-center gap-4 mb-5">
            <button
              onClick={() => setQty((q) => Math.max(0, q - 1))}
              className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-xl font-bold flex items-center justify-center transition-colors"
            >
              −
            </button>
            <span className="text-4xl font-bold w-12 text-center tabular-nums">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold flex items-center justify-center transition-colors"
            >
              +
            </button>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            <button onClick={() => setQty(0)} className="btn-danger text-xs justify-center py-2">❌ Me falta</button>
            <button onClick={() => setQty(1)} className="btn-success text-xs justify-center py-2">✅ La tengo</button>
            <button onClick={() => setQty((q) => q + 1)} className="btn-amber text-xs justify-center py-2">+1 más</button>
          </div>

          {/* Save / Cancel */}
          <div className="flex gap-3">
            <button onClick={onClose} className="btn-ghost flex-1 justify-center">Cancelar</button>
            <button onClick={() => apply(qty)} className="btn-primary flex-1 justify-center">Guardar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
