import { CATEGORIES, COUNTRY_FLAGS } from '../data/initialCards';

const STATUS_OPTIONS = [
  { value: '',         label: 'Todos los estados' },
  { value: 'tengo',    label: '✅ La tengo' },
  { value: 'falta',    label: '❌ Me falta' },
  { value: 'repetida', label: '🔁 Repetida' },
];

export default function FilterPanel({ filters, setFilters, countries }) {
  const set = (key, val) => setFilters((f) => ({ ...f, [key]: val }));
  const clear = () =>
    setFilters({ search: '', country: '', category: '', status: '', numberFrom: '', numberTo: '' });

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-700">🔍 Filtros</h2>
        {hasFilters && (
          <button onClick={clear} className="text-xs text-blue-600 hover:underline">
            Limpiar filtros
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Search */}
        <div className="sm:col-span-2 lg:col-span-1">
          <input
            type="text"
            placeholder="Buscar jugador, país o número..."
            value={filters.search}
            onChange={(e) => set('search', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Country */}
        <select
          value={filters.country}
          onChange={(e) => set('country', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todos los países</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {COUNTRY_FLAGS[c] ?? '🌍'} {c}
            </option>
          ))}
        </select>

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => set('category', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todas las categorías</option>
          {Object.entries(CATEGORIES).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>

        {/* Status */}
        <select
          value={filters.status}
          onChange={(e) => set('status', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Number range */}
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="# Desde"
            min={1}
            value={filters.numberFrom}
            onChange={(e) => set('numberFrom', e.target.value)}
            className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="# Hasta"
            min={1}
            value={filters.numberTo}
            onChange={(e) => set('numberTo', e.target.value)}
            className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
