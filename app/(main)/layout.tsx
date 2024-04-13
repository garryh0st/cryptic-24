import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <div className="bg-neutral-950 h-full">{children}</div>;
};

export default layout;
