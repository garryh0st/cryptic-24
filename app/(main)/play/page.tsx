import { currentProfile } from "@/lib/currentProfile";
import { db } from "@/lib/db";
import { initialProfile } from "@/lib/initial-user";
import React from "react";

const Page = async () => {
  const user = await initialProfile();

  const profile = await currentProfile();

  const level = await db.level.findUnique({
    where: {
      id: profile.levelId,
    },
  });

  return <div>{level?.question}</div>;
};

export default Page;
