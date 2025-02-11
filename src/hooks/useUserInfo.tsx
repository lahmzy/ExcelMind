"use client";

import { EXCELMIND_USER } from "@/lib/constant";
import { getCookie } from "cookies-next";
import React, { useEffect, useState } from "react";

const useUserInfo = () => {
  const [user, setUser] = useState<Admin | null>(null);

  useEffect(() => {
    (async () => {
      const val = await getCookie(EXCELMIND_USER);
      if (val) {
        setUser(JSON.parse(val) as unknown as Admin);
      }
    })();
  }, []);

  return user;
};

export default useUserInfo;
