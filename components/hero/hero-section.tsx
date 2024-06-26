"use client";

import { DM_Mono, Roboto } from "next/font/google";
import localFont from "next/font/local";
import Link from "next/link";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { TextGenerateEffect } from "../ui/text-generate-effect";

const headingFont = localFont({
  src: "../../public/fonts/font.woff2",
});

const dm = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
});

const HeroSection = () => {
  return (
    <div className="w-full flex flex-col items-start justify-center h-full md:max-w-screen-md md:mx-auto px-6 md:px-0">
      <h1
        className={cn(
          "md:max-w-screen-lg mb-6 md:mb-12",
          headingFont.className
        )}
      >
        <TextGenerateEffect
          delay={0.1}
          textColor={""}
          words="Software Engineering Intern at Stealth Startup"
        />
      </h1>

      <motion.p
        className={cn(
          "text-lg md:text-xl text-zinc-300 md:max-w-screen-lg mb-3 md:mb-6",
          dm.className
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ease: "easeOut", duration: 2 }}
      >
        Hey, I&apos;m{" "}
        <span className="text-zinc-200 font-medium">Tanay Vaswani</span> (
        <Link
          href={"https://twitter.com/iTanayVaswani"}
          className="text-blue-500 font-medium hover:text-blue-500/90"
          target="_blank"
        >
          @iTanayVaswani
        </Link>
        )
        <br />
        A Software Engineer from India.
        <br />
        Passionate about Backend Engineering, Core Artificial Intelligence &
        Cloud Computing.
      </motion.p>

      <motion.p
        className={cn(
          "text-lg md:text-xl md:max-w-screen-md text-zinc-300 mb-2 md:mb-4",
          dm.className
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ease: "easeOut", duration: 2 }}
      >
        Currently an undergraduate, pursuing Electronics & Communication
        Engineering majors & Machine Learning minors from Maharaja Agrasen
        Institue of Technology, New Delhi, India.
      </motion.p>
    </div>
  );
};

export default HeroSection;
