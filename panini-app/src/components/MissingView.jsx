import { useState, useMemo } from 'react';
import { COUNTRY_FLAGS } from '../data/initialCards';
import { exportCSV } from '../utils/csvExporter';

export default function MissingView({ cards, onCardClick }) {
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

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">❌ Tarjetas Faltantes</h1>
          <p className="text-sm text-gray-500">{cards.length} estampa{cards.length !== 1 ? 's' : ''} por conseguir</p>
        </div>
        <button
          onClick={() => exportCSV(cards, 'panini-faltantes.csv')}
          className="btn-primary"
          disabled={cards.length === 0}
        >
          ⬇️ Exportar CSV
        </button>
      </div>

      <input
        type="text"
        placeholder="Buscar en faltantes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">🎉</div>
          <p className="font-medium">{cards.length === 0 ? '¡Álbum completo!' : 'Sin resultados'}</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-red-50 border-b border-red-100">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-semibold text-red-700 w-12">#</th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-red-700">País</th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-red-700">Nombre</th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-red-700 hidden sm:table-cell">Categoría</th>
                <th className="px-3 py-2 w-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((card) => (
                <tr key={card.id} className="hover:bg-red-50 transition-colors">
                  <td className="px-3 py-2 font-mono text-gray-500 text-xs">{card.number}</td>
                  <td className="px-3 py-2 text-gray-700">
                    <span className="mr-1">{COUNTRY_FLAGS[card.country] ?? '🌍'}</span>
                    <span className="hidden sm:inline">{card.country}</span>
                  </td>
                  <td className="px-3 py-2 font-medium text-gray-800">{card.name}</td>
                  <td className="px-3 py-2 text-gray-500 hidden sm:table-cell capitalize">{card.category}</td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => onCardClick(card)}
                      className="text-xs bg-green-600 text-white px-2 py-1 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      ✅ Tengo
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
