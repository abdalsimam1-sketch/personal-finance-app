import { api } from "../api/api";
import type { ApiResponse } from "../types/ApiResponse";
import type {
  RecurringBillQueryParamsType,
  RecurringBillsDataType,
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
