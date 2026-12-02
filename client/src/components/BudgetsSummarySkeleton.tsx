export const BudgetsSummarySkeleton = () => {
  return (
    <div className="w-full shadow p-5 rounded bg-white animate-pulse flex flex-col gap-3">
      <div className="w-[12rem] h-[12rem] bg-gray-300 rounded-full mx-auto"></div>
      <div className="bg-gray-300 h-[1rem] w-[5rem] rounded-2xl"></div>
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          className="flex justify-between items-center border-b border-gray-300 p-3"
          key={index}
        >
          <div className="flex items-center gap-5">
            <div className="bg-gray-300 h-[2rem] w-[0.5rem] rounded-2xl"></div>
            <div className="bg-gray-300 h-[1rem] w-[5rem] rounded-2xl "></div>
          </div>
          <div className="bg-gray-300 h-[1rem] w-[5rem] rounded-2xl "></div>
        </div>
      ))}
    </div>
  );
};
