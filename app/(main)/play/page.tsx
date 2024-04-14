import { currentProfile } from "@/lib/currentProfile";
import { db } from "@/lib/db";
import { initialProfile } from "@/lib/initial-user";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import React from "react";

const Page = async () => {
  const user = await initialProfile();

  if (!user) {
    return redirectToSignIn();
  }

  return redirect(`/u/${user?.id}`)
};

export default Page;
