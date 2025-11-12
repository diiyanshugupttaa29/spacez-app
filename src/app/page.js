"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const sitewideCoupons = [
  {
    id: "LONGSTAY",
    title: "LONGSTAY",
    badge: "₹1,500",
    value: "₹1,500",
    description:
      "Get 10% off when you book for 5 days or more. Applies on stays above ₹5,500.",
  },
  {
    id: "EARLYBIRD",
    title: "EARLYBIRD",
    badge: "₹3,000",
    value: "₹3,000",
    description:
      "Book at least 15 days ahead to unlock flat savings on stays above ₹10,000.",
  },
  {
    id: "RUSHDEAL",
    title: "RUSHDEAL",
    badge: "Flat 10%",
    value: "Flat 10%",
    description:
      "Last-minute bookings (within 48 hours) get instant savings on stays above ₹4,000.",
  },
];

const bonusCards = [
  {
    id: "myntra",
    partner: "MYNTRA",
    value: "₹1,500",
    copy: "Get this gift voucher on booking above ₹6000.",
    theme: { background: "#FFF7FB", bar: "#F048AF", slab: "#372B20", primary: "#CB1F72" },
  },
  {
    id: "hammer",
    partner: "HAMMER",
    value: "₹1,000",
    copy: "Get this gift voucher on booking above ₹7500.",
    theme: { background: "#F6F6F6", bar: "#000000", slab: "#000000", primary: "#1F1F1F" },
  },
];

const paymentOffers = [
  {
    id: "hdfc",
    partner: "HDFC BANK",
    value: "10% OFF",
    copy: "Get 10% off on booking above ₹15000 with HDFC credit cards.",
    theme: { background: "#F2F6FF", bar: "#0B3B82", primary: "#0B3B82" },
  },
];

/* ---------- Small helpers & icons ---------- */
const CopyIcon = ({ className = "" }) => (
  <svg className={`h-3.5 w-3.5 ${className}`} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5.5" y="1.5" width="9" height="10" rx="1.5" stroke="currentColor" />
    <rect x="1.5" y="4.5" width="9" height="10" rx="1.5" stroke="currentColor" />
  </svg>
);

const LogoPlaceholder = ({ className = "" }) => (
  <div className={`h-6 w-auto ${className} font-semibold text-xs text-[#2A2217]`}>SPACEZ</div>
);

