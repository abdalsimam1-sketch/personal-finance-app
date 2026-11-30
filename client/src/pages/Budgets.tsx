import { useGetBudgets } from "../hooks/budgets/useGetBudgets";
import { BudgetCard } from "../components/BudgetCard";
import type { BudgetType } from "../types/BudgetType";

export const Budgets = () => {
  const { getBudgetsQuery } = useGetBudgets();
  const budgets = getBudgetsQuery.data?.data?.budgets;
  console.log(budgets);

  return (
    <div className="p-5 flex flex-col gap-5">
      <section className="flex justify-between items-center">
        <h1 className="text-heading">Budgets</h1>
        <button className="bg-gray-900 p-1  px-3 rounded text-white">
          + Add New Budget
        </button>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div></div>
        <div className="flex flex-col gap-5">
          {budgets?.map((item: BudgetType) => (
            <div key={item.id}>
              <BudgetCard budget={item} transactions={item?.transactions} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
