import PostFeed from "@/components/PostFeed/PostFeed";
import { getInitialPosts } from "@/lib/posts";

export default async function Home() {
  const initialPosts = await getInitialPosts();
  return <PostFeed initialPosts={initialPosts} />;
}
