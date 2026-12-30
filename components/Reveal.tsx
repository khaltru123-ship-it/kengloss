"use client";
import { motion, useReducedMotion } from "framer-motion";
export default function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}>{children}</motion.div>;
}
