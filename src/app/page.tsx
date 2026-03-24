// @ts-nocheck
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Menu, 
  X, 
  Star, 
  ChevronDown,
  MessageCircle,
  Play,
  Heart,
  Camera,
  Video,
  Sparkles
} from "lucide-react";

// Portfolio images data
const portfolioImages = [
  { src: "/images/portfolio/wedding-1.png", category: "Weddings", alt: "Beautiful wedding moment" },
  { src: "/images/DSC01100.JPG.jpeg", category: "Weddings", alt: "Wedding ceremony" },
  { src: "/images/portfolio/prewedding-1.png", category: "Pre-wedding", alt: "Pre-wedding photoshoot" },
  { src: "/images/DSC03091.jpg.jpeg", category: "Weddings", alt: "Wedding celebration" },
  { src: "/images/portfolio/engagement-1.png", category: "Engagement", alt: "Engagement ceremony" },
  { src: "/images/IMG_1446.JPEG", category: "Weddings", alt: "Wedding rituals" },
  { src: "/images/portfolio/bride-portrait.png", category: "Weddings", alt: "Bridal portrait" },
  { src: "/images/DSC03047.jpg.jpeg", category: "Cinematic", alt: "Cinematic shot" },
  { src: "/images/portfolio/groom-portrait.png", category: "Weddings", alt: "Groom portrait" },
  { src: "/images/IMG_1448.JPEG", category: "Pre-wedding", alt: "Couple portrait" },
  { src: "/images/Mangalsutra.jpg.jpeg", category: "Weddings", alt: "Mangalsutra ceremony" },
  { src: "/images/portfolio/venue-decor.png", category: "Cinematic", alt: "Venue decoration" },
  { src: "/images/DSC01096.JPG.jpeg", category: "Weddings", alt: "Wedding moments" },
  { src: "/images/portfolio/couple-walk.png", category: "Pre-wedding", alt: "Couple walking" },
  { src: "/images/Hell Product.jpg.jpeg", category: "Cinematic", alt: "Creative shot" },
  { src: "/images/Edit.png", category: "Cinematic", alt: "Cinematic edit" },
];

const categories = ["All", "Weddings", "Pre-wedding", "Engagement", "Cinematic"];

