import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteRecurringBill } from "../../services/recurringBills.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useDeleteRecurringBill = () => {
  const queryClient = useQueryClient();
  const deleteRecurringBillMutation = useMutation<
    ApiResponse,
    AxiosError<ApiResponse>,
    string
  >({
    mutationFn: (id) => deleteRecurringBill(id),
    onSuccess: () => {
      toast.success("Bill deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["recurring-bills"] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });
  return { deleteRecurringBillMutation };
};
