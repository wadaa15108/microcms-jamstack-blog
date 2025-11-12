import dayjs from "dayjs";
import { getBlogPost } from "@/infrastructure/api/blog";
import { BlogPostPage } from "@/components/post";

// 記事詳細ページの生成
export default async function BlogPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getBlogPost(id);

  return <BlogPostPage post={post} />;
}