const testimonials = [
  {
    name: "Priya & Rahul",
    location: "Ahmedabad",
    rating: 5,
    text: "Absolutely amazing work! Every moment was captured beautifully. The team was professional and made us feel so comfortable throughout our wedding.",
  },
  {
    name: "Anjali & Vikram",
    location: "Mumbai",
    rating: 5,
    text: "The cinematic feel and emotions in our wedding film were beyond expectations. Vivahaura Films truly knows how to tell a story through their lens.",
  },
  {
    name: "Meera & Arjun",
    location: "Delhi",
    rating: 5,
    text: "Highly professional and creative team. Truly recommended! They captured every emotion and detail perfectly. Our wedding album is a masterpiece.",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// Loading Screen Component
function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FAF8F5]"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="mx-auto mb-6 w-16 h-16 border-2 border-[#C9A962] border-t-transparent rounded-full"
            />
            <h2 className="font-serif text-2xl text-[#1A1A1A] tracking-wide">Vivahaura Films</h2>
            <p className="text-sm text-[#7A7A7A] mt-2">Capturing the Aura...</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#about", label: "About" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.PNG"
              alt="Vivahaura Films"
              width={50}
              height={50}
              className="rounded-full"
            />
            <div className="hidden sm:block">
              <h1 className="font-serif text-xl font-semibold text-[#1A1A1A]">
                Vivahaura Films
              </h1>
              <p className="text-xs text-[#7A7A7A] tracking-wider uppercase">
                Wedding Photography
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4A4A4A] hover:text-[#C9A962] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9A962] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/918320604698"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#1A1A1A] border border-[#E8E4DE] rounded-full hover:border-[#C9A962] hover:text-[#C9A962] transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href="tel:+918320604698"
              className="px-5 py-2 text-sm font-medium text-white bg-[#1A1A1A] rounded-full hover:bg-[#C9A962] transition-all duration-300 btn-premium"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#1A1A1A]"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-[#E8E4DE]"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-base font-medium text-[#4A4A4A] hover:text-[#C9A962] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="https://wa.me/918320604698"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#1A1A1A] border border-[#E8E4DE] rounded-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href="tel:+918320604698"
                  className="px-5 py-3 text-sm font-medium text-center text-white bg-[#1A1A1A] rounded-full"
                >
                  Book Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// Hero Section
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt="Wedding photography hero"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4"
        >
          <span className="inline-block px-4 py-1.5 text-sm tracking-[0.2em] uppercase text-[#C9A962] border border-[#C9A962]/50 rounded-full">
            Premium Wedding Photography
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white mb-6 leading-tight"
        >
          Capturing the{" "}
          <span className="text-[#C9A962]">Aura</span>
          <br />
          of Your Wedding
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
        >
          Timeless stories, real emotions, cinematic memories
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="px-8 py-4 text-base font-medium text-[#1A1A1A] bg-[#C9A962] rounded-full hover:bg-[#D4BA7A] transition-all duration-300 btn-premium flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Book Now
          </a>
          <a
            href="https://wa.me/918320604698"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 text-base font-medium text-white border border-white/50 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
          <a
            href="tel:+918320604698"
            className="px-8 py-4 text-base font-medium text-white border border-white/50 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-white/60"
        >
          <span className="text-xs tracking-wider uppercase mb-2">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Portfolio Section
function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const filteredImages =
    activeCategory === "All"
      ? portfolioImages
      : portfolioImages.filter((img) => img.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-[#FAF8F5]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">
            Our Work
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
            Portfolio
          </h2>
          <p className="text-[#7A7A7A] max-w-2xl mx-auto">
            Every wedding tells a unique story. Browse through our collection of
            timeless moments we&apos;ve had the honor to capture.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#1A1A1A] text-white"
                  : "bg-white text-[#4A4A4A] border border-[#E8E4DE] hover:border-[#C9A962]"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.src}
                variants={fadeInUp}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`relative group cursor-pointer overflow-hidden rounded-lg ${
                  index % 5 === 0 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <div className="img-zoom-container aspect-square">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={index % 5 === 0 ? 800 : 400}
                    height={index % 5 === 0 ? 800 : 400}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-xs text-[#C9A962] uppercase tracking-wider">
                      {image.category}
                    </span>
                    <p className="text-white font-medium mt-1">{image.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/kanho_.xx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-[#1A1A1A] border border-[#1A1A1A] rounded-full hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
          >
            <Instagram className="w-5 h-5" />
            View More on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// About Section with Enhanced Animations
function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  // Animated counter
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = 3;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView]);

  return (
    <section id="about" className="py-24 md:py-32 bg-white overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side with Advanced Animations */}
          <motion.div
            initial={{ opacity: 0, x: -100, rotate: -5 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {/* Decorative Background Elements */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -top-8 -left-8 w-32 h-32 bg-[#C9A962]/10 rounded-full blur-2xl"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#C9A962]/5 rounded-full blur-3xl"
            />
            
            {/* Main Image Container */}
            <div className="relative">
              {/* Animated Border */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -top-4 -left-4 w-full h-full border-2 border-[#C9A962] rounded-lg"
              />
              
              {/* Image with Reveal Animation */}
              <motion.div
                initial={{ scale: 1.2, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative overflow-hidden rounded-lg shadow-2xl"
              >
                <Image
                  src="/images/about/photographer.jpg"
                  alt="Chetan Parmar - Founder"
                  width={600}
                  height={700}
                  className="object-cover w-full aspect-[4/5]"
                  priority
                />
                {/* Overlay Animation */}
                <motion.div
                  initial={{ x: 0 }}
                  animate={isInView ? { x: "100%" } : {}}
                  transition={{ duration: 1, delay: 0.3, ease: "easeInOut" }}
                  className="absolute inset-0 bg-white"
                />
              </motion.div>
            </div>
            
            {/* Floating Stats Badge */}
            <motion.div
              initial={{ scale: 0, y: 50 }}
              animate={isInView ? { scale: 1, y: 0 } : {}}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                delay: 0.5 
              }}
              className="absolute -bottom-6 -right-6 md:-right-10 bg-[#1A1A1A] text-white p-6 md:p-8 rounded-xl shadow-2xl z-10"
            >
              <motion.div
                animate={{ 
                  y: [0, -5, 0],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="text-center"
              >
                <div className="flex items-baseline justify-center gap-1">
                  <motion.span 
                    key={count}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-5xl md:text-6xl font-serif text-[#C9A962]"
                  >
                    {count}
                  </motion.span>
                  <span className="text-3xl md:text-4xl font-serif text-[#C9A962]">+</span>
                </div>
                <p className="text-sm text-white/80 mt-2 tracking-wide">Years Experience</p>
              </motion.div>
              
              {/* Decorative dot */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-2 -right-2 w-4 h-4 bg-[#C9A962] rounded-full"
              />
            </motion.div>
          </motion.div>

          {/* Content Side with Staggered Animations */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            {/* Decorative Quote Mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -top-10 -left-4 text-[120px] font-serif text-[#C9A962] leading-none select-none"
            >
              &ldquo;
            </motion.div>
            
            <motion.span
              variants={fadeInUp}
              className="inline-block text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4"
            >
              <motion.span
                initial={{ width: 0 }}
                animate={isInView ? { width: "40px" } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block h-[2px] bg-[#C9A962] mr-3 align-middle"
              />
              About Us
            </motion.span>
            
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] mb-8 leading-tight"
            >
              About{" "}
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[#C9A962]"
              >
                Vivahaura
              </motion.span>
              <br />
              Films
            </motion.h2>
            
            <motion.div
              variants={fadeInUp}
              className="space-y-6 text-[#4A4A4A] leading-relaxed text-lg"
            >
              <motion.p
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative pl-6 border-l-2 border-[#C9A962]/30"
              >
                At Vivahaura Films, we believe every wedding tells a unique story.
                We specialize in capturing real emotions, natural moments, and
                cinematic memories that last forever.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                With over 3+ years of experience, we blend creativity and
                storytelling to turn your special day into timeless art. Our
                approach is unobtrusive yet intimate, ensuring we capture the
                genuine emotions and candid moments that make your wedding truly
                yours.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                From the nervous excitement of getting ready to the tearful vows
                and joyful celebrations, we&apos;re there to document every precious
                moment with artistic vision and technical excellence.
              </motion.p>
            </motion.div>

            {/* Founder Info with Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 pt-10 border-t border-[#E8E4DE]"
            >
              <div className="flex items-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C9A962] to-[#D4BA7A] flex items-center justify-center shadow-lg"
                >
                  <Camera className="w-8 h-8 text-white" />
                </motion.div>
                <div>
                  <motion.h4
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="font-serif text-2xl text-[#1A1A1A]"
                  >
                    Chetan Parmar
                  </motion.h4>
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="text-[#7A7A7A]"
                  >
                    Founder & Lead Photographer
                  </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Location Tags with Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              {[
                { icon: MapPin, text: "Ahmedabad, India" },
                { icon: Video, text: "Destination Weddings" },
                { icon: Heart, text: "Pan India" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2 bg-[#F5F0E8] rounded-full text-[#4A4A4A]"
                >
                  <item.icon className="w-4 h-4 text-[#C9A962]" />
                  <span className="text-sm font-medium">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-24 bg-[#F5F0E8]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
            What Our Clients Say
          </h2>
          <p className="text-[#7A7A7A] max-w-2xl mx-auto">
            We&apos;re honored to have been part of so many beautiful love stories.
            Here&apos;s what some of our clients have to say.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#C9A962] text-[#C9A962]"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#4A4A4A] leading-relaxed mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#E8E4DE]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A962] to-[#D4BA7A] flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#1A1A1A]">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-[#7A7A7A]">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Instagram Section
function InstagramSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const instagramPosts = portfolioImages.slice(0, 6);

  return (
    <section className="py-24 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">
            Follow Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
            @kanho_.xx
          </h2>
          <p className="text-[#7A7A7A] max-w-2xl mx-auto">
            Follow us on Instagram for daily doses of love, laughter, and
            beautiful wedding moments.
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12"
        >
          {instagramPosts.map((post, index) => (
            <motion.a
              key={index}
              href="https://www.instagram.com/kanho_.xx"
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              className="relative group aspect-square overflow-hidden rounded-lg"
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/40 transition-all duration-300 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Follow Button */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <a
            href="https://www.instagram.com/kanho_.xx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-[#C9A962] to-[#D4BA7A] rounded-full hover:shadow-lg hover:shadow-[#C9A962]/30 transition-all duration-300 btn-premium"
          >
            <Instagram className="w-5 h-5" />
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden" ref={sectionRef}>
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/portfolio/wedding-1.png"
          alt="Wedding background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/70" />
      </div>

      {/* Content */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
          Let&apos;s Capture Your Story
        </h2>
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Ready to create timeless memories? Let&apos;s discuss your vision and
          bring your dream wedding story to life.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-4 text-base font-medium text-[#1A1A1A] bg-[#C9A962] rounded-full hover:bg-[#D4BA7A] transition-all duration-300 btn-premium"
          >
            Book Your Date
          </a>
          <a
            href="https://wa.me/918320604698"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 text-base font-medium text-white border border-white/50 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Us
          </a>
          <a
            href="tel:+918320604698"
            className="px-8 py-4 text-base font-medium text-white border border-white/50 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
        </div>
      </motion.div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link with form data
    const mailtoLink = `mailto:chetanp5519965@gmail.com?subject=Inquiry from ${formData.name}&body=Name: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF8F5]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
            Contact Us
          </h2>
          <p className="text-[#7A7A7A] max-w-2xl mx-auto">
            Ready to start planning your wedding photography? We&apos;d love to hear
            from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={fadeInUp} className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A962]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#C9A962]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#1A1A1A] mb-1">Phone</h4>
                  <a
                    href="tel:+918320604698"
                    className="text-[#4A4A4A] hover:text-[#C9A962] transition-colors"
                  >
                    +91 8320604698
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A962]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#C9A962]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#1A1A1A] mb-1">Email</h4>
                  <a
                    href="mailto:chetanp5519965@gmail.com"
                    className="text-[#4A4A4A] hover:text-[#C9A962] transition-colors"
                  >
                    chetanp5519965@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A962]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#C9A962]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#1A1A1A] mb-1">Location</h4>
                  <p className="text-[#4A4A4A]">Ahmedabad, India</p>
                  <p className="text-sm text-[#7A7A7A] mt-1">
                    Available for destination weddings across India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A962]/10 flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-6 h-6 text-[#C9A962]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#1A1A1A] mb-1">Instagram</h4>
                  <a
                    href="https://www.instagram.com/kanho_.xx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4A4A4A] hover:text-[#C9A962] transition-colors"
                  >
                    @kanho_.xx
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#4A4A4A] mb-2">
                      Your Name
                    </label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="border-[#E8E4DE] focus:border-[#C9A962] focus:ring-[#C9A962]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4A4A4A] mb-2">
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                      className="border-[#E8E4DE] focus:border-[#C9A962] focus:ring-[#C9A962]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4A4A4A] mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="border-[#E8E4DE] focus:border-[#C9A962] focus:ring-[#C9A962]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4A4A4A] mb-2">
                      Your Message
                    </label>
                    <Textarea
                      placeholder="Tell us about your wedding plans..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      className="border-[#E8E4DE] focus:border-[#C9A962] focus:ring-[#C9A962] resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#1A1A1A] hover:bg-[#C9A962] text-white py-6 text-base transition-all duration-300 btn-premium"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.PNG"
                alt="Vivahaura Films"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <h3 className="font-serif text-xl">Vivahaura Films</h3>
                <p className="text-xs text-white/60 tracking-wider uppercase">
                  Wedding Photography
                </p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Capturing the aura of your wedding with timeless stories, real
              emotions, and cinematic memories.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Portfolio", "About", "Testimonials", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-white/70 hover:text-[#C9A962] transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <Phone className="w-4 h-4 text-[#C9A962]" />
                +91 8320604698
              </li>
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <Mail className="w-4 h-4 text-[#C9A962]" />
                chetanp5519965@gmail.com
              </li>
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4 text-[#C9A962]" />
                Ahmedabad, India
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/kanho_.xx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A962] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/918320604698"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A962] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Vivahaura Films. All rights reserved.
          </p>
          <p className="text-white/50 text-sm">
            Crafted with <Heart className="w-4 h-4 inline text-[#C9A962]" /> by
            Chetan Parmar
          </p>
        </div>
      </div>
    </footer>
  );
}

// Floating WhatsApp Button
function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/918320604698"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </motion.a>
  );
}

// Helper function for in-view detection
function useInView(ref: React.RefObject<HTMLElement | null>, options: IntersectionObserverInit = {}) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, { threshold: 0.1, ...options });

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, options]);

  return isInView;
}

// Main Page Component
export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen">
      <LoadingScreen isLoading={isLoading} />
      <Navigation />
      <HeroSection />
      <PortfolioSection />
      <AboutSection />
      <TestimonialsSection />
      <InstagramSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
