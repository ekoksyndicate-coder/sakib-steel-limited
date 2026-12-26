"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  Search,
  Globe,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  FileText,
  TrendingUp,
  BookOpen,
  X,
  CheckCircle2,
  Menu,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SakibLogo } from "@/components/SakibLogo";
import {
  STEEL_PRODUCTS,
  NEWS_ITEMS,
  USEFUL_LINKS,
  SHORTCUT_LINKS,
  type SteelProduct,
} from "@/data/catalog";

export function SakibSite() {
  const t = useTranslations();
  const locale = useLocale();
  const isBn = locale === "bn";

  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<SteelProduct | null>(null);
  const [productCategory, setProductCategory] = useState<"ALL" | "REBAR" | "FASTBUILD" | "WIRE">("ALL");
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderProductSlug, setOrderProductSlug] = useState(STEEL_PRODUCTS[0]?.slug ?? "");
  const [investorCompanies, setInvestorCompanies] = useState({
    financial: "company1",
    psi: "company1",
    annual: "company1",
  });

  // Order form state
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    quantityMt: "10",
    location: "Dhaka",
    message: "",
  });

  const slides = [
    {
      image: "/images/hero-steel-plant.jpg",
      badge: t("hero.slide1Badge"),
      title: t("hero.slide1Title"),
      subtitle: t("hero.slide1Subtitle"),
    },
    {
      image: "/images/hero-bridge-infra.jpg",
      badge: t("hero.slide2Badge"),
      title: t("hero.slide2Title"),
      subtitle: t("hero.slide2Subtitle"),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const openOrderModal = (slug?: string) => {
    if (slug) setOrderProductSlug(slug);
    setReferenceId(null);
    setFormError(null);
    setOrderModalOpen(true);
  };

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          productSlug: orderProductSlug,
          quantityMt: Number(form.quantityMt),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error ?? "Failed to submit inquiry");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-navy">
      {/* Top Utility Bar (BSRM Style) */}
      <div className="bg-brand-navyDark text-slate-200 text-xs">
        <div className="container flex items-center justify-between h-9">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 text-slate-300">
              <a href="#footer" aria-label="Facebook" className="hover:text-white transition-colors">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="#footer" aria-label="Instagram" className="hover:text-white transition-colors">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="#footer" aria-label="LinkedIn" className="hover:text-white transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="#footer" aria-label="YouTube" className="hover:text-white transition-colors">
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>
            <span className="hidden sm:inline text-slate-600">|</span>
            <button
              type="button"
              onClick={() => openOrderModal()}
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-brand-red" />
              <span className="text-slate-300">{t("topbar.needHelp")}</span>
              <span className="font-semibold text-white">{t("topbar.contactSheba")}</span>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href="/en"
              className={`font-medium transition-colors ${!isBn ? "text-white underline underline-offset-4" : "text-slate-400 hover:text-white"}`}
            >
              EN
            </Link>
            <span className="text-slate-600">/</span>
            <Link
              href="/bn"
              className={`font-medium transition-colors ${isBn ? "text-white underline underline-offset-4" : "text-slate-400 hover:text-white"}`}
            >
              বাংলা
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-border shadow-sm">
        <div className="container flex items-center justify-between h-20 gap-4">
          <Link href={`/${locale}`} className="shrink-0">
            <SakibLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-brand-navy">
            <a href="#hero" className="hover:text-brand-red transition-colors">
              {t("nav.home")}
            </a>
            <a href="#company" className="hover:text-brand-red transition-colors">
              {t("nav.company")}
            </a>
            <a href="#products" className="hover:text-brand-red transition-colors">
              {t("nav.products")}
            </a>
            <a href="#investors" className="hover:text-brand-red transition-colors">
              {t("nav.investors")}
            </a>
            <a href="#news" className="hover:text-brand-red transition-colors">
              {t("nav.media")}
            </a>
            <a href="#wires" className="hover:text-brand-red transition-colors">
              {t("wires.title")}
            </a>
            <a href="#contact" className="hover:text-brand-red transition-colors">
              {t("nav.contact")}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="p-2 text-brand-navy hover:text-brand-red transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <Button onClick={() => openOrderModal()} className="hidden sm:inline-flex">
              {t("nav.orderOnline")}
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden p-2 text-brand-navy"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar Expandable */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-brand-border bg-brand-silver overflow-hidden"
            >
              <div className="container py-3 flex items-center gap-3">
                <Search className="w-4 h-4 text-brand-slate" />
                <input
                  type="search"
                  placeholder={t("topbar.searchPlaceholder")}
                  className="w-full bg-transparent text-sm text-brand-navy placeholder:text-brand-slate focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-xs font-semibold text-brand-slate hover:text-brand-navy"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-brand-border bg-white overflow-hidden"
            >
              <div className="container py-4 flex flex-col gap-3 text-sm font-semibold">
                <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-brand-red">
                  {t("nav.home")}
                </a>
                <a href="#products" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-brand-red">
                  {t("nav.products")}
                </a>
                <a href="#investors" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-brand-red">
                  {t("nav.investors")}
                </a>
                <a href="#news" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-brand-red">
                  {t("nav.media")}
                </a>
                <a href="#wires" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-brand-red">
                  {t("wires.title")}
                </a>
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openOrderModal();
                  }}
                  className="w-full mt-2"
                >
                  {t("nav.orderOnline")}
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* Hero Carousel */}
        <section id="hero" className="relative h-[540px] md:h-[620px] bg-brand-navyDark overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0"
            >
              <Image
                src={slides[currentSlide]?.image ?? "/images/hero-steel-plant.jpg"}
                alt={slides[currentSlide]?.title ?? "Sakib Steel Limited"}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-navyDark/90 via-brand-navyDark/65 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 container h-full flex flex-col justify-center">
            <motion.div
              key={`text-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-2xl"
            >
              <p className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-brand-red mb-3">
                {slides[currentSlide]?.badge}
              </p>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-5">
                {slides[currentSlide]?.title}
              </h1>
              <p className="text-base md:text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
                {slides[currentSlide]?.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Button size="lg" onClick={() => openOrderModal()}>
                  {t("hero.ctaOrder")}
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <a href="#products">
                  <Button size="lg" variant="outlineLight">
                    {t("hero.ctaExplore")}
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Slide controls */}
          <div className="absolute bottom-6 right-6 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="w-10 h-10 bg-white/15 hover:bg-brand-red text-white backdrop-blur-sm flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              aria-label="Next slide"
              className="w-10 h-10 bg-white/15 hover:bg-brand-red text-white backdrop-blur-sm flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 transition-all ${
                  idx === currentSlide ? "w-10 bg-brand-red" : "w-4 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Products & Services Section */}
        <section id="products" className="py-20 bg-white">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-brand-red mb-2">
                  {t("nav.products")}
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy tracking-tight">
                  {t("products.sectionTitle")}
                </h2>
              </div>
              <p className="text-sm md:text-base text-brand-slate max-w-md">
                {t("products.sectionSubtitle")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-8">
              {(
                [
                  { id: "ALL", labelEn: "All Products", labelBn: "সকল পণ্য" },
                  { id: "REBAR", labelEn: "TMT Rebars", labelBn: "টিএমটি রড" },
                  { id: "FASTBUILD", labelEn: "FastBuild Services", labelBn: "ফাস্টবিল্ড সেবা" },
                  { id: "WIRE", labelEn: "Wires & Slag", labelBn: "ওয়্যার ও স্ল্যাগ" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setProductCategory(tab.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                    productCategory === tab.id
                      ? "bg-brand-red border-brand-red text-white"
                      : "bg-white border-brand-border text-brand-navy hover:border-brand-red hover:text-brand-red"
                  }`}
                >
                  {isBn ? tab.labelBn : tab.labelEn}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEEL_PRODUCTS.filter(
                (p) => productCategory === "ALL" || p.category === productCategory
              ).map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="group border border-brand-border bg-white flex flex-col hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-52 bg-brand-silver overflow-hidden">
                    <Image
                      src={product.imageUrl}
                      alt={isBn ? product.nameBn : product.nameEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-brand-navy text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1">
                      {product.grade}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-brand-navy mb-2">
                      {isBn ? product.nameBn : product.nameEn}
                    </h3>
                    <p className="text-sm text-brand-slate leading-relaxed mb-5 flex-1">
                      {isBn ? product.summaryBn : product.summaryEn}
                    </p>
                    <div className="flex items-center gap-2 pt-3 border-t border-brand-border">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => openOrderModal(product.slug)}
                      >
                        {t("products.orderNow")}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedProduct(product)}
                      >
                        {t("products.viewSpecs")}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Investor Relations Section (Exact BSRM 3-Card Layout) */}
        <section id="investors" className="py-20 bg-brand-silver border-y border-brand-border">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-red mb-2">
                {t("investors.sectionTag")}
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy tracking-tight">
                {t("investors.sectionTitle")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  key: "financial" as const,
                  icon: FileText,
                  title: t("investors.financialTitle"),
                  desc: t("investors.financialDesc"),
                },
                {
                  key: "psi" as const,
                  icon: TrendingUp,
                  title: t("investors.psiTitle"),
                  desc: t("investors.psiDesc"),
                },
                {
                  key: "annual" as const,
                  icon: BookOpen,
                  title: t("investors.annualTitle"),
                  desc: t("investors.annualDesc"),
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.key}
                    className="bg-white border border-brand-border p-7 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div>
                      <div className="w-12 h-12 bg-brand-red/10 text-brand-red flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-brand-navy mb-3">
                        {card.title}
                      </h3>
                      <p className="text-sm text-brand-slate leading-relaxed mb-6">
                        {card.desc}
                      </p>
                    </div>
                    <div className="space-y-3 pt-4 border-t border-brand-border">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-slate">
                        {t("investors.selectCompany")}
                      </label>
                      <select
                        value={investorCompanies[card.key]}
                        onChange={(e) =>
                          setInvestorCompanies((prev) => ({
                            ...prev,
                            [card.key]: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3 border border-brand-border bg-brand-silver text-sm font-medium text-brand-navy focus:outline-none focus:border-brand-red"
                      >
                        <option value="company1">{t("investors.company1")}</option>
                        <option value="company2">{t("investors.company2")}</option>
                      </select>
                      <Button
                        variant="navy"
                        className="w-full"
                        onClick={() => openOrderModal()}
                      >
                        {t("investors.downloadPdf")}
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* News & Updates Section */}
        <section id="news" className="py-20 bg-white">
          <div className="container">
            <div className="flex items-end justify-between gap-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy tracking-tight">
                {t("news.sectionTitle")}
              </h2>
              <a
                href="#news"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:text-brand-redDark tracking-wider uppercase"
              >
                {t("news.viewAll")}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {NEWS_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="group border border-brand-border bg-white overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-52 overflow-hidden bg-brand-silver">
                    <Image
                      src={item.imageUrl}
                      alt={isBn ? item.titleBn : item.titleEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-xs text-brand-slate mb-3">
                      <span>{isBn ? item.dateBn : item.dateEn}</span>
                      <span className="font-semibold text-brand-red">{item.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-brand-navy leading-snug mb-3 group-hover:text-brand-red transition-colors">
                      {isBn ? item.titleBn : item.titleEn}
                    </h3>
                    <p className="text-sm text-brand-slate leading-relaxed mb-5 flex-1">
                      {isBn ? item.excerptBn : item.excerptEn}
                    </p>
                    <button
                      type="button"
                      onClick={() => openOrderModal()}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-red transition-colors mt-auto"
                    >
                      {t("news.readMore")}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sakib Wires Dedicated Section */}
        <section id="wires" className="py-20 bg-brand-navy text-white overflow-hidden">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-brand-red mb-3">
                <Building2 className="w-4 h-4" />
                <span>Mirsharai, Chattogram</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
                {t("wires.title")}
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                {t("wires.description")}
              </p>
              <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-white/15">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">
                    {t("wires.capacityLabel")}
                  </p>
                  <p className="text-2xl font-extrabold text-white mt-1">
                    {t("wires.capacityValue")}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">
                    Standards
                  </p>
                  <p className="text-2xl font-extrabold text-white mt-1">
                    ISO 9001:2015
                  </p>
                </div>
              </div>
              <Button size="lg" onClick={() => openOrderModal("sakib-xtrong-fastbuild")}>
                {t("wires.cta")}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="relative h-80 md:h-[420px] overflow-hidden border border-white/10">
              <Image
                src="/images/product-wires.jpg"
                alt="Sakib Wires Manufacturing Facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Corporate Footer (BSRM Style) */}
      <footer id="footer" className="bg-brand-navyDark text-slate-300 pt-16 pb-8">
        <div className="container">
          <div
            id="company"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10"
          >
            <div className="space-y-4">
              <SakibLogo inverted />
              <p className="text-sm leading-relaxed text-slate-400">
                {t("footer.aboutText")}
              </p>
              <Button variant="outlineLight" size="sm" onClick={() => openOrderModal()}>
                {t("footer.knowMore")}
              </Button>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-5">
                {t("footer.usefulLinks")}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {USEFUL_LINKS.map((link) => (
                  <li key={link.labelEn}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {isBn ? link.labelBn : link.labelEn}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-5">
                {t("footer.shortcuts")}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {SHORTCUT_LINKS.map((link) => (
                  <li key={link.labelEn}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {isBn ? link.labelBn : link.labelEn}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div id="contact" className="space-y-4">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-5">
                {t("nav.contact")}
              </h4>
              <a
                href={`tel:${t("footer.phone").replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-red" />
                <span>{t("footer.phone")}</span>
              </a>
              <a
                href={`mailto:${t("footer.email")}`}
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-red" />
                <span>{t("footer.email")}</span>
              </a>
              <div className="flex items-center gap-3 pt-3">
                <a href="#footer" aria-label="Facebook" className="w-8 h-8 bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors">
                  <Facebook className="w-4 h-4 text-white" />
                </a>
                <a href="#footer" aria-label="Instagram" className="w-8 h-8 bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors">
                  <Instagram className="w-4 h-4 text-white" />
                </a>
                <a href="#footer" aria-label="LinkedIn" className="w-8 h-8 bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors">
                  <Linkedin className="w-4 h-4 text-white" />
                </a>
                <a href="#footer" aria-label="YouTube" className="w-8 h-8 bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors">
                  <Youtube className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>{t("footer.copyright")}</p>
            <p>Powered by Next.js • PostgreSQL • Prisma • Cloudflare</p>
          </div>
        </div>
      </footer>

      {/* Product Specification Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full p-6 shadow-2xl border border-brand-border"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                    {selectedProduct.grade}
                  </span>
                  <h3 className="text-2xl font-extrabold text-brand-navy">
                    {isBn ? selectedProduct.nameBn : selectedProduct.nameEn}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="text-brand-slate hover:text-brand-navy"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-brand-slate mb-5">
                {isBn ? selectedProduct.summaryBn : selectedProduct.summaryEn}
              </p>
              <div className="border border-brand-border divide-y divide-brand-border mb-6">
                {selectedProduct.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between px-4 py-2.5 text-sm">
                    <span className="text-brand-slate">{spec.label}</span>
                    <span className="font-semibold text-brand-navy">{spec.value}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setSelectedProduct(null)}>
                  {t("products.closeModal")}
                </Button>
                <Button
                  onClick={() => {
                    const slug = selectedProduct.slug;
                    setSelectedProduct(null);
                    openOrderModal(slug);
                  }}
                >
                  {t("products.orderNow")}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order Online / Quote Request Modal */}
      <AnimatePresence>
        {orderModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOrderModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-xl w-full p-6 md:p-8 shadow-2xl border border-brand-border max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-brand-navy">
                    {t("orderModal.title")}
                  </h3>
                  <p className="text-sm text-brand-slate mt-1">
                    {t("orderModal.subtitle")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOrderModalOpen(false)}
                  className="text-brand-slate hover:text-brand-navy"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {referenceId ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-xl font-bold text-brand-navy">
                    {t("orderModal.successTitle")}
                  </h4>
                  <p className="text-sm text-brand-slate">{t("orderModal.successDesc")}</p>
                  <p className="text-xs font-mono bg-brand-silver inline-block px-3 py-1.5 border border-brand-border">
                    Ref: {referenceId}
                  </p>
                  <div className="pt-4">
                    <Button onClick={() => setOrderModalOpen(false)}>
                      {t("products.closeModal")}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-navy mb-1">
                        {t("orderModal.fullName")} *
                      </label>
                      <input
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full h-10 px-3 border border-brand-border text-sm focus:outline-none focus:border-brand-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-brand-navy mb-1">
                        {t("orderModal.companyName")}
                      </label>
                      <input
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        className="w-full h-10 px-3 border border-brand-border text-sm focus:outline-none focus:border-brand-red"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-navy mb-1">
                        {t("orderModal.phone")} *
                      </label>
                      <input
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full h-10 px-3 border border-brand-border text-sm focus:outline-none focus:border-brand-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-brand-navy mb-1">
                        {t("orderModal.email")} *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full h-10 px-3 border border-brand-border text-sm focus:outline-none focus:border-brand-red"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-navy mb-1">
                        {t("orderModal.product")} *
                      </label>
                      <select
                        value={orderProductSlug}
                        onChange={(e) => setOrderProductSlug(e.target.value)}
                        className="w-full h-10 px-3 border border-brand-border bg-white text-sm focus:outline-none focus:border-brand-red"
                      >
                        {STEEL_PRODUCTS.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {isBn ? p.nameBn : p.nameEn} ({p.grade})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-brand-navy mb-1">
                        {t("orderModal.quantity")} *
                      </label>
                      <input
                        required
                        type="number"
                        min="1"
                        step="0.5"
                        value={form.quantityMt}
                        onChange={(e) => setForm({ ...form, quantityMt: e.target.value })}
                        className="w-full h-10 px-3 border border-brand-border text-sm focus:outline-none focus:border-brand-red"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-navy mb-1">
                      {t("orderModal.location")} *
                    </label>
                    <input
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full h-10 px-3 border border-brand-border text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs font-semibold text-brand-red">{formError}</p>
                  )}

                  <Button type="submit" disabled={submitting} className="w-full" size="lg">
                    {submitting ? t("orderModal.submitting") : t("orderModal.submit")}
                  </Button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
