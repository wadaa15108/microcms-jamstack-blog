"use client";

import { AppShell, Container, useMantineColorScheme } from "@mantine/core";
import { ReactNode, useEffect, useState } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { BASE_MAX_WIDTH, BASE_PADDING } from "@/constants/layout";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export const Layout = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const { colorScheme } = useMantineColorScheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentScheme = mounted ? colorScheme : "light";
  const bg = currentScheme === "dark" ? "#1a1b1e" : "#f5f5f5";

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <AppShell header={{ height: 60 }} footer={{ height: 40 }}>
        <Header />
        <AppShell.Main bg={bg}>
          <Container
            w="100%"
            mih={"100vh"}
            maw={BASE_MAX_WIDTH}
            px={BASE_PADDING}
            bg="var(--mantine-color-body)"
          >
            {children}
          </Container>
        </AppShell.Main>
        <Footer />
      </AppShell>
    </motion.div>
  );
};
