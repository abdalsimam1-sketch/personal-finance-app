import { useGetBudgets } from "../hooks/budgets/useGetBudgets";
import { BudgetCard } from "../components/BudgetCard";
import type { BudgetType } from "../types/BudgetType";
import { BudgetSkeleton } from "../components/BudgetSkeleton";
import { ErrorMessage } from "../components/ErrorMessage";
import { AddEditBudgetModal } from "../components/modals/AddEditBudgetModal";
import { useState } from "react";
import { formatCategory } from "../utils/formatCategory";

export const Budgets = () => {
  const { getBudgetsQuery } = useGetBudgets();
  const budgets = getBudgetsQuery.data?.data?.budgets;
  const [addEditBudgetModalOpen, setAddEditBudgetModalOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");

  const takenCategories = new Set(budgets?.map((item) => item.category));
  const takenColors = new Set(budgets?.map((item) => item.color));

  return (
    <div className="p-5 flex flex-col gap-5">
      <section className="flex justify-between items-center">
        <h1 className="text-heading">Budgets</h1>
        <button
          className="bg-gray-900 p-1  px-3 rounded text-white cursor-pointer"
          onClick={() => {
            setAddEditBudgetModalOpen(true);
            setMode("add");
          }}
        >
          + Add New Budget
        </button>
      </section>

      <section className={`grid grid-cols-1 lg:grid-cols-2 gap-3 relative `}>
        <div></div>
        <div className="flex flex-col gap-5">
          {getBudgetsQuery.isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index}>
                <BudgetSkeleton />
              </div>
            ))
          ) : getBudgetsQuery.isError ? (
            <div className="absolute inset-0">
              <ErrorMessage
                error={
                  getBudgetsQuery.error?.response?.data?.message ||
                  "Somthing went wrong"
                }
              />
            </div>
          ) : (
            budgets?.map((item: BudgetType) => (
              <div key={item.id}>
                <BudgetCard budget={item} transactions={item?.transactions} />
              </div>
            ))
          )}
        </div>
      </section>
      {addEditBudgetModalOpen && (
        <AddEditBudgetModal
          takenColors={takenColors}
          takenCategories={takenCategories}
          mode={mode}
          modalOpen={addEditBudgetModalOpen}
          closeModal={() => {
            setAddEditBudgetModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
