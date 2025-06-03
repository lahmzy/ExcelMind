"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, LogIn, PlusCircle, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

interface BreakoutRoom {
  id: string;
  name: string;
  participants: number;
}

interface BreakoutRoomsProps {
  mainRoomName: string;
  userName: string;
  uid: number;
  appId: string;
}

export default function BreakoutRooms({ mainRoomName, userName, uid, appId }: BreakoutRoomsProps) {
  const [rooms, setRooms] = useState<BreakoutRoom[]>([]);
  const [newRoomName, setNewRoomName] = useState("");
  const [activeRoom, setActiveRoom] = useState<string | null>(null);
  const [rtmClient, setRtmClient] = useState<any>(null);
  const [rtmChannel, setRtmChannel] = useState<any>(null);

  // const { RTM } = AgoraRTM;
  // Initialize RTM client for breakout room management
  useEffect(() => {
    if (!appId) {
      console.error("Agora App ID is not provided for breakout rooms");
      return;
    }

    // const initRtm = async () => {
    //   try {
    //     console.log("Initializing RTM with App ID:", appId.substring(0, 5) + "...");
    //     const client = new RTM(appId, uid.toString());

    //     await client.login({ token: uid.toString() });

    //     const channel = client.createStreamChannel(`${mainRoomName}_breakout_control`);
    //     await channel.join();

    //     // Listen for channel messages to sync room list
    //     channel.on("ChannelMessage", (message: any, memberId: string) => {
    //       try {
    //         const data = JSON.parse(message.text);
    //         if (data.type === "ROOM_LIST_UPDATE") {
    //           setRooms(data.rooms);
    //         }
    //       } catch (e) {
    //         console.error("Error parsing message:", e);
    //       }
    //     });

    //     setRtmClient(client);
    //     setRtmChannel(channel);

    //     // Request current room list
    //     channel.sendMessage({ text: JSON.stringify({ type: "REQUEST_ROOM_LIST" }) });

    //     return () => {
    //       channel.leave();
    //       client.logout();
    //     };
    //   } catch (error) {
    //     console.error("Error initializing RTM:", error);
    //     // toast({
    //     //   title: "Error",
    //     //   description: "Failed to initialize breakout rooms",
    //     //   variant: "destructive",
    //     // });
    //   }
    // };

    // initRtm();

    // Initialize with some demo rooms if none exist
    if (rooms.length === 0) {
      setRooms([
        { id: uuidv4(), name: "Team Alpha", participants: 2 },
        { id: uuidv4(), name: "Team Beta", participants: 3 },
        { id: uuidv4(), name: "Team Gamma", participants: 1 },
      ]);
    }

    return () => {
      if (rtmChannel) {
        rtmChannel.leave();
      }
      if (rtmClient) {
        rtmClient.logout();
      }
    };
  }, [appId, mainRoomName, uid]);

  const createRoom = () => {
    if (!newRoomName.trim()) {
      // toast({
      //   title: "Error",
      //   description: "Please enter a room name",
      //   variant: "destructive",
      // });
      return;
    }

    const newRoom: BreakoutRoom = {
      id: uuidv4(),
      name: newRoomName,
      participants: 0,
    };

    const updatedRooms = [...rooms, newRoom];
    setRooms(updatedRooms);
    setNewRoomName("");

    // Broadcast room list update
    if (rtmChannel) {
      rtmChannel.sendMessage({
        text: JSON.stringify({
          type: "ROOM_LIST_UPDATE",
          rooms: updatedRooms,
        }),
      });
    }

    // toast({
    //   title: "Room created",
    //   description: `Breakout room "${newRoomName}" has been created`,
    // });
  };

  const joinRoom = (roomId: string) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;

    // Update participant count
    const updatedRooms = rooms.map((r) => {
      if (r.id === roomId) {
        return { ...r, participants: r.participants + 1 };
      }
      return r;
    });

    setRooms(updatedRooms);
    setActiveRoom(roomId);

    // Broadcast room list update
    if (rtmChannel) {
      rtmChannel.sendMessage({
        text: JSON.stringify({
          type: "ROOM_LIST_UPDATE",
          rooms: updatedRooms,
        }),
      });
    }

    // toast({
    //   title: "Room joined",
    //   description: `You've joined the "${room.name}" breakout room`,
    // });
  };

  const leaveRoom = () => {
    if (!activeRoom) return;

    // Update participant count
    const updatedRooms = rooms.map((r) => {
      if (r.id === activeRoom) {
        return { ...r, participants: Math.max(0, r.participants - 1) };
      }
      return r;
    });

    setRooms(updatedRooms);
    setActiveRoom(null);

    // Broadcast room list update
    if (rtmChannel) {
      rtmChannel.sendMessage({
        text: JSON.stringify({
          type: "ROOM_LIST_UPDATE",
          rooms: updatedRooms,
        }),
      });
    }

    // toast({
    //   title: "Room left",
    //   description: `You've returned to the main room`,
    // });
  };

  if (activeRoom) {
    const room = rooms.find((r) => r.id === activeRoom);

    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>Breakout Room: {room?.name}</CardTitle>
          <Button variant="outline" size="sm" onClick={leaveRoom}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return to Main Room
          </Button>
        </CardHeader>
        <CardContent>
          <div className="p-8 text-center">
            <p className="mb-4">You are currently in the &ldquo;{room?.name}&rdquo; breakout room.</p>
            <p className="text-muted-foreground">
              This is where participants would see and interact with others in this specific breakout room. In a full
              implementation, this would have its own video conference instance.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Breakout Rooms</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="roomName">Create New Room</Label>
              <Input
                id="roomName"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                placeholder="Enter room name"
              />
            </div>
            <Button className="mt-auto" onClick={createRoom}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium">Available Rooms</h3>
          {rooms.length === 0 ? (
            <p className="text-muted-foreground text-sm">No breakout rooms available</p>
          ) : (
            rooms.map((room) => (
              <div key={room.id} className="flex items-center justify-between p-3 bg-muted rounded-md">
                <div>
                  <p className="font-medium">{room.name}</p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-3 w-3 mr-1" />
                    <span>{room.participants} participants</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => joinRoom(room.id)}>
                  <LogIn className="mr-2 h-4 w-4" />
                  Join
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
