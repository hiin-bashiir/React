// Status kasta midabkiisa. Object lookup ayaa ka nadiifsan ternary isku xiran.
const statusStyles = {
  pending: 'bg-red-100 text-red-800',
  'in-progress': 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
};

export default function AssignmentList({ assignments }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">Upcoming Assignments</h2>

      {assignments.length === 0 ? (
        <p className="text-sm text-gray-500">No assignments.</p>
      ) : (
        <div className="space-y-4">
          {assignments.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-medium text-gray-800">{a.title}</h3>
                <p className="text-sm text-gray-500">{a.course}</p>
              </div>
              <div className="shrink-0 text-right">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[a.status]}`}
                >
                  {a.status}
                </span>
                <p className="mt-1 text-xs text-gray-500">Due {a.dueDate}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
