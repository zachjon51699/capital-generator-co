export type DataLayerEvent =
  | { event: "lead_submit"; lead_type: string; page: string }
  | { event: "phone_click"; page: string }
  | { event: "email_click"; page: string }
  | { event: "consultation_click"; page: string; cta_location: string };

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __cgcLeadSubmitLock?: boolean;
  }
}

export function pushEvent(payload: DataLayerEvent) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
}

export function trackLeadSubmit(leadType: string, page: string) {
  if (typeof window === "undefined") return;
  if (window.__cgcLeadSubmitLock) return;
  window.__cgcLeadSubmitLock = true;
  pushEvent({ event: "lead_submit", lead_type: leadType, page });
  window.setTimeout(() => {
    window.__cgcLeadSubmitLock = false;
  }, 8000);
}

export function readAttribution() {
  if (typeof window === "undefined") {
    return {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      utm_term: "",
      gclid: "",
      gbraid: "",
      wbraid: "",
      landing_page: "",
      referrer: "",
    };
  }

  const params = new URLSearchParams(window.location.search);
  const keys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "gbraid",
    "wbraid",
  ] as const;

  const stored = window.sessionStorage.getItem("cgc_attribution");
  const previous = stored ? (JSON.parse(stored) as Record<string, string>) : {};
  const next: Record<string, string> = { ...previous };

  for (const key of keys) {
    const value = params.get(key);
    if (value) next[key] = value;
  }

  if (!next.landing_page) {
    next.landing_page = `${window.location.pathname}${window.location.search}`;
  }
  if (!next.referrer) {
    next.referrer = document.referrer;
  }

  window.sessionStorage.setItem("cgc_attribution", JSON.stringify(next));

  return {
    utm_source: next.utm_source ?? "",
    utm_medium: next.utm_medium ?? "",
    utm_campaign: next.utm_campaign ?? "",
    utm_content: next.utm_content ?? "",
    utm_term: next.utm_term ?? "",
    gclid: next.gclid ?? "",
    gbraid: next.gbraid ?? "",
    wbraid: next.wbraid ?? "",
    landing_page: next.landing_page ?? "",
    referrer: next.referrer ?? "",
  };
}
