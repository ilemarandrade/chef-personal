import Footer from "@/components/Footer";
import Header from "@/components/Header";
import animation from "@/constants/animation";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <motion.main
        {...animation.pageEnter}
        className="mx-auto w-full max-w-page px-4 sm:px-8 lg:px-12"
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
}
