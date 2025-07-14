// This file handles loading the Agora SDK safely

// Flag to check if we're in a browser environment
const isBrowser = typeof window !== "undefined";

let clientPromise: Promise<any> | null = null;

export function getAgoraClient() {
  if (!clientPromise) {
    clientPromise = (async () => {
      if (typeof window !== "undefined") {
        try {
          const AgoraRTCModule = await import("agora-rtc-sdk-ng");
          const AgoraRTC = AgoraRTCModule.default;
          return AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
        } catch (error) {
          console.error("Failed to load Agora SDK:", error);
          return null;
        }
      }
      return null;
    })();
  }
  return clientPromise;
}
export const client = await getAgoraClient();
