// A shared framing parser: UTF-8 decoding is handled by the caller's streaming decoder.
export function sseFrames(buffer: string): {
  frames: { event: string; data: string }[];
  rest: string;
} {
  const frames: { event: string; data: string }[] = [];
  const normalized = buffer.replace(/\r\n/g, "\n");
  const parts = normalized.split("\n\n");
  const rest = parts.pop() || "";
  for (const part of parts) {
    const lines = part.split("\n");
    const data = lines
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart())
      .join("\n");
    if (data)
      frames.push({
        event:
          lines
            .find((line) => line.startsWith("event:"))
            ?.slice(6)
            .trim() || "message",
        data,
      });
  }
  return { frames, rest };
}
