import {
  currentUser,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import Image from "next/image";
import React from "react";
import Logo from "@/public/logo.webp";
import { Button } from "./ui/button";
import Link from "next/link";
const Navbar = async () => {
  const user = await currentUser();
  return (
    <>
      <div className="h-20 fixed bg-[#ffffff20] backdrop-blur-md w-full flex px-8 shadow-sm justify-center items-center">
        <div className="max-w-6xl w-full flex justify-between items-center">
          <Image src={Logo} height={60} width={60} alt="logo" />
          <SignedOut>
            <SignInButton afterSignInUrl="/play">
              <Button
                variant={"ghost"}
                size={"lg"}
                className="text-[17px] font-bold hover:bg-[#ffffff50]"
              >
                Sign Up
              </Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link href={"/play"}>
              <Button
                variant={"ghost"}
                size={"lg"}
                className="text-[17px] font-bold hover:bg-[#ffffff50]"
              >
                Dashboard
              </Button>{" "}
            </Link>
          </SignedIn>
        </div>
      </div>
    </>
  );
};

export default Navbar;
