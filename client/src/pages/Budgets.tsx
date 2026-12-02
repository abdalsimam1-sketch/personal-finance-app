import { useGetBudgets } from "../hooks/budgets/useGetBudgets";
import { BudgetCard } from "../components/BudgetCard";
import type { BudgetType } from "../types/BudgetType";
import { BudgetSkeleton } from "../components/BudgetSkeleton";
import { ErrorMessage } from "../components/ErrorMessage";
import { AddEditBudgetModal } from "../components/modals/AddEditBudgetModal";
import { useState } from "react";
import { DeleteModal } from "../components/modals/DeleteModal";
import { useDeleteBudget } from "../hooks/budgets/useDeleteBudget";
import { useGetSummary } from "../hooks/budgets/useGetSummary";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { BudgetsSummarySkeleton } from "../components/BudgetsSummarySkeleton";

export const Budgets = () => {
  const { getBudgetsQuery } = useGetBudgets();
  const budgets = getBudgetsQuery.data?.data?.budgets;
  const [addEditBudgetModalOpen, setAddEditBudgetModalOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [deleteOpen, setDeleteOpen] = useState(false);

  const takenCategories = new Set(budgets?.map((item) => item.category));
  const takenColors = new Set(budgets?.map((item) => item.color));

  const [selectedBudget, setSelectedBudget] = useState<BudgetType | null>(null);

  const { deleteBudgetMutation } = useDeleteBudget();
  const { summaryQuery } = useGetSummary();

  const summary = summaryQuery.data?.data;

  const hasError = summaryQuery.isError || getBudgetsQuery.isError;

  if (hasError) {
    return (
      <div className=" h-screen flex justify-center items-center">
        <ErrorMessage
          error={
            getBudgetsQuery.error?.response?.data.message ||
            summaryQuery.error?.response?.data?.message ||
            "Something went wrong"
          }
        />
      </div>
    );
  }

  return (
    <div className="px-5 flex flex-col gap-5 pb-[2rem]">
      <section className="flex justify-between items-center">
        <h1 className="text-heading">Budgets</h1>
        <button
          className="bg-gray-900 p-1 px-3 rounded text-white cursor-pointer"
          onClick={() => {
            setAddEditBudgetModalOpen(true);
            setMode("add");
            setSelectedBudget(null);
          }}
        >
          + Add New Budget
        </button>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 relative items-start">
        {summaryQuery.isLoading ? (
          <BudgetsSummarySkeleton />
        ) : budgets?.length === 0 ? (
          <div className="h-[30rem] flex justify-center items-center lg:col-span-2">
            <h3 className="text-gray-500">No budgets yet</h3>
          </div>
        ) : (
          <div className="bg-white rounded p-5 shadow">
            <div className="relative h-[12rem] w-[12rem] mx-auto">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={summary?.budgets}
                    dataKey="spent"
                    nameKey="category"
                    innerRadius="65%"
                    outerRadius="100%"
                    paddingAngle={2}
                    stroke="none"
                  >
                    {summary?.budgets.map((item) => (
                      <Cell
                        key={item.category}
                        fill={`var(--color-${item.color})`}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="font-bold">
                  ₦{Number(summary?.totalSpent ?? 0).toLocaleString()}
                </p>
                <p className="text-gray-500 text-captions">
                  of ₦{Number(summary?.totalMax ?? 0).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-5 text-captions">
              <h2 className="text-subheading">Spending Summary</h2>
              {summary?.budgets.map((item) => {
                const over = item.spent > item.max;
                return (
                  <div
                    key={item.category}
                    className="flex justify-between border-b border-gray-300 pb-2"
                  >
                    <div className="flex gap-3 capitalize items-center text-gray-500">
                      <div
                        className="h-[1.5rem] w-[0.3rem] rounded-full"
                        style={{
                          backgroundColor: `var(--color-${item.color})`,
                        }}
                      />
                      <p>{item.category}</p>
                    </div>
                    <div className="flex gap-3">
                      <p className={`font-bold ${over ? "text-red-600" : ""}`}>
                        ₦{Number(item.spent).toLocaleString()}
                      </p>
                      of
                      <p className="text-gray-500">
                        ₦{Number(item.max).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-5">
          {getBudgetsQuery.isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index}>
                  <BudgetSkeleton />
                </div>
              ))
            : budgets?.map((item: BudgetType) => (
                <div key={item.id}>
                  <BudgetCard
                    budget={item}
                    transactions={item?.transactions}
                    onEdit={() => {
                      setMode("edit");
                      setAddEditBudgetModalOpen(true);
                      setSelectedBudget(item);
                    }}
                    onDelete={() => {
                      setDeleteOpen(true);
                      setSelectedBudget(item);
                    }}
                  />
                </div>
              ))}
        </div>
      </section>

      {addEditBudgetModalOpen && (
        <AddEditBudgetModal
          selectedBudget={selectedBudget}
          takenColors={takenColors}
          takenCategories={takenCategories}
          mode={mode}
          modalOpen={addEditBudgetModalOpen}
          closeModal={() => {
            setAddEditBudgetModalOpen(false);
          }}
        />
      )}

      {deleteOpen && (
        <DeleteModal
          deleteModalOpen={deleteOpen}
          closeDeleteModal={() => setDeleteOpen(false)}
          feature="budget"
          buttonDisabled={deleteBudgetMutation.isPending}
          deleteFunction={() => {
            if (!selectedBudget) {
              return;
            }
            deleteBudgetMutation.mutate(selectedBudget.id, {
              onSuccess: () => {
                setDeleteOpen(false);
              },
              onError: () => {
                setDeleteOpen(false);
              },
            });
          }}
        />
      )}
    </div>
  );
};
