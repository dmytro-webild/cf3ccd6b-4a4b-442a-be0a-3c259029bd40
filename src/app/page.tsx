"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="House of Beauty"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Unveil Your Natural Glow"
      description="Experience professional beauty services tailored to your needs in a luxurious, calming sanctuary."
      buttons={[
        {
          text: "Book Now",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "h1",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-posing-with-exotic-leaves_23-2148179486.jpg?_wi=1",
          imageAlt: "Salon Interior",
        },
        {
          id: "h2",
          imageSrc: "http://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265951.jpg?_wi=1",
          imageAlt: "Manicure Service",
        },
        {
          id: "h3",
          imageSrc: "http://img.b2bpic.net/free-photo/cosmetologist-applying-mask-face-client-beauty-salon_1303-16768.jpg?_wi=1",
          imageAlt: "Facial Treatment",
        },
        {
          id: "h4",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-beauty-products-different-recipients-assortment_23-2148761431.jpg",
          imageAlt: "Salon Setup",
        },
        {
          id: "h5",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205859.jpg",
          imageAlt: "Spa Relaxation",
        },
        {
          id: "h6",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-couch-with-man-touching-her-face_23-2148857582.jpg",
          imageAlt: "Cosmetic Display",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Welcome to House of Beauty",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/side-view-bride-getting-ready_23-2149721999.jpg",
          alt: "About Us",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="inline-image"
      useInvertedBackground={true}
      features={[
        {
          title: "Expert Manicures",
          description: "High-quality nail care and artistry.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-applying-treatment_23-2149171327.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/side-view-client-worker-wearing-masks-nail-salon_23-2148694577.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-posing-with-exotic-leaves_23-2148179486.jpg?_wi=2",
          imageAlt: "manicure service aesthetic salon",
        },
        {
          title: "Advanced Skincare",
          description: "Targeted facial treatments for radiant skin.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/nail-hygiene-care-happy-client_23-2148766586.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/side-view-female-friends-applying-beauty-product_23-2148655798.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265951.jpg?_wi=2",
          imageAlt: "manicure service aesthetic salon",
        },
        {
          title: "Relaxing Massages",
          description: "Stress-relief treatments in a serene space.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-girl-lies-beautician-s-table-receives-procedures-light-facial-massage-using-oil_343596-4184.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-laying-back_23-2148263413.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/cosmetologist-applying-mask-face-client-beauty-salon_1303-16768.jpg?_wi=2",
          imageAlt: "manicure service aesthetic salon",
        },
      ]}
      showStepNumbers={false}
      title="Our Signature Services"
      description="From advanced facials to expert nail styling, we offer comprehensive beauty solutions."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Essential",
          price: "$60",
          subtitle: "Basic care sessions",
          features: [
            "Manicure",
            "Basic Facial",
            "Consultation",
          ],
          buttons: [
            {
              text: "Select",
              href: "#",
            },
          ],
        },
        {
          id: "p2",
          badge: "Premium",
          price: "$120",
          subtitle: "Full pamper experience",
          features: [
            "Deluxe Manicure",
            "Hydrating Facial",
            "Back Massage",
          ],
          buttons: [
            {
              text: "Select",
              href: "#",
            },
          ],
        },
        {
          id: "p3",
          badge: "Ultimate",
          price: "$200",
          subtitle: "Luxury transformation",
          features: [
            "Full Spa Day",
            "Customized Facial",
            "Advanced Therapy",
          ],
          buttons: [
            {
              text: "Select",
              href: "#",
            },
          ],
        },
      ]}
      title="Transparent Pricing"
      description="Simple, straightforward pricing for our most popular treatments."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Incredible Service",
          quote: "The best manicure I've ever had!",
          name: "Sarah P.",
          role: "Client",
          imageSrc: "http://img.b2bpic.net/free-photo/casual-smile-street-style-background-spring_1139-777.jpg",
        },
        {
          id: "t2",
          title: "Relaxing",
          quote: "I feel like a brand new person after the facial.",
          name: "Emma R.",
          role: "Client",
          imageSrc: "http://img.b2bpic.net/free-photo/male-make-up-look-holding-brush_23-2148784359.jpg",
        },
        {
          id: "t3",
          title: "Professional",
          quote: "Expert staff and lovely atmosphere.",
          name: "Chloe L.",
          role: "Client",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-women-holding-golden-star-icon_53876-71038.jpg",
        },
        {
          id: "t4",
          title: "Luxurious",
          quote: "A true sanctuary for busy days.",
          name: "Jessica M.",
          role: "Client",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-applying-cream_23-2148389885.jpg",
        },
        {
          id: "t5",
          title: "Excellent",
          quote: "Will definitely return next month.",
          name: "Anna S.",
          role: "Client",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-smiling-white_1187-3837.jpg",
        },
      ]}
      title="Loved by Clients"
      description="Read what our happy guests have to say about their experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do I book?",
          content: "You can book directly via our contact form or give us a call.",
        },
        {
          id: "f2",
          title: "Do you accept walk-ins?",
          content: "We recommend appointments, but walk-ins are welcome depending on availability.",
        },
        {
          id: "f3",
          title: "What products do you use?",
          content: "We use only premium, professional-grade salon products.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our salon services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="Beauty Insights"
      description="Tips, trends, and expert advice from our salon professionals."
      blogs={[
        {
          id: "b1",
          category: "Tips",
          title: "Skincare 101",
          excerpt: "Essential steps for your daily routine.",
          imageSrc: "http://img.b2bpic.net/free-photo/women-s-day-still-life-with-makeup-jewelry_23-2149263180.jpg",
          authorName: "Elena",
          authorAvatar: "http://img.b2bpic.net/free-photo/close-up-view-black-woman-smile-camera_197531-33139.jpg",
          date: "Jan 10, 2025",
        },
        {
          id: "b2",
          category: "Trends",
          title: "Nail Art 2025",
          excerpt: "What's in style for your fingertips.",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-woman-white-fur-coat-red-cocktail_1157-47306.jpg",
          authorName: "Elena",
          authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-women-enjoying-blue-matcha-home_23-2150687587.jpg",
          date: "Jan 12, 2025",
        },
        {
          id: "b3",
          category: "Wellness",
          title: "Why Relax?",
          excerpt: "The benefits of regular spa visits.",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-smiling-woman-white-coat-preparing-food_1153-8246.jpg",
          authorName: "Elena",
          authorAvatar: "http://img.b2bpic.net/free-photo/full-shot-women-selfcare-treatments_23-2149168538.jpg",
          date: "Jan 15, 2025",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in touch"
      title="Book Your Appointment"
      description="Ready to pamper yourself? Send us a message and we'll confirm your slot."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@houseofbeauty.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="House of Beauty"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
