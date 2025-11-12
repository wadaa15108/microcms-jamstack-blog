import { Blog, Category } from "@/domain/blog";
import { client } from "@/libs/microcms";
import { notFound } from "next/navigation";

export async function getBlogPosts(): Promise<Blog[]> {
  try {
    const data = await client.get({
      endpoint: "blog",
    });
    return data.contents;
  } catch (error) {
    notFound();
  }
}

export async function getCategoriesList(): Promise<Category[]> {
  try {
    const data = await client.getList({
      endpoint: "categories",
    });
    return data.contents;
  } catch (error) {
    notFound();
  }
}

export async function getBlogPost(id: string): Promise<Blog> {
  try {
    const data = await client.get({
      endpoint: `blog/${id}`,
    });
    return data;
  } catch (error) {
    notFound();
  }
}

export async function generateStaticParams() {
  try {
    const contentIds = await client.getAllContentIds({ endpoint: "blog" });

    return contentIds.map((contentId) => ({
      id: contentId, // 各記事のIDをパラメータとして返す
    }));
  } catch (error) {
    notFound();
  }
}
