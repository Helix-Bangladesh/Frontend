import api from "@/lib/axios";
import type { ApiCategory } from "@/types/category";

export const categoryService = {
  /** Active categories, in the order set in the admin panel. */
  async getAll(): Promise<ApiCategory[]> {
    const { data } = await api.get<{ success: boolean; categories: ApiCategory[] }>("/categories");

    return data.categories;
  },
};
