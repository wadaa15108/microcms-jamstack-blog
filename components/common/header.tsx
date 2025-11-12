"use client";
import { BASE_MAX_WIDTH, BASE_PADDING } from "@/constants/layout";
import {
  AppShell,
  Burger,
  Flex,
  Button,
  Image,
  NavLink,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { useEffect, useState } from "react";

export const Header = () => {
  const [opened, { toggle }] = useDisclosure();
  const isDeskTop = useMediaQuery("(min-width: 576px)");

  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentScheme = mounted ? computedColorScheme : "light";

  const toggleColorScheme = () => {
    setColorScheme(currentScheme === "light" ? "dark" : "light");
  };
  return (
    <AppShell.Header
      display="flex"
      style={{ alignItems: "center", justifyContent: "center" }}
    >
      <Flex
        w={"100%"}
        maw={BASE_MAX_WIDTH}
        px={BASE_PADDING}
        justify={"space-between"}
        align={"center"}
      >
        <Flex gap={12} align="center">
          {/* TODO: モバイル対応 */}
          {!isDeskTop && <Burger opened={opened} onClick={toggle} size="sm" />}
          <Image src={"/logo.png"} alt="title" h={40} />
          {isDeskTop && (
            <Flex ml={12} gap={6}>
              <NavLink href="/" label="About" />
              <NavLink href="/blog" label="Blog" />
            </Flex>
          )}
        </Flex>

        <Button
          variant="subtle"
          onClick={toggleColorScheme}
          radius={"xl"}
          color="var(--mantine-color-text)"
        >
          {currentScheme === "light" ? <IconMoon /> : <IconSun />}
        </Button>
      </Flex>
    </AppShell.Header>
  );
};
