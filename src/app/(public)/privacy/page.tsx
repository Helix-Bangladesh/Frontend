import type { Metadata } from "next";
import Link from "next/link";
import { PolicyContactDetails, PolicyLayout, PolicyList, PolicySection } from "@/components/common/policy-layout";
import { POLICY_LAST_UPDATED, SITE_EMAIL, SITE_NAME } from "@/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Helix collects, uses, shares and protects your personal information when you shop for mobile accessories and sound products in Bangladesh.",
};

// Adapted from common Bangladesh e-commerce privacy practices for Helix's storefront and service providers.
export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      intro={`At ${SITE_NAME}, we respect your privacy and take reasonable steps to protect the personal information you share with us. This policy explains how we collect, use, store and protect your information when you visit or purchase from helixbangladesh.com.`}
      updated={POLICY_LAST_UPDATED}
    >
      <PolicySection title="1. About Helix">
        <p>
          {SITE_NAME} operates the Helix online store at helixbangladesh.com and provides online shopping
          services in Bangladesh, focusing on mobile accessories and sound products such as chargers,
          cables, power banks, earbuds, headphones and speakers, together with related accessories.
        </p>
        <p>
          By using our website, creating an account, placing an order or contacting us, you acknowledge the
          practices described in this Privacy Policy.
        </p>
      </PolicySection>

      <PolicySection title="2. Information We Collect">
        <p>We collect information you give us directly when you use the store or buy from us.</p>
        <h3>Personal information</h3>
        <PolicyList>
          <li>Your name, phone number and email address.</li>
          <li>Your delivery address and billing information, where provided.</li>
          <li>Order and purchase details, including products, prices, quantities and delivery status.</li>
          <li>Account details, such as your username, email address and profile picture if you sign in with Google.</li>
          <li>Product preferences, wishlist items, reviews, ratings and feedback you choose to submit.</li>
          <li>Information you share with customer support, through our contact form, warranty registration or similar forms.</li>
        </PolicyList>
        <h3>Technical information</h3>
        <p>When you visit our website, certain information may be collected automatically, including:</p>
        <PolicyList>
          <li>IP address, browser type, device type and operating system.</li>
          <li>The pages you visit, the page that referred you, and the date and time of your visit.</li>
          <li>How you interact with the website, such as features used, searches and cart activity.</li>
          <li>Cookie and similar technology identifiers, subject to your choices.</li>
        </PolicyList>
        <p>
          We use this information primarily to operate, secure, improve and understand the performance of our
          website and store.
        </p>
      </PolicySection>

      <PolicySection title="3. How We Use Your Information">
        <p>We may use the information we collect for legitimate business and service purposes, including:</p>
        <PolicyList>
          <li>Processing, confirming, packing and delivering your orders.</li>
          <li>Contacting you about your order, delivery or payment.</li>
          <li>Providing customer support, processing warranty registrations and handling returns or replacements.</li>
          <li>Creating and securing your account and allowing you to sign in.</li>
          <li>Publishing reviews, ratings and feedback you choose to submit.</li>
          <li>Responding to your questions, warranty requests and customer-care enquiries.</li>
          <li>Improving our website, products, product range and customer service.</li>
          <li>Understanding customer behaviour and measuring website performance.</li>
          <li>Detecting, preventing and investigating fraud, spam, abuse, automated attacks and unauthorised activity.</li>
          <li>Maintaining website and transaction security.</li>
          <li>Sending service-related messages.</li>
          <li>Sending promotional communications where you have opted in or where permitted by law.</li>
          <li>Measuring advertising or marketing performance where such activities are used.</li>
          <li>Keeping internal records, analysing business performance and meeting legal or regulatory obligations.</li>
        </PolicyList>
        <p>
          We do not use your personal information for unrelated purposes without a legitimate reason or, where
          required, your consent.
        </p>
      </PolicySection>

      <PolicySection title="4. Payment Information">
        <p>
          Orders placed on helixbangladesh.com are currently paid by Cash on Delivery. We do not collect or
          store your card number, PIN or mobile-wallet credentials on our website.
        </p>
        <p>
          If online payment methods are added in future, payments may be processed by third-party payment
          service providers or payment gateways. Those providers would collect and process payment information
          under their own privacy and security policies, and we would not need to store your complete card
          credentials.
        </p>
      </PolicySection>

      <PolicySection title="5. Order and Delivery Information">
        <p>
          We share the information needed to deliver your order with trusted delivery and courier partners.
          This may include your name, phone number, delivery address and order information. We provide only the
          information reasonably required to complete delivery and related services.
        </p>
      </PolicySection>

      <PolicySection title="6. Cookies and Similar Technologies">
        <p>We may use cookies and similar technologies to operate and improve our website. They may help us:</p>
        <PolicyList>
          <li>Keep your shopping cart, sign-in session and checkout working.</li>
          <li>Remember certain preferences and security settings.</li>
          <li>Understand how visitors use the store and improve performance.</li>
          <li>Analyse traffic and, where enabled, measure marketing activity.</li>
        </PolicyList>
        <p>
          You can manage or disable cookies through your browser settings. Blocking some cookies may affect
          parts of the website, such as adding to cart or checking out.
        </p>
      </PolicySection>

      <PolicySection title="7. Analytics and Measurement">
        <p>
          Where analytics is configured, we use Google Analytics 4 to understand how visitors use our store,
          such as which pages are viewed, items added to cart and checkout steps completed. Analytics loads
          only after you grant analytics consent. We currently do not enable advertising or personalised-ad
          storage through this integration.
        </p>
        <p>
          You can change or withdraw your analytics choice at any time using the cookie consent banner or the
          cookie settings control in our footer, where available. Google processes information under its own
          privacy policy.
        </p>
      </PolicySection>

      <PolicySection title="8. Communications">
        <p>
          We may contact you by phone, email or messaging services such as WhatsApp using the details you
          provide, to confirm orders, arrange delivery, answer support requests or follow up on warranty and
          return matters. These are service-related communications.
        </p>
        <p>
          We may send promotional offers or news only where you have opted in. You can opt out of promotional
          messages at any time by using the unsubscribe option provided or by contacting us.
        </p>
      </PolicySection>

      <PolicySection title="9. Social Media">
        <p>
          We may maintain a presence on social platforms such as Facebook, Instagram, TikTok and YouTube. Interactions with our
          social media pages are subject to the privacy policies and terms of those platforms. We may receive
          information you choose to provide through comments, messages or other engagements.
        </p>
      </PolicySection>

      <PolicySection title="10. Service Providers and Infrastructure">
        <p>
          We rely on a small number of trusted providers to run the store. They process limited information
          only as needed to provide their service to us:
        </p>

        <h3>Cloudflare Turnstile</h3>
        <p>
          We use Cloudflare Turnstile to distinguish human visitors from automated bots and to protect forms
          and checkout. Turnstile works in the background and may collect limited technical information, such
          as browser characteristics, IP address and interaction signals, solely to verify that a request is
          legitimate. See the{" "}
          <a
            href="https://www.cloudflare.com/turnstile-privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline"
          >
            Cloudflare Turnstile Privacy Addendum
          </a>
          .
        </p>

        <h3>ImageKit</h3>
        <p>
          Product imagery and other media are delivered through ImageKit, which processes and serves the images
          we upload on our behalf. See the{" "}
          <a
            href="https://imagekit.io/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline"
          >
            ImageKit Privacy Policy
          </a>
          .
        </p>

        <h3>Google Sign-In</h3>
        <p>
          Google Sign-In is optional. If you choose it, Google shares a limited profile, such as your email
          address, name and profile picture, so we can create or match your account. See the{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline"
          >
            Google Privacy Policy
          </a>
          .
        </p>

        <h3>Hosting, email and monitoring</h3>
        <p>
          Our website, database, email delivery and error-monitoring providers may process technical and
          account information as needed to host the store, deliver service emails such as password resets and
          keep the service secure and reliable. We also use Google Analytics as described above.
        </p>
        <p>
          Other providers include{" "}
          <a
            href="https://www.cloudflare.com/privacypolicy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline"
          >
            Cloudflare&apos;s Privacy Policy
          </a>
          , which applies to its infrastructure and security services.
        </p>
      </PolicySection>

      <PolicySection title="11. Sharing of Personal Information">
        <p>We do not sell your personal information as a commercial product.</p>
        <p>
          We may share information with trusted third parties when needed to operate our business and provide
          services to you, including:
        </p>
        <PolicyList>
          <li>Courier and delivery companies.</li>
          <li>Payment gateways or providers, if online payments are introduced.</li>
          <li>Hosting, media, security and infrastructure providers.</li>
          <li>Email, messaging and customer-support providers.</li>
          <li>Analytics providers, where you have consented.</li>
          <li>Professional advisers such as accountants, auditors or lawyers where necessary.</li>
        </PolicyList>
        <p>
          We may also disclose information when necessary to comply with applicable laws, legal processes,
          court orders or valid requests from competent authorities, or to protect our rights, customers or the
          public.
        </p>
      </PolicySection>

      <PolicySection title="12. Data Security">
        <p>
          We take reasonable technical and organisational measures to protect personal information from
          unauthorised access, alteration, disclosure, misuse or destruction, appropriate to the nature of the
          information and how we use it.
        </p>
        <p>
          However, no internet-based system or electronic transmission can guarantee absolute security. Please
          take reasonable steps to protect your account credentials and do not share passwords or one-time
          codes with anyone.
        </p>
      </PolicySection>

      <PolicySection title="13. Data Retention">
        <p>We retain personal information for as long as reasonably necessary to:</p>
        <PolicyList>
          <li>Complete and deliver transactions and provide customer support.</li>
          <li>Maintain business, order and warranty records.</li>
          <li>Meet legal, tax, accounting or regulatory requirements.</li>
          <li>Resolve disputes, prevent fraud and enforce our agreements.</li>
          <li>Maintain legitimate business records.</li>
        </PolicyList>
        <p>
          The retention period depends on the type of information and why it was collected. When information
          is no longer needed, we delete or anonymise it, except where we are required or permitted by law to
          keep it.
        </p>
      </PolicySection>

      <PolicySection title="14. Your Privacy Choices">
        <p>
          Depending on the law that applies and the nature of your request, you may contact us to:
        </p>
        <PolicyList>
          <li>Ask what personal information we hold about you.</li>
          <li>Request correction of inaccurate or incomplete information.</li>
          <li>Request deletion of information where appropriate.</li>
          <li>Ask questions about how we use your information.</li>
          <li>Withdraw consent, object to or request restriction of certain processing.</li>
          <li>Opt out of promotional communications.</li>
        </PolicyList>
        <p>
          We may need to verify your identity before acting on a request. Some information may need to be
          retained for legitimate business, legal, security or transaction reasons. Contact us using the
          details below to make a privacy request.
        </p>
      </PolicySection>

      <PolicySection title="15. Children&apos;s Privacy">
        <p>
          Our website is intended for general consumers and is not directed at children. We do not knowingly
          seek to collect personal information from children without appropriate authorisation. If you believe
          a child has provided personal information to us, please contact us so we can review the situation
          and take appropriate action.
        </p>
      </PolicySection>

      <PolicySection title="16. Third-Party Websites">
        <p>
          Our website may include links or integrations that lead to third-party websites, services or
          platforms. We do not control the privacy practices of independent third parties and are not
          responsible for their content or policies. We recommend reviewing the privacy policy of any
          third-party site or service you visit.
        </p>
      </PolicySection>

      <PolicySection title="17. International Processing">
        <p>
          Some of our service providers may store or process information outside Bangladesh. Where information
          is transferred across borders, we take reasonable steps to ensure it receives appropriate protection
          consistent with this policy and applicable law.
        </p>
      </PolicySection>

      <PolicySection title="18. Changes to This Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our services, website
          functionality, business practices, providers or legal requirements. We will publish the updated
          policy on this page and update the last-updated date. Where changes are significant, we may take
          reasonable steps to bring them to your attention. We encourage you to review this page
          periodically.
        </p>
      </PolicySection>

      <PolicySection title="19. Contact Us">
        <p>
          If you have questions, concerns or requests about this Privacy Policy or how {SITE_NAME} handles your
          personal information, please contact us:
        </p>
        <PolicyContactDetails />
        <p>
          You can also write to{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="text-accent underline">
            {SITE_EMAIL}
          </a>{" "}
          with &ldquo;Privacy Request&rdquo; in the subject line. We will review privacy-related enquiries and
          respond within a reasonable time.
        </p>
        <p>Please also review our related company policies:</p>
        <PolicyList>
          <li>
            <Link href="/terms" className="text-accent underline">Terms and Conditions</Link>
          </li>
          <li>
            <Link href="/returns" className="text-accent underline">Return and Refund Policy</Link>
          </li>
          <li>
            <Link href="/warranty-policy" className="text-accent underline">Warranty Policy</Link>
          </li>
          <li>
            <Link href="/delivery" className="text-accent underline">Delivery Policy</Link>
          </li>
        </PolicyList>
      </PolicySection>
    </PolicyLayout>
  );
}
