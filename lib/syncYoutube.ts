import { supabaseAdmin } from "./supabaseAdmin";
import { getLatestVideos } from "./youtube";

export async function syncYoutube() {
  const videos = await getLatestVideos();

  const { data: existing, error } = await supabaseAdmin
    .from("videos")
    .select("id");

  if (error) {
    throw new Error("Supabase fetch failed: " + error.message);
  }

  const existingIds = new Set(existing?.map((v) => v.id) ?? []);

  const newVideos = videos.filter((v) => !existingIds.has(v.id));

  console.log("Existing:", existingIds);
  console.log("New videos:", newVideos);

  if (newVideos.length === 0) {
    return { inserted: 0, videos: [] };
  }

  const { error: insertError } = await supabaseAdmin
    .from("videos")
    .upsert(newVideos, { onConflict: "id" });

  if (insertError) {
    throw new Error("Insert failed: " + insertError.message);
  }

  return {
    inserted: newVideos.length,
    videos: newVideos,
  };
}