export async function getLatestVideos() {
  const res = await fetch(
    "https://www.youtube.com/@CourageousConnections1/videos",
    {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
      cache: "no-store",
    }
  );

  const html = await res.text();

  const matches = [
    ...html.matchAll(/"videoId":"(.*?)"/g),
  ].map((m) => m[1]);

  const unique = [...new Set(matches)].slice(0, 5);

  if (unique.length === 0) {
    throw new Error("No videos found - YouTube blocked or layout changed");
  }

  return unique.map((id) => ({
    id,
    title: "YouTube Video",
    published: new Date().toISOString(),
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    url: `https://www.youtube.com/watch?v=${id}`,
  }));
}