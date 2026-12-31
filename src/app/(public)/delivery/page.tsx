import type { Metadata } from "next";
import Link from "next/link";
import { PolicyContactDetails, PolicyLayout, PolicyList, PolicySection } from "@/components/common/policy-layout";
import { POLICY_LAST_UPDATED, SITE_NAME } from "@/constants/site";

export const metadata: Metadata = {
  title: "Delivery Policy",
  description:
    "Helix delivery policy for Bangladesh: delivery areas, estimated times, charges, Cash on Delivery, order processing and courier terms.",
  alternates: { canonical: "/delivery" },
};

// Adapted from common Bangladesh courier practices. Confirm the final timelines and charges against your live checkout settings.
export default function DeliveryPolicyPage() {
  return (
    <PolicyLayout
      title="Delivery Policy"
      intro={`At ${SITE_NAME}, we are committed to delivering your mobile accessories and sound products safely and reliably across Bangladesh. This policy explains our delivery areas, estimated timelines, charges and what to expect when your parcel arrives.`}
      updated={POLICY_LAST_UPDATED}
    >
      <PolicySection title="1. Where We Deliver">
        <p>
          We deliver to addresses across Bangladesh through our delivery arrangements and third-party courier
          partners. You can place an order from anywhere in the world, provided the final delivery address is
          within Bangladesh.
        </p>
        <p>
          We do not currently offer international delivery. If an address is outside our courier coverage, we
          will contact you and cancel or adjust the order where necessary.
        </p>
      </PolicySection>

      <PolicySection title="2. Estimated Delivery Times">
        <p>Delivery times are estimates in business days after your order has been processed and handed to our delivery partner:</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-ink/80">
                <th className="py-2.5 pr-4 font-semibold">Delivery location</th>
                <th className="py-2.5 font-semibold">Estimated delivery time</th>
              </tr>
            </thead>
            <tbody className="text-ink/60">
              <tr className="border-b border-border/70">
                <td className="py-2.5 pr-4">Inside Dhaka city</td>
                <td className="py-2.5">1–2 business days</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2.5 pr-4">Dhaka suburban areas</td>
                <td className="py-2.5">Usually 2–4 business days, depending on the area</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2.5 pr-4">Outside Dhaka</td>
                <td className="py-2.5">2–4 business days</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4">Remote or difficult-to-reach areas</td>
                <td className="py-2.5">Up to 5 business days</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Business days are Saturday to Thursday, excluding public holidays. Delivery times are estimates, not
          guaranteed dates. Public holidays, weekends, adverse weather, road conditions or courier load can
          add time.
        </p>
      </PolicySection>

      <PolicySection title="3. Order Processing Time">
        <p>
          We aim to review, confirm and hand over confirmed orders on our business days. Orders placed after
          6:00 PM, on a Friday or on a public holiday may begin processing on the next business day.
        </p>
        <p>
          Processing is subject to product availability, complete and accurate customer information, and any
          order verification we reasonably require. Processing time and delivery time are separate; the
          delivery estimate starts once your parcel is handed to the delivery partner.
        </p>
      </PolicySection>

      <PolicySection title="4. Delivery Charges">
        <p>
          Delivery charges depend mainly on your delivery area. They may also reflect the delivery method,
          order value, dimensions or weight of the parcel where applicable, and any free-delivery threshold or
          promotional campaign running at the time.
        </p>
        <p>
          The exact delivery charge for your order is shown at checkout before you confirm it. If your order
          qualifies for free delivery or a delivery discount, the benefit will be shown at checkout. Charges
          may change from time to time, but the amount confirmed on an accepted order will be honoured.
        </p>
      </PolicySection>

      <PolicySection title="5. Payment on Delivery">
        <p>
          Our online checkout currently uses Cash on Delivery. You pay in cash when the parcel reaches you.
          Please keep the exact amount ready for the delivery person, as couriers may not be able to provide
          change.
        </p>
        <p>
          We do not collect advance payment for Cash on Delivery orders. If you are not present or cannot pay
          for the parcel when it arrives, the delivery may fail and the parcel may return to us.
        </p>
      </PolicySection>

      <PolicySection title="6. Delivery Partners and Methods">
        <p>
          We work with trusted third-party courier and delivery services to reach customers across Bangladesh.
          The delivery partner and service type may vary depending on your location, parcel size and current
          operational availability.
        </p>
        <p>
          Where the courier provides tracking, we will share tracking details or update your order status so
          you can follow your parcel. Our delivery partners may contact you by phone when they are on the way.
        </p>
      </PolicySection>

      <PolicySection title="7. Providing the Correct Delivery Information">
        <p>
          Please provide an accurate and complete delivery address, including division, district, area or
          thana, a detailed street address and a nearby landmark where helpful. You must also provide an
          active phone number that is reachable on delivery day.
        </p>
        <p>
          You are responsible for the accuracy of the information you provide. If the address is incomplete or
          incorrect, or if we cannot reach you, delivery may be delayed or cancelled and the parcel may be
          returned to us. If you notice a mistake after ordering, contact us immediately; we will try to
          update the details before dispatch but cannot guarantee changes once the parcel is with the
          courier.
        </p>
      </PolicySection>

      <PolicySection title="8. Inspecting Your Parcel on Delivery">
        <p>
          Please inspect the outer packaging when your parcel arrives. For Cash on Delivery orders, where the
          courier allows, check the parcel for visible damage in front of the delivery person before paying.
          If the packaging looks badly damaged, open, wet or tampered with, note it with the courier if
          possible and contact us promptly.
        </p>
        <p>
          Check that the product and accessories match your order. If you find a damaged, defective, wrong or
          missing item, please report it within 48 hours of delivery as described in our{" "}
          <Link href="/returns" className="text-accent underline">
            Return and Refund Policy
          </Link>
          . Keep the outer box, inner packaging, labels and product together until the issue is resolved.
        </p>
      </PolicySection>

      <PolicySection title="9. Delays Outside Our Control">
        <p>
          While we work hard to meet every estimate, delivery may occasionally be delayed because of:
        </p>
        <PolicyList>
          <li>Product availability or stock verification.</li>
          <li>Severe weather, flooding, natural disasters or road closures.</li>
          <li>Political unrest, strikes, blockades or government restrictions.</li>
          <li>Public holidays, weekends or peak shopping periods.</li>
          <li>Courier capacity, transportation disruption or failed delivery attempts.</li>
          <li>Incorrect or incomplete address or an unreachable phone number.</li>
          <li>Other operational circumstances beyond our reasonable control.</li>
        </PolicyList>
        <p>
          We cannot guarantee a specific delivery time unless we expressly confirm it. If a significant delay
          affects your order, we will try to inform you and keep you updated.
        </p>
      </PolicySection>

      <PolicySection title="10. Failed, Refused or Disqualified Deliveries">
        <p>We may cancel, hold or return a parcel if:</p>
        <PolicyList>
          <li>Your phone number is unreachable or not answered after multiple attempts by the delivery personnel.</li>
          <li>Delivery is repeatedly rescheduled or refused at the door.</li>
          <li>The delivery address is incomplete, inaccurate or outside the courier&apos;s coverage area.</li>
          <li>Payment for a Cash on Delivery order is not available when the parcel arrives.</li>
          <li>We suspect fraud, misuse or an unsafe delivery situation.</li>
        </PolicyList>
        <p>
          If a delivery fails, the parcel will usually return to us. We may contact you to arrange a
          redelivery where possible. Redelivery may be subject to an additional delivery charge. Repeated
          failed or refused deliveries may limit the availability of Cash on Delivery for future orders.
        </p>
      </PolicySection>

      <PolicySection title="11. Lost or Damaged in Transit">
        <p>
          If your parcel appears to be lost or is damaged during transit, please contact us as soon as you
          notice and no later than 48 hours after the recorded delivery for visible damage. We will raise an
          investigation with our delivery partner and, where appropriate, arrange a replacement, repair or
          refund under our Return and Refund Policy. Please keep all packaging and provide any photos or
          unboxing video you have, as courier investigations often require them.
        </p>
      </PolicySection>

      <PolicySection title="12. Tracking Your Order">
        <p>
          You can follow your order from your account under My Orders once signed in, or use our{" "}
          <Link href="/track-order" className="text-accent underline">
            Track Order
          </Link>{" "}
          page with your order number and phone number. Order status may take a little time to update after a
          courier scan.
        </p>
      </PolicySection>

      <PolicySection title="13. Related Policies">
        <p>
          Please also read our{" "}
          <Link href="/terms" className="text-accent underline">
            Terms and Conditions
          </Link>
          ,{" "}
          <Link href="/returns" className="text-accent underline">
            Return and Refund Policy
          </Link>
          ,{" "}
          <Link href="/warranty-policy" className="text-accent underline">
            Warranty Policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-accent underline">
            Privacy Policy
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection title="14. Contact Us">
        <p>If you have a question about a delivery or need help with your parcel, please contact us:</p>
        <PolicyContactDetails />
      </PolicySection>
    </PolicyLayout>
  );
}
