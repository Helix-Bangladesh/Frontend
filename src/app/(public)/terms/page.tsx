import type { Metadata } from "next";
import Link from "next/link";
import { PolicyContactDetails, PolicyLayout, PolicyList, PolicySection } from "@/components/common/policy-layout";
import { POLICY_LAST_UPDATED, SITE_NAME, WARRANTY_MONTHS } from "@/constants/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms and conditions that govern your use of the Helix online store in Bangladesh, your orders, payment, delivery, warranty and returns.",
};

// Consumer storefront terms tailored to Helix. Have the final wording reviewed under Bangladesh law before launch.
export default function TermsAndConditionsPage() {
  return (
    <PolicyLayout
      title="Terms and Conditions"
      intro={`Welcome to ${SITE_NAME}. These Terms and Conditions govern your use of helixbangladesh.com and your purchase of products from our online store. By browsing, ordering or using our services, you agree to these terms.`}
      updated={POLICY_LAST_UPDATED}
    >
      <PolicySection title="1. About Helix">
        <p>
          {SITE_NAME} operates the Helix e-commerce website in Bangladesh. Our store focuses on mobile
          accessories and sound products, including chargers, cables, power banks, earbuds, headphones,
          speakers and related accessories.
        </p>
        <p>
          We sell products from various brands and manufacturers. Some products may carry a manufacturer or
          brand warranty in addition to the Helix warranty described below. Please read these terms and the
          relevant product information carefully before ordering.
        </p>
      </PolicySection>

      <PolicySection title="2. Acceptance of These Terms">
        <p>
          By accessing our website, creating an account, placing an order or making a purchase, you confirm
          that you have read, understood and agree to these Terms and Conditions together with our Privacy
          Policy, Return and Refund Policy, Warranty Policy and Delivery Policy.
        </p>
        <p>
          If you do not agree with these terms, please do not use the store or place an order. If you are
          ordering on behalf of a business or another person, you confirm that you are authorised to do so.
        </p>
      </PolicySection>

      <PolicySection title="3. Changes to the Store and These Terms">
        <p>
          We may update, add or remove products, prices, specifications, availability, offers and other
          website information without prior notice. Product availability can change at any time.
        </p>
        <p>
          We may revise these Terms and Conditions from time to time. The version published on this page at
          the time you use the store or place an order applies. Please check this page periodically. Your
          continued use of the website after an update means you accept the revised terms.
        </p>
      </PolicySection>

      <PolicySection title="4. Product Information and Listings">
        <p>We make reasonable efforts to show accurate product information, including:</p>
        <PolicyList>
          <li>Product names, descriptions, images and specifications.</li>
          <li>Compatibility information, charging ratings, capacities and included accessories.</li>
          <li>Prices, availability and warranty information.</li>
        </PolicyList>
        <p>
          Even with reasonable care, errors or omissions can occur because of technical issues, human error,
          inaccurate supplier data or changes made by manufacturers. Product images are for illustration and
          may not show the exact appearance or packaging of every batch. Actual colour, finish, size, texture
          or retail packaging may vary slightly due to lighting, photography, display settings, manufacturing
          changes or product revisions.
        </p>
        <p>
          Manufacturers may also change packaging, design, specifications or included accessories without
          notice. We do not guarantee that every listing is always complete, current or error-free.
        </p>
      </PolicySection>

      <PolicySection title="5. Prices and Pricing Errors">
        <p>
          Prices are shown in Bangladeshi Taka (BDT). Prices include applicable taxes unless stated otherwise.
          Delivery charges are calculated separately and shown at checkout before you confirm your order.
        </p>
        <p>
          A product may rarely display an incorrect price because of a typographical error, technical fault,
          system issue, inaccurate product information or supplier update. We may correct prices at any time.
          If we find a pricing error after you place an order, we may contact you to confirm the correct price
          or cancel the affected order. If an order is cancelled because of a pricing error and you have
          already paid us, we will refund the amount paid for that order.
        </p>
      </PolicySection>

      <PolicySection title="6. Orders and Order Confirmation">
        <p>
          You can order through our website as a guest or through a registered account by providing the
          information required at checkout.
        </p>
        <p>
          Placing an order is an offer to buy the products in that order. Your order is accepted only when we
          confirm and process it. An automatic order summary or acknowledgement does not by itself guarantee
          that the order has been finally accepted.
        </p>
        <p>
          We may contact you by phone, email or messaging app to verify your identity, phone number, delivery
          address, order details or stock availability. We may accept, reject, cancel or modify an order where
          reasonably necessary, including where stock is unavailable, information appears incorrect or
          incomplete, we cannot verify the order, or we suspect fraud or abuse.
        </p>
      </PolicySection>

      <PolicySection title="7. Payment Terms">
        <p>
          Our online checkout currently accepts Cash on Delivery. For Cash on Delivery orders, you pay in cash
          when the parcel arrives. Please keep the exact amount ready for the delivery person.
        </p>
        <p>
          We do not collect advance payments for Cash on Delivery orders. If we introduce online payment
          methods such as mobile financial services, cards or payment gateways in future, those payments will
          be handled by third-party providers under their own terms and security procedures. The available
          payment methods will be shown at checkout.
        </p>
      </PolicySection>

      <PolicySection title="8. Order Processing">
        <p>
          We aim to review and process confirmed orders on our business days. Our customer-care business days
          are Saturday to Thursday, excluding public holidays. Orders placed late in the day, on a Friday or
          on a public holiday may begin processing on the next working day.
        </p>
        <p>
          Processing is subject to stock availability, complete and accurate customer information, and any
          verification we reasonably require. Processing time is separate from delivery time. Please see our
          Delivery Policy for delivery estimates.
        </p>
      </PolicySection>

      <PolicySection title="9. Delivery">
        <p>
          We deliver across Bangladesh through our own arrangements or third-party courier partners. Delivery
          timelines and charges are set out in our{" "}
          <Link href="/delivery" className="text-accent underline">
            Delivery Policy
          </Link>
          . Estimates are not guaranteed delivery times.
        </p>
        <p>
          You must provide an accurate and complete delivery address and a reachable phone number. Delivery
          may be delayed or unsuccessful if the address is incomplete, your phone is unreachable or nobody is
          available to receive the parcel. Please inspect the parcel and product on delivery where possible
          and report any visible damage or missing item promptly.
        </p>
      </PolicySection>

      <PolicySection title="10. Order Cancellation">
        <p>
          You may request to cancel an order before it is dispatched. Please contact us as soon as possible
          with your order number. Since Cash on Delivery orders are not prepaid, cancelling before shipment
          costs you nothing.
        </p>
        <p>We may cancel or hold an order before dispatch for reasons such as:</p>
        <PolicyList>
          <li>Product unavailability or stock discrepancy.</li>
          <li>Incorrect pricing or product information.</li>
          <li>Duplicate, suspicious or fraudulent orders.</li>
          <li>Incorrect, incomplete or unverifiable customer information.</li>
          <li>Inability to reach the customer after reasonable attempts.</li>
          <li>Delivery not available to the address provided.</li>
          <li>Other legitimate operational reasons.</li>
        </PolicyList>
        <p>
          Once an order has been dispatched, it is handled under our{" "}
          <Link href="/returns" className="text-accent underline">
            Return and Refund Policy
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection title="11. Warranty">
        <p>
          Unless a different period is stated on the product page or in the product documentation, Helix
          products carry a {WARRANTY_MONTHS}-month warranty against manufacturing defects, starting from the
          date of purchase.
        </p>
        <p>
          Some brands or manufacturers may provide their own warranty or additional coverage. Where a
          manufacturer or brand warranty applies, the final assessment may follow that provider&apos;s
          procedures. We may help facilitate a claim, but we cannot guarantee a particular repair, replacement
          or outcome where the manufacturer or its authorised service provider makes the decision.
        </p>
        <p>
          Please review our{" "}
          <Link href="/warranty-policy" className="text-accent underline">
            Warranty Policy
          </Link>{" "}
          for coverage, exclusions and the claim process.
        </p>
      </PolicySection>

      <PolicySection title="12. Warranty Claims and Proof of Purchase">
        <p>
          To request warranty service, you should provide valid proof of purchase, such as your order number,
          invoice, receipt or order confirmation, together with the product and any details we reasonably
          request, such as model number, serial number, purchase date and a description or photos of the
          issue.
        </p>
        <p>
          The product may need to be inspected before a claim is approved. You may be responsible for the cost
          of sending the product to us for inspection unless we agree otherwise. We may reject a claim if the
          product does not meet the applicable warranty conditions, and a product that does not qualify for
          warranty service may be returned to you.
        </p>
        <p>
          We recommend registering your product on our{" "}
          <Link href="/warranty-registration" className="text-accent underline">
            Warranty Registration
          </Link>{" "}
          page to make a claim easier to process.
        </p>
      </PolicySection>

      <PolicySection title="13. Warranty Exclusions and Physical Damage">
        <p>Warranty coverage does not apply to problems caused by:</p>
        <PolicyList>
          <li>Physical or accidental damage, including drops, cracks, dents, cuts or bent connectors.</li>
          <li>Liquid or water damage, except where the product is used as intended within its stated water-resistance limits.</li>
          <li>Burn marks, power surges, lightning or electrical damage from misuse, incorrect voltage or unsuitable power sources.</li>
          <li>Improper use, mishandling, negligence, modification or failure to follow the product instructions.</li>
          <li>Unauthorised repair, disassembly or modification by anyone other than us or an authorised service provider.</li>
          <li>Tampered, altered, missing or unreadable serial numbers, warranty stickers or seals.</li>
          <li>Damage caused by accessories, chargers or equipment not suitable for the product.</li>
          <li>Normal wear and tear, cosmetic deterioration, or consumable parts that naturally degrade with use.</li>
        </PolicyList>
        <p>
          The final warranty decision may depend on inspection by us, the manufacturer or an authorised service
          provider.
        </p>
      </PolicySection>

      <PolicySection title="14. Product Compatibility and Safe Use">
        <p>
          You are responsible for checking that a product is suitable for your device before buying. Chargers,
          cables, power banks, audio devices and accessories can have requirements based on device model,
          charging port, supported wattage or protocol, operating system, Bluetooth version, usage environment
          and other technical details.
        </p>
        <p>
          We provide compatibility information based on available manufacturer details, but we cannot
          guarantee compatibility with every device, accessory or setup. Use products only for their intended
          purpose and within the ratings stated in the product information or user manual.
        </p>
      </PolicySection>

      <PolicySection title="15. Product Images and Manufacturer Information">
        <p>
          Product images, logos and descriptions may come from manufacturers, brand owners, distributors or
          other authorised sources. Some images may be edited or enhanced for presentation. Actual product
          appearance may vary because of lighting, photography, screen settings, manufacturing variations,
          product revisions or packaging changes.
        </p>
        <p>
          Manufacturer specifications and features may also change without notice. Brand names and product
          imagery belong to their respective owners and are used to identify the goods we sell.
        </p>
      </PolicySection>

      <PolicySection title="16. Third-Party Links and Services">
        <p>
          Our website may contain links to third-party websites, brands, social media platforms, payment
          providers or other external services. These links are provided for convenience or to help you find
          more information. We do not control and are not responsible for the content, availability, security
          or practices of third-party websites. Please review their terms and privacy policies before using
          them.
        </p>
      </PolicySection>

      <PolicySection title="17. Acceptable Website Use">
        <p>You agree to use the Helix website only for lawful purposes. You must not:</p>
        <PolicyList>
          <li>Attempt to access the website, accounts, servers or systems without authorisation.</li>
          <li>Interfere with website security, availability or functionality.</li>
          <li>Use automated tools to scrape, overload, attack or misuse the website or its services.</li>
          <li>Provide false, misleading or fraudulent information.</li>
          <li>Use the store for fraudulent or unlawful transactions.</li>
          <li>Copy, reproduce or misuse website content without permission.</li>
          <li>Disrupt the shopping, ordering, payment or delivery process.</li>
        </PolicyList>
        <p>
          We may restrict or terminate access to protect our customers, systems, business or services where
          misuse is suspected.
        </p>
      </PolicySection>

      <PolicySection title="18. Intellectual Property">
        <p>
          Unless otherwise stated, the content on this website, including the Helix name and logo, text,
          graphics, images, website design, icons and other digital content, belongs to us or our licensors
          and is protected by applicable law.
        </p>
        <p>
          You may not reproduce, distribute, modify, publish, copy or commercially use our website content
          without appropriate authorisation. Third-party brand names, logos and product images remain the
          property of their respective owners.
        </p>
      </PolicySection>

      <PolicySection title="19. Disclaimer">
        <p>
          We make reasonable efforts to keep the website accurate, reliable and available. However, we do not
          guarantee that the website or all information available through it will always be complete,
          accurate, current, error-free, uninterrupted or available at all times. Content and product
          information may change without notice. Your use of the website is at your own responsibility,
          subject to these terms and applicable law.
        </p>
      </PolicySection>

      <PolicySection title="20. Limitation of Liability">
        <p>
          To the extent permitted by applicable law, {SITE_NAME} is not responsible for indirect, incidental,
          special or consequential losses arising from the use of our website or products purchased through
          it. This may include losses arising from:
        </p>
        <PolicyList>
          <li>Website interruptions, errors or technical faults.</li>
          <li>Third-party service interruptions.</li>
          <li>Delivery delays outside our reasonable control.</li>
          <li>Manufacturer-related product issues handled under applicable warranty terms.</li>
          <li>Unauthorised access or events beyond our reasonable control.</li>
          <li>Inaccurate information supplied by third parties.</li>
        </PolicyList>
        <p>
          For any valid claim relating to an order, our liability is limited to the amount you paid for that
          order. Nothing in these terms excludes or limits any liability or consumer right that cannot legally
          be excluded or limited under the laws of Bangladesh.
        </p>
      </PolicySection>

      <PolicySection title="21. Events Beyond Our Control">
        <p>
          We are not responsible for delays or failure to perform when circumstances beyond our reasonable
          control affect our ability to provide the service. Such events may include natural disasters,
          severe weather, government restrictions, strikes, political or civil disturbances, transportation
          disruptions, internet or telecommunications failures, courier disruptions, power outages,
          cybersecurity incidents and other unforeseen events. We will make reasonable efforts to resume
          affected services when circumstances allow.
        </p>
      </PolicySection>

      <PolicySection title="22. Your Responsibilities">
        <p>As a customer, you are responsible for:</p>
        <PolicyList>
          <li>Providing accurate order and contact information.</li>
          <li>Providing a complete delivery address and a reachable phone number.</li>
          <li>Checking product specifications, compatibility and warranty conditions before buying.</li>
          <li>Reading our Return and Refund Policy and Delivery Policy before ordering.</li>
          <li>Keeping your invoice, order number or other proof of purchase safe.</li>
          <li>Following manufacturer instructions and using products safely and as intended.</li>
          <li>Contacting us promptly if you notice a problem with an order or product.</li>
        </PolicyList>
      </PolicySection>

      <PolicySection title="23. Privacy">
        <p>
          We collect and use customer information according to our{" "}
          <Link href="/privacy" className="text-accent underline">
            Privacy Policy
          </Link>
          , which explains how we collect, use, store, protect and share information connected with your use
          of the website and our services. By using the store, you acknowledge that your information may be
          handled as described there.
        </p>
      </PolicySection>

      <PolicySection title="24. Related Policies">
        <p>Please review the following policies before completing a purchase, as they form part of your agreement with us:</p>
        <PolicyList>
          <li>
            <Link href="/privacy" className="text-accent underline">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/returns" className="text-accent underline">Return and Refund Policy</Link>
          </li>
          <li>
            <Link href="/delivery" className="text-accent underline">Delivery Policy</Link>
          </li>
          <li>
            <Link href="/warranty-policy" className="text-accent underline">Warranty Policy</Link>
          </li>
        </PolicyList>
        <p>
          These policies may contain additional terms that apply to specific services, such as warranty
          claims, returns or delivery.
        </p>
      </PolicySection>

      <PolicySection title="25. Governing Law">
        <p>
          These Terms and Conditions are governed by the laws of Bangladesh. Any dispute relating to these
          terms, the website or an order is subject to the applicable courts of Bangladesh. Nothing in these
          terms affects any statutory consumer protection right you may have that cannot be excluded by
          agreement.
        </p>
      </PolicySection>

      <PolicySection title="26. Contact Information">
        <p>
          For questions about these Terms and Conditions, an order, payment, warranty or any other Helix
          service, please contact us:
        </p>
        <PolicyContactDetails />
      </PolicySection>
    </PolicyLayout>
  );
}
