// "use client";
// // import WaitingRoom from "@/components/student/portal/classes/WaitingRoom";
// // import { VirtualClassProvider } from "@/provider/VirtualClassProvider";
// import { Loader } from "lucide-react";
// import dynamic from "next/dynamic";
// import React from "react";

// const VirtualClassProvider = dynamic(() => import("@/provider/VirtualClassProvider").then(mod => mod.VirtualClassProvider), {
//   loading: () => (
//     <div className="flex items-center justify-center">
//       <Loader className="animate-spin" />
//     </div>
//   ),
//   ssr: false,
// });

// const WaitingRoom = dynamic(() => import("@/components/student/portal/classes/WaitingRoom"), {
//   loading: () => (
//     <div className="flex items-center justify-center">
//       <Loader className="animate-spin" />
//     </div>
//   ),
//   ssr: false,
// });

// const Live = () => {
//   return (
//     <div>
//       <VirtualClassProvider>
//         <WaitingRoom />
//       </VirtualClassProvider>
//     </div>
//   );
// };

// export default Live;

const page = () => {
  return (
    <div>page</div>
  )
}
export default page