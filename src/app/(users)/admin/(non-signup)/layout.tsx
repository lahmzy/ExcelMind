import React, { PropsWithChildren } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen h-full bg-bluish bg-no-repeat bg-[url('/images/wave.png')] bg-bottom bg-[length:100%_283px] lg:bg-[length:100%_50%]">
      <div className="lg:py-[66px] py-6 p-6 overflow-y-auto">{children}</div>
    </div>
  );
};

export default Layout;
