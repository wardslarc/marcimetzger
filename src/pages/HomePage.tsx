import React, { useRef, useState, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { ArrowDown, Menu, X, Phone, Mail, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import FeaturedListings from "@/components/FeaturedListings";
import ContactForm from "@/components/ContactForm";
import LogoShowcase from "@/components/LogoShowcase";

const HomePage = () => {
  const homeRef = useRef<HTMLDivElement>(null);
  const listingsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrollingUp, setScrollingUp] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Animation controls for sections
  const homeControls = useAnimation();
  const soldControls = useAnimation();
  const listingsControls = useAnimation();
  const contactControls = useAnimation();
  const aboutControls = useAnimation();
  const mapControls = useAnimation();

  // Refs for animation triggers
  const soldRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  
  const isSoldInView = useInView(soldRef, { once: true, margin: "-100px" });
  const isMapInView = useInView(mapRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isSoldInView) {
      soldControls.start("visible");
    }
    if (isMapInView) {
      mapControls.start("visible");
    }
  }, [isSoldInView, isMapInView]);

  // Scroll direction detection for header animation
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollingUp(false);
      } else if (currentScrollY < lastScrollY && currentScrollY > 100) {
        setScrollingUp(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.2
      }
    }
  };

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const slideInFromRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const scaleUp = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation - Animate on scroll direction */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm h-20"
        initial={{ y: 0 }}
        animate={{ y: scrollingUp ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="container mx-auto px-4 flex justify-between items-center h-full relative">
          <div className="flex items-center relative">
            <img
              src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/blob-6c0c2e0.png/:/rs=w:1071,h:334,cg=true,m/cr=w:1071,h:334/qt=q:95"
              alt="Marci Metzger Homes Logo"
              className="w-65 h-24 object-contain -mt-4"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection(homeRef)} 
              className="text-gray-700 hover:text-cyan-500 font-medium uppercase text-sm"
            >
              HOME
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection(listingsRef)} 
              className="text-gray-700 hover:text-cyan-500 font-medium uppercase text-sm"
            >
              LISTINGS
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection(contactRef)} 
              className="text-gray-700 hover:text-cyan-500 font-medium uppercase text-sm"
            >
              LET'S MOVE
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection(aboutRef)} 
              className="text-gray-700 hover:text-cyan-500 font-medium uppercase text-sm"
            >
              ABOUT US
            </motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-gray-700" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section
        ref={homeRef}
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        {/* Background Video */}
        <motion.video
          className="absolute inset-0 w-full h-full object-cover"
          src="/freevideo.mp4"
          autoPlay
          muted
          loop
          playsInline
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {/* Animated Title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              Marci Metzger Homes
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white mb-8"
            >
              Your Trusted Real Estate Partner
            </motion.h2>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="max-w-2xl mx-auto mb-12"
            >
              <motion.div 
                className="relative"
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ 
                  scale: 0.98,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  type="text"
                  placeholder="Start your search by City, Neighborhood or Zipcode"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 text-lg bg-white border-0 rounded-lg shadow-lg focus:ring-2 focus:ring-cyan-500"
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Scroll down indicator - Moved lower */}
        <motion.div 
          className="absolute bottom-16 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ 
            opacity: [0, 1, 0],
            y: [0, 10, 20]
          }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <ArrowDown className="text-white h-8 w-8" />
        </motion.div>
      </section>

      {/* GET IT SOLD Section */}
      <section 
        ref={soldRef}
        className="py-16 md:py-24 bg-gray-50 space-y-16"
      >
        {/* Block 1 */}
        <motion.div 
          className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-10"
          variants={fadeInUp}
          initial="hidden"
          animate={soldControls}
        >
          <motion.div 
            className="lg:w-1/2"
            variants={slideInFromLeft}
          >
            <motion.img
              src="https://img1.wsimg.com/isteam/stock/3395/:/cr=t:11.02%25,l:0%25,w:100%25,h:77.95%25/rs=w:1200,h:600,cg=true"
              alt="Top Residential Sales"
              className="rounded-2xl shadow-lg object-cover w-full h-auto cursor-pointer"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              transition={{ 
                duration: 0.4,
                ease: "easeOut"
              }}
            />
          </motion.div>
          <motion.div 
            className="lg:w-1/2 text-center lg:text-left"
            variants={slideInFromRight}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              GET IT SOLD
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Top Residential Sales Last 5 Years<br />
              We helped nearly 90 clients in 2021, and closed 28.5 million in sales!
            </p>
          </motion.div>
        </motion.div>

        {/* Block 2 */}
        <motion.div 
          className="container mx-auto px-4 flex flex-col lg:flex-row-reverse items-center gap-10"
          variants={fadeInUp}
          initial="hidden"
          animate={soldControls}
        >
          <motion.div 
            className="lg:w-1/2"
            variants={slideInFromRight}
          >
            <motion.img
              src="https://img1.wsimg.com/isteam/stock/107927/:/rs=w:1200,h:600,cg=true"
              alt="Our Team Works Hard"
              className="rounded-2xl shadow-lg object-cover w-full h-auto cursor-pointer"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              transition={{ 
                duration: 0.4,
                ease: "easeOut"
              }}
            />
          </motion.div>
          <motion.div 
            className="lg:w-1/2 text-center lg:text-left"
            variants={slideInFromLeft}
          >
            <p className="text-gray-700 mb-4">
              Our team works hard everyday to grow and learn, so that we may continue
              to excel in our market. Our clients deserve our best, & we want to make
              sure our best is better every year.
            </p>
          </motion.div>
        </motion.div>

        {/* Block 3 */}
        <motion.div 
          className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-10"
          variants={fadeInUp}
          initial="hidden"
          animate={soldControls}
        >
          <motion.div 
            className="lg:w-1/2"
            variants={slideInFromLeft}
          >
            <motion.img
              src="https://img1.wsimg.com/isteam/stock/771/:/cr=t:5.36%25,l:1.76%25,w:96.47%25,h:89.29%25/rs=w:1200,h:600,cg=true,m"
              alt="Get it SOLD"
              className="rounded-2xl shadow-lg object-cover w-full h-auto cursor-pointer"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              transition={{ 
                duration: 0.4,
                ease: "easeOut"
              }}
            />
          </motion.div>
          <motion.div 
            className="lg:w-1/2 text-center lg:text-left"
            variants={slideInFromRight}
          >
            <p className="text-gray-700 mb-4 font-semibold">
              Don't Just List it...<br />
              Get it SOLD! We exhaust every avenue to ensure our listings are at the
              fingertips of every possible buyer, getting you top dollar for your home.
            </p>
            <p className="text-gray-700">
              <strong>Guide to Buyers</strong><br />
              Nobody knows the market like we do. Enjoy having a pro at your service.
              Market analysis, upgrades lists, contractors on speed dial, & more!
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Listings Section */}
      <motion.section 
        ref={listingsRef} 
        className="py-16 md:py-24 bg-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-4">
          <FeaturedListings />
        </div>
      </motion.section>

      {/* Let's Move (Contact) Section */}
      <motion.section 
        ref={contactRef} 
        className="py-16 md:py-24 bg-gray-50"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Let's Move
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Ready to find your dream home? I'm here to guide you through
                every step of the process.
              </p>
              <div className="space-y-6">
                <motion.div 
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Call Me</h3>
                    <p className="text-gray-600">(206) 919-6886</p>
                  </div>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Email Me</h3>
                    <p className="text-gray-600">marci@example.com</p>
                  </div>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      Visit My Office
                    </h3>
                    <p className="text-gray-600">
                      3190 HW-160, Suite F, Pahrump, Nevada 89048, United States
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                <Card className="shadow-lg">
                  <CardContent className="p-6">
                    <ContactForm />
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <LogoShowcase/>

      {/* About Us Section */}
      <motion.section 
        ref={aboutRef} 
        className="py-16 md:py-24 bg-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            {/* Circular Image */}
            <motion.div 
              className="w-full md:w-1/2 flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ 
                rotate: 2,
                scale: 1.05,
                transition: { duration: 0.4 }
              }}
            >
              <motion.div
                className="w-64 h-64 rounded-full overflow-hidden shadow-xl cursor-pointer"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)"
                }}
                transition={{ 
                  duration: 0.5,
                  ease: "easeOut"
                }}
              >
                <img
                  src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/photo-5db79f9.jpg/:/cr=t:14.65%25,l:0%25,w:100%25,h:66.64%25/rs=w:730,h:730,cg:true"
                  alt="Marci Metzger Professional Headshot"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Text Section */}
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Marci J Metzger
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Marci was a REALTOR, then licensed Broker, in Washington State. Now, she is enjoying the sunshine, 
                and helping clients in Southern Nevada. Having helped buyers and sellers in many markets since 1995, 
                she is a wealth of knowledge.
              </p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">In Her Words</h3>
              <p className="text-lg text-gray-600">
                "I love that small-town feeling that our community offers. Spectacular golf courses, parks, pool, and 
                easy access to Las Vegas make Pahrump a great place to call home. Working or retired, fast-paced or 
                looking to relax... there's a place for you here! I enjoy living in the Mountain Falls community and will 
                strive to find you a home that will suit you just as this community does me."
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Map Location Section */}
      <motion.section 
        ref={mapRef}
        className="py-16 md:py-24 bg-gray-50"
        variants={fadeInUp}
        initial="hidden"
        animate={mapControls}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visit Our Office
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Come see us at our convenient location. We're here to help with
              all your real estate needs.
            </p>
          </motion.div>
          <div className="max-w-4xl mx-auto">
            <motion.div 
              className="rounded-2xl overflow-hidden shadow-xl"
              variants={scaleUp}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.3)"
              }}
              transition={{ 
                duration: 0.4,
                ease: "easeOut"
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12881.145547747892!2d-115.97391762554723!3d36.183916283873714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c6398c2c520eab%3A0xcea32a1d28b4393e!2s3190%20NV-160%2C%20Pahrump%2C%20NV%2089048%2C%20USA!5e0!3m2!1sen!2sph!4v1755165862111!5m2!1sen!2sph"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Marci Metzger Homes Office Location"
              ></iframe>
            </motion.div>
            <motion.div 
              className="mt-8 text-center"
              variants={fadeInUp}
            >
              <div className="bg-white p-6 rounded-xl shadow-lg inline-block">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="text-primary" size={24} />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Our Address
                  </h3>
                </div>
                <p className="text-gray-600">3190 HW-160, Suite F, Pahrump,</p>
                <p className="text-gray-600">Nevada 89048, United States</p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <motion.a
                    href="tel:+15551234567"
                    className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone size={18} />
                    (555) 123-4567
                  </motion.a>
                  <motion.a
                    href="mailto:marci@example.com"
                    className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Mail size={18} />
                    marci@example.com
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        className="bg-gray-900 text-white py-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl font-bold">Marci Metzger Homes</h2>
              <p className="text-gray-400 mt-2">
                Your Trusted Real Estate Partner
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-8">
              <div>
                <h3 className="text-lg font-medium mb-2">Contact</h3>
                <p className="text-gray-400">(206) 919-6886</p>
                <p className="text-gray-400">marci@example.com</p>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Address</h3>
                <p className="text-gray-400">3190 HW-160, Suite F, Pahrump,</p>
                <p className="text-gray-400">Nevada 89048, United States</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} Marci Metzger Homes. All rights
              reserved.
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default HomePage;