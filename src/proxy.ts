import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type Locale = "ko" | "en";

const LOCALE_COOKIE = "site-lang";
const LOCALE_PARAM = "lang";
const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

const localePaths: Record<Locale, string> = {
  ko: "/",
  en: "/en",
};

// Search engines and link-preview bots always get the page they asked for,
// so both language versions stay indexable through hreflang.
const BOT_PATTERN =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|preview|kakaotalk-scrap|daum|yeti|whatsapp|telegram|lighthouse|headless/i;

function isLocale(value: string | undefined | null): value is Locale {
  return value === "ko" || value === "en";
}

/**
 * Picks ko or en from an Accept-Language header, honoring q-values.
 * Returns null when the header is missing so the default page is served.
 * Visitors who prefer neither language get English.
 */
function localeFromAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null;

  const ranked = header
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return { tag: tag.trim().toLowerCase(), q: Number.isNaN(q) ? 0 : q, index };
    })
    .filter(({ tag, q }) => tag && tag !== "*" && q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  if (ranked.length === 0) return null;

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }

  return "en";
}

export function proxy(request: NextRequest) {
  const { nextUrl } = request;

  // An explicit choice from the language switch: remember it, then go to the
  // clean URL for that language.
  const chosen = nextUrl.searchParams.get(LOCALE_PARAM);
  if (isLocale(chosen)) {
    const target = nextUrl.clone();
    target.pathname = localePaths[chosen];
    target.searchParams.delete(LOCALE_PARAM);

    const response = NextResponse.redirect(target, 307);
    response.cookies.set(LOCALE_COOKIE, chosen, {
      path: "/",
      maxAge: ONE_YEAR_IN_SECONDS,
      sameSite: "lax",
      httpOnly: true,
      secure: nextUrl.protocol === "https:",
    });
    return response;
  }

  // Only the Korean root is auto-routed. /en is never redirected, so shared
  // English links always open in English.
  if (nextUrl.pathname !== "/") return NextResponse.next();

  const userAgent = request.headers.get("user-agent") ?? "";
  if (BOT_PATTERN.test(userAgent)) return NextResponse.next();

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(saved)
    ? saved
    : localeFromAcceptLanguage(request.headers.get("accept-language"));

  if (locale !== "en") return NextResponse.next();

  const target = nextUrl.clone();
  target.pathname = localePaths.en;
  return NextResponse.redirect(target, 307);
}

export const config = {
  matcher: ["/", "/en"],
};
