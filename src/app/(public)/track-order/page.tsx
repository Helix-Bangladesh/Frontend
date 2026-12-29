"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircle, Package, PackageSearch, RotateCcw, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SITE_WHATSAPP } from "@/constants/site";
import { formatApiError } from "@/lib/api-errors";
import { isBdMobile } from "@/lib/guest-order";
import { isBotProtectionSatisfied } from "@/lib/turnstile";
import { formatPrice } from "@/lib/utils";
import { orderService } from "@/services/order.service";
import { useAuthStore } from "@/store/auth.store";
import type { Order, ReturnResolution } from "@/types/order";

const STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"] as const;
const RETURN_STEPS = ["return_requested", "return_approved", "returned", "refunded"] as const;

const RETURN_STATUS_LABELS: Record<string, string> = {
  requested: "Request received",
  approved: "Approved — waiting for the parcel",
  rejected: "Request rejected",
  received: "Item received — stock restored",
  completed: "Completed",
};

function statusText(status: string) {
  return status.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
}

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function TrackOrderPage() {
  const { isAuthenticated } = useAuthStore();
  const [orderNumber, setOrderNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [returnResolution, setReturnResolution] = useState<ReturnResolution>("refund");
  const [returnReason, setReturnReason] = useState("");
  const [returnDetails, setReturnDetails] = useState("");
  const [returnLoading, setReturnLoading] = useState(false);
  const [returnError, setReturnError] = useState<string | null>(null);
  const [returnSuccess, setReturnSuccess] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setOrder(null);
    setReturnSuccess(null);
    setReturnError(null);
    setShowReturnForm(false);

    if (!orderNumber.trim()) {
      setError("Enter your order number. You can find it in the confirmation page.");
      return;
    }
    if (!isBdMobile(phone)) {
      setError("Enter the mobile number you ordered with, for example 01712345678.");
      return;
    }

    setLoading(true);
    try {
      setOrder(await orderService.track(orderNumber.trim(), phone.trim()));
    } catch (requestError) {
      setError(formatApiError(requestError, "No order found with these details."));
    } finally {
      setLoading(false);
    }
  }

  async function onReturnSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!order) return;
    setReturnError(null);
    setReturnSuccess(null);

    if (returnReason.trim().length < 3) {
      setReturnError("Please tell us briefly what went wrong with the item.");
      return;
    }
    if (!isBotProtectionSatisfied()) {
      setReturnError("Just a moment — the security check is completing. Please try again.");
      return;
    }

    setReturnLoading(true);
    try {
      const updated = await orderService.requestGuestReturn({
        orderNumber: order.orderNumber,
        phone: phone.trim(),
        reason: returnReason.trim(),
        details: returnDetails.trim() || undefined,
        resolution: returnResolution,
      });
      setOrder(updated);
      setShowReturnForm(false);
      setReturnReason("");
      setReturnDetails("");
      setReturnSuccess("Your return request has been submitted. Our team will review it shortly.");
    } catch (requestError) {
      setReturnError(formatApiError(requestError, "Unable to submit the return request."));
    } finally {
      setReturnLoading(false);
    }
  }

  const status = order ? (order.orderStatus ?? order.status ?? "pending") : "pending";
  const isReturnStatus = (RETURN_STEPS as readonly string[]).includes(status);
  const rawStepIndex = STEPS.indexOf(status as (typeof STEPS)[number]);
  const stepIndex = isReturnStatus ? STEPS.length - 1 : rawStepIndex;
  const returnRequest = order?.returnRequest;
  const canRequestReturn = Boolean(order && status === "delivered" && !returnRequest);
  const returnProgressIndex = (RETURN_STEPS as readonly string[]).indexOf(status as (typeof RETURN_STEPS)[number]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-sm sm:p-10">
        <span className="text-xs font-bold uppercase tracking-widest text-accent">Support</span>
        <h1 className="mt-3 text-3xl font-display font-bold text-ink sm:text-4xl">Track Your Order</h1>
        <p className="mt-3 max-w-2xl text-ink/55">
          Enter your order number and the mobile number you used when ordering. No account needed.
        </p>

        <form onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="track-number">Order number</Label>
            <Input
              id="track-number"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="TOOCKI-20261209-3AD8C4"
              autoComplete="off"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="track-phone">Mobile number</Label>
            <Input
              id="track-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01712345678"
              inputMode="tel"
              autoComplete="tel"
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={loading} className="w-full rounded-full sm:w-auto sm:px-10">
              <PackageSearch className="mr-2 h-4 w-4" />
              {loading ? "Checking..." : "Track order"}
            </Button>
          </div>
        </form>

        {error ? (
          <p role="alert" className="mt-5 rounded-2xl bg-[#fef3f3] px-4 py-3 text-sm text-accent">
            {error}
          </p>
        ) : null}

        {order ? (
          <div className="mt-8 rounded-3xl border border-ink/10 bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-medium text-ink">Order {order.orderNumber}</p>
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">{statusText(status)}</span>
            </div>

            {status === "cancelled" ? (
              <p className="mt-4 rounded-2xl bg-brand-50 px-4 py-3 text-sm text-ink/65">
                This order was cancelled. Any coupon used on it was released automatically.
              </p>
            ) : status === "refunded" ? (
              <p className="mt-4 rounded-2xl bg-secondary-50 px-4 py-3 text-sm text-secondary-800">
                The return has been completed and your refund is marked as processed.
                {returnRequest?.refundReference ? ` Reference: ${returnRequest.refundReference}.` : ""}
              </p>
            ) : (
              <ol className="mt-5 grid grid-cols-5 gap-1.5 text-center text-[10px] sm:gap-2 sm:text-xs">
                {STEPS.map((step, index) => (
                  <li key={step} className="space-y-2">
                    <div className={`h-1.5 rounded-full ${index <= stepIndex ? "bg-accent" : "bg-ink/10"}`} />
                    <span className={index <= stepIndex ? "font-medium text-ink" : "text-ink/45"}>
                      {statusText(step)}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {returnRequest ? (
              <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-accent">
                      <RotateCcw className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-ink">Return &amp; replacement request</p>
                      <p className="mt-0.5 text-sm text-ink/55">
                        {RETURN_STATUS_LABELS[returnRequest.status] ?? statusText(returnRequest.status)}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-medium text-ink-soft">
                    {statusText(returnRequest.resolution)}
                  </span>
                </div>

                {isReturnStatus && returnProgressIndex >= 0 ? (
                  <ol className="mt-4 grid grid-cols-4 gap-1.5 text-center text-[10px] sm:gap-2 sm:text-xs">
                    {RETURN_STEPS.map((step, index) => (
                      <li key={step} className="space-y-2">
                        <div className={`h-1.5 rounded-full ${index <= returnProgressIndex ? "bg-accent" : "bg-ink/10"}`} />
                        <span className={index <= returnProgressIndex ? "font-medium text-ink" : "text-ink/45"}>
                          {step === "refunded" ? (returnRequest.resolution === "replacement" ? "Replacement" : "Refunded") : statusText(step)}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : null}

                <dl className="mt-4 grid gap-3 border-t border-ink/10 pt-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink/45">Reason</dt>
                    <dd className="mt-1 text-ink">{returnRequest.reason}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink/45">Requested on</dt>
                    <dd className="mt-1 text-ink">{formatDate(returnRequest.requestedAt) || "—"}</dd>
                  </div>
                  {returnRequest.reviewNote ? (
                    <div className="sm:col-span-2">
                      <dt className="text-xs uppercase tracking-wider text-ink/45">Update from Helix</dt>
                      <dd className="mt-1 text-ink/70">{returnRequest.reviewNote}</dd>
                    </div>
                  ) : null}
                  {returnRequest.refundAmount !== undefined ? (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ink/45">Refund amount</dt>
                      <dd className="mt-1 font-medium text-ink">{formatPrice(returnRequest.refundAmount)}</dd>
                    </div>
                  ) : null}
                  {returnRequest.refundReference ? (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ink/45">Refund reference</dt>
                      <dd className="mt-1 break-words text-ink">{returnRequest.refundReference}</dd>
                    </div>
                  ) : null}
                  {returnRequest.replacementTrackingNumber ? (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ink/45">Replacement tracking</dt>
                      <dd className="mt-1 break-words text-ink">{returnRequest.replacementTrackingNumber}</dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            ) : null}

            {returnSuccess ? (
              <p role="status" className="mt-4 rounded-2xl bg-secondary-50 px-4 py-3 text-sm text-secondary-800">
                {returnSuccess}
              </p>
            ) : null}

            {canRequestReturn ? (
              <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5">
                {!showReturnForm ? (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-ink">Something wrong with this order?</p>
                      <p className="mt-1 text-sm text-ink/55">Request a refund or replacement and we will review it.</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full shrink-0 sm:w-auto"
                      onClick={() => {
                        setShowReturnForm(true);
                        setReturnError(null);
                        setReturnSuccess(null);
                      }}
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Request return
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={onReturnSubmit} className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-ink">Return or replacement request</p>
                      <button
                        type="button"
                        className="text-sm text-ink/55 underline-offset-2 hover:underline"
                        onClick={() => setShowReturnForm(false)}
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="return-resolution">What would you like?</Label>
                      <select
                        id="return-resolution"
                        value={returnResolution}
                        onChange={(event) => setReturnResolution(event.target.value as ReturnResolution)}
                        className="h-11 w-full rounded-xl border border-ink/10 bg-white px-3 text-base text-ink sm:text-sm"
                      >
                        <option value="refund">Refund</option>
                        <option value="replacement">Replacement</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="return-reason">Reason</Label>
                      <textarea
                        id="return-reason"
                        value={returnReason}
                        onChange={(event) => setReturnReason(event.target.value)}
                        rows={3}
                        maxLength={500}
                        required
                        placeholder="For example: the charger stopped working after two days"
                        className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-base text-ink outline-hidden focus:border-accent focus:ring-2 focus:ring-brand-100 sm:text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="return-details">More details (optional)</Label>
                      <textarea
                        id="return-details"
                        value={returnDetails}
                        onChange={(event) => setReturnDetails(event.target.value)}
                        rows={2}
                        maxLength={1000}
                        className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-base text-ink outline-hidden focus:border-accent focus:ring-2 focus:ring-brand-100 sm:text-sm"
                      />
                    </div>
                    {returnError ? (
                      <p role="alert" className="rounded-xl bg-[#fef3f3] px-3 py-2.5 text-sm text-accent">
                        {returnError}
                      </p>
                    ) : null}
                    <Button type="submit" disabled={returnLoading} className="w-full sm:w-auto sm:px-8">
                      {returnLoading ? "Submitting..." : "Submit return request"}
                    </Button>
                  </form>
                )}
              </div>
            ) : null}

            <ul className="mt-5 divide-y divide-ink/10 text-sm">
              {order.items.map((item, index) => (
                <li key={`${item.title}-${index}`} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="min-w-0 truncate text-ink">
                    {item.title}
                    {item.variantLabel ? <span className="text-ink-muted"> · {item.variantLabel}</span> : null}
                  </span>
                  <span className="shrink-0 text-ink/60">
                    {item.quantity} × {formatPrice(item.price)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-3 text-sm">
              <span className="text-ink/60">Total (Cash on Delivery)</span>
              <span className="font-semibold text-ink">{formatPrice(order.totalAmount)}</span>
            </div>
            {order.shipping ? (
              <p className="mt-2 text-xs text-ink/50">
                Estimated delivery: {order.shipping.estimatedMinDays}-{order.shipping.estimatedMaxDays} business days
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-surface p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-ink">My Orders</p>
                <p className="text-sm text-ink/55">Signed-in customers see their full order history.</p>
              </div>
            </div>
            <Button asChild variant="outline" className="mt-4 w-full rounded-full">
              <Link href={isAuthenticated ? "/orders" : "/login?redirect=%2Forders"}>
                {isAuthenticated ? "View Orders" : "Sign In to View Orders"}
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-emerald-500/15 bg-[#e6f4ec]/70 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-success">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-ink">Can&apos;t find your order?</p>
                <p className="text-sm text-ink/60">Message us and we will check it for you.</p>
              </div>
            </div>
            <a
              href={SITE_WHATSAPP ? `https://wa.me/${SITE_WHATSAPP}` : "/contact"}
              target={SITE_WHATSAPP ? "_blank" : undefined}
              rel={SITE_WHATSAPP ? "noopener noreferrer" : undefined}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3c9f6c]/30 bg-white px-5 py-2.5 text-sm font-medium text-success transition-colors hover:bg-[#cde9d9]"
            >
              <MessageCircle className="h-4 w-4" />
              {SITE_WHATSAPP ? "Chat on WhatsApp" : "Contact support"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
