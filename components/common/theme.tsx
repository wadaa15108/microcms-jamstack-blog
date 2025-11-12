"use client";
import { useMantineColorScheme, useComputedColorScheme } from "@mantine/core";
import { useEffect, useState } from "react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const computedColorScheme = useComputedColorScheme("light");
  const mountedComputedColorScheme = mounted ? computedColorScheme : "light";

  return <div data-theme={mountedComputedColorScheme}>{children}</div>;
}
