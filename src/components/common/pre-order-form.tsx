"use client";

import { useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProducts } from "@/hooks/use-products";
import { formatApiError } from "@/lib/api-errors";
import api from "@/lib/axios";
import { productShortName } from "@/lib/product-name";
import { isBotProtectionSatisfied } from "@/lib/turnstile";

const QUANTITIES = Array.from({ length: 10 }, (_, index) => String(index + 1));
const selectClass =
  "mt-1 h-11 w-full appearance-none rounded-xl border border-brand-200 bg-white pl-4 pr-10 text-sm text-ink";

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Your full name", autoComplete: "name", required: true, maxLength: 80 },
  { name: "mobile", label: "Mobile", type: "tel", placeholder: "01XXXXXXXXX", autoComplete: "tel", required: true, maxLength: 14, pattern: "(\\+?88)?01[3-9][0-9]{8}" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email", required: false, maxLength: 160 },
] as const;

type Notice = { tone: "success" | "error"; text: string };

function SelectBox({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="relative block">
      <select {...props} className={selectClass}>{children}</select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2" />
    </span>
  );
}

export function PreOrderForm() {
  const { data } = useProducts({ limit: "100" });
  const suggestions = (data?.products ?? []).map((product) => productShortName(product));
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    if (!isBotProtectionSatisfied()) {
      setNotice({ tone: "error", text: "The security check is still running. Please try again in a moment." });
      return;
    }

    const form = event.currentTarget;
    setSending(true);
    setNotice(null);

    try {
      await api.post("/pre-orders", Object.fromEntries(new FormData(form)));
      form.reset();
      setNotice({
        tone: "success",
        text: "Thank you. Your pre-order request is in — our team will call you to confirm availability and delivery.",
      });
    } catch (error) {
      const fallback = "Your pre-order request was not sent. Please try again.";
      // With no reply from the server, axios only has "Network Error".
      const noReply = isAxiosError(error) && !error.response;
      setNotice({ tone: "error", text: noReply ? fallback : formatApiError(error, fallback) });
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-8 space-y-4 rounded-[8px] border border-[#ebebe9] bg-white p-5 sm:p-6">
      {FIELDS.map(({ label, ...field }) => (
        <label key={field.name} className="block text-sm font-medium text-ink">
          {label}
          {field.required ? <span className="text-accent"> *</span> : null}
          <Input {...field} className="mt-1" />
        </label>
      ))}

      <label className="block text-sm font-medium text-ink">
        Product you want to pre-order<span className="text-accent"> *</span>
        <Input
          name="product"
          required
          maxLength={120}
          list="pre-order-products"
          placeholder="e.g. Anker 737 Power Bank"
          className="mt-1"
        />
        <datalist id="pre-order-products">
          {suggestions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      </label>

      <label className="block text-sm font-medium text-ink">
        Quantity<span className="text-accent"> *</span>
        <SelectBox name="quantity" required defaultValue="1">
          {QUANTITIES.map((quantity) => (
            <option key={quantity} value={quantity}>{quantity}</option>
          ))}
        </SelectBox>
      </label>

      <label className="block text-sm font-medium text-ink">
        Anything else?
        <textarea
          name="note"
          rows={3}
          maxLength={500}
          placeholder="Colour, variant, or when you need it"
          className="mt-1 w-full resize-y rounded-xl border border-brand-200 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2"
        />
      </label>

      <label className="flex items-start gap-2 text-sm text-ink-soft">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>You may contact me about this pre-order (we use your details only for this).<span className="text-accent"> *</span></span>
      </label>

      <Button type="submit" size="lg" className="w-full" disabled={sending}>
        {sending ? "Sending..." : "Request pre-order"}
      </Button>

      {notice ? (
        <p role="status" className={`text-center text-sm ${notice.tone === "success" ? "text-success" : "text-accent"}`}>
          {notice.text}
        </p>
      ) : null}
    </form>
  );
}
