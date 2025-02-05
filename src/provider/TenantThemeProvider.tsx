"use client";

import React, { PropsWithChildren } from "react";

const TenantThemeProvider = ({ children }: PropsWithChildren) => {
  // replace with auth context
  const { tenant } = {
    tenant: {
      theme: {
        primary: "#000",
        secondary: "#fff",
      },
    },
  };
  const style = `
	    :root:{
	    --primary: ${tenant?.theme.primary}
	    --secondary: ${tenant?.theme.secondary}
	`;
  return (
    <>
      <style jsx global>
        {style}
      </style>
      {children}
    </>
  );
};

export default TenantThemeProvider;
