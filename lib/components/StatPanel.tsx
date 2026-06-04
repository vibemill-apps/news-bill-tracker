interface StatPanelProps {
  value: string;
  label: string;
}

export default function StatPanel({ value, label }: StatPanelProps) {
  return (
    <div className="my-6 bg-amber-50 border border-amber-200 rounded-md p-4 inline-block">
      <span className="block text-3xl font-bold text-amber-800 font-sans">{value}</span>
      <span className="block text-sm text-amber-700 mt-1 font-sans">{label}</span>
    </div>
  );
}
