import { useState, useRef } from 'react';
import { parseCSV } from '../utils/csvParser';

const SAMPLE_CSV = `numero,pais,nombre,categoria
1,Oficial,Portada Album WC 2026,portada
2,Oficial,Mascota Pique,especial
11,Argentina,Escudo,escudo
12,Argentina,Lionel Messi,jugador
23,Brasil,Escudo,escudo
24,Brasil,Vinicius Jr.,jugador
35,Francia,Escudo,escudo
36,Francia,Kylian Mbappe,jugador`;

const downloadSample = () => {
  const blob = new Blob([SAMPLE_CSV], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'plantilla_panini.csv';
  a.click();
  URL.revokeObjectURL(url);
};

export default function ImportView({ onImport, cardCount }) {
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [filename, setFilename] = useState('');
  const [mode, setMode] = useState('merge');
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    setError('');
    setFilename(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = parseCSV(e.target.result);
        setPreview(parsed);
      } catch (err) {
        setError(err.message);
        setPreview(null);
      }
    };
    reader.readAsText(file, 'UTF-8');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.name.endsWith('.csv')) handleFile(file);
    else setError('Solo se aceptan archivos .csv');
  };

  const confirmImport = () => {
    if (!preview) return;
    onImport(preview, mode);
    setPreview(null);
    setFilename('');
    inputRef.current.value = '';
  };

  return (
    <section className="max-w-2xl mx-auto">
      <h1 className="text-xl font-bold text-gray-800 mb-1">📥 Importar Tarjetas</h1>
      <p className="text-sm text-gray-500 mb-6">
        Carga el catálogo completo del álbum desde un archivo CSV.
      </p>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-5 text-sm text-blue-800">
        <p className="font-semibold mb-2">📋 Formato requerido del CSV:</p>
        <code className="block bg-white rounded p-2 text-xs text-gray-700 font-mono">
          numero,pais,nombre,categoria
        </code>
        <p className="mt-2 text-xs">
          Categorías válidas: <strong>jugador, escudo, estadio, especial, leyenda, portada</strong>
        </p>
        <button onClick={downloadSample} className="mt-2 text-blue-700 hover:underline text-xs font-medium">
          ⬇️ Descargar plantilla de ejemplo
        </button>
      </div>

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current.click()}
        className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors mb-4"
      >
        <div className="text-4xl mb-2">📂</div>
        <p className="text-gray-600 font-medium">
          {filename ? `📄 ${filename}` : 'Arrastra un CSV aquí o haz clic para seleccionar'}
        </p>
        <p className="text-xs text-gray-400 mt-1">Solo archivos .csv</p>
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-300 text-red-700 rounded-lg p-3 text-sm mb-4">
          ❌ {error}
        </div>
      )}

      {/* Preview */}
      {preview && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 mb-4">
          <p className="font-semibold text-gray-700 mb-3">
            ✅ Vista previa: <span className="text-blue-700">{preview.length} tarjetas detectadas</span>
          </p>

          {/* Merge mode selector */}
          <div className="mb-4 text-sm">
            <p className="text-gray-600 font-medium mb-2">¿Cómo importar?</p>
            <label className="flex items-start gap-2 mb-2 cursor-pointer">
              <input type="radio" value="merge" checked={mode === 'merge'} onChange={() => setMode('merge')} className="mt-0.5" />
              <span><strong>Fusionar</strong> – conserva tus cantidades existentes (recomendado)</span>
            </label>
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="radio" value="replace" checked={mode === 'replace'} onChange={() => setMode('replace')} className="mt-0.5" />
              <span><strong>Reemplazar todo</strong> – borra el inventario actual y carga solo las nuevas tarjetas</span>
            </label>
          </div>

          {/* Preview table */}
          <div className="overflow-auto max-h-48 rounded-lg border border-gray-100">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-2 py-1 text-left">#</th>
                  <th className="px-2 py-1 text-left">País</th>
                  <th className="px-2 py-1 text-left">Nombre</th>
                  <th className="px-2 py-1 text-left">Categoría</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {preview.slice(0, 10).map((c) => (
                  <tr key={c.id}>
                    <td className="px-2 py-1 font-mono text-gray-500">{c.number}</td>
                    <td className="px-2 py-1">{c.country}</td>
                    <td className="px-2 py-1">{c.name}</td>
                    <td className="px-2 py-1 capitalize">{c.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {preview.length > 10 && (
            <p className="text-xs text-gray-400 mt-1">… y {preview.length - 10} más</p>
          )}

          <div className="flex gap-3 mt-4">
            <button onClick={() => { setPreview(null); setFilename(''); }} className="btn-ghost flex-1 justify-center">
              Cancelar
            </button>
            <button onClick={confirmImport} className="btn-primary flex-1 justify-center">
              ✅ Confirmar importación
            </button>
          </div>
        </div>
      )}

      {/* Current state info */}
      <div className="text-xs text-gray-400 text-center">
        Actualmente tienes <strong className="text-gray-600">{cardCount}</strong> tarjetas en el catálogo.
      </div>
    </section>
  );
}
