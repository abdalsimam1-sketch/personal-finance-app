import { api } from "../api/api";
import type { ApiResponse } from "../types/ApiResponse";
import type {
  RecurringBillFormType,
  RecurringBillQueryParamsType,
  RecurringBillsDataType,
  RecurringBillType,
} from "../types/RecurringBillType";

export const getRecurringBills = async (
  queryParams: RecurringBillQueryParamsType,
) => {
  const response = await api.get<ApiResponse<RecurringBillsDataType>>(
    "/recurring-bills",
    {
      params: queryParams,
    },
  );
  return response.data;
};

export const addRecurringBill = async (payload: RecurringBillFormType) => {
  const response = await api.post<ApiResponse<{ bill: RecurringBillType }>>(
    "/recurring-bills",
    payload,
  );
  return response.data;
};

export const deleteRecurringBill = async (id: string) => {
  const response = await api.delete<ApiResponse>(`/recurring-bills/${id}`);
  return response.data;
};
