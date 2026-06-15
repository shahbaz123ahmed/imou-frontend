import { HiShieldCheck, HiCloud, HiBell, HiVideoCamera, HiLockClosed, HiPhone } from "react-icons/hi";

const features = [
  {
    icon: HiShieldCheck,
    title: "AI-Powered Detection",
    description:
      "Advanced human and vehicle recognition reduces false alarms by up to 95%, so you only get alerts that matter.",
  },
  {
    icon: HiCloud,
    title: "Cloud Storage",
    description:
      "Securely store your video recordings in the cloud with AES-256 encryption. Access footage anytime, anywhere.",
  },
  {
    icon: HiBell,
    title: "Instant Alerts",
    description:
      "Receive real-time push notifications on your phone the moment motion or sound is detected.",
  },
  {
    icon: HiVideoCamera,
    title: "24/7 Recording",
    description:
      "Continuous cloud recording ensures you never miss a moment. Review timeline history with ease.",
  },
  {
    icon: HiLockClosed,
    title: "Privacy First",
    description:
      "End-to-end encryption, GDPR compliance, and privacy mode ensure your data stays yours.",
  },
  {
    icon: HiPhone,
    title: "Multi-Device Support",
    description:
      "Share access with family members and manage all cameras from a single intuitive dashboard.",
  },
];

const plans = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "Essential security for getting started",
    features: [
      "1 camera supported",
      "7-day cloud history",
      "Motion detection alerts",
      "Live view streaming",
      "2-way audio",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Plus",
    price: "$3.99",
    period: "/mo",
    description: "Enhanced protection for your home",
    features: [
      "Up to 5 cameras",
      "30-day cloud history",
      "AI person detection",
      "Activity zones",
      "Priority support",
      "Video sharing",
    ],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Premium",
    price: "$9.99",
    period: "/mo",
    description: "Complete security for your property",
    features: [
      "Unlimited cameras",
      "90-day cloud history",
      "AI person & vehicle detection",
      "Facial recognition",
      "Custom activity zones",
      "24/7 emergency response",
      "Dedicated support line",
    ],
    highlighted: false,
    cta: "Start Free Trial",
  },
];

export default function ProtectPage() {
  return (
    <>
      {/* ── Hero Image Banner ── */}
      <section className="relative w-full h-72 sm:h-96 md:h-[28rem] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1600&q=80"
          alt="imou Protect"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark gradient — heavier at bottom for mobile, left for desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/70 sm:bg-gradient-to-r sm:from-black/75 sm:via-black/40 sm:to-black/10" />
        {/* Mobile: heading bottom-left | Desktop: full left-aligned content */}
        <div className="absolute inset-0 flex flex-col justify-end sm:justify-center px-5 sm:px-16 md:px-24 pb-5 sm:pb-0 sm:pt-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold rounded-full mb-5 tracking-widest uppercase w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            imou Protect
          </span>
          <h1 className="text-lg sm:text-4xl md:text-5xl font-black text-white leading-tight mb-0 sm:mb-4 drop-shadow-lg">
            Complete Security, <br className="hidden sm:inline" />
            <span className="text-amber-400">Zero Compromise.</span>
          </h1>
          <p className="hidden sm:block text-white/80 max-w-xl text-sm sm:text-base drop-shadow mt-2">
            imou Protect unlocks the full potential of your imou devices with
            AI-powered cloud storage, instant alerts, and premium 24/7 support.
          </p>
        </div>
      </section>



      {/* Features Grid */}
      <section id="features" className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
              Why Choose imou Protect?
            </h2>
            <p className="text-muted max-w-xl mx-auto text-sm sm:text-base">
              Powerful features designed to give you complete control and peace
              of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div
                key={i}
                className="group p-6 sm:p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-lg hover:border-amber-100 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-accent flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <feat.icon size={24} />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="plans" className="bg-amber-50/50 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
              Choose Your Plan
            </h2>
            <p className="text-muted max-w-xl mx-auto text-sm sm:text-base">
              Flexible plans to fit every need. Start free, upgrade anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-6 sm:p-8 flex flex-col transition-all duration-300 ${plan.highlighted
                    ? "bg-white shadow-xl border-2 border-accent scale-[1.02] md:scale-105"
                    : "bg-white shadow-sm border border-gray-200 hover:shadow-md"
                  }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-muted text-sm">{plan.period}</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <span className="text-accent mt-0.5 font-bold">✓</span>
                      <span className="text-muted">{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer ${plan.highlighted
                      ? "bg-accent text-white hover:bg-accent-hover shadow-md"
                      : "bg-gray-100 text-foreground hover:bg-amber-50 hover:text-accent"
                    }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Have Questions?
          </h2>
          <p className="text-muted text-sm sm:text-base mb-6">
            Our support team is here to help you choose the right plan for your
            needs.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-accent text-white font-semibold rounded-full hover:bg-accent-hover transition-all duration-300 hover:scale-105"
          >
            Contact Support
          </a>
        </div>
      </section>
    </>
  );
}
