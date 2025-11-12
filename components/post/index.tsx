"use client";
import { Blog } from "@/domain/blog";
import {
  Stack,
  AspectRatio,
  Title,
  Group,
  Badge,
  Box,
  Button,
  Image,
  Text,
  LoadingOverlay,
} from "@mantine/core";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

export const BlogPostPage = ({ post }: { post: Blog }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <LoadingOverlay />;
  }

  const formattedDate = dayjs(post.publishedAt).format("YYYY/MM/DD");
  const formattedHtml = post.body.replace(/<p>(?:\s|&nbsp;)*<\/p>/g, "<br />");
  return (
    <Stack align="center">
      <AspectRatio mt={20} ratio={1080 / 720} mah={800} maw={800} mx="auto">
        <Image
          src={post.image?.url}
          mah={300}
          h={"100%"}
          fit="contain"
          alt={post.title}
        />
      </AspectRatio>
      <Stack pt={12} gap={0} align="center">
        <Title>{post.title}</Title>
        <Group>
          <Text>{formattedDate}</Text>
          {post.category && <Badge color="pink">{post.category.name}</Badge>}
        </Group>
      </Stack>
      <Box ta={"start"} w="100%" maw="800px">
        <div
          style={{ whiteSpace: "pre-wrap" }}
          dangerouslySetInnerHTML={{ __html: formattedHtml }}
          className="rich-content img"
        />
        <style jsx global>{`
          .rich-content img {
            max-width: 100% !important;
            height: auto !important;
            display: block;
            margin: 0 auto;
            border-radius: 8px;
          }
        `}</style>
      </Box>
      <Button
        component="a"
        href={`/blog`}
        mt="md"
        radius="md"
        variant="light"
        color="var(--mantine-color-text)"
      >
        記事一覧に戻る
      </Button>
    </Stack>
  );
};
