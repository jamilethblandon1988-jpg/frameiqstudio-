import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import {
  Zap, Eye, Lock, Layers, ArrowRight,
  Upload, Cpu, FileJson, Check, X, Star, ChevronRight,
  Users, Camera, Briefcase, BookOpen, Scale, Megaphone, HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroMockup from "../components/HeroMockup";
import GlobalFooter from "../components/GlobalFooter";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useI18n } from "../lib/i18n";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png";

function FadeIn({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const { t, locale } = useI18n();

  const goToLogin = async () => {
    const authed = await base44.auth.isAuthenticated();
    if (authed) navigate("/dashboard");
    else base44.auth.redirectToLogin();
  };

  const NAV_LINKS = [t("nav.home"), t("nav.howItWorks"), t("nav.pricing"), t("nav.faq")];

  const STEPS = [
    { icon: Upload, num: "01", title: t("howItWorks.step1Title"), desc: t("howItWorks.step1Desc") },
    { icon: Cpu, num: "02", title: t("howItWorks.step2Title"), desc: t("howItWorks.step2Desc") },
    { icon: FileJson, num: "03", title: t("howItWorks.step3Title"), desc: t("howItWorks.step3Desc") },
  ];

  const BENEFITS = [
    { icon: Zap, title: t("features.engineTitle"), desc: t("features.engineDesc") },
    { icon: Eye, title: t("features.scenesTitle"), desc: t("features.scenesDesc") },
    { icon: FileJson, title: t("features.shotlistTitle"), desc: t("features.shotlistDesc") },
    { icon: Lock, title: t("features.recreateTitle"), desc: t("features.recreateDesc") },
    { icon: Layers, title: t("features.improveTitle"), desc: t("features.improveDesc") },
    { icon: Zap, title: t("features.variationsTitle"), desc: t("features.variationsDesc") },
  ];

  const USE_CASES = [
    { icon: Users, title: t("useCases.creatorsTitle"), desc: t("useCases.creatorsDesc") },
    { icon: Camera, title: t("useCases.editorsTitle"), desc: t("useCases.editorsDesc") },
    { icon: Megaphone, title: t("useCases.marketersTitle"), desc: t("useCases.marketersDesc") },
    { icon: BookOpen, title: t("useCases.studentsTitle"), desc: t("useCases.studentsDesc") },
    { icon: Briefcase, title: t("useCases.agenciesTitle"), desc: t("useCases.agenciesDesc") },
    { icon: Scale, title: t("useCases.brandsTitle"), desc: t("useCases.brandsDesc") },
  ];

  const TESTIMONIALS = [
    { name: "Laura Sánchez", role: "Head of Post-Production", company: "Lumière Studio", avatar: "LS", avatarBg: "#7C3AED", companyLogo: "🎬", text: "We used to spend 3 hours reviewing a full day of footage. With FrameIQ we have it indexed with timestamps in 12 minutes. There's no going back." },
    { name: "Marcos Fuentes", role: "Director of Operations", company: "SecureVision SA", avatar: "MF", avatarBg: "#2563EB", companyLogo: "🔒", text: "We manage over 400 cameras across different facilities. FrameIQ lets us detect incidents in minutes instead of manually reviewing recordings." },
    { name: "Sofía del Río", role: "Creative Strategist", company: "Brandflow Agency", avatar: "SR", avatarBg: "#D97706", companyLogo: "📊", text: "We use it to analyze client video references before each brief. In 30 seconds we have scene breakdowns, palettes, and actions. Saves us hours every week." },
  ];

  const WHY = [
    { icon: Users, title: t("why.creatorsTitle"), desc: t("why.creatorsDesc") },
    { icon: Zap, title: t("why.fastTitle"), desc: t("why.fastDesc") },
    { icon: Star, title: t("why.valueTitle"), desc: t("why.valueDesc") },
  ];

  const FAQ = [
    { q: t("faq.q1"), a: t("faq.a1") },
    { q: t("faq.q2"), a: t("faq.a2") },
    { q: t("faq.q3"), a: t("faq.a3") },
    { q: t("faq.q4"), a: t("faq.a4") },
  ];

  const planKeys = ["free", "creator", "pro"];
  const PLANS = planKeys.map((key) => ({
    name: t(`pricing.${key}.name`),
    price: t(`pricing.${key}.price`),
    sub: t(`pricing.${key}.sub`),
    desc: t(`pricing.${key}.desc`),
    cta: t(`pricing.${key}.cta`),
    popular: key === "creator",
    features: locale.pricing[key].features,
    missing: locale.pricing[key].missing,
  }));

  return (
    <div className="font-inter" style={{ background: "#F7F9FC", color: "#0F1A2E" }}>

      {/* NAV */}
      <header style={{ borderBottom: "1px solid #EAF0F8", position: "sticky", top: 0, background: "rgba(247,249,252,0.95)", backdropFilter: "blur(14px)", zIndex: 50, boxShadow: "0px 1px 10px rgba(0,0,0,0.04)" }}>
        <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between">
          <img src={LOGO} alt="FrameIQ" style={{ height: "auto", width: 280, objectFit: "contain" }} />
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(l => (
              <span key={l} style={{ fontSize: 13, color: "#4A5568", fontWeight: 500, cursor: "pointer" }} className="hover:text-gray-900 transition-colors">{l}</span>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button onClick={goToLogin} style={{ fontSize: 13, fontWeight: 600, color: "#4A5568" }} className="hidden sm:block hover:text-gray-900 transition-colors">{t("nav.login")}</button>
            <Button onClick={goToLogin} style={{ background: "#7C3AED", borderRadius: 10, height: 38, fontSize: 13, fontWeight: 700 }} className="text-white hover:opacity-90 transition-opacity">{t("nav.tryFree")}</Button>
          </div>
        </div>
        <div style={{ height: 2, background: "linear-gradient(90deg, #7C3AED 0%, #A78BFA 100%)" }} />
      </header>

      {/* HERO */}
      <section style={{ padding: "90px 20px 80px", background: "#F7F9FC" }}>
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse" />
              <span style={{ fontSize: 11, color: "#7C3AED", fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase" }}>{t("hero.badge")}</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.07}>
            <h1 style={{ fontSize: "clamp(34px, 6.5vw, 64px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em", marginBottom: 22, color: "#0F1A2E" }}>
              {t("hero.title")}<br />
              {t("hero.titleLine2")}{" "}
              <span style={{ color: "#7C3AED" }}>{t("hero.titleAccent")}</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.13}>
            <p style={{ fontSize: "clamp(15px, 2vw, 19px)", color: "#4A5568", maxWidth: 580, margin: "0 auto 38px", lineHeight: 1.75 }}>{t("hero.subtitle")}</p>
          </FadeIn>
          <FadeIn delay={0.19}>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              <Button onClick={goToLogin} style={{ background: "#7C3AED", borderRadius: 12, height: 52, fontSize: 15, fontWeight: 700, paddingLeft: 28, paddingRight: 28 }} className="text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-200">
                {t("hero.ctaFree")} <ArrowRight style={{ width: 16, height: 16 }} />
              </Button>
              <Button onClick={goToLogin} variant="outline" style={{ borderRadius: 12, height: 52, fontSize: 15, fontWeight: 600, paddingLeft: 24, paddingRight: 24, borderColor: "rgba(124,58,237,0.3)", color: "#7C3AED" }} className="hover:bg-purple-50 transition-colors">
                {t("hero.ctaCreator")}
              </Button>
            </div>
            <p style={{ fontSize: 12, color: "#94A3B8" }}>{t("hero.socialProof")}</p>
          </FadeIn>
          <FadeIn delay={0.25}>
            <div className="mt-12"><HeroMockup /></div>
          </FadeIn>
        </div>
      </section>

      {/* TRUST */}
      <div style={{ borderTop: "1px solid #EAF0F8", borderBottom: "1px solid #EAF0F8", background: "#FFFFFF", overflow: "hidden", padding: "18px 0" }}>
        <style>{`@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}.marquee-track{display:flex;width:max-content;animation:marquee 18s linear infinite}.marquee-track:hover{animation-play-state:paused}`}</style>
        <div className="marquee-track">
          {[...Array(2)].map((_, rep) => (
            <div key={rep} style={{ display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 500, whiteSpace: "nowrap", padding: "0 32px" }}>{t("trust.usedBy")}</span>
              {["Creative Agencies", "Media Startups", "Production Studios", "Security Teams", "Researchers", "E-learning Platforms", "Audiovisual Companies", "Legal & Compliance"].map(txt => (
                <span key={txt} style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: "#334155", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", padding: "0 28px" }}>{txt}</span>
                  <span style={{ color: "#CBD5E1", fontSize: 16 }}>·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section style={{ padding: "90px 20px", background: "#FFFFFF" }}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 style={{ fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 800, color: "#0F1A2E", marginBottom: 12 }}>{t("howItWorks.title")}</h2>
              <p style={{ fontSize: 15, color: "#4A5568" }}>{t("howItWorks.subtitle")}</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <FadeIn key={i} delay={i * 0.12}>
                  <div style={{ border: "1.5px solid #EAF0F8", borderRadius: 18, padding: "30px 26px", background: "#F7F9FC", position: "relative", boxShadow: "0 2px 12px rgba(0,0,0,0.03)" }}>
                    <span style={{ fontSize: 42, fontWeight: 900, color: "rgba(124,58,237,0.1)", position: "absolute", top: 14, right: 20, lineHeight: 1, fontFamily: "monospace" }}>{s.num}</span>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(124,58,237,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, border: "1px solid rgba(124,58,237,0.2)" }}>
                      <Icon style={{ width: 22, height: 22, color: "#7C3AED" }} />
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F1A2E", marginBottom: 10 }}>{s.title}</h3>
                    <p style={{ fontSize: 13, color: "#4A5568", lineHeight: 1.65 }}>{s.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "90px 20px", background: "#F7F9FC" }}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <h2 style={{ fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 800, color: "#0F1A2E", marginBottom: 12 }}>
                {t("features.title")}<br /><span style={{ color: "#7C3AED" }}>{t("features.titleAccent")}</span>
              </h2>
              <p style={{ fontSize: 15, color: "#4A5568", maxWidth: 480, margin: "0 auto" }}>{t("features.subtitle")}</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <FadeIn key={i} delay={i * 0.08}>
                  <div style={{ border: "1.5px solid #EAF0F8", borderRadius: 18, padding: "26px 24px", background: "#FFFFFF", height: "100%", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }} className="hover:border-purple-200 hover:shadow-md transition-all">
                    <div style={{ width: 46, height: 46, borderRadius: 13, background: "rgba(124,58,237,0.08)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                      <Icon style={{ width: 20, height: 20, color: "#7C3AED" }} />
                    </div>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0F1A2E", marginBottom: 8 }}>{b.title}</h3>
                    <p style={{ fontSize: 13, color: "#4A5568", lineHeight: 1.65 }}>{b.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section style={{ padding: "90px 20px", background: "#FFFFFF" }}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <h2 style={{ fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 800, color: "#0F1A2E", marginBottom: 12 }}>{t("useCases.title")}</h2>
              <p style={{ fontSize: 15, color: "#4A5568" }}>{t("useCases.subtitle")}</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {USE_CASES.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <FadeIn key={i} delay={i * 0.07}>
                  <div style={{ border: "1.5px solid #EAF0F8", borderRadius: 16, padding: "24px 22px", background: "#F7F9FC", boxShadow: "0 2px 12px rgba(0,0,0,0.03)" }} className="hover:border-purple-200 hover:shadow-md transition-all cursor-pointer">
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(124,58,237,0.08)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                      <Icon style={{ width: 20, height: 20, color: "#7C3AED" }} />
                    </div>
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0F1A2E", marginBottom: 7 }}>{uc.title}</h3>
                    <p style={{ fontSize: 13, color: "#4A5568", lineHeight: 1.6 }}>{uc.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "90px 20px", background: "#F7F9FC" }}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 style={{ fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 800, color: "#0F1A2E", textAlign: "center", marginBottom: 52 }}>{t("testimonials.title")}</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ border: "1.5px solid #EAF0F8", borderRadius: 18, padding: "28px 24px", background: "#FFFFFF", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column" }}>
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, s) => <Star key={s} style={{ width: 13, height: 13, fill: "#7C3AED", color: "#7C3AED" }} />)}
                  </div>
                  <p style={{ fontSize: 14, color: "#4A5568", lineHeight: 1.75, marginBottom: 22, fontStyle: "italic", flex: 1 }}>"{item.text}"</p>
                  <div className="flex items-center gap-3">
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: item.avatarBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontSize: 13, fontWeight: 800, color: "#fff" }}>{item.avatar}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#0F1A2E", marginBottom: 1 }}>{item.name}</p>
                      <p style={{ fontSize: 11, color: "#7A8BA6" }}>{item.role} · <span style={{ fontWeight: 600, color: "#4A5568" }}>{item.company}</span></p>
                    </div>
                    <span style={{ fontSize: 22 }}>{item.companyLogo}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section style={{ padding: "90px 20px", background: "#FFFFFF" }}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <h2 style={{ fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 800, color: "#0F1A2E", marginBottom: 12 }}>{t("why.title")}</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY.map((w, i) => {
              const Icon = w.icon;
              return (
                <FadeIn key={i} delay={i * 0.1}>
                  <div style={{ border: "1.5px solid #EAF0F8", borderRadius: 18, padding: "28px 24px", background: "#F7F9FC", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", textAlign: "center" }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(124,58,237,0.08)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", border: "1px solid rgba(124,58,237,0.15)" }}>
                      <Icon style={{ width: 22, height: 22, color: "#7C3AED" }} />
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F1A2E", marginBottom: 10 }}>{w.title}</h3>
                    <p style={{ fontSize: 13, color: "#4A5568", lineHeight: 1.65 }}>{w.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ padding: "90px 20px", background: "#F7F9FC" }}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <h2 style={{ fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 800, color: "#0F1A2E", marginBottom: 12 }}>{t("pricing.title")}</h2>
              <p style={{ fontSize: 15, color: "#4A5568" }}>{t("pricing.subtitle")}</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ border: plan.popular ? "2px solid #7C3AED" : "1.5px solid #EAF0F8", borderRadius: 20, padding: "32px 28px", background: plan.popular ? "rgba(124,58,237,0.03)" : "#FFFFFF", position: "relative", boxShadow: plan.popular ? "0 8px 32px rgba(124,58,237,0.15)" : "0 2px 12px rgba(0,0,0,0.04)", height: "100%", display: "flex", flexDirection: "column" }}>
                  {plan.popular && (
                    <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", background: "#7C3AED", borderRadius: 20, padding: "4px 14px", fontSize: 11, fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>
                      {t("pricing.popular")}
                    </div>
                  )}
                  <div style={{ marginBottom: 24 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0F1A2E", marginBottom: 2 }}>{plan.name}</h3>
                    <p style={{ fontSize: 12, color: "#7A8BA6", marginBottom: 10 }}>{plan.desc}</p>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                      <p style={{ fontSize: 30, fontWeight: 800, color: plan.popular ? "#7C3AED" : "#0F1A2E" }}>{plan.price}</p>
                      {plan.sub && <span style={{ fontSize: 12, color: "#94A3B8" }}>{plan.sub}</span>}
                    </div>
                  </div>
                  <div style={{ flex: 1, marginBottom: 24 }}>
                    {plan.features.map((f, fi) => (
                      <div key={fi} className="flex items-start gap-2.5 mb-2.5">
                        <Check style={{ width: 15, height: 15, color: "#7C3AED", marginTop: 1, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: "#2D3A4D" }}>{f}</span>
                      </div>
                    ))}
                    {plan.missing.map((f, fi) => (
                      <div key={fi} className="flex items-start gap-2.5 mb-2.5 opacity-40">
                        <X style={{ width: 14, height: 14, color: "#94A3B8", marginTop: 1, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: "#94A3B8" }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Button onClick={goToLogin} style={{ background: plan.popular ? "#7C3AED" : "transparent", border: plan.popular ? "none" : "1.5px solid rgba(124,58,237,0.3)", borderRadius: 12, height: 44, fontSize: 13, fontWeight: 700, width: "100%", color: plan.popular ? "#fff" : "#7C3AED" }} className="hover:opacity-90 transition-opacity">
                    {plan.cta} <ChevronRight style={{ width: 14, height: 14 }} />
                  </Button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "90px 20px", background: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 style={{ fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 800, color: "#0F1A2E", textAlign: "center", marginBottom: 52 }}>{t("faq.title")}</h2>
          </FadeIn>
          <div className="space-y-4">
            {FAQ.map((item, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div style={{ border: "1.5px solid #EAF0F8", borderRadius: 14, padding: "22px 24px", background: "#F7F9FC" }}>
                  <div className="flex items-start gap-3">
                    <HelpCircle style={{ width: 18, height: 18, color: "#7C3AED", marginTop: 1, flexShrink: 0 }} />
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0F1A2E", marginBottom: 8 }}>{item.q}</h3>
                      <p style={{ fontSize: 13, color: "#4A5568", lineHeight: 1.7 }}>{item.a}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ padding: "90px 20px", background: "linear-gradient(135deg, rgba(124,58,237,0.06) 0%, #F7F9FC 100%)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 style={{ fontSize: "clamp(24px, 4.5vw, 42px)", fontWeight: 800, color: "#0F1A2E", marginBottom: 16, letterSpacing: "-0.02em" }}>{t("cta.title")}</h2>
            <p style={{ fontSize: 15, color: "#4A5568", marginBottom: 36 }}>{t("cta.subtitle")}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button onClick={goToLogin} style={{ background: "#7C3AED", borderRadius: 14, height: 56, fontSize: 16, fontWeight: 700, paddingLeft: 40, paddingRight: 40 }} className="text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-200">
                {t("cta.free")} <ArrowRight style={{ width: 18, height: 18 }} />
              </Button>
              <Button onClick={goToLogin} variant="outline" style={{ borderRadius: 14, height: 56, fontSize: 15, fontWeight: 600, paddingLeft: 28, paddingRight: 28, borderColor: "rgba(124,58,237,0.3)", color: "#7C3AED" }} className="hover:bg-purple-50 transition-colors">
                {t("cta.creator")}
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <GlobalFooter />
    </div>
  );
}