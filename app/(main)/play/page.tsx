import { db } from "@/lib/db";
import { initialProfile } from "@/lib/initial-user";
import React from "react";

const Page = async () => {

  const user = await initialProfile();

  const level = await db.level.findFirst({
    where: {
      userId : user.id
    }
  })
  
  return <div>{level?.userId}</div>;
};

export default Page;
