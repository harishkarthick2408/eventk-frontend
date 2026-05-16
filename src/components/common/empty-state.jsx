const EmptyState = ({ message, icon }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600 shadow-sm">
      <div className="text-4xl">{icon || "\u{1F4C5}"}</div>
      <p className="text-lg font-medium">{message}</p>
    </div>
  );
};

export default EmptyState;
