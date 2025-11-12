"use client";
import {
  Avatar,
  Stack,
  Text,
  Flex,
  Group,
  Button,
  useMantineColorScheme,
} from "@mantine/core";
import { useEffect, useState } from "react";

export interface ProfileLink {
  label: string;
  href: string;
  icon: any;
  color?: string;
}

interface ProfileCardProps {
  avatarSrc: string;
  name: string;
  role: string;
  description: string;
  links?: ProfileLink[];
  gap?: number;
}

export const ProfileCard = ({
  avatarSrc,
  name,
  role,
  description,
  links = [],
  gap = 40,
}: ProfileCardProps) => {
  const { colorScheme } = useMantineColorScheme();
  const [mounted, setMounted] = useState(false);

  const isDark = mounted ? colorScheme === "dark" : false;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Flex
      gap={gap}
      wrap="wrap"
      align="center"
      justify={{ base: "center", sm: "flex-start" }}
    >
      <Avatar
        src={avatarSrc}
        alt={name}
        size={200}
        radius={200}
        style={{ border: "4px solid rgba(0,0,0,0.1)" }}
      />
      <Stack gap={8} align="flex-start">
        <Text
          size="2rem"
          fw={700}
          style={{
            textShadow: "2px 2px 5px rgba(0,0,0,0.15)",
            color: isDark ? "#fff" : undefined,
          }}
        >
          {name}
        </Text>
        <Text
          size="lg"
          style={{
            color: isDark ? "#fff" : undefined,
          }}
        >
          {role}
        </Text>
        <Text size="md">{description}</Text>

        {links.length > 0 && (
          <Group gap="sm" mt={16}>
            {links.map(({ label, href, icon: Icon, color }, i) => (
              <Button
                key={i}
                component="a"
                href={href}
                target="_blank"
                variant="light"
                color={color || "dark"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: isDark ? "rgba(255,255,255,0.1)" : undefined,
                  color: isDark ? "#fff" : undefined,
                }}
              >
                <Icon size={20} />
                {label}
              </Button>
            ))}
          </Group>
        )}
      </Stack>
    </Flex>
  );
};
