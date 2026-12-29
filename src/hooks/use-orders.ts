"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { orderService } from "@/services/order.service";
import type { CreateOrderPayload, ReturnRequestPayload } from "@/types/order";

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: () => orderService.getMine(),
  });
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ["orders", orderId],
    queryFn: () => orderService.getById(orderId),
    enabled: !!orderId,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ guest, ...payload }: CreateOrderPayload & { guest?: boolean }) =>
      guest ? orderService.createGuest(payload) : orderService.create(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}



export function useRequestReturn(orderId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ReturnRequestPayload) => orderService.requestReturn(orderId, payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["orders"] }),
        queryClient.invalidateQueries({ queryKey: ["order", orderId] }),
      ]);
    },
  });
}
