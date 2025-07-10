import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { Call, Messages, Microphone, MicrophoneSlash, People, Video, VideoSlash } from "iconsax-react";
import ChatRoom from "./ChatRoom";
// import { client } from "./LiveClass";
import { Skeleton } from "@/components/ui/skeleton";
import { useTeacherGetAllSubjects } from "@/hooks/graphql/queries/teacher/useTeacherGetAllSubjects";
import { useTeacherGetSubject } from "@/hooks/graphql/queries/teacher/useTeacherGetSubject";
import { useVirtualClass } from "@/provider/VirtualClassProvider";
import { useParams } from "next/navigation";
import Quizzes from "./Quizzes";
import SideParticipants from "./SideParticipants";
import VideoComp from "./VideoComp";
import VideoGrid from "./VideoGrid";
import WhiteboardToolbar from "./WhiteboardTools";

const VideoClass = () => {
  const params = useParams();
  const classId = params.classId as string;
  const subjectId = params.subjectId as string;
  const { subjects, isLoading } = useTeacherGetAllSubjects(classId);
  const { client } = useVirtualClass();
  const subject = subjects?.find((sub) => sub.id === subjectId);
  const {
    toggleAudio,
    toggleVideo,
    localUserControls: { isAudioEnabled, isVideoEnabled },
    leave,
    remoteUsers,
    selectedAction,
    showRightBar,
    setShowRightBar,
    totalUnreadMessages,
    resetTotalUnreadMessages,
  } = useLiveClassStore();

  const tabs = [
    {
      label: "Chat Room",
      id: "chatRoom",
      component: <ChatRoom />,
    },
    {
      label: "Participants",
      id: "participants",
      component: <SideParticipants />,
    },
    {
      label: "Quizzes",
      id: "quizzes",
      component: <Quizzes />,
    },
  ];

  return (
    <div className="overflow-x-hidden flex gap-4 w-full h-full ">
      <div className="flex gap-6 flex-1 ">
        {selectedAction === "whiteboard" && <WhiteboardToolbar isVertical />}
        <div className="flex bg-white gap-6 flex-1">
          <Card className="rounded-lg min-h-[75vh] bg-white flex flex-col border-none flex-1">
            <CardHeader className="border-b">
              <CardTitle className=" font-bold text-lg">
                {isLoading ? <Skeleton className="w-20 h-8" /> : subject?.subjectName || "Class"}{" "}
                <span className="text-base font-normal text-black">({remoteUsers?.length + 1} Participants)</span>
              </CardTitle>
            </CardHeader>

            {/* VIDEO GRID */}
            <CardContent className="py-4 flex-1">
              <div className=" h-full">
                <VideoGrid />
              </div>
            </CardContent>

            <CardFooter className="flex w-full justify-normal">
              <div className="mx-auto flex justify-center py-4 gap-6 rounded-b-lg">
                <Button
                  onClick={(e) => toggleAudio(e, client)}
                  className="p-3 size-12 rounded bg-white border-[0.5px] border-white"
                >
                  {isAudioEnabled ? <Microphone size={24} color="#566676" /> : <MicrophoneSlash size={24} color="#566676" />}
                </Button>
                <Button
                  onClick={(e) => toggleVideo(e, client)}
                  className="p-3 size-12 rounded bg-white border-[0.5px] border-white"
                >
                  {isVideoEnabled ? <Video size={24} color="#566676" /> : <VideoSlash size={24} color="#566676" />}
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button className="p-3 size-12 rounded bg-white border-[0.5px] border-white">
                      <People size={24} color="#566676" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="p-4 space-y-4 sm:min-w-[300px]">
                    <p className="p-[9px] text-black font-medium text-base">Participants</p>
                    <DropdownMenuGroup className="space-y-4">
                      <DropdownMenuItem
                        onClick={() => {
                          setShowRightBar();
                        }}
                        className="p-[9px] font-medium text-base text-grey-500 hover:text-primary-blue-300 hover:bg-primary-blue-100"
                      >
                        {showRightBar ? "Hide" : "Show All"}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="p-[9px] font-medium text-base text-grey-500 hover:text-primary-blue-300 hover:bg-primary-blue-100">
                        Attendance
                      </DropdownMenuItem>
                      <DropdownMenuItem className="p-[9px] font-medium text-base text-grey-500 hover:text-primary-blue-300 hover:bg-primary-blue-100">
                        Raise Hand
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  className="p-3 size-12 rounded bg-white border-[0.5px] border-white relative"
                  onClick={() => {
                    setShowRightBar();
                    resetTotalUnreadMessages();
                  }}
                >
                  <Messages size={24} color="#566676" />
                  {/* get latest message */}
                  {totalUnreadMessages > 0 && (
                    <span className="absolute text-black -top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
                      {totalUnreadMessages}
                    </span>
                  )}
                </Button>
                <Button className="p-3 size-12 rounded bg-white border-[0.5px] border-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#566676" viewBox="0 0 256 256">
                    <path d="M188,48a27.75,27.75,0,0,0-12,2.71V44a28,28,0,0,0-54.65-8.6A28,28,0,0,0,80,60v64l-3.82-6.13a28,28,0,0,0-48.6,27.82c16,33.77,28.93,57.72,43.72,72.69C86.24,233.54,103.2,240,128,240a88.1,88.1,0,0,0,88-88V76A28,28,0,0,0,188,48Zm12,104a72.08,72.08,0,0,1-72,72c-20.38,0-33.51-4.88-45.33-16.85C69.44,193.74,57.26,171,41.9,138.58a6.36,6.36,0,0,0-.3-.58,12,12,0,0,1,20.79-12,1.76,1.76,0,0,0,.14.23l18.67,30A8,8,0,0,0,96,152V60a12,12,0,0,1,24,0v60a8,8,0,0,0,16,0V44a12,12,0,0,1,24,0v76a8,8,0,0,0,16,0V76a12,12,0,0,1,24,0Z"></path>
                  </svg>
                </Button>
                <Button onClick={leave} className="p-3 size-12 rounded bg-error-red border-[0.5px] border-white">
                  <Call size={24} color="#FFF" className="rotate-[135deg]" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
      {showRightBar && (
        <div className="bg-white min-w-[300px] h-full">
          <Tabs defaultValue="participants" className="w-full h-full flex flex-col">
            <TabsList className="border-b w-full flex justify-start gap-5  bg-white  rounded-none h-auto px-10">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none py-3 my-0
                                data-[state=active]:text-blue-600 rounded-none px-4  
                                data-[state=active]:bg-transparent hover:text-blue-600 transition-colors"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="px-4 flex-1">
                <div className="space-y-4 h-full">{tab.component}</div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}
    </div>
  );
};

export default VideoClass;
