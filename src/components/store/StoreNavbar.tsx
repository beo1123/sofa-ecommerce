"use client";

import React, { Suspense, ViewTransition, startTransition, useEffect, useOptimistic, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { IconMenu2, IconPhone, IconSearch, IconX } from "@tabler/icons-react";
import Drawer from "@/components/ui/Drawer";
import { SafeImage } from "@/components/ui/SafeImage";
import { headerLogoSrc } from "@/lib/branding";

export interface NavbarCategoryItem {
  id: number;
  name: string;
  slug: string;
}

interface StoreNavbarProps {
  categories: NavbarCategoryItem[];
}

const HOTLINE_DISPLAY = "0932 111 620";
const HOTLINE_TEL = "tel:0932111620";
const ZALO_URL = "https://zalo.me/0932111620";

function DesktopNavLinks({
  categories,
  pathname,
  activeCategorySlug,
}: {
  categories: NavbarCategoryItem[];
  pathname: string;
  activeCategorySlug: string | null;
}) {
  const committedTab =
    pathname === "/san-pham"
      ? activeCategorySlug
        ? `cat:${activeCategorySlug}`
        : "all"
      : pathname.startsWith("/bai-viet")
        ? "articles"
        : pathname.startsWith("/lien-he")
          ? "contact"
          : "";

  const [optimisticTab, setOptimisticTab] = useOptimistic(committedTab);

  const navItems = [
    { id: "all", href: "/san-pham", label: "Tất cả sofa" },
    ...categories.map((cat) => ({
      id: `cat:${cat.slug}`,
      href: `/san-pham?category=${cat.slug}`,
      label: cat.name,
    })),
    { id: "articles", href: "/bai-viet", label: "Kinh nghiệm" },
    { id: "contact", href: "/lien-he", label: "Tư vấn" },
  ];

  return (
    <nav
      aria-label="Danh mục sản phẩm"
      className="hidden xl:flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="mx-auto flex w-max items-center gap-4 2xl:gap-6">
        {navItems.map((item) => {
          const isActive = optimisticTab === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onNavigate={() => startTransition(() => setOptimisticTab(item.id))}
              className={clsx(
                "relative inline-flex h-16 shrink-0 items-center px-1 text-sm font-medium whitespace-nowrap transition-colors duration-150",
                isActive ? "text-brand-400" : "text-text-default hover:text-brand-300"
              )}>
              <span>{item.label}</span>
              {committedTab === item.id && (
                <ViewTransition name="store-nav-indicator" share="tab-underline" default="none">
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-300" />
                </ViewTransition>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function DesktopNavLinksWithParams({ categories, pathname }: { categories: NavbarCategoryItem[]; pathname: string }) {
  const searchParams = useSearchParams();
  const activeCategorySlug = pathname === "/san-pham" ? searchParams.get("category") : null;
  return <DesktopNavLinks categories={categories} pathname={pathname} activeCategorySlug={activeCategorySlug} />;
}

function MobileCategoryLinks({
  categories,
  pathname,
  activeCategorySlug,
  onNavigate,
}: {
  categories: NavbarCategoryItem[];
  pathname: string;
  activeCategorySlug: string | null;
  onNavigate: () => void;
}) {
  return (
    <ul className="space-y-1">
      <li>
        <Link
          href="/san-pham"
          onClick={onNavigate}
          className={clsx(
            "block rounded-[8px] px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/san-pham" && !activeCategorySlug
              ? "bg-brand-50 text-brand-400"
              : "text-text-default hover:bg-brand-50/60 hover:text-brand-300"
          )}>
          Tất cả sản phẩm
        </Link>
      </li>
      {categories.map((cat) => (
        <li key={cat.id}>
          <Link
            href={`/san-pham?category=${cat.slug}`}
            onClick={onNavigate}
            className={clsx(
              "block rounded-[8px] px-3 py-2 text-sm font-medium transition-colors",
              activeCategorySlug === cat.slug
                ? "bg-brand-50 text-brand-400"
                : "text-text-default hover:bg-brand-50/60 hover:text-brand-300"
            )}>
            {cat.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function MobileCategoryLinksWithParams({
  categories,
  pathname,
  onNavigate,
}: {
  categories: NavbarCategoryItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  const searchParams = useSearchParams();
  const activeCategorySlug = pathname === "/san-pham" ? searchParams.get("category") : null;
  return (
    <MobileCategoryLinks
      categories={categories}
      pathname={pathname}
      activeCategorySlug={activeCategorySlug}
      onNavigate={onNavigate}
    />
  );
}

export default function StoreNavbar({ categories }: StoreNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/tim-kiem?q=${encodeURIComponent(trimmed)}`);
  };

  const desktopCategories = categories.slice(0, 5);

  return (
    <>
      <header
        style={{ viewTransitionName: "store-navbar" }}
        className={clsx(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200",
          scrolled ? "border-brand-100 bg-bg-page/80 backdrop-blur-md" : "border-brand-100/70 bg-bg-page"
        )}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
          {/* Left: Mobile hamburger + Brand logo */}
          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Mở menu điều hướng"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-brand-100 bg-bg-page text-brand-400 transition-colors hover:border-brand-200 hover:bg-brand-50/60 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50 xl:hidden cursor-pointer">
              <IconMenu2 size={20} stroke={1.75} aria-hidden="true" />
            </button>

            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 rounded-[8px] py-1 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50 sm:gap-2.5">
              <SafeImage
                src={headerLogoSrc}
                alt="Logo Sofa Phạm Gia"
                width={48}
                height={56}
                className="h-9 w-auto max-w-[96px] shrink-0 object-contain sm:h-11 sm:max-w-[120px]"
                priority
              />
              <span className="flex flex-col">
                <span className="whitespace-nowrap text-sm font-bold tracking-tight text-brand-400 leading-none sm:text-lg">
                  Sofa Phạm Gia
                </span>
                <span className="mt-0.5 hidden whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-brand-200 sm:block">
                  Xưởng Sofa TP.HCM
                </span>
              </span>
            </Link>
          </div>

          {/* Center: Category nav links */}
          <Suspense
            fallback={<DesktopNavLinks categories={desktopCategories} pathname={pathname} activeCategorySlug={null} />}>
            <DesktopNavLinksWithParams categories={desktopCategories} pathname={pathname} />
          </Suspense>

          {/* Right: Search icon + Hotline pill */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => startTransition(() => setSearchOpen((prev) => !prev))}
              aria-label={searchOpen ? "Đóng tìm kiếm" : "Tìm kiếm sản phẩm"}
              aria-expanded={searchOpen}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-brand-100 bg-bg-page text-brand-400 transition-colors hover:border-brand-200 hover:bg-brand-50/60 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50 cursor-pointer">
              {searchOpen ? (
                <IconX size={18} stroke={1.75} aria-hidden="true" />
              ) : (
                <IconSearch size={18} stroke={1.75} aria-hidden="true" />
              )}
            </button>

            <a
              href={HOTLINE_TEL}
              aria-label={`Gọi hotline ${HOTLINE_DISPLAY}`}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-400 px-2.5 text-xs font-semibold tabular-nums text-white transition-colors hover:bg-brand-300 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50 sm:px-4 sm:text-sm">
              <IconPhone size={15} stroke={1.75} className="shrink-0" aria-hidden="true" />
              <span className="hidden min-[375px]:inline">{HOTLINE_DISPLAY}</span>
            </a>
          </div>
        </div>

        {/* Inline search bar dropdown */}
        {searchOpen && (
          <ViewTransition enter="fade-in" exit="fade-out" default="none">
            <div className="border-t border-brand-100 bg-bg-page px-4 py-3">
              <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl items-center gap-2">
                <div className="relative flex-1">
                  <IconSearch
                    size={16}
                    stroke={1.75}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm mã sofa (PGG-01), sofa góc chữ L, da microfiber..."
                    className="h-10 w-full rounded-[8px] border border-brand-100 bg-bg-page pl-9 pr-3 text-sm text-text-default placeholder:text-text-muted/70 transition-colors hover:border-brand-200 focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-[8px] bg-brand-400 px-4 text-sm font-medium text-white transition-colors hover:bg-brand-300 cursor-pointer">
                  Tìm kiếm
                </button>
              </form>
            </div>
          </ViewTransition>
        )}
      </header>

      {/* Mobile slide-in drawer (overlay bg-brand-400/20 via Drawer primitive) */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        side="left"
        widthClassName="w-[300px]"
        title={
          <span className="flex items-center gap-2.5">
            <SafeImage
              src={headerLogoSrc}
              alt="Logo Sofa Phạm Gia"
              width={40}
              height={48}
              className="h-10 w-auto max-w-[96px] shrink-0 object-contain"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-base font-bold text-brand-400">Sofa Phạm Gia</span>
              <span className="mt-0.5 truncate text-[10px] font-medium uppercase tracking-wider text-brand-200">
                Xưởng Sofa TP.HCM
              </span>
            </span>
          </span>
        }
        footer={
          <div className="space-y-2">
            <a
              href={HOTLINE_TEL}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-brand-400 text-sm font-semibold text-white transition-colors hover:bg-brand-300">
              <IconPhone size={16} stroke={1.75} />
              <span>Gọi {HOTLINE_DISPLAY}</span>
            </a>
            <a
              href={ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-full items-center justify-center rounded-full border border-brand-300 bg-bg-page text-xs font-medium text-brand-400 transition-colors hover:bg-brand-50">
              Nhắn tư vấn Zalo Mr. Giang
            </a>
          </div>
        }>
        <div className="space-y-5">
          {/* Mobile search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <IconSearch
              size={16}
              stroke={1.75}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mẫu sofa..."
              className="h-9 w-full rounded-[8px] border border-brand-100 bg-bg-page pl-9 pr-3 text-sm text-text-default focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
            />
          </form>

          {/* Category links */}
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">Danh mục Sofa</p>
            <Suspense
              fallback={
                <MobileCategoryLinks
                  categories={categories}
                  pathname={pathname}
                  activeCategorySlug={null}
                  onNavigate={() => setMobileOpen(false)}
                />
              }>
              <MobileCategoryLinksWithParams
                categories={categories}
                pathname={pathname}
                onNavigate={() => setMobileOpen(false)}
              />
            </Suspense>
          </div>

          {/* Static links */}
          <div className="border-t border-brand-100 pt-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">Thông tin xưởng</p>
            <ul className="space-y-1">
              {[
                { href: "/gioi-thieu", label: "Giới thiệu xưởng" },
                { href: "/bai-viet", label: "Kinh nghiệm chọn sofa" },
                { href: "/lien-he", label: "Đăng ký tư vấn & Báo giá" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={clsx(
                      "block rounded-[8px] px-3 py-2 text-sm font-medium transition-colors",
                      pathname.startsWith(link.href)
                        ? "bg-brand-50 text-brand-400"
                        : "text-text-default hover:bg-brand-50/60 hover:text-brand-300"
                    )}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Drawer>
    </>
  );
}
