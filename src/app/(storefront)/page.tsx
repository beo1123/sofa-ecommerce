import React, { Suspense, ViewTransition } from "react";
import type { Metadata } from "next";
import Script from "next/script";
import Container from "@/components/ui/Container";
import { Hero } from "@/components/Home/Hero";
import BrowseByCategories from "@/components/Home/BrowseByCategories";
import BestSellers from "@/components/Home/BestSellers";
import WorkshopProcess from "@/components/Home/WorkshopProcess";
import Featured from "@/components/Home/Featured";
import { BrandMessage } from "@/components/Home/BrandMessage";
import HomeArticlesSection from "@/components/Home/HomeArticlesSection";
import HomeContactCta from "@/components/Home/HomeContactCta";
import { buildHomeBreadcrumbSchema, buildHomePageSchema } from "@/seo/schema";
import { generateHomeMetadata } from "@/seo/generators/generateMetadata";

export const metadata: Metadata = generateHomeMetadata();

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Script id="home-webpage-jsonld" type="application/ld+json">
        {JSON.stringify(buildHomePageSchema())}
      </Script>
      <Script id="home-breadcrumb-jsonld" type="application/ld+json">
        {JSON.stringify(buildHomeBreadcrumbSchema())}
      </Script>

      <div className="flex flex-col">
        {/* 1. HERO (warm cream band) */}
        <section id="hero" className="border-b border-brand-100 bg-bg-muted py-8 sm:py-12 lg:py-16">
          <Container>
            <Hero />
          </Container>
        </section>

        {/* 2. CATEGORIES (white band) */}
        <section id="browse-by-categories" className="py-10 sm:py-14 lg:py-16">
          <Container>
            <Suspense fallback={<div className="h-56 animate-pulse rounded-xl bg-bg-muted" />}>
              <ViewTransition enter="slide-up" default="none">
                <BrowseByCategories />
              </ViewTransition>
            </Suspense>
          </Container>
        </section>

        {/* 3. BESTSELLERS (warm cream band) */}
        <section id="bestsellers" className="bg-bg-muted py-10 sm:py-14 lg:py-16">
          <Container>
            <Suspense fallback={<div className="h-80 animate-pulse rounded-xl bg-bg-page" />}>
              <ViewTransition enter="slide-up" default="none">
                <BestSellers />
              </ViewTransition>
            </Suspense>
          </Container>
        </section>

        {/* 4. WORKSHOP PROCESS (white band) */}
        <section id="workshop-process" className="py-10 sm:py-14 lg:py-16">
          <Container>
            <WorkshopProcess />
          </Container>
        </section>

        {/* 5. FEATURED SPOTLIGHT (warm cream band) */}
        <section id="Featured" className="bg-bg-muted py-10 sm:py-14 lg:py-16">
          <Container>
            <Suspense fallback={<div className="h-80 animate-pulse rounded-xl bg-bg-page" />}>
              <ViewTransition enter="slide-up" default="none">
                <Featured />
              </ViewTransition>
            </Suspense>
          </Container>
        </section>

        {/* 6. MATERIALS & WORKSHOP CRAFTSMANSHIP (white band) */}
        <section id="brand-message" className="py-10 sm:py-14 lg:py-16">
          <Container>
            <BrandMessage />
          </Container>
        </section>

        {/* 7. ARTICLES (warm cream band, self-hiding if 0 articles) */}
        <Suspense fallback={null}>
          <HomeArticlesSection />
        </Suspense>

        {/* 8. WORKSHOP CTA (white band) */}
        <section id="home-contact-cta" className="pt-10 sm:pt-14 lg:pt-16">
          <Container>
            <HomeContactCta />
          </Container>
        </section>
      </div>
    </>
  );
}
