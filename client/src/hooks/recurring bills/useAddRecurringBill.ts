import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addRecurringBill } from "../../services/recurringBills.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { AxiosError } from "axios";
import type {
  RecurringBillFormType,
  RecurringBillType,
} from "../../types/RecurringBillType";
import toast from "react-hot-toast";

export const useAddRecurringBill = () => {
  const queryClient = useQueryClient();
  const addRecurringBillMutation = useMutation<
    ApiResponse<{ bill: RecurringBillType }>,
    AxiosError<ApiResponse>,
    RecurringBillFormType
  >({
    mutationFn: (payload) => addRecurringBill(payload),
    onSuccess: () => {
      toast.success("Recurring Bill added successfully");
      queryClient.invalidateQueries({ queryKey: ["recurring-bills"] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });
  return { addRecurringBillMutation };
};
