const parseLine = (line) => {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (const ch of line) {
    if (ch === '"') { inQuotes = !inQuotes; }
    else if (ch === ',' && !inQuotes) { result.push(current.trim()); current = ''; }
    else { current += ch; }
  }
  result.push(current.trim());
  return result;
};

const VALID_CATEGORIES = ['jugador', 'escudo', 'estadio', 'especial', 'leyenda', 'portada'];

export const parseCSV = (text) => {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) throw new Error('El archivo CSV debe tener encabezado y al menos una fila de datos.');

  const headers = parseLine(lines[0]).map((h) => h.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''));
  const idx = {
    numero: headers.findIndex((h) => h === 'numero'),
    pais: headers.findIndex((h) => h === 'pais'),
    nombre: headers.findIndex((h) => h === 'nombre'),
    categoria: headers.findIndex((h) => h === 'categoria'),
  };

  if (idx.numero === -1 || idx.pais === -1 || idx.nombre === -1 || idx.categoria === -1) {
    throw new Error('El CSV debe tener las columnas: numero, pais, nombre, categoria');
  }

  const cards = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const cols = parseLine(lines[i]);
    const num = parseInt(cols[idx.numero]);
    if (isNaN(num)) continue;
    const cat = (cols[idx.categoria] || 'jugador').toLowerCase();
    cards.push({
      id: `card-${num}`,
      number: num,
      country: cols[idx.pais] || '',
      name: cols[idx.nombre] || '',
      category: VALID_CATEGORIES.includes(cat) ? cat : 'jugador',
      quantity: 0,
    });
  }

  if (cards.length === 0) throw new Error('No se encontraron tarjetas válidas en el archivo.');
  return cards;
};
