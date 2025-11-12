"use client";
import { Title } from "@mantine/core";
import Link from "next/link";
import { motion } from "framer-motion";

export const NavLink = ({ href, label }: { href: string; label: string }) => (
  <Link href={href} style={{ textDecoration: "none" }}>
    <motion.div
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        position: "relative",
        display: "inline-block",
      }}
    >
      <Title
        order={3}
        style={{
          color: "white",
          transition: "color 0.2s ease",
        }}
      >
        {label}
      </Title>
      <motion.div
        layoutId={`underline-${label}`}
        className="underline"
        style={{
          position: "absolute",
          left: 0,
          bottom: -4,
          height: 2,
          width: "100%",
          backgroundColor: "white",
          scaleX: 0,
          transformOrigin: "left",
        }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.25 }}
      />
    </motion.div>
  </Link>
);
