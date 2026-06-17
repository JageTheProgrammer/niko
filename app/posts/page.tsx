import { supabaseAdmin } from "@/lib/supabaseAdmin";
import PostsClient from "./PostsClient";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  published: string;
  url: string;
};

async function getVideos(): Promise<Video[]> {
  const { data, error } = await supabaseAdmin
    .from("videos")
    .select("*")
    .order("published", { ascending: false })
    .limit(5);

  if (error) {
    console.error(error);
    return [];
  }

  return data ?? [];
}

export default async function PostsPage() {
  const videos = await getVideos();

  return <PostsClient videos={videos} />;
}