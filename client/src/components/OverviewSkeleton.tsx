export const OverviewSkeleton = () => {
  return (
    <div className="px-5 pb-10 flex flex-col gap-5 min-h-full animate-pulse">
      <div className="h-8 w-40 rounded bg-gray-200"></div>

      <div className="flex flex-col gap-5 md:flex-row md:justify-between h-[7rem]">
        <section className="rounded shadow p-5 bg-gray-900 flex-1 flex flex-col justify-center gap-3">
          <div className="h-4 w-28 rounded bg-gray-600"></div>
          <div className="h-8 w-32 rounded bg-gray-600"></div>
        </section>

        <section className="rounded shadow p-5 bg-white flex-1 flex flex-col justify-center gap-3">
          <div className="h-4 w-20 rounded bg-gray-200"></div>
          <div className="h-8 w-32 rounded bg-gray-200"></div>
        </section>

        <section className="rounded shadow p-5 bg-white flex-1 flex flex-col justify-center gap-3">
          <div className="h-4 w-20 rounded bg-gray-200"></div>
          <div className="h-8 w-32 rounded bg-gray-200"></div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1">
        <section className="flex flex-col gap-5">
          <div className="pots-section rounded shadow bg-white p-5 flex flex-col gap-3 h-[10rem]">
            <div className="flex items-center justify-between">
              <div className="h-5 w-16 rounded bg-gray-200"></div>
              <div className="h-4 w-16 rounded bg-gray-200"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-3">
              <div className="rounded bg-beige-100 p-4 flex items-center gap-4 shadow">
                <div className="h-9 w-9 rounded bg-gray-200"></div>
                <div className="flex flex-col gap-2 flex-1">
                  <div className="h-3 w-20 rounded bg-gray-200"></div>
                  <div className="h-7 w-32 rounded bg-gray-200"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div className="flex items-center gap-3" key={index}>
                    <div className="h-8 w-[0.3rem] rounded bg-gray-200"></div>
                    <div className="flex flex-col gap-2 flex-1">
                      <div className="h-3 w-14 rounded bg-gray-200"></div>
                      <div className="h-4 w-16 rounded bg-gray-200"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="transactions-section rounded shadow bg-white p-3 flex-1 h-[50rem]">
            <div className="flex items-center justify-between border-b border-gray-300 pb-3">
              <div className="h-5 w-28 rounded bg-gray-200"></div>
              <div className="h-4 w-16 rounded bg-gray-200"></div>
            </div>

            <div>
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b border-gray-300 p-4"
                >
                  <div className="h-4 w-32 rounded bg-gray-200"></div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="h-4 w-20 rounded bg-gray-200"></div>
                    <div className="h-3 w-16 rounded bg-gray-200"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <div className="budgets-section rounded shadow bg-white p-3">
            <div className="flex items-center justify-between">
              <div className="h-5 w-20 rounded bg-gray-200"></div>
              <div className="h-4 w-16 rounded bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div>
                <div className="relative">
                  <div className="h-[20rem] w-full flex items-center justify-center">
                    <div className="h-[11rem] w-[11rem] rounded-full border-[1.5rem] border-gray-200"></div>
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <div className="h-5 w-16 rounded bg-gray-200"></div>
                    <div className="h-3 w-24 rounded bg-gray-200"></div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 p-5 md:p-0 self-center gap-y-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div className="flex items-center gap-5" key={index}>
                    <div className="h-[2rem] w-[0.3rem] rounded bg-gray-200"></div>
                    <div className="flex flex-col gap-2">
                      <div className="h-3 w-16 rounded bg-gray-200"></div>
                      <div className="h-4 w-20 rounded bg-gray-200"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bills-section rounded shadow bg-white p-3 flex-1 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="h-5 w-32 rounded bg-gray-200"></div>
              <div className="h-4 w-16 rounded bg-gray-200"></div>
            </div>

            <div className="flex flex-col flex-1 gap-3">
              <div className="p-5 bg-beige-100 rounded shadow flex-1 border-l-green border-l-5 flex items-center justify-between">
                <div className="h-4 w-24 rounded bg-gray-200"></div>
                <div className="h-4 w-16 rounded bg-gray-200"></div>
              </div>

              <div className="p-5 bg-beige-100 rounded shadow flex-1 border-l-peach border-l-5 flex items-center justify-between">
                <div className="h-4 w-28 rounded bg-gray-200"></div>
                <div className="h-4 w-16 rounded bg-gray-200"></div>
              </div>

              <div className="p-5 bg-beige-100 rounded shadow flex-1 border-l-cyan border-l-5 flex items-center justify-between">
                <div className="h-4 w-20 rounded bg-gray-200"></div>
                <div className="h-4 w-16 rounded bg-gray-200"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
