"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronRight, Globe, Users } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

//adding 'width' to all elements to allow dynamic scaling on render
// Because your dependency array is empty [], React only runs this effect once on mount.
// In development (especially with React Strict Mode + Next.js 13/14/15/16), components mount → unmount → mount again.
// This can cause the interval to behave unexpectedly.
// But more importantly:
// Your slides array is recreated on every render.
// So the slides.length captured inside the interval may not be what you expect in some cases.
// Correct Fix
// Move slides outside the component so it doesn't get recreated every render.
const slides = [
  {
    title: "Empowering<br/>Holistic<br/>Transformation",
    subtitle: "For A<br/>Sustainable<br/>Future",
    description: "Knowledge for progress, service for humanity",
    image: "/home page 1.png",
    scale: 1,
  },

  {
    title: "Shakti<br/> Se<br/> Samriddhi",
    subtitle: "Strength that<br/> Builds<br/> Prosperity",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/main_page_1.jpeg",
    scale: 0.75,
  },
  {
    title: "International<br/> Voices<br/> Of Visionary",
    subtitle: "Leaders<br/>In<br/>Jaipur",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/voices_global.jpeg",
    scale: 0.75,
  },
  {
    title: "Strength through<br/> Women.",
    subtitle: "Momentum through<br/>Youth.",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/women_main.jpg",
    scale: 0.75,
  },
  {
    title: "A Confluence<br/> Of<br/> Academic Visionaries",
    subtitle: " In the <br/>Pink City",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/academic_leaders_conclave.jpeg",
    scale: 0.75,
  },
  {
    title: "Uniting<br/> Industry<br/> Titans",
    subtitle: "To Empower<br/> The Next<br/> Generation",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/industry_leader_conclave.jpeg",
    scale: 0.75,
  },
  {
    title: "The <br/>Jaamvant Effect<br/>With",
    subtitle: "Ambassador <br/> Dr. Deepak Vohra",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/deepak_vohra.jpeg",
    scale: 0.75,
  },
  {
    title: "Prakriti<br/> Se<br/> Pragati",
    subtitle: "By Ambassador<br/> Gauri Shankar Gupta",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/gauri_shankar.jpeg",
    scale: 0.75,
  },
  {
    title: "Where Earth, Water, <br/>and Leadership Unite",
    subtitle: "Dr. Rajendra Singh",
    description: "Join us in Jaipur for the 4th Int. Conf. on Global Awakening",
    image: "/rajendra.jpeg",
    scale: 0.75,
  },
  {
    // title: "Building<br/>Compassionate<br/>Communities",
    title: "DVF–IFDTO<br/>A Global<br/>Partnership",
    subtitle: "For<br/>Empowering Communities<br/>",
    description: "Creating lasting positive change across the World",
    image: "/home page 2.jpg",
    scale: 1,
  },
  {
    title: "Transforming<br/>Lives<br/>Together",
    subtitle: "One<br/>Community<br/>At A Time",
    description: "Join us in our mission to impact one million lives by 2030",
    image: "/home page 3.png",
    scale: 1,
  },
  {
    title: "MoU<br/> Between",
    subtitle: "Rajasthan Technical University<br/>and DVF",
    description: "Bridging Academia & Industry for a Transformational Future",
    image: "/homePage_4_image.jpg",
    scale: 1,
  },
];
export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 hero-gradient">
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Floating Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-40 left-20 w-24 h-24 bg-white/10 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* TEXT SECTION */}
          <div className="text-center lg:text-left">
            <motion.div
              key={`text-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="mb-6">
                <p className="text-yellow-300 font-medium text-lg mb-2 font-playfair">
                  ज्ञानम् विकासाय, सेवा लोकाय
                </p>
                <p className="text-white/90 text-sm uppercase tracking-wider">
                  Knowledge for progress, service for humanity
                </p>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-playfair leading-tight text-center lg:text-left">
                <span
                  className="block"
                  dangerouslySetInnerHTML={{
                    __html: slides[currentSlide].title,
                  }}
                />
                <span
                  className="block text-yellow-300 mt-2"
                  dangerouslySetInnerHTML={{
                    __html: slides[currentSlide].subtitle,
                  }}
                />
              </h1>

              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto lg:mx-0">
                {slides[currentSlide].description}
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2 mx-auto overflow-hidden">
                  <Image
                    src="/logo_ngo.jpg"
                    alt="Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-2xl font-bold text-white">2024</p>
                <p className="text-white/80 text-sm">Established</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2 mx-auto">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-white">1M</p>
                <p className="text-white/80 text-sm">Target Lives</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2 mx-auto">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-white">6</p>
                <p className="text-white/80 text-sm">Focus Areas</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-white text-[#941B0C] hover:bg-white/90 font-semibold px-8 py-3 rounded-full transition-all duration-200 hover:scale-105"
                onClick={() =>
                  document
                    .getElementById("get-involved")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get Involved
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              {/* <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#941B0C] font-semibold px-8 py-3 rounded-full transition-all duration-200 hover:scale-105"
              >
                <Play className="mr-2 w-5 h-5" />
                Watch Our Story
              </Button> */}
            </div>
          </div>

          {/* IMAGE SECTION */}
          {/* <motion.div
            key={`image-${currentSlide}`}
            initial={{ opacity: 0.4, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-2xl overflow-hidden shadow-2xl mt-20 self-start"
          >
            <Image
              src={slides[currentSlide].image}
              alt="Slide"
              width={600}
              height={400}
              // className="w-full h-96 object-cover"   --cropping the image so commented it
              className="w-full h-auto object-contain scale-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div> */}
          {/* --type 1 */}
          {/* <motion.div
            key={`image-${currentSlide}`}
            initial={{ opacity: 0.4, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-2xl shadow-2xl mt-20 self-start flex justify-center items-center"
          >
            <div className="relative scale-75">
              <Image
                src={slides[currentSlide].image}
                alt="Slide"
                width={600}
                height={400}
                className="w-full h-auto object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl" />
            </div>
          </motion.div> */}
          <motion.div
            key={`image-${currentSlide}`}
            initial={{ opacity: 0.4, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-20 self-start flex justify-center"
          >
            <div
              style={{
                width: `${slides[currentSlide].scale * 100}%` || "100%",
              }}
            >
              <Image
                src={slides[currentSlide].image}
                alt="Slide"
                width={800}
                height={600}
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>
          </motion.div>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
        onClick={() =>
          document
            .getElementById("hero")
            ?.scrollIntoView({ behavior: "smooth", block: "center" })
        }
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
