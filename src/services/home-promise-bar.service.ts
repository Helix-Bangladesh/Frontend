import api from "@/lib/axios";
import type { HomePromiseBar } from "@/types/home-promise-bar";

export const homePromiseBarService = {
  async getSettings(): Promise<HomePromiseBar> {
    const { data } = await api.get<{ success: boolean; promiseBar: HomePromiseBar }>(
      "/home-promise-bar",
    );

    return data.promiseBar;
  },
};
