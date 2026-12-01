import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBudget } from "../../services/budgets.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { BudgetType } from "../../types/BudgetType";
import type { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useDeleteBudget = () => {
  const queryClient = useQueryClient();
  const deleteBudgetMutation = useMutation<
    ApiResponse<{ budget: BudgetType }>,
    AxiosError<ApiResponse>,
    string
  >({
    mutationFn: (id) => deleteBudget(id),
    onSuccess: () => {
      toast.success("Budget deleted");
      queryClient.invalidateQueries({ queryKey: ["budgets"] });
      queryClient.invalidateQueries({ queryKey: ["summary"] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });

  return {
    deleteBudgetMutation,
  };
};
