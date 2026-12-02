function CourseCard({ course }) {
  return (
    <div className="rounded-lg bg-gray-50 p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-medium text-gray-800">{course.name}</h3>
        <span className="text-sm text-gray-500">{course.progress}%</span>
      </div>

      {/* Progress bar: width-ka waa style (qiime isbeddela), midabkuna waa class dhammaystiran */}
      <div className="h-2.5 w-full rounded-full bg-gray-200">
        <div
          className={`h-2.5 rounded-full transition-all duration-500 ${course.barColor}`}
          style={{ width: `${course.progress}%` }}
        />
      </div>

      <div className="mt-2 flex justify-between gap-2 text-sm text-gray-500">
        <span>Next: {course.nextLesson}</span>
        <span>{course.instructor}</span>
      </div>
    </div>
  );
}

export default function CourseProgress({ courses }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">Course Progress</h2>
      <div className="space-y-4">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}
