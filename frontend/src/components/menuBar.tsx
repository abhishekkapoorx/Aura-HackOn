import { MENU_BAR_ITEMS } from "@/lib/constants";
import Link from "next/link";
import React from "react";

export default function MenuBar() {
  return (
    <div className="w-full bg-[#232f3e] px-4 py-3 flex items-center gap-5 text-sm">
      <Link href="#" className="font-bold hover:underline">
        All
      </Link>
      {MENU_BAR_ITEMS.map((item) => (
        <Link key={item.name} href={item.link} className="hover:underline">
          {item.name}
        </Link>
      ))}
    </div>
  );
}
