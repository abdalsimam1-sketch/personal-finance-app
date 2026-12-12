import { useQuery } from "@tanstack/react-query";
import { getOverview } from "../../services/overview.services";
import type { ApiResponse } from "../../types/ApiResponse";
import type { OverviewType } from "../../types/overview.types";
import type { AxiosError } from "axios";

export const useGetOverview = () => {
  const getOverviewQuery = useQuery<
    ApiResponse<OverviewType>,
    AxiosError<ApiResponse>
  >({
    queryFn: getOverview,
    queryKey: ["overview"],
    retry: false,
  });
  return { getOverviewQuery };
};
