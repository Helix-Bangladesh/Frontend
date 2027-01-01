import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  HeartHandshake,
  Mail,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { HelixWordmark } from "@/components/layout/helix-logo";
import { JsonLd } from "@/components/seo/json-ld";
import type { FaqEntry } from "@/constants/faq";
import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_WHATSAPP,
  SUPPORT_HOURS,
  WARRANTY_MONTHS,
} from "@/constants/site";
import { generateFaqJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "After Sales Support",
  description: `${SITE_NAME} after-sales support: warranty claims, replacements and product care for mobile accessories and audio. Read common questions, coverage and how to reach us.`,
  alternates: { canonical: "/after-sales-support" },
};

const FAQS: FaqEntry[] = [
  {
    question: "চার্জার বা ক্যাবল ঠিকমতো কাজ না করলে প্রথমে কী কী দেখা উচিত?",
    answer:
      "সমস্যাটি কোথায় হচ্ছে তা বুঝতে অন্য একটি উপযুক্ত ক্যাবল, চার্জার, ওয়াল সকেট বা ডিভাইস দিয়ে চেষ্টা করে দেখুন। কানেক্টর পুরোপুরি লাগানো আছে কি না এবং তাতে ধুলো বা কোনো ক্ষতি নেই কি না দেখে নিন। এছাড়া চার্জার ও ক্যাবলটি আপনার ডিভাইসের চার্জিং স্ট্যান্ডার্ড সাপোর্ট করে কি না নিশ্চিত করুন। পণ্যটি অতিরিক্ত গরম হলে, ফুলে গেলে বা অস্বাভাবিক গন্ধ বের হলে ব্যবহার বন্ধ করে দ্রুত আমাদের সঙ্গে যোগাযোগ করুন।",
  },
  {
    question: "ওয়ারেন্টি ক্লেইম শুরু করব কীভাবে?",
    answer: `ওয়ারেন্টি ক্লেইম শুরু করতে আপনার অর্ডার নম্বর, কেনার তারিখ, পণ্যের মডেল বা সিরিয়াল নম্বর এবং সমস্যার একটি পরিষ্কার বিবরণ নিয়ে ${SITE_EMAIL} ঠিকানায় ইমেইল করুন। কয়েকটি স্পষ্ট ছবি বা একটি ছোট ভিডিও সংযুক্ত করুন। আমরা আপনার তথ্য যাচাই করে জানিয়ে দেব পণ্যটি পরীক্ষা করার প্রয়োজন আছে কি না এবং এরপর কী করতে হবে। চাইলে আগে আমাদের ওয়ারেন্টি রেজিস্ট্রেশন পেজে পণ্যটি রেজিস্টার করে রাখতে পারেন।`,
  },
  {
    question: "ওয়ারেন্টি ক্লেইমের জন্য কী কী সংরক্ষণ করতে হবে?",
    answer:
      "আপনার ইনভয়েস বা অর্ডার কনফার্মেশন, পণ্যের আসল প্যাকেজিং এবং সঙ্গে দেওয়া সব অ্যাক্সেসরি, ক্যাবল ও ম্যানুয়াল যত্ন করে রাখুন। পণ্য বা বক্সে সিরিয়াল বা মডেল নম্বর থাকলে তা লিখে রাখুন। এই তথ্যগুলো আপনার কেনাকাটা যাচাই এবং পণ্য দ্রুত পরীক্ষা করতে আমাদের সাহায্য করে। সমস্যার ছবি বা ভিডিও থাকলে সেগুলোও প্রস্তুত রাখুন।",
  },
  {
    question: "ওয়ারেন্টিতে কী কী কভার করা হয়?",
    answer: `উপযুক্ত Helix পণ্যে কেনার তারিখ থেকে ${WARRANTY_MONTHS} মাসের ওয়ারেন্টি থাকে, যা উৎপাদনজনিত ত্রুটির ক্ষেত্রে প্রযোজ্য। স্বাভাবিক ব্যবহারের সময় উপাদান বা নির্মাণগত ত্রুটির কারণে পণ্য চার্জ না হওয়া, কানেক্ট না হওয়া, শব্দ না দেওয়া বা প্রত্যাশিতভাবে কাজ না করার মতো সমস্যা এর মধ্যে পড়তে পারে। দুর্ঘটনাজনিত ক্ষতি, পানি থেকে ক্ষতি, ভুল ব্যবহার এবং স্বাভাবিক ক্ষয়-ক্ষতি ওয়ারেন্টিতে কভার হয় না। সম্পূর্ণ শর্তাবলি আমাদের ওয়ারেন্টি পলিসিতে দেওয়া আছে।`,
  },
  {
    question: "পণ্য ক্ষতিগ্রস্ত বা ত্রুটিপূর্ণ অবস্থায় পৌঁছালে কী করব?",
    answer:
      "পরিবহনের সময় পণ্য ক্ষতিগ্রস্ত হলে, কোনো কিছু বাদ পড়লে, ভুল পণ্য এলে বা পণ্য ত্রুটিপূর্ণ অবস্থায় পৌঁছালে ডেলিভারির ৪৮ ঘণ্টার মধ্যে আমাদের জানান। পার্সেল, লেবেল ও পণ্যের স্পষ্ট ছবি ইমেইল করুন; আনবক্সিংয়ের একটি ছোট ভিডিও থাকলে সেটিও পাঠান। আমরা নির্দেশনা দেওয়া পর্যন্ত প্যাকেজিংটি রেখে দিন। আমরা বিষয়টি যাচাই করে আমাদের রিটার্ন ও রিফান্ড পলিসি অনুযায়ী উপযুক্ত প্রতিস্থাপন, ফেরত বা পরিদর্শনের ব্যবস্থা নেব।",
  },
  {
    question: "আপনাদের জানানোর আগেই পণ্য পাঠাতে হবে কি?",
    answer:
      "না। প্রথমে আমাদের সঙ্গে যোগাযোগ করুন। আমরা সমস্যাটি দেখে জানাব পণ্যটি পরীক্ষা করার প্রয়োজন আছে কি না, প্রযোজনে কোথায় পাঠাতে হবে এবং কীভাবে প্যাকেট করতে হবে। পরবর্তী ধাপ নিশ্চিত করার পরেই পণ্য পাঠাবেন। আমরা নির্দেশ না দেওয়া পর্যন্ত ক্যাশ অন ডেলিভারিতে কুরিয়ার করবেন না।",
  },
];

