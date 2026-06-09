export async function getChannelId() {
  const res = await fetch(
    "https://www.youtube.com/@CourageousConnections1",
    {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    }
  );

  const html = await res.text();

  const match = html.match(/"externalId":"(UC[\w-]{20,})"/);

  if (!match) {
    throw new Error("Channel ID not found");
  }

  return match[1];
}