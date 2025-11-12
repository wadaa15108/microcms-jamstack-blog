"use client";
import { Blog } from "@/domain/blog";
import { Card, AspectRatio, Image, Text, Divider, Title } from "@mantine/core";
import { IconCalendar } from "@tabler/icons-react";
import dayjs from "dayjs";

export const BlogCard = ({ props }: { props: Blog }) => {
  const { id, title, image, publishedAt, body } = props;
  const formattedDate = dayjs(publishedAt).format("YYYY/MM/DD");
  const bodyText = body.replace(/<[^>]*>/g, "");
  const sliceBodyText =
    bodyText.length > 60 ? bodyText.slice(0, 60) + "…" : bodyText;

  return (
    <Card
      component="a"
      href={`/blog/${id}`}
      w={350}
      mih={330}
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{
        cursor: "pointer",
        transition:
          "transform 150ms ease, box-shadow 150ms ease, outline 100ms ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.15)";
        e.currentTarget.style.transform = "translateY(4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "";
        e.currentTarget.style.transform = "translateY(0)";
      }}
      onFocus={(e) =>
        (e.currentTarget.style.outline =
          "2px solid var(--mantine-color-blue-outline)")
      }
      onBlur={(e) => (e.currentTarget.style.outline = "none")}
    >
      <AspectRatio ratio={1080 / 720} h={180} mx="auto">
        <Image src={image?.url} h={"100%"} fit="contain" alt={title} />
      </AspectRatio>

      <Divider mt={8} />

      <Text
        size={"sm"}
        mt={8}
        style={{ display: "flex", alignItems: "center", gap: 4 }}
      >
        <IconCalendar size={14} />
        {formattedDate}
      </Text>

      <Title order={3} fw={500} mt={20} style={{ overflowWrap: "anywhere" }}>
        {title}
      </Title>

      <Text size="sm" c="dimmed" mt={8} style={{ overflowWrap: "anywhere" }}>
        {sliceBodyText}
      </Text>
    </Card>
  );
};
