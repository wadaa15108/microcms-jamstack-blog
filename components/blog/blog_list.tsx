"use client";

import { Flex } from "@mantine/core";
import { BlogCard } from "@/components/blog/card";
import { Blog } from "@/domain/blog";

type Props = {
  blogs: Blog[];
  activeCategoryId: string | null;
};

export const BlogList = ({ blogs, activeCategoryId }: Props) => {
  const filtered = activeCategoryId
    ? blogs.filter((blog) => blog.category.id === activeCategoryId)
    : blogs;

  return (
    <Flex gap={30} wrap="wrap" justify="flex-start" w="100%">
      {filtered.map((post) => (
        <BlogCard key={post.id} props={post} />
      ))}
    </Flex>
  );
};