const supportChannel = SITE_PHONE
  ? { href: `tel:${SITE_PHONE}`, label: `Call: ${SITE_PHONE}`, external: false }
  : SITE_WHATSAPP
    ? {
        href: `https://wa.me/${SITE_WHATSAPP}`,
        label: "Chat on WhatsApp",
        external: true,
      }
    : { href: `mailto:${SITE_EMAIL}`, label: "Email Support", external: false };

const SUPPORT_STATS = [
  {
    icon: ShieldCheck,
    value: `${WARRANTY_MONTHS} months`,
    label: "Manufacturing-defect warranty on eligible products",
  },
  {
    icon: Clock,
    value: "3–7 days",
    label: "Typical resolution after inspection*",
  },
  {
    icon: Truck,
    value: "48 hours",
    label: "To report transit damage or a wrong item",
  },
];

const COVERAGE_POINTS = [
  "Defects in materials or workmanship",
  "Charging, connection or pairing faults under normal use",
  "Audio driver faults with no sign of damage",
  "Repair or replacement for valid claims",
];

function AfterSalesHeroArt() {
  return (
    <div
      aria-hidden="true"
      className="relative isolate h-[248px] overflow-hidden bg-[#13070a] sm:h-[310px] lg:h-[360px] xl:h-[400px]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_46%,#971019_0%,#500c14_33%,#1b080c_67%,#0e0608_100%)]" />
      <div className="absolute inset-0 opacity-[0.2] [background-image:radial-gradient(rgba(255,255,255,0.6)_0.75px,transparent_0.75px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,transparent_0%,black_25%,black_78%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(10,5,7,0.45))]" />
      <div className="absolute left-[9%] top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-accent/15 blur-[95px]" />
      <div className="absolute right-[-8%] top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-[#e5161d]/30 blur-[90px] sm:right-[2%] sm:h-[430px] sm:w-[430px]" />

      <div className="absolute left-[5%] top-1/2 hidden -translate-y-1/2 flex-col gap-3 sm:flex lg:left-[8%] xl:left-[9%]">
        <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/[0.14] bg-white/[0.075] px-3.5 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
            <ShieldCheck className="h-[19px] w-[19px]" strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-[12px] font-[600] leading-4 text-white sm:text-[13px]">Warranty support</p>
            <p className="mt-0.5 text-[11px] leading-4 text-white/55">For eligible products</p>
          </div>
        </div>
        <div className="ml-8 flex w-fit items-center gap-3 rounded-2xl border border-white/[0.14] bg-white/[0.075] px-3.5 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
            <Wrench className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-[12px] font-[600] leading-4 text-white sm:text-[13px]">Product care</p>
            <p className="mt-0.5 text-[11px] leading-4 text-white/55">Warranty · Returns · Help</p>
          </div>
        </div>
      </div>

      <div className="absolute right-[-18px] top-1/2 h-[232px] w-[232px] -translate-y-1/2 sm:right-[6%] sm:h-[294px] sm:w-[294px] lg:right-[12%] lg:h-[340px] lg:w-[340px] xl:right-[13%] xl:h-[380px] xl:w-[380px]">
        <span className="absolute inset-[-22%] rounded-full border border-white/[0.07]" />
        <span className="absolute inset-[-7%] rounded-full border border-white/[0.1]" />
        <span className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle_at_42%_30%,rgba(255,255,255,0.2),rgba(255,255,255,0.045)_52%,rgba(255,255,255,0)_74%)] ring-1 ring-white/[0.09]" />
        <span className="absolute inset-[24%] rounded-full bg-[#e5161d]/30 blur-2xl" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/products/deal-80w-cutout.png"
          alt=""
          width={1000}
          height={1000}
          className="relative z-10 h-full w-full max-w-none object-contain brightness-[1.12] contrast-[1.04] drop-shadow-[0_28px_36px_rgba(0,0,0,0.55)]"
        />
      </div>
    </div>
  );
}

