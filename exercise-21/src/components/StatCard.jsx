export default function StatCard({ icon, label, value }) {
  return (
    <div className="flex items-center rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mr-4 text-2xl">{icon}</div>
      <div>
        <div className="text-sm text-gray-500">{label}</div>
        <div className="text-2xl font-bold text-gray-800">{value}</div>
      </div>
    </div>
  );
}
