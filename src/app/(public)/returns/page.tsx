import type { Metadata } from "next";
import Link from "next/link";
import { PolicyContactDetails, PolicyLayout, PolicyList, PolicySection } from "@/components/common/policy-layout";
import { POLICY_LAST_UPDATED, SITE_EMAIL, SITE_NAME, WARRANTY_MONTHS } from "@/constants/site";

export const metadata: Metadata = {
  title: "Return and Refund Policy",
  description:
    "Helix return, replacement, cancellation and refund policy for mobile accessories and sound products ordered in Bangladesh.",
};

// Consumer return terms tailored to Helix. Confirm final commercial terms with the business before launch.
export default function ReturnAndRefundPolicyPage() {
  return (
    <PolicyLayout
      title="Return and Refund Policy"
      intro={`${SITE_NAME} is committed to providing a reliable and transparent shopping experience. Every product we sell is brand-new and sourced through authorised channels. If you are not satisfied with your purchase, this policy explains when you may request a return, exchange or refund and how your request will be handled.`}
      updated={POLICY_LAST_UPDATED}
    >
      <PolicySection title="1. Our Commitment">
        <p>
          We want you to be confident about every purchase. All products we sell are brand-new and sourced
          through authorised channels. If you are not satisfied with your purchase because of a covered issue,
          please contact us and we will try to resolve it fairly.
        </p>
        <p>
          This policy covers orders placed on helixbangladesh.com for mobile accessories and sound products.
          It should be read together with our Warranty Policy and Terms and Conditions.
        </p>
      </PolicySection>

      <PolicySection title="2. Cancellation Before Shipment">
        <p>
          You may cancel an order at any time before it has been dispatched. Contact us as soon as possible
          through our{" "}
          <Link href="/contact" className="text-accent underline">
            customer support
          </Link>{" "}
          or at{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="text-accent underline">
            {SITE_EMAIL}
          </a>{" "}
          with your order number.
        </p>
        <p>
          Cash on Delivery orders are not prepaid, so a cancellation before shipment costs you nothing. If
          you cancel after your parcel has already been dispatched, the request will be handled under the
          return terms below and delivery charges may not be refundable.
        </p>
      </PolicySection>

      <PolicySection title="3. When You Can Request a Return, Exchange or Refund">
        <p>
          You may contact us to request a return, exchange or refund if you received a product that is
          damaged, defective, incorrect or not as described. Examples include:
        </p>
        <PolicyList>
          <li>The product arrived physically damaged or defective.</li>
          <li>You received the wrong product, model, colour or variant from what you ordered.</li>
          <li>The product is materially different from the description on our website.</li>
          <li>A delivered item is missing from your parcel.</li>
          <li>You received a size, colour or style mismatch that prevents you from using the product as intended.</li>
        </PolicyList>
        <p>
          <strong className="font-semibold text-ink/75">Reporting windows.</strong> For physical damage,
          missing items, defective-on-arrival products or wrong items, please contact us within{" "}
          <strong className="font-semibold text-ink/75">48 hours of delivery</strong> so we can investigate
          promptly and raise the matter with our delivery partner if needed.
        </p>
        <p>
          For other eligible exchange requests, such as an unused product in its original sealed packaging
          that you no longer want, please contact us within{" "}
          <strong className="font-semibold text-ink/75">7 days of delivery</strong>. Such requests are
          subject to inspection and approval, and may be refused where the product cannot be resold as new.
          Return delivery charges for change-of-mind requests are borne by the customer.
        </p>
      </PolicySection>

      <PolicySection title="4. Items That Are Not Eligible">
        <p>For hygiene, safety and quality reasons, we may not accept a return or exchange where:</p>
        <PolicyList>
          <li>The product was damaged after delivery by the customer, for example through drops, liquid, cuts or misuse.</li>
          <li>The product has been used, worn, altered, washed, soiled or installed.</li>
          <li>The original packaging, protective films, tags, labels, manuals, cables, accessories or invoice are missing or damaged.</li>
          <li>In-ear audio products, such as earbuds or earphones, have been opened or used, except where they arrived defective or damaged.</li>
          <li>The item was sold as part of a clearance, final-sale or special discount offer, unless it arrived defective or damaged.</li>
          <li>The product is a combo or bundle and you want to return only one component. Unless an item was damaged or defective on arrival, a combo should be returned as a complete set.</li>
          <li>The request is for a compatibility issue that was clearly disclosed on the product page, such as an incompatible connector type, where the product otherwise matches the description.</li>
        </PolicyList>
        <p>
          Warranty claims for defects that appear after the reporting window are handled under our{" "}
          <Link href="/warranty-policy" className="text-accent underline">
            Warranty Policy
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection title="5. How to Request a Return, Exchange or Refund">
        <p>Please follow these steps so we can handle your request quickly:</p>
        <ol className="list-decimal space-y-2 pl-5 marker:font-medium marker:text-black/60">
          <li>
            <strong className="font-semibold text-ink/75">Contact us first.</strong> Reach out through our{" "}
            <Link href="/contact" className="text-accent underline">
              contact page
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="text-accent underline">
              {SITE_EMAIL}
            </a>{" "}
            with your order number or invoice, the product details and a clear description of the problem.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Send photos or video.</strong> Attach clear photos
            of the product, defect or damage, packaging and labels. A short unboxing video is very helpful for
            transit-damage claims.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Wait for confirmation.</strong> Our customer-care
            team will review your request and tell you whether it is approved and how to send the item back.
            Please do not send an item without contacting us first.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Prepare the package.</strong> Pack the product
            securely with all original accessories, packaging, manuals, tags and the invoice.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Send or hand over the item.</strong> Once your
            return is approved, send the item within 7 days using the method we instruct, or hand it over to
            our arranged courier or pickup person.
          </li>
        </ol>
      </PolicySection>

      <PolicySection title="6. Inspection and Resolution Time">
        <p>
          Once we receive a returned product, we inspect it to confirm the issue and check that it meets the
          conditions of this policy. We may also ask the brand or an authorised service provider to inspect
          it.
        </p>
        <p>
          After inspection, we will tell you the outcome. For valid claims we may offer a replacement, repair,
          exchange or refund as appropriate. We aim to complete inspection and resolution within 3–7 working
          days after receiving the product. For deliveries outside Dhaka, unusual circumstances or when a
          part or replacement is unavailable, it may take up to 10 working days or longer. We will keep you
          informed.
        </p>
      </PolicySection>

      <PolicySection title="7. Return Delivery Charges">
        <p>Who pays for return delivery depends on why the item is being returned:</p>
        <PolicyList>
          <li>
            <strong className="font-semibold text-ink/75">We bear the standard return charge</strong> where
            the product arrived damaged or defective, the wrong item was delivered, an item was missing, or
            the product is materially not as described. We may arrange pickup or reimburse reasonable
            standard courier charges within Bangladesh.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">You bear the return charge</strong> for
            change-of-mind returns, buyer-remorse exchanges, or returns caused by customer misuse or damage.
            Original delivery charges are generally not refundable in these cases.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Rejected claims.</strong> If a returned item does
            not qualify after inspection, we will contact you and may return it to you at your cost. We will
            hold rejected items for a reasonable period for collection.
          </li>
        </PolicyList>
      </PolicySection>

      <PolicySection title="8. Refunds">
        <p>We may issue a refund where:</p>
        <PolicyList>
          <li>We are unable to deliver your ordered product after acceptance and you have paid for it.</li>
          <li>An order is cancelled or invalidated because of a system error, pricing error or incorrect product information.</li>
          <li>You received a completely different product and we cannot provide the correct item.</li>
          <li>We approve a valid return or warranty claim and cannot provide a replacement or repair.</li>
          <li>You cancel an order before shipment and have already paid for it.</li>
        </PolicyList>
        <p>
          Under Cash on Delivery, no payment is collected before delivery. If you already paid cash at delivery
          and a refund is approved, we will ask for your preferred bKash, Nagad or bank account details and
          arrange the refund within 5–7 working days after approval and receipt of complete details. Mobile
          financial service or bank delays may occasionally add time beyond our control.
        </p>
        <p>
          If online card or payment gateway options are introduced in future, approved refunds for those
          payments will normally be sent back through the original payment method. Card or gateway refunds
          may take 7–15 working days depending on the bank, card issuer or payment provider.
        </p>
      </PolicySection>

      <PolicySection title="9. Important Refund Conditions">
        <PolicyList>
          <li>
            If an order received a cashback, discount or free-delivery benefit that is tied to the order, an
            amount equal to that benefit may be deducted from the final refund where the returned item no
            longer qualifies for the offer.
          </li>
          <li>Delivery charges already paid are refunded only where the return is due to our error or a damaged, defective, wrong or missing item.</li>
          <li>If a returned item does not meet the original-condition requirements of this policy, we may reject the refund or replacement request.</li>
          <li>Refunds are issued only after inspection and verification of the returned product and the information we need to send the money.</li>
          <li>We cannot refund cash amounts using a different person&apos;s account without confirming the payment details with you.</li>
        </PolicyList>
      </PolicySection>

      <PolicySection title="10. Damaged Parcels and Missing Items">
        <p>
          For Cash on Delivery orders, please inspect the parcel in front of the delivery person where
          possible. If the outer box looks badly damaged, tell the delivery person and contact us as soon as
          possible. Please report any physical damage, missing item or wrong product within 48 hours of
          delivery, with photos of the parcel, labels, product and, if available, an unboxing video. Reports
          made promptly help us resolve claims faster.
        </p>
      </PolicySection>

      <PolicySection title="11. Relationship with Warranty">
        <p>
          Returns and refunds are separate from warranty coverage. A product that develops a manufacturing
          defect after delivery may qualify for warranty service for {WARRANTY_MONTHS} months from purchase
          under our Warranty Policy. Replacement products provided under warranty or return do not start a new
          warranty period; the remaining warranty continues from the original purchase date unless we confirm
          otherwise in writing.
        </p>
      </PolicySection>

      <PolicySection title="12. Related Policies">
        <p>
          Please also read our{" "}
          <Link href="/terms" className="text-accent underline">
            Terms and Conditions
          </Link>
          ,{" "}
          <Link href="/warranty-policy" className="text-accent underline">
            Warranty Policy
          </Link>
          ,{" "}
          <Link href="/delivery" className="text-accent underline">
            Delivery Policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-accent underline">
            Privacy Policy
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection title="13. Contact Us">
        <p>To start a return, refund or exchange request, or if you have any questions, please contact us:</p>
        <PolicyContactDetails />
      </PolicySection>
    </PolicyLayout>
  );
}
