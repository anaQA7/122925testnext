"use client";

import React from "react";

interface TestProps {
  header1?: string;
  header2?: string;
  header3?: string;
  className?: string;
}

export function Test({
  header1 = "Header 1",
  header2 = "Header 2",
  header3 = "Header 3",
  className = "",
}: TestProps) {
  return (
    <div className={className}>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {header1}
      </h1>
      <h2 className="text-3xl font-semibold tracking-tight h-[40px] text-black">
        {header2}
      </h2>
      <h3 className="text-2xl font-semibold tracking-tight h-[40px] text-black">
        {header3}
      </h3>
    </div>
  );
}

export default Test;
