export function fakeTextStream(text: string, chunkMs: number): Response {
  const encoder = new TextEncoder();
  const words = text.split(/(?<= )/);
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      for (const word of words) {
        await new Promise((resolve) => setTimeout(resolve, chunkMs));
        controller.enqueue(encoder.encode(word));
      }
      controller.close();
    },
  });
  return new Response(body);
}
