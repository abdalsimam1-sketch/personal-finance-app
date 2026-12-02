import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editBudget } from "../../services/budgets.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { BudgetFormType, BudgetType } from "../../types/BudgetType";
import type { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useEditBudget = () => {
  const queryClient = useQueryClient();
  const editBudgetMutation = useMutation<
    ApiResponse<{ budget: BudgetType }>,
    AxiosError<ApiResponse>,
    {
      payload: BudgetFormType;
      id: string;
    }
  >({
    mutationFn: ({ payload, id }) => editBudget(payload, id),
    onSuccess: () => {
      toast.success("Budget edited");
      queryClient.invalidateQueries({ queryKey: ["budgets"] });
      queryClient.invalidateQueries({ queryKey: ["summary"] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });
  return {
    editBudgetMutation,
  };
};
