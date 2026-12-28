"use client";

import { useQuery } from "@tanstack/react-query";
import { justDroppedService } from "@/services/just-dropped.service";
import type { JustDroppedSettings } from "@/types/just-dropped";

/** A minute: an admin's change shows up almost at once, and the request stays cheap. */
const JUST_DROPPED_STALE_TIME = 60 * 1000;

export function useJustDropped() {
  const { data, isPending } = useQuery<JustDroppedSettings>({
    queryKey: ["just-dropped"],
    queryFn: () => justDroppedService.get(),
    staleTime: JUST_DROPPED_STALE_TIME,
    retry: 1,
  });

  // `ready` is false only while the first request is in flight, so the section does not
  // flash up with the fallback list and then swap to the admin's picks.
  return { settings: data, ready: !isPending };
}
