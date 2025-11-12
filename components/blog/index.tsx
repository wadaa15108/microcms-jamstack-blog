"use client";
import { Stack } from "@mantine/core";
import { CategoryTabs } from "./categories";
import { Blog, Category } from "@/domain/blog";
import { useState } from "react";
import { BlogList } from "./blog_list";
import { BlogTitle } from "./title";

export const BlogPage = ({
  categories,
  blogs,
}: {
  categories: Category[];
  blogs: Blog[];
}) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  return (
    <Stack h="100%" align="center" gap={30}>
      <BlogTitle />
      <CategoryTabs categories={categories} onChange={setActiveCategory} />
      <BlogList blogs={blogs} activeCategoryId={activeCategory} />
    </Stack>
  );
};
