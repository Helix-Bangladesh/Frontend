import api from "@/lib/axios";

export type CubexoProductOption = {
  id: string;
  productName: string;
  productModel: string | null;
  productCategory: string;
  warrantyDurationMonths: number;
};

export type CubexoWarrantyRegistrationInput = {
  customerName: string;
  phoneNumber: string;
  email?: string;
  productId: string;
  productName: string;
  productModel?: string;
  serialNumber: string;
  purchaseDate: string;
  purchaseLocation: string;
};

export type CubexoRegistrationConfirmation = {
  registrationReference: string;
  customerName: string;
  productName: string;
  productModel: string | null;
  serialNumber: string;
  purchaseDate: string | null;
  warrantyStartDate: string | null;
  warrantyExpirationDate: string | null;
  warrantyDurationMonths: number;
  registrationStatus: string;
  invoiceAttached: boolean;
};

export type CubexoWarrantyCheckInput = {
  serialNumber?: string;
  registrationReference?: string;
  phoneNumber: string;
};

export type CubexoWarrantyCheckResult =
  | { found: false; warrantyStatus: "Not Registered" }
  | {
      found: true;
      productName: string;
      productModel: string | null;
      maskedSerialNumber: string;
      purchaseDate: string | null;
      warrantyStartDate: string | null;
      warrantyExpirationDate: string | null;
      warrantyDurationMonths: number;
      warrantyStatus: "Active" | "Expired" | "Pending Verification" | "Under Review" | "Revoked";
    };

export async function listCubexoProducts(): Promise<CubexoProductOption[]> {
  const response = await api.get<{ success: boolean; products: CubexoProductOption[] }>(
    "/cubexo/products"
  );
  return response.data.products ?? [];
}

export async function registerCubexoWarranty(
  input: CubexoWarrantyRegistrationInput,
  receipt?: File | null
): Promise<CubexoRegistrationConfirmation> {
  const formData = new FormData();
  formData.append("customerName", input.customerName);
  formData.append("phoneNumber", input.phoneNumber);
  if (input.email?.trim()) formData.append("email", input.email.trim());
  formData.append("productId", input.productId);
  formData.append("productName", input.productName);
  if (input.productModel?.trim()) formData.append("productModel", input.productModel.trim());
  formData.append("serialNumber", input.serialNumber);
  formData.append("purchaseDate", input.purchaseDate);
  formData.append("purchaseLocation", input.purchaseLocation);
  if (receipt) formData.append("file", receipt);

  const response = await api.post<{ success: boolean; registration: CubexoRegistrationConfirmation }>(
    "/cubexo/warranty",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data.registration;
}

export async function checkCubexoWarranty(
  input: CubexoWarrantyCheckInput
): Promise<CubexoWarrantyCheckResult> {
  const response = await api.post<{ success: boolean; result: CubexoWarrantyCheckResult }>(
    "/cubexo/check-warranty",
    input
  );
  return response.data.result;
}
