import { api } from "../api/api";
import type { ApiResponse } from "../types/ApiResponse";
import type {
  BudgetType,
  BudgetFormType,
  SummaryType,
} from "../types/BudgetType";

export const getBudgets = async () => {
  const response =
    await api.get<ApiResponse<{ budgets: BudgetType[] }>>("/budgets");
  return response.data;
};

export const addBudget = async (payload: BudgetFormType) => {
  const response = await api.post<ApiResponse<{ budget: BudgetType }>>(
    "/budgets",
    payload,
  );
  return response.data;
};

export const editBudget = async (payload: BudgetFormType, id: string) => {
  const response = await api.patch<ApiResponse<{ budget: BudgetType }>>(
    `/budgets/${id}`,
    payload,
  );
  return response.data;
};

export const deleteBudget = async (id: string) => {
  const response = await api.delete<ApiResponse<{ budget: BudgetType }>>(
    `/budgets/${id}`,
  );
  return response.data;
};

export const summary = async () => {
  const response = await api.get<ApiResponse<SummaryType>>("/budgets/summary");
  return response.data;
};
