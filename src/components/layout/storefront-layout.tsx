"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { BackToTop } from "@/components/layout/back-to-top";
import { ChatButtons } from "@/components/layout/chat-buttons";
import { Footer } from "@/components/layout/footer";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { Navbar } from "@/components/layout/navbar";
import { PromotionCampaign } from "@/components/common/promotion-campaign";
import { CartDrawer } from "@/components/cart/cart-summary";
import { CUBEXO_BASE_PATH } from "@/constants/cubexo";

/**
 * The CUBEXO HITECH warranty pages are a separate brand surface inside the same
 * app. They keep the shared providers/fonts, but not HELIX's navigation, cart,
 * footer or floating storefront controls.
 */
export function StorefrontLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isCubexo = pathname === CUBEXO_BASE_PATH || pathname?.startsWith(`${CUBEXO_BASE_PATH}/`);

  if (isCubexo) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <PromotionCampaign />
      <BackToTop />
      <ChatButtons />
      <div className="flex flex-1 flex-col bg-[#06070a]">
        <main className="relative flex-1 overflow-clip rounded-b-[32px] bg-surface sm:rounded-b-[64px] lg:rounded-b-[96px]">
          {children}
        </main>
        <Footer />
      </div>
      <MobileBottomBar />
    </>
  );
}
