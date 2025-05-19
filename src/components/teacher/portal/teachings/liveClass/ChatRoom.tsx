"use client";

import useUserInfo from "@/hooks/useUserInfo";
import AgoraChat from "agora-chat";
import React, { useEffect, useRef, useState } from "react";

const ChatRoom = () => {
  const chatClient = useRef<any | null>(null);
  //   const [userId, setUserId] = useState("");
  const [token, setToken] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  //   const [peerId, setPeerId] = useState("");
  const [message, setMessage] = useState("");
  const [logs, setLogs] = useState<{ username: string; message: string }[]>([]);

  const user = useUserInfo();
  const userId = "bf73c42f5afa4e9b97941ec9e5adafe0";
  //   const userId = user?.userId || "";

  const roomId = "280690081988609";

  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID;

  const authToken =
    "007eJxSYEjlatvH+p9tqZuX/dyVRxUlTp46ZatqrDBtxc6k8D2p/VsUGJINzSxMjSwtDA2MjU2MDA2S0pKMkxJTjY2MzVKMzVPNm56oZCh4MDII9MqxMDKwMjAyMDKA+AoMSWnmxskmRmmmiWmJJqmWSZbmliaGqcmWqaaJKYlpqQaAAAAA///0UyRo";

  // get user temp and app temp from dashboard
  const userTemp =
    "007eJxTYPDONxZv2Hd9iZ2uMSsDr+qWRXsSxVT3JmquDp+jLrtsTZMCQ7KhmYWpkaWFoYGxsYmRoUFSWpJxUmKqsZGxWYqxeap5yB2VjIZARoalHxJZGRlYGRiBEMRXYUgzskg2MrU00DVKMzfXNTRMM9BNNLE00TUxTExKtrAwSTVPtAAAvNsjRQ==";

  const appTemp =
    "007eJxTYOB4UlIdsI55zhbl7V9DHt6f1/pm/UQmpftbpbNzm8/OdUlVYEg2NLMwNbK0MDQwNjYxMjRISksyTkpMNTYyNksxNk81T72jktEQyMjwd1cEMyMDKwMjAxMDiM/AAADG8x6R";

  console.log("current client", chatClient?.current);

  useEffect(() => {
    // Initializes the Web client.
    if (appId) {
      chatClient.current = new AgoraChat.connection({
        appKey: "711327944#1530375",
      });
      console.log("current client", chatClient?.current);

      chatClient.current.addEventHandler("handlerId", {
        onChatroomEvent: function (msg) {
          switch (msg.operation) {
            // Occurs when all the chat room members are unmuted.
            case "unmuteAllMembers":
              break;
            // Occurs when all the chat room members are muted.
            case "muteAllMembers":
              break;
            // Occurs when a member is removed from the chat room allow list.
            case "removeAllowlistMember":
              break;
            // Occurs when a member is added to the chat room allow list.
            case "addUserToAllowlist":
              break;
            // Occurs when a member deletes a chat room announcement.
            case "deleteAnnouncement":
              break;
            // Occurs when a member updates a chat room announcement.
            case "updateAnnouncement":
              break;
            // Occurs when a member is removed from the chat room mute list.
            case "unmuteMember":
              break;
            // Occurs when a member is added to the chat room mute list.
            case "muteMember":
              break;
            // Occurs when a chat room admin is removed from the admin list.
            case "removeAdmin":
              break;
            // Occurs when a chat room member is added to the admin list.
            case "setAdmin":
              break;
            // Occurs when the chat room owner is changed.
            case "changeOwner":
              break;
            // Occurs when a chat room member leaves a chat room.
            case "memberAbsence":
              break;
            // Occurs when a user joins a chat room.
            case "memberPresence":
              break;
            // Occurs when custom chat room attributes are set or changed.
            case "updateChatRoomAttributes":
              break;
            // Occurs when custom chat room attributes are removed.
            case "removeChatRoomAttributes":
              break;
            default:
              break;
          }
        },
      });
      handleLogin();
    }
  }, [userId, appId, token]);

  const handleLogin = () => {
    const options = {
      roomId: roomId,
      message: "reason",
    };

    chatClient.current.open({
      user: userId,
      // Use agoraToken for v1.2.1 and earlier, but accessToken for 1.2.2 and later.
      accessToken: authToken,
    });

    if (userId) {
      chatClient.current.joinChatRoom(options).then((res: any) => console.log({ login: res }));
      setIsLoggedIn(true);
    } else {
      console.log("Please enter userId and token");
    }
  };

  const handleLogout = () => {
    chatClient.current.close();
    setIsLoggedIn(false);
    // setUserId("");
    setToken("");
  };

  const handleGetRoomMembers = () => {
    const options = {
      pageNum: 1,
      pageSize: 1000,
      groupId: roomId,
    };
    chatClient.current.listGroupMembers(options).then((res) => console.log(res));
  };

  function updateUserChatInfo() {
    const options = {
      nickname: `${user?.firstName || ""} ${user?.lastName || ""}`,
      avatarurl: user?.avatarUrl || "",
      mail: user?.email,
    };
    chatClient.current.updateUserInfo(options).then((res) => {
      console.log(res);
    });
  }

  function muteChatUser(userName: string) {
    const options = {
      chatRoomId: roomId, // The ID of the chat room
      username: userName, // The username of the muted user
      muteDuration: -1, //permanently
    };
    chatClient.current.muteChatRoomMember(options).then((res) => console.log(res));
  }

  function unMuteChatUser(userName: string) {
    const options = {
      chatRoomId: roomId, // The ID of the chat room
      username: userName, // The username of the muted user
    };
    chatClient.current.unmuteChatRoomMember(options).then((res) => console.log(res));
  }

  function disableChat() {
    const options = {
      chatRoomId: roomId,
    };
    chatClient.current.disableSendChatRoomMsg(options).then((res) => console.log(res));
  }

  function enableChat() {
    const options = {
      chatRoomId: roomId,
    };
    chatClient.current.enableSendChatRoomMsg(options).then((res) => console.log(res));
  }

  function disbandChat() {
    chatClient.current
      .destroyChatRoom({
        chatRoomId: roomId,
      })
      .then((res) => console.log(res));
  }

  const handleSendMessage = async () => {
    if (message.trim()) {
      try {
        const options = {
          chatType: "chatRoom", // Sets the chat type as a one-to-one chat.
          type: "txt", // Sets the message type.
          to: roomId, // Sets the recipient which is the chat room.
          msg: "hello world", // Sets the message content.
        };
        const msg = AgoraChat.message.create(options);

        await chatClient.current.send(msg);
        console.log(`Message send to  ${message}`);
        setLogs((prev) => [...prev, { username: "test user", message }]);
        setMessage("");
      } catch (error) {
        console.log(`Message send failed: ${error.message}`);
      }
    } else {
      console.log("Please enter message content");
    }
  };

  return (
    <>
      <div
        style={{
          width: "500px",
          display: "flex",
          gap: "10px",
          flexDirection: "column",
        }}
      >
        <>
          <h3>Welcome, {userId}</h3>
          <button onClick={handleSendMessage}>Logout</button>
        </>

        <div
          style={{
            height: "300px",
            overflowY: "auto",
            border: "1px solid #ccc",
            padding: "10px",
            textAlign: "left",
          }}
        >
          {logs.map((log, index) => (
            <div key={index}>
              <p>{log.username || ""}</p>
              <p>{log.message}</p>
            </div>
          ))}
          <div>
            <label>Peer message: </label>
            <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Input message" />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatRoom;
