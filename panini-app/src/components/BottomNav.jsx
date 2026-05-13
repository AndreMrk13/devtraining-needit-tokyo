const NAV = [
  { id: 'dashboard',  label: 'Catálogo',  icon: '📋' },
  { id: 'missing',    label: 'Faltantes', icon: '❌' },
  { id: 'duplicates', label: 'Repetidas', icon: '🔁' },
  { id: 'import',     label: 'Importar',  icon: '📥' },
];

export default function BottomNav({ view, setView, stats }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-inset-bottom">
      <div className="flex">
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex-1 flex flex-col items-center py-2 px-1 text-xs transition-colors ${
              view === item.id
                ? 'text-blue-700 font-semibold'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-lg leading-none mb-0.5">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'missing' && stats.missing > 0 && (
              <span className="absolute top-1 bg-red-500 text-white rounded-full text-[9px] px-1 leading-3 min-w-[14px] text-center">
                {stats.missing > 99 ? '99+' : stats.missing}
              </span>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
