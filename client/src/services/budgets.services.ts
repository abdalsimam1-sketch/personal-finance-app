import { api } from "../api/api";
import type { ApiResponse } from "../types/ApiResponse";
import type { BudgetType } from "../types/BudgetType";

export const getBudgets = async () => {
  const response =
    await api.get<ApiResponse<{ budgets: BudgetType[] }>>("/budgets");
  return response.data;
};
