import { useState, useMemo, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import SummaryStats from './components/SummaryStats';
import FilterPanel from './components/FilterPanel';
import CardGrid from './components/CardGrid';
import CardModal from './components/CardModal';
import MissingView from './components/MissingView';
import DuplicatesView from './components/DuplicatesView';
import ImportView from './components/ImportView';
import { loadCards, saveCards } from './utils/storage';
import { exportCSV } from './utils/csvExporter';
import { INITIAL_CARDS } from './data/initialCards';

const EMPTY_FILTERS = {
  search: '', country: '', category: '', status: '', numberFrom: '', numberTo: '',
};

export default function App() {
  const [cards, setCards] = useState(() => loadCards() ?? INITIAL_CARDS);
  const [view, setView] = useState('dashboard');
  const [selectedCard, setSelectedCard] = useState(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  useEffect(() => { saveCards(cards); }, [cards]);

  const stats = useMemo(() => {
    const total = cards.length;
    const have = cards.filter((c) => c.quantity > 0).length;
    const missing = cards.filter((c) => c.quantity === 0).length;
    const duplicates = cards.filter((c) => c.quantity > 1).length;
    const percentage = total > 0 ? Math.round((have / total) * 100) : 0;
    return { total, have, missing, duplicates, percentage };
  }, [cards]);

  const countries = useMemo(
    () => [...new Set(cards.map((c) => c.country))].sort(),
    [cards]
  );

  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !card.name.toLowerCase().includes(q) &&
          !card.country.toLowerCase().includes(q) &&
          !String(card.number).includes(q)
        ) return false;
      }
      if (filters.country && card.country !== filters.country) return false;
      if (filters.category && card.category !== filters.category) return false;
      if (filters.status === 'tengo'    && card.quantity !== 1)  return false;
      if (filters.status === 'falta'    && card.quantity !== 0)  return false;
      if (filters.status === 'repetida' && card.quantity <= 1)   return false;
      if (filters.numberFrom && card.number < parseInt(filters.numberFrom)) return false;
      if (filters.numberTo   && card.number > parseInt(filters.numberTo))   return false;
      return true;
    });
  }, [cards, filters]);

  const updateCard = useCallback((id, quantity) => {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, quantity: Math.max(0, quantity) } : c))
    );
  }, []);

  const handleImport = useCallback((newCards, mode) => {
    if (mode === 'replace') {
      setCards(newCards);
    } else {
      const qtyMap = {};
      cards.forEach((c) => { qtyMap[c.number] = c.quantity; });
      setCards(newCards.map((c) => ({ ...c, quantity: qtyMap[c.number] ?? 0 })));
    }
    setView('dashboard');
  }, [cards]);

  const handleReset = useCallback(() => {
    if (window.confirm('¿Resetear todo el inventario a 0? Esto no se puede deshacer.')) {
      setCards((prev) => prev.map((c) => ({ ...c, quantity: 0 })));
    }
  }, []);

  const handleCardClick = useCallback((card) => setSelectedCard(card), []);
  const handleModalClose = useCallback(() => setSelectedCard(null), []);
  const handleModalUpdate = useCallback(
    (qty) => {
      if (selectedCard) updateCard(selectedCard.id, qty);
      setSelectedCard(null);
    },
    [selectedCard, updateCard]
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      <Navbar view={view} setView={setView} stats={stats} onReset={handleReset} />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
        {view === 'dashboard' && (
          <>
            <SummaryStats stats={stats} />
            <FilterPanel filters={filters} setFilters={setFilters} countries={countries} />
            <div className="flex justify-end mb-2">
              <button
                onClick={() => exportCSV(filteredCards, 'panini-completo.csv')}
                className="btn-ghost text-xs"
              >
                ⬇️ Exportar vista actual
              </button>
            </div>
            <CardGrid cards={filteredCards} onCardClick={handleCardClick} />
          </>
        )}

        {view === 'missing' && (
          <MissingView
            cards={cards.filter((c) => c.quantity === 0)}
            onCardClick={handleCardClick}
          />
        )}

        {view === 'duplicates' && (
          <DuplicatesView
            cards={cards.filter((c) => c.quantity > 1)}
            onCardClick={handleCardClick}
          />
        )}

        {view === 'import' && (
          <ImportView onImport={handleImport} cardCount={cards.length} />
        )}
      </main>

      <BottomNav view={view} setView={setView} stats={stats} />

      {selectedCard && (
        <CardModal
          card={selectedCard}
          onClose={handleModalClose}
          onUpdate={handleModalUpdate}
        />
      )}
    </div>
  );
}
