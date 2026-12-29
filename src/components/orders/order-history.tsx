"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { CheckCircle2, CircleX, Clock3, Package, RotateCcw, Truck, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProductImage } from "@/components/common/product-image";
import { formatPrice, cn } from "@/lib/utils";
import type { Order, OrderStatus, PaymentStatus, ReturnResolution } from "@/types/order";
import { useRequestReturn } from "@/hooks/use-orders";
import { formatApiError } from "@/lib/api-errors";
import { formatPreOrderDate, orderContainsPreOrder } from "@/lib/pre-order";

const STATUS_META: Record<OrderStatus, { label: string; className: string; icon: ReactNode }> = {
  pending: {
    label: "Pending",
    className: "bg-surface-soft text-ink-soft border-border",
    icon: <Clock3 className="h-4 w-4" />,
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-sky-100 text-sky-700 border-sky-200",
    icon: <CheckCircle2 className="h-4 w-4" />,
  },
  processing: {
    label: "Processing",
    className: "bg-amber-100 text-[#b76e00] border-amber-200",
    icon: <Package className="h-4 w-4" />,
  },
  shipped: {
    label: "Shipped",
    className: "bg-blue-100 text-blue-700 border-blue-200",
    icon: <Truck className="h-4 w-4" />,
  },
  delivered: {
    label: "Delivered",
    className: "bg-[#cde9d9] text-success border-[#cde9d9]",
    icon: <CheckCircle2 className="h-4 w-4" />,
  },
  return_requested: {
    label: "Return Requested",
    className: "bg-amber-100 text-[#b76e00] border-amber-200",
    icon: <RotateCcw className="h-4 w-4" />,
  },
  return_approved: {
    label: "Return Approved",
    className: "bg-sky-100 text-sky-700 border-sky-200",
    icon: <Package className="h-4 w-4" />,
  },
  returned: {
    label: "Returned",
    className: "bg-violet-100 text-violet-700 border-violet-200",
    icon: <RotateCcw className="h-4 w-4" />,
  },
  refunded: {
    label: "Refunded",
    className: "bg-[#cde9d9] text-success border-[#cde9d9]",
    icon: <Wallet className="h-4 w-4" />,
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-brand-100 text-brand-700 border-brand-200",
    icon: <CircleX className="h-4 w-4" />,
  },
};

const PAYMENT_META: Record<PaymentStatus, string> = {
  pending: "Pending payment",
  paid: "Paid",
  failed: "Payment failed",
  refunded: "Refunded",
};

function getOrderStatus(order: Order): OrderStatus {
  return order.orderStatus ?? order.status ?? "pending";
}


