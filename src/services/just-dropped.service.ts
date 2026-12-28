import api from "@/lib/axios";
import type { JustDroppedSettings } from "@/types/just-dropped";

export const justDroppedService = {
  async get(): Promise<JustDroppedSettings> {
    const { data } = await api.get<{ success: boolean; justDropped: JustDroppedSettings }>("/just-dropped");

    return data.justDropped;
  },
};
