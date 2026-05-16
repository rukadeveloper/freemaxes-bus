"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function CommonHeader() {
  const [mode, setMode] = useState("black");

  return (
    <header id="common__header" onMouseOver={() => setMode("white")} onMouseLeave={() => setMode("black")} className={`w-full relative px-[40px] flex items-center justify-between h-16 ${mode === "black" ? "bg-black" : "bg-white"} text-white`}>
      { mode === "black" ? (
      <>
        <Link href="/" className="text-2xl font-bold">
          <Image src={"/freemaxes_white.svg"} alt="freemaxes_logo" width={110} height={60} />
        </Link>
      </>) :
      ( 
      <>
        <Link href="/" className="text-2xl font-bold">
          <Image src={"/freemaxes_black.svg"} alt="freemaxes_logo" width={110} height={60} />
        </Link>
      </>
      )
      }
      <ul className={`auth__menu flex gap-2 items-center ${mode === "black" ? "text-white" : "text-black"}`}>
        <li>
          <Link href="/login" className="px-4 py-2 text-lg font-medium text-[14px]">
            Login
          </Link>
        </li>
        <li>
          <Link href="/register" className="px-4 py-2 text-lg font-medium text-[14px]">
            Sign up
          </Link>
        </li>
        <li>
          <Link href="/register" className="px-4 py-2 text-lg font-medium text-[14px]">
            Cart(0)
          </Link>
        </li>
      </ul>
    </header>
  )
}
