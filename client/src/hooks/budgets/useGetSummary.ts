import { useQuery } from "@tanstack/react-query";
import { summary } from "../../services/budgets.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { SummaryType } from "../../types/BudgetType";
import type { AxiosError } from "axios";

export const useGetSummary = () => {
  const summaryQuery = useQuery<
    ApiResponse<SummaryType>,
    AxiosError<ApiResponse>
  >({
    queryKey: ["summary"],
    retry: false,
    staleTime: 5 * 60 * 1000,
    queryFn: () => summary(),
  });
  return {
    summaryQuery,
  };
};
