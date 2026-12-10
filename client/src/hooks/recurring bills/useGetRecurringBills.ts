import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRecurringBills } from "../../services/recurringBills.services";
import type {
  RecurringBillQueryParamsType,
  RecurringBillsDataType,
} from "../../types/RecurringBillType";
import type { ApiResponse } from "../../types/ApiResponse";
import type { AxiosError } from "axios";

export const useGetRecurringBills = (params: RecurringBillQueryParamsType) => {
  const getRecurringBillsQuery = useQuery<
    ApiResponse<RecurringBillsDataType>,
    AxiosError<ApiResponse>
  >({
    queryKey: ["recurring-bills", params],
    queryFn: () => getRecurringBills(params),
    placeholderData: keepPreviousData,
  });
  return { getRecurringBillsQuery };
};