export default function AfterSalesSupportPage() {
  return (
    <>
      <JsonLd data={generateFaqJsonLd(FAQS)} />
      <div className="care-page bg-[#f7f1e8] text-[#111827]">
        <AfterSalesHeroArt />

        <div className="relative w-full bg-[linear-gradient(100deg,#6f0d12_0%,#9d1017_52%,#c91218_100%)] py-7 text-white sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_0.8px,transparent_0.8px)] [background-size:18px_18px]"
          />
          <div className="relative mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:gap-6 sm:text-left">
            <div>
              <p className="text-sm font-medium leading-5 text-[#ffd5d7]">Support Hours:</p>
              <p className="mt-1 text-[17px] leading-[1.45] text-white md:text-xl">
                {SUPPORT_HOURS || "Support hours coming soon"}
              </p>
            </div>
            <a
              href={supportChannel.href}
              target={supportChannel.external ? "_blank" : undefined}
              rel={supportChannel.external ? "noopener noreferrer" : undefined}
              className="inline-flex w-full shrink-0 items-center justify-center rounded-[10px] bg-[#fff1f1] px-8 py-2.5 text-center text-base font-[600] leading-6 text-brand-900 no-underline shadow-[0_10px_24px_rgba(72,8,12,0.22)] transition-[background-color,transform] hover:bg-white active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto md:text-lg"
            >
              {supportChannel.label}
            </a>
          </div>
        </div>

        <section className="bg-[#f7f7f7]">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8 px-5 pb-11 pt-8 sm:pb-12 sm:pt-10 md:pb-12 md:pt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:pb-14 lg:pt-14 xl:gap-16">
            <div className="flex min-w-0 flex-1 flex-col items-center lg:items-start">
              <h1 className="text-balance text-center text-[25px] font-[700] leading-[1.22] tracking-[-0.02em] text-[#16181d] sm:text-[30px] lg:text-left lg:text-[32px]">
                Helix After Sales Support
              </h1>
              <p className="mt-2 text-center text-base leading-7 text-[#3f3f46] sm:text-lg lg:text-left lg:text-xl">
                Considered help, long after the purchase.
              </p>
              <div className="mt-4 flex w-full items-center justify-center gap-3 rounded-[10px] border border-accent/70 bg-white px-3.5 py-2.5 sm:w-fit lg:justify-start">
                <Mail className="h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="truncate text-sm leading-6 text-[#18181b] no-underline transition-colors hover:text-accent sm:text-base"
                >
                  {SITE_EMAIL}
                </a>
              </div>
              <p className="mt-3 max-w-[480px] text-center text-sm leading-6 text-[#71717a] lg:text-left">
                Warranty, replacements and product care for eligible Helix purchases. Start with us first — we
                will help you find the right next step.
              </p>
            </div>

            <div className="w-full max-w-[560px] shrink-0 rounded-2xl border border-[#eee5e1] bg-white p-5 shadow-[0_12px_34px_rgba(24,16,16,0.07)] sm:p-6 lg:w-[480px] lg:max-w-none lg:p-7 xl:w-[540px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-[600] uppercase leading-4 tracking-[0.18em] text-accent">
                    Support at a glance
                  </p>
                  <h2 className="mt-1.5 text-[20px] font-[700] leading-snug tracking-[-0.015em] text-[#111827] sm:text-[22px]">
                    A clearer path to a fix
                  </h2>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fce5e6] text-accent">
                  <HeartHandshake className="h-[22px] w-[22px]" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5 grid gap-3 rounded-xl border border-[#f3e8e3] bg-[#fdfaf8] px-3 py-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#f0e2dc] sm:px-0 sm:py-5">
                {SUPPORT_STATS.map(({ icon: Icon, value, label }) => (
                  <div
                    key={value}
                    className="flex items-center gap-3 px-2 text-left sm:flex-col sm:items-stretch sm:gap-0 sm:px-3 sm:text-center"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-accent shadow-[0_2px_8px_rgba(15,17,22,0.06)] ring-1 ring-[#f1e1dc] sm:mx-auto">
                      <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
                    </span>
                    <div className="sm:mt-3">
                      <p className="text-[18px] font-[700] leading-none tracking-[-0.02em] text-[#b90f15] sm:text-[21px]">
                        {value}
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#71717a]">{label}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[11.5px] leading-[1.65] text-[#8a8a93]">
                *Most valid claims are resolved in 3–7 working days after our service team receives the
                product. Some cases need more time if a part or brand inspection is required.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f1e8] pb-11 pt-10 sm:pb-12 md:pt-11 lg:pb-14 lg:pt-12">
          <h2 className="px-4 text-center text-[25px] font-[700] leading-tight tracking-[-0.02em] text-[#111827] sm:text-[30px] md:text-[36px]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 px-4 text-center text-sm leading-6 text-zinc-500">
            Can’t find your answer?{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="font-medium text-accent underline decoration-accent/35 underline-offset-2 transition-colors hover:text-accent-dark">
              Email our support team.
            </a>
          </p>

          <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-8 sm:pt-9 lg:pb-12 lg:pt-10">
            <div className="overflow-hidden rounded-lg bg-white shadow-[0_6px_22px_rgba(15,17,22,0.08)] ring-1 ring-black/[0.02]">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b-2 border-gray-100 last:border-b-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3.5 py-3 text-left text-[15px] font-medium leading-[1.65] text-zinc-700 transition-colors hover:text-accent group-open:text-[#18181b] sm:px-4 sm:py-4 sm:text-[16px] [&::-webkit-details-marker]:hidden">
                    <span lang="bn" className="min-w-0 flex-1">
                      {faq.question}
                    </span>
                    <ChevronRight
                      className="h-[18px] w-[18px] shrink-0 text-zinc-500 transition-transform duration-200 group-open:rotate-90 group-open:text-accent sm:h-5 sm:w-5"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-3.5 pb-4 text-[15px] leading-[1.7] text-[#52525b] sm:px-4 sm:pb-5 sm:text-[16px]">
                    <p lang="bn" className="max-w-[1020px]">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-10 lg:mt-12">
              <h2 className="text-center text-[24px] font-[700] leading-tight tracking-[-0.02em] text-[#111827] sm:text-[28px]">
                Warranty Policy
              </h2>

              <article className="mt-5 overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(15,17,22,0.08)] ring-1 ring-black/[0.02]">
                <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                  <div className="p-6 sm:p-8 lg:p-10">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#fce5e6] px-3 py-1 text-[11px] font-[600] uppercase leading-4 tracking-[0.16em] text-accent-dark">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Helix warranty
                    </span>
                    <h3 className="mt-4 max-w-[600px] text-balance text-[24px] font-[700] leading-[1.3] tracking-[-0.02em] text-[#111827] sm:text-[28px]">
                      {WARRANTY_MONTHS} months of cover for manufacturing defects.
                    </h3>
                    <p className="mt-3 max-w-[610px] text-[15px] leading-7 text-[#52525b]">
                      Eligible Helix products are protected from the date of purchase. If a covered fault
                      appears during normal use, we will inspect it and help make it right.
                    </p>

                    <ul className="mt-5 grid max-w-[640px] gap-2.5 text-[14px] leading-6 text-[#3f3f46] sm:grid-cols-2 sm:gap-x-5">
                      {COVERAGE_POINTS.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href="/warranty-policy"
                        className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[linear-gradient(95deg,#e5161d_0%,#c91218_100%)] px-6 py-3 text-sm font-[600] text-white no-underline shadow-[0_10px_24px_rgba(229,22,29,0.2)] transition-[filter,box-shadow] hover:brightness-[1.05] hover:shadow-[0_12px_28px_rgba(229,22,29,0.26)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Read full warranty policy
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/warranty-registration"
                        className="inline-flex items-center justify-center rounded-[10px] border border-[#e6d9d2] bg-white px-6 py-3 text-sm font-[600] text-[#3f3f46] no-underline transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Register your product
                      </Link>
                    </div>

                    <p className="mt-4 max-w-[610px] text-xs leading-[1.65] text-[#8a8a93]">
                      Cover excludes accidental, liquid or misuse-related damage, unauthorised repairs and
                      normal wear. The published Warranty Policy sets out the full terms and claim process.
                    </p>
                  </div>

                  <div className="relative isolate hidden overflow-hidden bg-[linear-gradient(150deg,#23090d_0%,#4b0d14_48%,#8f1018_100%)] p-8 text-white lg:flex lg:flex-col">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.5)_0.75px,transparent_0.75px)] [background-size:20px_20px]" />
                      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-[80px]" />
                      <div className="absolute bottom-[-100px] left-[-60px] h-56 w-56 rounded-full bg-[#ff5a60]/10 blur-[70px]" />
                    </div>

                    <div className="relative flex items-center justify-between gap-4">
                      <span className="text-[11px] font-[600] uppercase tracking-[0.2em] text-white/55">
                        Helix Care
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-[11px] font-medium leading-4 text-white/75">
                        Warranty overview
                      </span>
                    </div>

                    <div className="relative flex flex-1 items-center justify-center py-7">
                      <div className="relative grid h-[190px] w-[190px] place-items-center">
                        <span className="absolute inset-0 rounded-full border border-white/10" />
                        <span className="absolute inset-[14%] rounded-full border border-white/[0.09]" />
                        <span className="absolute inset-[24%] rounded-full border border-white/15 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_20px_50px_rgba(0,0,0,0.22)] backdrop-blur-sm" />
                        <ShieldCheck
                          className="relative h-[68px] w-[68px] text-white drop-shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
                          strokeWidth={1.35}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <HelixWordmark className="h-auto w-[132px] text-white" />
                      <p className="mt-4 max-w-[230px] text-sm leading-6 text-white/65">
                        Thoughtful technology for the everyday, backed by care that stays.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
