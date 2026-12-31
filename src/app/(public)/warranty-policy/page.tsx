import type { Metadata } from "next";
import Link from "next/link";
import { PolicyContactDetails, PolicyLayout, PolicyList, PolicySection } from "@/components/common/policy-layout";
import { POLICY_LAST_UPDATED, SITE_EMAIL, SITE_NAME, WARRANTY_MONTHS } from "@/constants/site";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description: `Helix warranty policy for mobile accessories and sound products: ${WARRANTY_MONTHS}-month coverage, exclusions and how to claim.`,
  alternates: { canonical: "/warranty-policy" },
};

// Consumer warranty policy tailored to Helix. Have the final wording reviewed under Bangladesh law before launch.
export default function WarrantyPolicyPage() {
  return (
    <PolicyLayout
      title="Warranty Policy"
      intro={`${SITE_NAME} is committed to standing behind the products we sell. This Warranty Policy explains the coverage provided by Helix, the exclusions that apply, and the procedure for making a warranty claim on eligible mobile accessories and sound products purchased in Bangladesh.`}
      updated={POLICY_LAST_UPDATED}
    >
      <PolicySection title="1. Warranty Coverage">
        <p>
          Unless a different warranty period is clearly stated on the product page or in the documents supplied
          with the product, {SITE_NAME} products carry a{" "}
          <strong className="font-semibold text-ink/75">{WARRANTY_MONTHS}-month warranty</strong> against
          manufacturing defects, starting from the date of purchase shown on your invoice or order record.
        </p>
        <p>
          This warranty covers defects in materials or workmanship that appear during normal use of the
          product as intended. If a covered defect is confirmed after inspection, we may repair the product,
          replace it, or provide another suitable remedy such as a refund or credit, subject to this policy.
        </p>
        <p>
          Some brands may provide their own manufacturer or brand warranty in addition to or instead of the
          Helix warranty. Where product documentation or the product page mentions such coverage, the terms of
          that warranty provider may also apply. Where a brand or authorised service centre makes the final
          decision, we will help facilitate the process but cannot guarantee a particular outcome.
        </p>
      </PolicySection>

      <PolicySection title="2. What Is Covered">
        <p>Subject to the exclusions below, warranty coverage includes:</p>
        <PolicyList>
          <li>
            Manufacturing defects that stop a product from powering on, charging, connecting, pairing or
            operating as described under normal use.
          </li>
          <li>Faults in materials or workmanship that are not caused by accident, misuse or normal wear.</li>
          <li>Audio issues such as a driver or speaker failure with no sign of physical, liquid or electrical damage.</li>
          <li>Charging or connection faults that occur during proper use with compatible equipment.</li>
        </PolicyList>
      </PolicySection>

      <PolicySection title="3. Warranty Period and Proof of Purchase">
        <p>
          The warranty period begins on the purchase date. For products bought from Helix, your order number,
          invoice, receipt or order confirmation is proof of purchase and shows the purchase date. We may also
          ask for the product model or serial number where one is printed on the product or packaging.
        </p>
        <p>
          Keep your proof of purchase safe. If you cannot show that a product is still within warranty, we may
          be unable to process the claim. We recommend registering your product on our{" "}
          <Link href="/warranty-registration" className="text-accent underline">
            Warranty Registration
          </Link>{" "}
          page shortly after purchase; registration helps us find your product details faster but does not
          extend or replace the proof of purchase requirement.
        </p>
      </PolicySection>

      <PolicySection title="4. Warranty Exclusions">
        <p>
          Warranty coverage does not apply to every problem. We may decline a claim where the issue was not
          caused by a manufacturing defect, including:
        </p>

        <h3>Damage and misuse</h3>
        <PolicyList>
          <li>Physical or accidental damage, such as drops, cracks, dents, bent connectors, cuts, scratches or stains.</li>
          <li>Liquid, water, moisture or sweat damage beyond the product&apos;s stated resistance limits.</li>
          <li>Burn marks, melted parts, power surges, lightning or electrical damage from incorrect voltage, faulty chargers or unsuitable power sources.</li>
          <li>Overheating caused by covering the product or using it contrary to its instructions.</li>
          <li>Damage from sand, dust, dirt or foreign objects blocking ports, buttons, speaker grilles or charging contacts.</li>
          <li>Damage caused by misuse, negligence, mishandling, improper storage or failure to follow the product instructions.</li>
        </PolicyList>

        <h3>Unauthorised work and tampering</h3>
        <PolicyList>
          <li>Repair, disassembly, modification or servicing by anyone other than us, the manufacturer or an authorised service provider.</li>
          <li>Removed, altered, damaged or unreadable serial numbers, warranty stickers, labels or seals.</li>
          <li>Use of non-compatible cables, chargers, batteries, accessories or equipment that are not suitable for the product.</li>
        </PolicyList>

        <h3>Normal use and wear</h3>
        <PolicyList>
          <li>Normal wear and tear, including cosmetic scratches, fading, stretched ports or marked charging contacts.</li>
          <li>Consumable parts that naturally degrade with use, such as ear tips, silicone covers, batteries losing capacity over time, or charging cables whose connectors wear through normal bending.</li>
          <li>Changes in battery capacity or playback time that are within normal degradation for the product&apos;s age and usage.</li>
          <li>Sound or performance differences that are within the manufacturer&apos;s stated tolerances or are a matter of personal preference rather than a malfunction.</li>
        </PolicyList>

        <h3>Accessories and bundled items</h3>
        <PolicyList>
          <li>
            Extra accessories supplied free with a main product, such as pouches, straps, remote controls or
            bundled cables that are not the product being sold, unless the product page states they are
            covered. Cables, chargers, adapters and earphones sold as standalone products are covered as the
            purchased product.
          </li>
          <li>Damage to the product caused by an accessory that is not approved or suitable for it.</li>
        </PolicyList>

        <h3>Product specifications and compatibility</h3>
        <PolicyList>
          <li>Issues caused by using the product outside the manufacturer&apos;s stated specifications or user manual.</li>
          <li>Incompatibility with a device, software version, operating system, application or setup that was not represented as compatible in the product listing.</li>
          <li>Claims relating to expected regional language support where the product documentation clearly states the supported language.</li>
        </PolicyList>

        <h3>Unauthorised sources and end-of-life products</h3>
        <PolicyList>
          <li>Products not supplied by {SITE_NAME} or an authorised Helix dealer or sales channel, or where the invoice or serial details do not match our records.</li>
          <li>Products that have reached the end of their normal service life due to age or heavy use.</li>
        </PolicyList>
      </PolicySection>

      <PolicySection title="5. How to Make a Warranty Claim">
        <p>If you believe your product has a covered fault, please follow these steps:</p>
        <ol className="list-decimal space-y-2 pl-5 marker:font-medium marker:text-black/60">
          <li>
            <strong className="font-semibold text-ink/75">Register or gather your details.</strong> If you
            have not already registered the product, visit{" "}
            <Link href="/warranty-registration" className="text-accent underline">
              Warranty Registration
            </Link>{" "}
            and submit the requested information. Also keep your invoice, order number, product model and
            serial number ready.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Contact customer care.</strong> Reach us through our{" "}
            <Link href="/contact" className="text-accent underline">
              contact page
            </Link>{" "}
            or{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="text-accent underline">
              {SITE_EMAIL}
            </a>{" "}
            with your order number, product details, purchase date, a clear description of the fault and
            photos or a short video showing the issue.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Receive instructions.</strong> Our team will review
            the information and tell you whether the product needs to be sent for inspection, where to send
            it and how to pack it. Please do not send any item without contacting us first.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Send the product.</strong> Pack the product safely
            with all supplied accessories and, where relevant, the original packaging. Unless we agree
            otherwise, you are responsible for the cost of sending the product to us for inspection. We will
            tell you how to send it; please do not send cash-on-delivery parcels unless instructed.
          </li>
          <li>
            <strong className="font-semibold text-ink/75">Inspection and resolution.</strong> Once the
            product reaches us, it will be inspected by our service team and, where necessary, the brand or
            an authorised service provider.
          </li>
        </ol>
      </PolicySection>

      <PolicySection title="6. Claim Resolution and Timing">
        <p>
          Valid warranty claims are usually resolved within 3–7 working days after the product is received by
          our service team. Some cases may take a few additional days, for example when a part is not in
          stock, a brand service centre is involved, or the product is outside Dhaka. We will keep you updated
          on the status.
        </p>
        <p>Depending on the inspection outcome, we may:</p>
        <PolicyList>
          <li>Repair the product free of charge using suitable parts.</li>
          <li>Replace the product with the same model or a functionally equivalent model.</li>
          <li>If neither repair nor replacement is reasonably available, offer a refund or credit for the confirmed defect, taking into account the product&apos;s condition and age where appropriate.</li>
        </PolicyList>
        <p>
          Replacement products may be new or equivalent, and any remaining warranty period will continue from
          the original purchase date unless we tell you otherwise.
        </p>
      </PolicySection>

      <PolicySection title="7. Rejected Warranty Claims">
        <p>
          If a product does not qualify for warranty service, we will explain the reason. We may return the
          product to you, and you may need to bear the delivery cost. You may also choose to proceed with a
          paid repair if parts and service are available.
        </p>
        <p>
          We will hold rejected products for a reasonable period for collection. Please contact us to arrange
          return or collection; we are not responsible for items left with us beyond that period without
          arranging collection.
        </p>
      </PolicySection>

      <PolicySection title="8. Post-Warranty and Out-of-Warranty Support">
        <p>
          If your warranty period has ended, or the issue is not covered, we may still be able to help with
          paid repair or replacement parts, depending on availability. Any such service will be subject to a
          service charge and the cost of parts, if applicable. We will tell you the estimated cost before work
          begins.
        </p>
        <p>
          If a product model has been discontinued and a repair or replacement is not possible, we will
          discuss the available options with you, which may include a replacement with a similar product or a
          refund or credit where appropriate.
        </p>
      </PolicySection>

      <PolicySection title="9. Serial Numbers and Product Inspection">
        <p>
          Some products carry a serial or model number on the device or packaging. To help prevent fraud, we
          may record these details and check them against the product supplied to you. We may need to inspect
          the product physically before making a final warranty decision. Photos and descriptions alone may
          not be sufficient to confirm a manufacturing fault.
        </p>
      </PolicySection>

      <PolicySection title="10. Your Rights">
        <p>
          Your warranty rights are in addition to any rights you may have under applicable consumer protection
          law in Bangladesh. Nothing in this Warranty Policy is intended to exclude or limit any right that
          cannot be excluded or limited under applicable law. If you are unsure whether your product qualifies,
          contact us and we will review it fairly.
        </p>
      </PolicySection>

      <PolicySection title="11. Changes to This Warranty Policy">
        <p>
          We may update this Warranty Policy from time to time to reflect changes in products, brands, service
          processes or legal requirements. The policy published on this page at the time of your purchase
          applies to that purchase. We will update the last-updated date when changes are made.
        </p>
      </PolicySection>

      <PolicySection title="12. Related Policies">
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
        <p>For warranty questions or to make a claim, please contact us:</p>
        <PolicyContactDetails />
      </PolicySection>
    </PolicyLayout>
  );
}
