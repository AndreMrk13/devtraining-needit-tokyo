const Stat = ({ label, value, sub, color }) => (
  <div className={`rounded-xl p-4 shadow-sm border ${color} flex flex-col gap-1`}>
    <span className="text-2xl font-bold leading-none">{value}</span>
    <span className="text-xs font-medium opacity-75">{label}</span>
    {sub && <span className="text-[11px] opacity-60">{sub}</span>}
  </div>
);

export default function SummaryStats({ stats }) {
  const { total, have, missing, duplicates, percentage } = stats;

  return (
    <section className="mb-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <Stat label="Total álbum"  value={total}      color="bg-blue-50  border-blue-200 text-blue-900"  />
        <Stat label="Las tengo"    value={have}       color="bg-green-50 border-green-200 text-green-900" />
        <Stat label="Me faltan"    value={missing}    color="bg-red-50   border-red-200   text-red-900"   />
        <Stat label="Repetidas"    value={duplicates} color="bg-amber-50 border-amber-200 text-amber-900" />
        <Stat
          label="Progreso"
          value={`${percentage}%`}
          sub={`${have} de ${total} estampas`}
          color="bg-purple-50 border-purple-200 text-purple-900 col-span-2 sm:col-span-1"
        />
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1 text-right">{percentage}% completado</p>
    </section>
  );
}
