"use client";

import { DM_Mono } from "next/font/google";
import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { TextGenerateEffect } from "../ui/text-generate-effect";
import tanay from "@/public/tanay.jpeg";

const headingFont = localFont({
  src: "../../public/fonts/font.woff2",
});

const dm = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
});

const HeroSection = () => {
  return (
    <div className="flex flex-col md:flex-row items-start justify-between gap-4 w-full px-3">
      <div className="w-[24%]">
        <Image src={tanay} alt="dp" className="rounded-lg" />
      </div>

      <div className="w-full flex flex-col items-start justify-center h-full tracking-tight">
        <motion.p
          className={cn(
            "md:text-lg text-zinc-300 md:max-w-screen-lg mb-2",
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
          Passionate about Backend Engineering, Core AI/ML & Cloud Computing.
        </motion.p>

        <motion.p
          className={cn(
            "md:text-lg md:max-w-screen-md text-zinc-300",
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
    </div>
  );
};

export default HeroSection;
