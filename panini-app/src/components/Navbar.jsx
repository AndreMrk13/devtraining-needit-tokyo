const NAV_ITEMS = [
  { id: 'dashboard',  label: 'Catálogo',  icon: '📋' },
  { id: 'missing',    label: 'Faltantes', icon: '❌' },
  { id: 'duplicates', label: 'Repetidas', icon: '🔁' },
  { id: 'import',     label: 'Importar',  icon: '📥' },
];

export default function Navbar({ view, setView, stats, onReset }) {
  return (
    <header className="bg-brand-blue text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-2xl">⚽</span>
          <div className="leading-tight">
            <div className="font-bold text-sm sm:text-base">Panini WC 2026</div>
            <div className="text-xs text-blue-200 hidden sm:block">Inventario de álbum</div>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                view === item.id
                  ? 'bg-white text-brand-blue'
                  : 'text-blue-100 hover:bg-blue-800'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        {/* Stats pill */}
        <div className="flex items-center gap-2 text-xs shrink-0">
          <span className="bg-blue-800 rounded-full px-2 py-0.5 font-mono">
            {stats.percentage}%
          </span>
          <span className="text-blue-200 hidden sm:inline">
            {stats.have}/{stats.total}
          </span>
          <button
            onClick={onReset}
            title="Resetear inventario"
            className="ml-1 p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-blue-800 transition-colors text-base"
          >
            🗑️
          </button>
        </div>
      </div>
    </header>
  );
}
