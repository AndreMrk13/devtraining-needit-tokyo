import { useState, useMemo } from 'react';
import { COUNTRY_FLAGS } from '../data/initialCards';
import { exportCSV } from '../utils/csvExporter';

export default function DuplicatesView({ cards, onCardClick }) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search) return cards;
    const q = search.toLowerCase();
    return cards.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        String(c.number).includes(q)
    );
  }, [cards, search]);

  const totalForTrade = cards.reduce((acc, c) => acc + (c.quantity - 1), 0);

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">🔁 Tarjetas Repetidas</h1>
          <p className="text-sm text-gray-500">
            {cards.length} tipo{cards.length !== 1 ? 's' : ''} de repetidas ·{' '}
            <span className="font-medium text-amber-700">{totalForTrade} disponibles para intercambio</span>
          </p>
        </div>
        <button
          onClick={() => exportCSV(cards, 'panini-repetidas.csv')}
          className="btn-amber"
          disabled={cards.length === 0}
        >
          ⬇️ Exportar CSV
        </button>
      </div>

      <input
        type="text"
        placeholder="Buscar en repetidas..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">👍</div>
          <p className="font-medium">{cards.length === 0 ? 'Sin repetidas aún' : 'Sin resultados'}</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-amber-50 border-b border-amber-100">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-semibold text-amber-700 w-12">#</th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-amber-700">País</th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-amber-700">Nombre</th>
                <th className="px-3 py-2 text-center text-xs font-semibold text-amber-700 w-16">Total</th>
                <th className="px-3 py-2 text-center text-xs font-semibold text-amber-700 w-24">Intercambio</th>
                <th className="px-3 py-2 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((card) => (
                <tr key={card.id} className="hover:bg-amber-50 transition-colors">
                  <td className="px-3 py-2 font-mono text-gray-500 text-xs">{card.number}</td>
                  <td className="px-3 py-2 text-gray-700">
                    <span className="mr-1">{COUNTRY_FLAGS[card.country] ?? '🌍'}</span>
                    <span className="hidden sm:inline">{card.country}</span>
                  </td>
                  <td className="px-3 py-2 font-medium text-gray-800">{card.name}</td>
                  <td className="px-3 py-2 text-center">
                    <span className="bg-amber-100 text-amber-800 font-bold rounded-full px-2 py-0.5 text-xs">
                      ×{card.quantity}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-center">
                    <span className="bg-green-100 text-green-800 font-bold rounded-full px-2 py-0.5 text-xs">
                      +{card.quantity - 1}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => onCardClick(card)}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
