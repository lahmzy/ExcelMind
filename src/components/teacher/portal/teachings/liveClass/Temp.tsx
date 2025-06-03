// "use client";

// import { useEffect, useRef, useState } from "react";

// // import { AgoraEduSDK } from "agora-classroom-sdk";


// // Define classroom roles
// const CLASSROOM_ROLES = {
//   TEACHER: 1,
//   STUDENT: 2,
// };

// export default function ClassroomPage() {
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const [roomName, setRoomName] = useState("");
//   const [userName, setUserName] = useState("");
//   const [role, setRole] = useState<string>(CLASSROOM_ROLES.STUDENT.toString());
//   const agoraSdkRef = useRef(null);

//   // useEffect(() => {
//   //   if (!containerRef.current) return;

//   //   const userUuid = `user_${Math.floor(Math.random() * 10000)}`;

//   //   // Generate a random room UUID
//   //   const roomUuid = `room_${roomName.replace(/\s+/g, "_").toLowerCase()}_${Date.now()}`;

//   //   async function init() {
//   //     try {
//   //     } catch (error) {
//   //       console.log;
//   //     }
//   //     if (containerRef.current) {
//   //       AgoraEduSDK.config({
//   //         appId: process.env.NEXT_PUBLIC_AGORA_APP_ID!,
//   //         region: "NA",
//   //       });

//   //       AgoraEduSDK.launch(containerRef.current, {
//   //         roleType: Number.parseInt(role),
//   //         userUuid,
//   //         userName,
//   //         roomUuid,
//   //         roomName,
//   //         rtmToken: "rtm token",
//   //         roomType: 4,
//   //         language: "en",
//   //         // Classroom duration in seconds (e.g., 1 hour)
//   //         duration: 3600,
//   //         courseWareList: [],
//   //         pretest: true,
//   //         widgets: {
//   //           popupQuiz: AgoraSelector,
//   //           countdownTimer: AgoraCountdown,
//   //           easemobIM: AgoraHXChatWidget,
//   //           mediaPlayer: FcrStreamMediaPlayerWidget,
//   //           poll: AgoraPolling,
//   //           watermark: FcrWatermarkWidget,
//   //           webView: FcrWebviewWidget,
//   //           netlessBoard: FcrBoardWidget,
//   //         },
//   //         listener: (evt, args) => {
//   //           console.log({ evt, args });
//   //         },
//   //       });
//   //     }
//   //   }

//   //   init();
//   // }, []);

//   useEffect(() => {
//     let unmount;
//     const loadSDK = async () => {
//       try {
//         // setIsLoading(true);
//         // const sdk = await loadAgoraSDK()
//         if (window.AgoraEduSDK) {
//           const sdk = window.AgoraEduSDK;
//           console.log({ sdk });

//           sdk.config({
//             appId: process.env.NEXT_PUBLIC_AGORA_APP_ID,
//             region: "NA",
//           });
//           unmount = sdk.launch(document.querySelector("#root"), {
//             userUuid: "user id",
//             userName: "user name",
//             roomUuid: "room id",
//             roleType: 1, // User roles: 1 is teacher, 2 is student.
//             roomType: 0, // Room type: 0 is one-on-one, 2 is large class, and 4 is small class.
//             roomName: "TestingGrow",
//             pretest: true, // Whether to enable pre-class equipment detection.
//             rtmToken:
//               "007eJxTYNi3fF2snMjX6V+NGi6u++fY5ThJ5pJEjdDeF28OZQbnr8tWYEg2NLMwNbK0MDQwNjYxMjRISksyTkpMNTYyNksxNk81VwmUz2gIZGTYs9SWkZEBAkF8boaQ1OKSzLx096L8cgYGAHjqIkw=", // In a test environment, you can use a temporary RTM Token; in a production or security environment, it is strongly recommended that you use a server-generated RTM Token.
//             language: "en", // The language of the classroom interface. If the interface is in English, set it to 'en'.
//             duration: 60 * 30, // Course time in seconds.
//             recordUrl: "https://solutions-apaas.agora.io/apaas/record/dev/2.8.0/record_page.html",
//             courseWareList: [],
//             virtualBackgroundImages: [], // Virtual background image resource list.
//             webrtcExtensionBaseUrl: "https://solutions-apaas.agora.io/static", // WebRTC Plug-in deployment address.
//             uiMode: "dark", // Set the classroom interface to bright mode. If you want the interface to be in dark mode, set it to 'dark'.
//             // widgets: {
//             //   popupQuiz: AgoraSelector,
//             //   countdownTimer: AgoraCountdown,
//             //   easemobIM: AgoraHXChatWidget,
//             //   mediaPlayer: FcrStreamMediaPlayerWidget,
//             //   poll: AgoraPolling,
//             //   watermark: FcrWatermarkWidget,
//             //   webView: FcrWebviewWidget,
//             //   netlessBoard: FcrBoardWidget,
//             // },
//             listener: (evt, args) => {},
//           });
//           agoraSdkRef.current = sdk;
//         }
//         // setAgoraSDK(sdk);

//         // setError(null);
//       } catch (err) {
//         console.error("Failed to initialize Agora SDK:", err);
//         // setError("Failed to initialize Agora SDK. Please check console for details.");
//       } finally {
//         // setIsLoading(false);
//       }
//     };

//     loadSDK();
//     return () => {
//       // unmount();
//     };
//   }, []);

//   return (
//     <div className="border border-red-500 size-full max-w-[70vw] overflow-scroll">
//       <div ref={containerRef} id="root" style={{ width: "100%", height: "100%" }} />;
//     </div>
//   );
// }
