"use client";

import { ThemeChanger } from "@/components/themechanger";
import { ScanLine } from "lucide-react";
import { Clapperboard } from "lucide-react";
import Link from "next/link";
export const Header = () => {
  return (
    <header className="flex justify-between">
      <div className="flex justify-between w-full">
        <div className="flex items-center gap-[8]">
          <Link href="/">
            <div className="bg-[#9F0712] p-[8] flex items-center justify-center rounded-[10px] max-w-[38] max-h-[38]">
              <Clapperboard size={22} color="white" />
            </div>
          </Link>
          <h2 className="text-[24px] font-bold">Box Office</h2>
        </div>
        <div className="flex items-center gap-[16]">
          <p className="text-[14px] text-[#171717] dark:text-[#E7E5E4]">
            Now showing
          </p>
          <a
            href=""
            className="border border-black dark:border-white rounded-[10px] p-[7]"
          >
            <ScanLine size={16} className="text-black dark:text-[#FAFAFA]" />
          </a>
          <ThemeChanger />
        </div>
      </div>
    </header>
  );
};
