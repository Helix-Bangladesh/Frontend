import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN?.trim();
const isProduction = process.env.NODE_ENV === "production";
const tracesSampleRate = Number(process.env.SENTRY_TRACES_SAMPLE_RATE ?? (isProduction ? 0.1 : 1));

if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: Number.isFinite(tracesSampleRate) ? tracesSampleRate : 0.1,
    integrations: [
      Sentry.serveTunnelIntegration(),
      Sentry.consoleLoggingIntegration({ levels: ["warn", "error"] }),
    ],
    _experiments: { agentSetupComplete: true },
  });
}
