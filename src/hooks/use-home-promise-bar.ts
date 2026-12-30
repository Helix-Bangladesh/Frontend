"use client";

import { useQuery } from "@tanstack/react-query";
import { homePromiseBarService } from "@/services/home-promise-bar.service";
import type { HomePromiseBar } from "@/types/home-promise-bar";

const HOME_PROMISE_BAR_STALE_TIME = 10 * 60 * 1000;

export function useHomePromiseBar(initialData?: HomePromiseBar | null) {
  const { data, isLoading } = useQuery<HomePromiseBar>({
    queryKey: ["home-promise-bar"],
    queryFn: () => homePromiseBarService.getSettings(),
    initialData: initialData ?? undefined,
    staleTime: HOME_PROMISE_BAR_STALE_TIME,
    retry: 1,
  });

  return { data, isLoading };
}
