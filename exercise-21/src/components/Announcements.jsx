export default function Announcements({ announcements }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">Announcements</h2>
      <div className="space-y-4">
        {announcements.map((item) => (
          // Timeline style: xariiq buluug ah oo bidix ah (border-l-4)
          <div key={item.id} className="border-l-4 border-blue-500 pl-4">
            <h3 className="font-medium text-gray-800">{item.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{item.message}</p>
            <p className="mt-1 text-xs text-gray-400">{item.time}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
