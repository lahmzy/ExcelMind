// This file handles loading the Agora SDK safely

// Flag to check if we're in a browser environment
const isBrowser = typeof window !== "undefined";

// Function to safely load the Agora SDK
export async function loadAgoraSDK() {
  if (!isBrowser) {
    console.warn("Agora SDK can only be loaded in a browser environment");
    return null;
  }

  try {
    // Import the Agora Classroom SDK
    const { AgoraEduSDK } = await import("agora-classroom-sdk");
    return AgoraEduSDK;
  } catch (error) {
    console.error("Failed to load Agora SDK:", error);
    throw error;
  }
}

// Function to check if the SDK is available
export function isAgoraSDKAvailable() {
  return isBrowser && typeof window.AgoraEduSDK !== "undefined";
}

// Declare global AgoraEduSDK
declare global {
  interface Window {
    AgoraEduSDK?: any;
  }
}
