export const BudgetSkeleton = () => {
  return (
    <div className="w-full border border-gray-300 rounded p-5 flex flex-col gap-3 bg-white animate-pulse">
      <section className="flex justify-between">
        <div className="flex items-center gap-3">
          <div className="h-[1rem] w-[1rem] bg-gray-300 rounded-full"></div>
          <div className="w-[5rem] h-[1rem] rounded-full bg-gray-300"></div>
        </div>
        <div className="w-[2rem] h-[1rem] rounded-full bg-gray-300"></div>
      </section>
      <section>
        <div className="w-[5rem] h-[1rem] rounded-full bg-gray-300"></div>
      </section>

      <section className="w-full h-[1rem] rounded-full bg-gray-300"></section>

      <section className="grid grid-cols-2">
        <section className="flex items-center gap-3">
          <div className="bg-gray-300 h-[2rem] w-[0.3rem] rounded"></div>
          <div>
            <div>
              <div className="w-[5rem] h-[1rem] rounded-full bg-gray-300"></div>
            </div>
          </div>
        </section>

        <section className="flex items-center gap-3">
          <div className="bg-gray-300 h-[2rem] w-[0.3rem] rounded"></div>
          <div>
            <div className="w-[5rem] h-[1rem] rounded-full bg-gray-300"></div>
          </div>
        </section>
      </section>

      <section className="p-5 bg-gray-300 min-h-[10rem] rounded">
        <div className="pb-3 border-b border-gray-300 flex justify-between items-center"></div>
      </section>
    </div>
  );
};