function OrderReturnAction({ order, status }: { order: Order; status: OrderStatus }) {
  const [open, setOpen] = useState(false);
  const [resolution, setResolution] = useState<ReturnResolution>("refund");
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const mutation = useRequestReturn(order.id);

  if (status !== "delivered" || order.returnRequest) {
    return message ? (
      <p role="status" className="mt-4 rounded-xl bg-secondary-50 px-4 py-3 text-sm text-secondary-800">{message}</p>
    ) : null;
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (reason.trim().length < 3) {
      setError("Please tell us briefly what went wrong with the item.");
      return;
    }
    try {
      await mutation.mutateAsync({ resolution, reason: reason.trim(), details: details.trim() || undefined });
      setOpen(false);
      setReason("");
      setDetails("");
      setMessage("Return request submitted. You can follow its status here or on Track Order.");
    } catch (requestError) {
      setError(formatApiError(requestError, "Unable to submit the return request."));
    }
  }

  if (!open) {
    return (
      <div className="mt-4 border-t border-brand-100 pt-4">
        <Button type="button" variant="outline" size="sm" onClick={() => { setOpen(true); setMessage(null); }}>
          <RotateCcw className="mr-2 h-3.5 w-3.5" />
          Request return or replacement
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-3 rounded-2xl border border-ink/10 bg-surface p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink">Return or replacement request</p>
        <button type="button" onClick={() => setOpen(false)} className="text-xs text-ink-muted underline-offset-2 hover:underline">Cancel</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm text-ink">
          <span className="font-medium">What would you like?</span>
          <select
            value={resolution}
            onChange={(event) => setResolution(event.target.value as ReturnResolution)}
            className="h-11 w-full rounded-xl border border-ink/10 bg-white px-3 text-base text-ink sm:text-sm"
          >
            <option value="refund">Refund</option>
            <option value="replacement">Replacement</option>
          </select>
        </label>
        <label className="space-y-1.5 text-sm text-ink sm:col-span-2">
          <span className="font-medium">Reason</span>
          <textarea
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            rows={2}
            maxLength={500}
            required
            placeholder="Briefly describe the problem"
            className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-base text-ink sm:text-sm"
          />
        </label>
        <label className="space-y-1.5 text-sm text-ink sm:col-span-2">
          <span className="font-medium">More details (optional)</span>
          <textarea
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            rows={2}
            maxLength={1000}
            className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-base text-ink sm:text-sm"
          />
        </label>
      </div>
      {error ? <p role="alert" className="rounded-xl bg-brand-50 px-3 py-2.5 text-sm text-accent">{error}</p> : null}
      <Button type="submit" size="sm" disabled={mutation.isPending} className="w-full sm:w-auto sm:px-6">
        {mutation.isPending ? "Submitting..." : "Submit return request"}
      </Button>
    </form>
  );
}

export function OrderHistory({
  orders,
  limit,
  emptyTitle = "No orders yet",
  emptyDescription = "Your order history will appear here once you place your first order.",
  footer,
}: {
  orders: Order[];
  limit?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  footer?: ReactNode;
}) {
  const visibleOrders = typeof limit === "number" ? orders.slice(0, limit) : orders;

  if (visibleOrders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
        <Package className="h-12 w-12 text-ink-muted/30" />
        <h3 className="mt-4 text-lg font-semibold text-ink">{emptyTitle}</h3>
        <p className="mt-2 max-w-md text-sm text-ink-muted">{emptyDescription}</p>
        {footer ? <div className="mt-6">{footer}</div> : null}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {visibleOrders.map((order) => {
        const status = getOrderStatus(order);
        const statusMeta = STATUS_META[status] ?? STATUS_META.pending;
        const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
        const containsPreOrder = orderContainsPreOrder(order);

        return (
          <Card key={order.id} className="border-brand-100">
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-ink">
                      Order #{order.orderNumber}
                    </p>
                    <Badge variant="outline" className={cn("gap-1.5", statusMeta.className)}>
                      {statusMeta.icon}
                      {statusMeta.label}
                    </Badge>
                    {containsPreOrder ? <Badge variant="outline">PRE-ORDER</Badge> : null}
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}{" "}
                    - {itemCount} {itemCount === 1 ? "item" : "items"}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs uppercase tracking-wider text-ink-muted">
                    Payment
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {PAYMENT_META[order.paymentStatus]}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {order.items.slice(0, 4).map((item) => (
                  <div key={`${order.id}-${item.sourceId}`} className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-brand-50">
                      <ProductImage
                        src={item.thumbnail ?? ""}
                        alt={item.title}
                        fill
                        sizes="48px"
                        className="object-cover"
                        fallbackId={item.sourceId}
                        deliveryPreset="thumbnail"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-medium text-ink">
                        {item.title}
                      </p>
                      {item.variantLabel ? (
                        <p className="text-xs text-ink-muted">Colour: {item.variantLabel}</p>
                      ) : null}
                      <p className="text-xs text-ink-muted">Qty {item.quantity}</p>
                      {item.fulfillmentType === "pre_order" ? (
                        <p className="text-xs text-ink-muted">
                          PRE-ORDER / Expected arrival: {formatPreOrderDate(item.preOrderSnapshot?.expectedArrivalDate)}
                        </p>
                      ) : null}
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-ink">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl bg-brand-50/50 p-4 sm:grid-cols-3">
                {containsPreOrder ? (
                  <div className="sm:col-span-3 text-sm text-ink-muted">
                    This order contains pre-order items and will be shipped together when all items are available.
                  </div>
                ) : null}
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-muted">
                    Items total
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {formatPrice(order.itemsTotal)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-muted">
                    Shipping
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {formatPrice(order.shippingFee)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-muted">
                    Grand total
                  </p>
                  <p className="mt-1 text-sm font-semibold text-brand-600">
                    {formatPrice(order.totalAmount)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-brand-100 pt-4">
                <div className="text-sm text-ink-muted">
                  Delivery to{" "}
                  <span className="font-medium text-ink">
                    {[order.shippingAddress.area, order.shippingAddress.district].filter(Boolean).join(", ")}
                  </span>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/order-success/${order.id}`}>View Details</Link>
                </Button>
              </div>
              <OrderReturnAction order={order} status={status} />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
