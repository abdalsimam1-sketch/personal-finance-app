const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`bg-gray-300 rounded-2xl animate-pulse ${className}`} />
);

export const RecurringBillsSkeleton = () => {
  return (
    <div className="px-5 flex flex-col gap-5">
      {/* header */}
      <div className="flex items-center justify-between">
        <Bar className="h-8 w-48 rounded-sm" />
        <Bar className="h-8 w-32 rounded-sm" />
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* left cards */}
        <section className="flex flex-col md:flex-row lg:flex-col gap-5 lg:w-1/3">
          <div className="bg-white w-full rounded p-5 flex flex-col gap-3">
            <Bar className="h-8 w-8" />
            <Bar className="h-4 w-24" />
            <Bar className="h-8 w-40" />
          </div>
          <div className="bg-white w-full rounded p-5 flex flex-col gap-3">
            <Bar className="h-4 w-20" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-gray-300 py-3"
              >
                <Bar className="h-4 w-24" />
                <Bar className="h-4 w-20" />
              </div>
            ))}
          </div>
        </section>

        {/* right panel */}
        <section className="bg-white rounded min-h-[30rem] lg:min-h-[50rem] lg:flex-1 p-5 flex flex-col gap-3">
          <Bar className="h-9 w-full md:max-w-[25rem]" />

          <div className="flex justify-between md:grid md:grid-cols-[1fr_1fr_auto] pb-1 border-b border-gray-300">
            <Bar className="h-4 w-20" />
            <Bar className="h-4 w-16 hidden md:block" />
            <Bar className="h-4 w-16" />
          </div>

          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between md:grid md:grid-cols-[1fr_1fr_auto] p-3 border-b border-gray-300"
            >
              <div className="flex flex-col gap-2">
                <Bar className="h-4 w-32" />
                <Bar className="h-3 w-20 md:hidden" />
              </div>
              <Bar className="h-3 w-24 hidden md:block" />
              <Bar className="h-4 w-16" />
            </div>
          ))}

          <div className="mt-auto self-end">
            <Bar className="h-4 w-28" />
          </div>
        </section>
      </div>
    </div>
  );
};
