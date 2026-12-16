"use client";

import React from "react";
import { RiArrowLeftSLine } from "@remixicon/react";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="Back"
      className="gs-btn gs-btn--cold no-print !w-11 !px-0"
      onClick={() => router.back()}
    >
      <RiArrowLeftSLine className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
