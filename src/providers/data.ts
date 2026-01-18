import { MOCK_SUBJECTS } from "@/constants/mock-data";
import { BaseRecord, GetListParams, GetListResponse } from "@refinedev/core";
import { DataProvider } from "@refinedev/core";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== "subjects") {
      return { data: [], total: 0 };
    }
    return {
      data: MOCK_SUBJECTS as unknown as TData[],
      total: MOCK_SUBJECTS.length,
    };
  },
  getOne: async () => {
    throw new Error("This function is not present in mock data provider");
  },
  create: async () => {
    throw new Error("This function is not present in mock data provider");
  },
  update: async () => {
    throw new Error("This function is not present in mock data provider");
  },
  deleteOne: async () => {
    throw new Error("This function is not present in mock data provider");
  },

  getApiUrl: () => "",
};