/* ---------- Main component ---------- */
export default function Page() {
  const [toast, setToast] = useState("");
  const timeoutRef = useRef(null);

  
  const [variant, setVariant] = useState("signed-out"); 

  
  const signedIn = variant === "signed-in" || variant === "signed-in-full";

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setToast(""), 2200);
  };

  const handleCopy = async (code) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        showToast(`Coupon ${code} copied!`);
      } else {
        showToast(`${code} ready to use!`);
      }
    } catch (e) {
      showToast("Unable to copy");
    }
  };

  const handleCollect = (partner) => {
    showToast(`${partner} collected!`);
  };

  const handleAction = (label) => {
    showToast(`${label} done`);
  };

  /* Layout tweak: make some variants show partial content */
  const partialLimit = variant === "signed-out-partial" ? 1 : sitewideCoupons.length;

  return (
    <div className="flex min-h-screen items-start justify-center bg-[#F6F1EC] p-3 py-6 text-[#2A2217] sm:py-10">
      <div className="relative w-full max-w-[380px] rounded-[28px] bg-white px-5 pb-7 pt-6 shadow-[0_22px_36px_rgba(116,89,59,0.12)] ring-1 ring-[#E4D9CC]">
        {/* Toast */}
        {toast ? (
          <div className="absolute left-1/2 top-6 z-30 w-[90%] -translate-x-1/2 rounded-xl border border-[#D1C0AB] bg-white px-4 py-3 text-xs font-medium text-[#3E2D1B] shadow-md text-center">
            {toast}
          </div>
        ) : null}

        {/* Top small variant selector (dev/testing) */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-[#F6EDE6] flex items-center justify-center text-xs font-semibold text-[#8C5225]">
              A
            </div>
            <div className="text-xs text-[#6F5D4B]">Coupons — preview</div>
          </div>

          <select
            aria-label="Choose screen variant"
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            className="rounded-md border border-[#E8DCCC] bg-white px-2 py-1 text-xs"
          >
            <option value="signed-out">Signed-out</option>
            <option value="signed-in">Signed-in</option>
            <option value="signed-out-partial">Signed-out (partial)</option>
            <option value="signed-in-full">Signed-in (full)</option>
          </select>
        </div>

        {/* Header */}
        <header className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src="/Screenshot 2025-11-12 193336.png"
                alt="Spacez logo"
                width={116}
                height={32}
                className="h-6 w-auto"
                priority
              />
            </div>

            <button
              onClick={() => showToast("Menu coming soon")}
              className="flex flex-col gap-[3px] text-[#8C5225]"
              aria-label="menu"
            >
              <span className="block h-[2px] w-5 rounded-full bg-current"></span>
              <span className="block h-[2px] w-4 rounded-full bg-current"></span>
              <span className="block h-[2px] w-5 rounded-full bg-current"></span>
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold">Offers</h1>
            <p className="text-sm text-[#6F5D4B]">Book directly with us to get exclusive benefits.</p>
          </div>

          <nav className="flex items-center justify-between rounded-full bg-[#F1E4D7] p-1 text-xs font-medium text-[#8C775E]">
            <button
              type="button"
              className="rounded-full bg-white px-4 py-2 text-[#2A2217] shadow-[0_10px_20px_rgba(160,122,76,0.18)] active:scale-95"
              onClick={() => showToast("Coupons tab already active")}
            >
              Coupons
            </button>
            <button
              type="button"
              className="rounded-full px-4 py-2 active:scale-95"
              onClick={() => showToast("Gift cards listed below")}
            >
              Giftcards
            </button>
            <button
              type="button"
              className="rounded-full px-4 py-2 active:scale-95"
              onClick={() => showToast("Payment offers active below")}
            >
              Payment offers
            </button>
          </nav>
        </header>

        {/* Signed-out sign-in prompt (only if signed out) */}
        {!signedIn ? (
          <div className="mt-4 rounded-2xl bg-[#FFF6ED] p-4 ring-1 ring-[#EADBC7]">
            <p className="text-sm text-[#6F5D4B] mb-3">Sign in to unlock exclusive additional rewards</p>
            <div className="flex gap-3">
              <button
                onClick={() => showToast("Sign in flow (mock)")}
                className="flex-1 rounded-full bg-[#8C5225] px-4 py-2 text-sm font-semibold text-white active:scale-95"
              >
                Sign in
              </button>
              <button
                onClick={() => showToast("Explore as guest")}
                className="rounded-full px-3 py-2 text-sm font-medium text-[#8C775E] border border-transparent"
              >
                Explore
              </button>
            </div>
          </div>
        ) : null}

        {/* Assured vouchers / progress (present on some variants) */}
        {variant !== "signed-out-partial" && (
          <section className="mt-4 rounded-2xl bg-[#FFF6ED] p-4 ring-1 ring-[#E8DCCC]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold">Assured vouchers</h2>
                <p className="text-xs text-[#816D56]">Collect ₹1000* of rewards once you complete these milestones.</p>
              </div>
              <span className="rounded-full bg-[#0A3622] px-3 py-1 text-xs font-semibold text-white">₹800 earned</span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-full bg-white p-3 shadow-inner shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
              {[{ amount: "₹200", completed: true }, { amount: "₹600", completed: true }, { amount: "₹1,000", completed: false }].map((m, idx) => (
                <div key={m.amount} className="flex flex-1 flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-semibold ${
                      m.completed ? "border-[#0A3622] bg-[#0A3622] text-white" : "border-[#C9B9A2] bg-white text-[#8D765C]"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className="mt-2 text-[11px] font-medium text-[#6F5D4B]">{m.amount}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => showToast("Voucher progress shared!")}
              className="mt-3 inline-block rounded-full bg-[#2F80ED] px-4 py-2 text-xs font-semibold text-white shadow active:scale-95"
            >
              Claim gift cards
            </button>
          </section>
        )}

        {/* Sitewide coupons list */}
        <section className="mt-4 flex flex-col gap-4">
          <header>
            <h2 className="text-lg font-semibold">Sitewide coupons</h2>
            <p className="text-sm text-[#6F5D4B]">Apply one of our exclusive codes for instant savings on your stay.</p>
          </header>

          <div className="flex flex-col gap-3">
            {sitewideCoupons.slice(0, partialLimit).map((coupon) => (
              <article key={coupon.id} className="flex gap-4 rounded-2xl bg-[#FFF6ED] p-4 ring-1 ring-[#EADBC7]">
                <div className="flex h-full min-w-[66px] flex-col items-center justify-center rounded-2xl bg-[#8C3F14] px-2 py-4 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.3em]">{coupon.badge}</span>
                  <span className="mt-4 text-sm font-semibold [writing-mode:vertical-rl] [transform:rotate(180deg)]">{coupon.value}</span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-base font-semibold">{coupon.title}</h3>
                      <p className="text-sm leading-5 text-[#6F5D4B]">{coupon.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => handleCopy(coupon.title)}
                        className="flex items-center gap-1 rounded-full border border-[#8C5225] px-4 py-1 text-xs font-semibold text-[#8C5225] hover:bg-[#8C5225] hover:text-white active:scale-95"
                      >
                        <CopyIcon />
                        Copy
                      </button>
                      <button
                        onClick={() => showToast(`${coupon.title} details sent`)}
                        className="text-xs font-medium text-[#8C5225] underline underline-offset-2 hover:text-[#5E3A18]"
                      >
                        Read more
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bonus Gift Cards */}
        <section className="mt-4 flex flex-col gap-4">
          <header>
            <h2 className="text-lg font-semibold">Bonus gift cards</h2>
            <p className="text-sm text-[#6F5D4B]">Collect multiple gift cards on the same booking.</p>
          </header>

          <div className="flex flex-col gap-3">
            {bonusCards.map((card) => (
              <article
                key={card.id}
                className="flex items-center gap-4 rounded-2xl p-4 ring-1 ring-[#E8DCCC]"
                style={{ backgroundColor: card.theme.background }}
              >
                <div
                  className="relative flex min-w-[72px] flex-col items-center justify-center gap-2 rounded-2xl px-3 py-6 text-white"
                  style={{ backgroundColor: card.theme.slab }}
                >
                  <span className="text-[11px] uppercase tracking-[0.3em]">{card.partner}</span>
                  <span className="text-lg font-semibold [writing-mode:vertical-rl] [transform:rotate(180deg)]">{card.value}</span>
                  <span className="absolute inset-y-3 left-[-10px] w-2 rounded-full" style={{ backgroundColor: card.theme.bar }}></span>
                </div>

                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {/* Partner logo can go here */}
                      <div className="text-sm font-semibold text-[#3B2A1B]">{card.partner}</div>
                    </div>

                    <button
                      onClick={() => handleCollect(card.partner)}
                      className="rounded-full px-4 py-2 text-xs font-semibold text-white shadow active:scale-95"
                      style={{ backgroundColor: card.theme.primary }}
                    >
                      Collect
                    </button>
                  </div>

                  <p className="text-sm text-[#6F5D4B]">{card.copy}</p>

                  <button
                    onClick={() => showToast(`${card.partner} details sent`)}
                    className="self-start text-xs font-medium text-[#8C5225] underline underline-offset-2 hover:text-[#5E3A18]"
                  >
                    Read more
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Payment Offers */}
        <section className="mt-4 flex flex-col gap-4 pb-4">
          <header>
            <h2 className="text-lg font-semibold">Payment offers</h2>
            <p className="text-sm text-[#6F5D4B]">Stack bank partner deals with your coupons for maximum savings.</p>
          </header>

          <div className="flex flex-col gap-3">
            {paymentOffers.map((offer) => (
              <article
                key={offer.id}
                className="flex gap-4 rounded-2xl p-4 ring-1 ring-[#D8E3F7]"
                style={{ backgroundColor: offer.theme.background }}
              >
                <div className="flex min-w-[72px] flex-col items-center justify-center rounded-2xl px-2 py-6 text-white" style={{ backgroundColor: offer.theme.bar }}>
                  <span className="text-[11px] uppercase tracking-[0.3em]">{offer.partner}</span>
                  <span className="mt-4 text-lg font-semibold [writing-mode:vertical-rl] [transform:rotate(180deg)]">{offer.value}</span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-semibold text-[#3B2A1B]">{offer.partner}</div>
                    </div>

                    <button
                      onClick={() => handleAction(`${offer.partner} offer`)}
                      className="rounded-full px-4 py-2 text-xs font-semibold text-white shadow active:scale-95"
                      style={{ backgroundColor: offer.theme.primary }}
                    >
                      Collect
                    </button>
                  </div>

                  <p className="text-sm text-[#6F5D4B]">{offer.copy}</p>

                  <button
                    onClick={() => showToast(`${offer.partner} offer details sent`)}
                    className="self-start text-xs font-medium text-[#8C5225] underline underline-offset-2 hover:text-[#5E3A18]"
                  >
                    Read more
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Footer — mobile nav */}
        <footer className="sticky bottom-3 mt-6 flex items-center justify-between rounded-full bg-white px-6 py-3 text-xs font-medium text-[#8C775E] shadow-[0_10px_28px_rgba(91,74,53,0.16)] ring-1 ring-[#E2D7C9]">
          <button onClick={() => showToast("Explore clicked")} className="flex flex-col items-center gap-1 text-[#B7A289]">Explore</button>

          <button onClick={() => showToast("Already on Offers")} className="flex flex-col items-center gap-1 text-[#2A2217]">
            <span className="rounded-full bg-[#E6D8C7] px-3 py-1 text-xs font-semibold">Offers</span>
          </button>

          <button onClick={() => showToast("Track bookings coming soon")} className="flex flex-col items-center gap-1">Bookings</button>

          <button onClick={() => showToast("Wishlist updated")} className="flex flex-col items-center gap-1">Wishlist</button>

          <button onClick={() => showToast("Profile settings coming soon")} className="flex flex-col items-center gap-1">Profile</button>
        </footer>
      </div>
    </div>
  );
}
