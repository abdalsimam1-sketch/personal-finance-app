import { api } from "../api/api";
import type { ApiResponse } from "../types/ApiResponse";
import type { OverviewType } from "../types/overview.types";

export const getOverview = async () => {
  const response = await api.get<ApiResponse<OverviewType>>("/overview");
  return response.data;
};
