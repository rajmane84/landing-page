import React from "react";

const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className="w-full border-b border-neutral-200">
      <div
        className={`relative mx-auto max-w-7xl border-x border-neutral-200 ${className}`}
      >
        <div className="absolute -bottom-1 -left-2 size-2 bg-black"></div>
        <div className="absolute -right-2 -bottom-1 size-2 bg-black"></div>
        {children}
      </div>
    </div>
  );
};

export default Container;
