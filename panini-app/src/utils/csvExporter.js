const quote = (v) => (String(v).includes(',') ? `"${v}"` : String(v));

const HEADER = 'numero,pais,nombre,categoria,cantidad,estado';

const statusLabel = (qty) => (qty === 0 ? 'falta' : qty === 1 ? 'tengo' : 'repetida');

const toRow = (c) =>
  [c.number, quote(c.country), quote(c.name), c.category, c.quantity, statusLabel(c.quantity)].join(',');

export const exportCSV = (cards, filename) => {
  const content = [HEADER, ...cards.map(toRow)].join('\n');
  const blob = new Blob(['﻿' + content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
