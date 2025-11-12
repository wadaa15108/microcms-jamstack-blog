"use client";
import { useState, useRef, useEffect } from "react";
import {
  Divider,
  Flex,
  Title,
  Box,
  useMantineTheme,
  useMantineColorScheme,
  Text,
} from "@mantine/core";
import {
  IconChevronDown,
  IconChevronUp,
  IconCircle,
} from "@tabler/icons-react";

interface AboutAccordionProps {
  title: string;
  items: string[];
  defaultOpen?: boolean;
  id?: string;
}

export const AboutAccordion = ({
  title,
  items,
  defaultOpen = true,
  id,
}: AboutAccordionProps) => {
  const { colorScheme } = useMantineColorScheme();
  const theme = useMantineTheme();

  const [opened, setOpened] = useState<boolean>(defaultOpen);
  const [height, setHeight] = useState<number>(0);
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (ref.current) {
      setHeight(ref.current.scrollHeight);
    }
  }, [items]);

  const isDark = mounted ? colorScheme === "dark" : false;
  const bgColor = isDark ? "rgba(40,40,40,0.6)" : "rgba(255,255,255,0.6)";
  const textColor = isDark ? theme.colors.gray[0] : theme.colors.gray[9];
  const itemBgHover = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)";

  return (
    <Box
      id={id}
      style={{
        width: "100%",
        borderRadius: 12,
        background: bgColor,
        backdropFilter: "blur(6px)",
        boxShadow: isDark
          ? "0 6px 20px rgba(0,0,0,0.4)"
          : "0 6px 20px rgba(10,10,10,0.06)",
        padding: 18,
        transition: "background 0.25s ease",
      }}
    >
      <Flex
        align="center"
        justify="space-between"
        style={{ cursor: "pointer", color: textColor }}
        onClick={() => setOpened((v) => !v)}
      >
        <Title
          order={3}
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            margin: 0,
            lineHeight: 1.1,
            textShadow: isDark
              ? "1px 1px 2px rgba(0,0,0,0.5)"
              : "1px 1px 4px rgba(0,0,0,0.12)",
            color: textColor,
          }}
        >
          {title}
        </Title>

        <div aria-hidden>
          {opened ? (
            <IconChevronUp size={22} color={textColor} />
          ) : (
            <IconChevronDown size={22} color={textColor} />
          )}
        </div>
      </Flex>

      <Divider
        style={{
          marginTop: 12,
          marginBottom: 12,
          borderColor: isDark ? theme.colors.gray[6] : undefined,
        }}
      />

      <div
        style={{
          overflow: "hidden",
          maxHeight: opened ? `${height}px` : "0px",
          opacity: opened ? 1 : 0,
          transform: opened ? "translateY(0)" : "translateY(-6px)",
          transition: "all 0.25s ease",
        }}
      >
        <div ref={ref}>
          <div>
            {items.map((it) => (
              <Flex
                key={it}
                align="center"
                style={{
                  gap: 8,
                  padding: "6px 12px",
                  borderRadius: 8,
                  marginBottom: 4,
                  cursor: "default",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    itemBgHover;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    "transparent";
                }}
              >
                <IconCircle size={8} color={textColor} />
                <Text size="md" style={{ color: textColor }}>
                  {it}
                </Text>
              </Flex>
            ))}
          </div>
        </div>
      </div>
    </Box>
  );
};
