import { BlogPage } from "@/components/blog";
import { getBlogPosts, getCategoriesList } from "@/infrastructure/api/blog";

export default async function Home() {
  const blogs = await getBlogPosts();
  const categories = await getCategoriesList();

  return <BlogPage categories={categories} blogs={blogs} />;
}
