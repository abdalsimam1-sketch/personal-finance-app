import { useQuery } from "@tanstack/react-query";
import { getBudgets } from "../../services/budgets.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { AxiosError } from "axios";
import type { BudgetType } from "../../types/BudgetType";

export const useGetBudgets = () => {
  const getBudgetsQuery = useQuery<
    ApiResponse<{ budgets: BudgetType[] }>,
    AxiosError<ApiResponse>
  >({
    queryKey: ["budgets"],
    queryFn: getBudgets,
  });
  return {
    getBudgetsQuery,
  };
};
