import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addBudget } from "../../services/budgets.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { BudgetType, BudgetFormType } from "../../types/BudgetType";
import type { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useAddBudget = () => {
  const queryClient = useQueryClient();
  const addBudgetMutation = useMutation<
    ApiResponse<{ budget: BudgetType }>,
    AxiosError<ApiResponse>,
    BudgetFormType
  >({
    mutationFn: (payload) => addBudget(payload),
    onSuccess: () => {
      toast.success("Budget added successfully");
      queryClient.invalidateQueries({ queryKey: ["budgets"] });
      queryClient.invalidateQueries({ queryKey: ["summary"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
    },
  });
  return { addBudgetMutation };
};
