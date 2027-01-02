"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { isAxiosError } from "axios";
import { AlertCircle, LoaderCircle, UploadCloud } from "lucide-react";
import { RegistrationSuccess } from "@/components/cubexo/registration-success";
import { CUBEXO_MAX_RECEIPT_BYTES, CUBEXO_RECEIPT_ACCEPT } from "@/constants/cubexo";
import { formatApiError } from "@/lib/api-errors";
import { isBotProtectionSatisfied } from "@/lib/turnstile";
import {
  listCubexoProducts,
  registerCubexoWarranty,
  type CubexoProductOption,
  type CubexoRegistrationConfirmation,
} from "@/services/cubexo-warranty.service";

const today = () => new Date().toISOString().slice(0, 10);

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[12px] font-semibold tracking-[-0.005em] text-black/65">
      {children}
      {required ? <span className="ml-0.5 text-black/35">*</span> : <span className="ml-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-black/30">optional</span>}
    </label>
  );
}

export function CubexoWarrantyForm() {
  const [products, setProducts] = useState<CubexoProductOption[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<File | null>(null);
  const receiptInputRef = useRef<HTMLInputElement>(null);
  const [confirmation, setConfirmation] = useState<CubexoRegistrationConfirmation | null>(null);

  useEffect(() => {
    let active = true;
    listCubexoProducts()
      .then((items) => {
        if (!active) return;
        setProducts(items);
        setProductsError(null);
      })
      .catch((err) => {
        if (!active) return;
        setProductsError(formatApiError(err, "Unable to load products available for warranty registration."));
      })
      .finally(() => {
        if (active) setProductsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? null,
    [products, selectedProductId]
  );
  const maxDate = today();

  const onReceiptChange = (event: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setReceipt(null);
      return;
    }
    const allowedType = ["application/pdf", "image/jpeg", "image/png"].includes(file.type);
    const allowedExtension = /\.(pdf|jpe?g|png)$/i.test(file.name);
    if (!allowedType && !allowedExtension) {
      setReceipt(null);
      event.target.value = "";
      setError("Receipt must be a PDF, JPG, JPEG or PNG file.");
      return;
    }
    if (file.size > CUBEXO_MAX_RECEIPT_BYTES) {
      setReceipt(null);
      event.target.value = "";
      setError("Receipt must be 5 MB or smaller.");
      return;
    }
    setReceipt(file);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    if (!selectedProduct) {
      setError("Select the product you are registering.");
      return;
    }
    if (!isBotProtectionSatisfied()) {
      setError("The security check is still running. Please try again in a moment.");
      return;
    }

    setSending(true);
    try {
      const confirmation = await registerCubexoWarranty(
        {
          customerName: String(formData.get("customerName") ?? "").trim(),
          phoneNumber: String(formData.get("phoneNumber") ?? "").trim(),
          email: String(formData.get("email") ?? "").trim() || undefined,
          productId: selectedProduct.id,
          productName: selectedProduct.productName,
          productModel: selectedProduct.productModel ?? undefined,
          serialNumber: String(formData.get("serialNumber") ?? "").trim(),
          purchaseDate: String(formData.get("purchaseDate") ?? ""),
          purchaseLocation: String(formData.get("purchaseLocation") ?? "").trim(),
        },
        receipt
      );
      setConfirmation(confirmation);
      form.reset();
      setSelectedProductId("");
      setReceipt(null);
    } catch (err) {
      const fallback = "We could not complete your warranty registration. Please try again.";
      const noReply = isAxiosError(err) && !err.response;
      setError(noReply ? fallback : formatApiError(err, fallback));
    } finally {
      setSending(false);
    }
  };

  if (confirmation) {
    return (
      <RegistrationSuccess
        confirmation={confirmation}
        onReset={() => {
          setConfirmation(null);
          setError(null);
        }}
      />
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate={false}
      className="overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_30px_90px_-55px_rgba(0,0,0,0.4)]"
    >
      <div className="border-b border-black/[0.07] px-6 py-7 sm:px-9 sm:py-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-black/40">
          Product warranty registration
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#0a0a0a] sm:text-3xl">
          Register your authorized product.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-black/50">
          Your serial number is checked against CUBEXO HITECH authorized inventory before a
          warranty record is created. Submitting a serial alone does not authenticate a product.
        </p>
      </div>

      <div className="space-y-8 px-6 py-7 sm:px-9 sm:py-9">
        {error ? (
          <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-900/15 bg-red-50 px-4 py-3.5 text-sm text-red-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="leading-6">{error}</p>
          </div>
        ) : null}

        <fieldset>
          <legend className="mb-4 text-base font-semibold tracking-[-0.015em] text-[#0a0a0a]">Customer information</legend>
          <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <FieldLabel htmlFor="customerName" required>Full name</FieldLabel>
              <input id="customerName" name="customerName" type="text" required maxLength={120} autoComplete="name" placeholder="Your full name" className="cubexo-field" />
            </div>
            <div>
              <FieldLabel htmlFor="phoneNumber" required>Phone number</FieldLabel>
              <input id="phoneNumber" name="phoneNumber" type="tel" required maxLength={16} autoComplete="tel" placeholder="01XXXXXXXXX" pattern="(?:\+?88)?01[3-9][0-9]{8}" title="Enter a valid Bangladeshi mobile number, for example 017XXXXXXXX" className="cubexo-field" />
              <p className="mt-1.5 text-[11px] leading-4 text-black/40">Used as the verification factor when checking this warranty.</p>
            </div>
            <div>
              <FieldLabel htmlFor="email">Email address</FieldLabel>
              <input id="email" name="email" type="email" maxLength={200} autoComplete="email" placeholder="you@example.com" className="cubexo-field" />
            </div>
          </div>
        </fieldset>

        <div className="h-px bg-black/[0.06]" />

        <fieldset>
          <legend className="mb-4 text-base font-semibold tracking-[-0.015em] text-[#0a0a0a]">Product information</legend>
          <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <FieldLabel htmlFor="productId" required>Product name</FieldLabel>
              <select
                id="productId"
                name="productId"
                required
                value={selectedProductId}
                onChange={(event) => setSelectedProductId(event.target.value)}
                disabled={productsLoading || products.length === 0}
                className="cubexo-field disabled:cursor-not-allowed disabled:bg-black/[0.03] disabled:text-black/45"
              >
                <option value="">{productsLoading ? "Loading products..." : "Select your product"}</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.productName}{product.productModel ? ` — ${product.productModel}` : ""}
                  </option>
                ))}
              </select>
              {productsError ? (
                <p className="mt-2 text-[12px] leading-5 text-red-800">{productsError}</p>
              ) : !productsLoading && products.length === 0 ? (
                <p className="mt-2 text-[12px] leading-5 text-black/45">
                  No products are currently open for warranty registration. Please check back soon.
                </p>
              ) : null}
            </div>

            <div>
              <FieldLabel htmlFor="productModel">Product model</FieldLabel>
              <input
                id="productModel"
                type="text"
                readOnly
                tabIndex={-1}
                value={selectedProduct?.productModel ?? ""}
                placeholder="Filled from the selected product"
                className="cubexo-field bg-black/[0.025] text-black/60"
              />
            </div>
            <div>
              <FieldLabel htmlFor="serialNumber" required>Serial number</FieldLabel>
              <input id="serialNumber" name="serialNumber" type="text" required maxLength={60} autoCapitalize="characters" spellCheck={false} autoComplete="off" placeholder="Printed on the product or box" className="cubexo-field uppercase placeholder:normal-case" />
            </div>
            <div>
              <FieldLabel htmlFor="purchaseDate" required>Purchase date</FieldLabel>
              <input id="purchaseDate" name="purchaseDate" type="date" required max={maxDate} className="cubexo-field" />
            </div>
            <div>
              <FieldLabel htmlFor="purchaseLocation" required>Purchase location / shop name</FieldLabel>
              <input id="purchaseLocation" name="purchaseLocation" type="text" required maxLength={160} placeholder="Where you bought the product" className="cubexo-field" />
            </div>
          </div>

          {selectedProduct ? (
            <p className="mt-4 rounded-xl bg-black/[0.035] px-3.5 py-2.5 text-[12px] leading-5 text-black/55">
              Warranty duration for this product:{" "}
              <span className="font-semibold text-black/75">
                {selectedProduct.warrantyDurationMonths} {selectedProduct.warrantyDurationMonths === 1 ? "month" : "months"}
              </span>{" "}
              from the purchase date, subject to the CUBEXO HITECH warranty policy.
            </p>
          ) : null}
        </fieldset>

        <div className="h-px bg-black/[0.06]" />

        <fieldset>
          <legend className="mb-1 text-base font-semibold tracking-[-0.015em] text-[#0a0a0a]">
            Purchase receipt
          </legend>
          <p className="mb-4 text-[12px] leading-5 text-black/45">
            Optional. PDF, JPG or PNG up to 5 MB. Stored privately and visible only to authorized
            warranty administrators.
          </p>
          <label
            htmlFor="receipt"
            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-black/20 bg-[#fafaf9] px-4 py-4 transition-colors hover:border-black/35 hover:bg-white"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black/[0.05] text-black/55">
              <UploadCloud className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-[#0a0a0a]">
                {receipt ? receipt.name : "Upload invoice or purchase receipt"}
              </span>
              <span className="mt-0.5 block text-[11px] text-black/40">
                {receipt ? `${(receipt.size / 1024).toFixed(0)} KB selected` : "Optional — you can also provide it later for a claim"}
              </span>
            </span>
            <input
              ref={receiptInputRef}
              id="receipt"
              name="receipt"
              type="file"
              accept={CUBEXO_RECEIPT_ACCEPT}
              onChange={onReceiptChange}
              className="sr-only"
            />
          </label>
          {receipt ? (
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                if (receiptInputRef.current) receiptInputRef.current.value = "";
              }}
              className="mt-2 text-[11px] font-medium text-black/45 underline underline-offset-2 hover:text-black"
            >
              Remove receipt
            </button>
          ) : null}
        </fieldset>

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[11px] leading-5 text-black/40">
            By registering, you confirm the information is accurate. CUBEXO HITECH may contact you
            about this registration and warranty service.
          </p>
          <button
            type="submit"
            disabled={sending || productsLoading || products.length === 0}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0a0a0a] px-7 text-sm font-semibold text-white transition-all hover:bg-[#262626] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {sending ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            {sending ? "Verifying & registering..." : "Register warranty"}
          </button>
        </div>
      </div>
    </form>
  );
}
