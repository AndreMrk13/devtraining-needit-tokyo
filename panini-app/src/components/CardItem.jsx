import { CATEGORIES, COUNTRY_FLAGS } from '../data/initialCards';

const CAT_COLORS = {
  jugador:  'bg-blue-100 text-blue-800',
  escudo:   'bg-purple-100 text-purple-800',
  estadio:  'bg-teal-100 text-teal-800',
  especial: 'bg-pink-100 text-pink-800',
  leyenda:  'bg-yellow-100 text-yellow-800',
  portada:  'bg-orange-100 text-orange-800',
};

export default function CardItem({ card, onClick }) {
  const { number, country, name, category, quantity } = card;

  const statusClass =
    quantity === 0 ? 'card-missing' : quantity === 1 ? 'card-have' : 'card-dup';

  const statusBadge =
    quantity === 0
      ? { label: 'Falta', cls: 'bg-red-500 text-white' }
      : quantity === 1
      ? { label: 'Tengo', cls: 'bg-green-600 text-white' }
      : { label: `×${quantity} Repetida`, cls: 'bg-amber-500 text-white' };

  return (
    <button
      onClick={() => onClick(card)}
      className={`w-full text-left rounded-xl border-2 p-3 shadow-sm hover:shadow-md transition-all active:scale-95 ${statusClass}`}
    >
      <div className="flex items-start justify-between gap-1 mb-2">
        <span className="text-lg font-bold leading-none text-gray-500">#{number}</span>
        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-4 ${statusBadge.cls}`}>
          {statusBadge.label}
        </span>
      </div>

      <div className="text-base mb-0.5">
        {COUNTRY_FLAGS[country] ?? '🌍'}
      </div>
      <p className="font-semibold text-xs leading-tight truncate" title={name}>{name}</p>
      <p className="text-[11px] text-gray-500 truncate">{country}</p>

      <div className="mt-2">
        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${CAT_COLORS[category] ?? 'bg-gray-100 text-gray-700'}`}>
          {CATEGORIES[category] ?? category}
        </span>
      </div>
    </button>
  );
}
