import CardItem from './CardItem';

export default function CardGrid({ cards, onCardClick }) {
  if (cards.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-3">🔎</div>
        <p className="font-medium">No se encontraron tarjetas</p>
        <p className="text-sm mt-1">Intenta cambiar los filtros</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs text-gray-500 mb-2">{cards.length} tarjeta{cards.length !== 1 ? 's' : ''}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {cards.map((card) => (
          <CardItem key={card.id} card={card} onClick={onCardClick} />
        ))}
      </div>
    </div>
  );
}
