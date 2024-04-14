import { AnswerField } from "@/components/answer/AnswerField";
import { currentProfile } from "@/lib/currentProfile";
import { db } from "@/lib/db";
import { initialProfile } from "@/lib/initial-user";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import React from "react";

type Props = {
  params: {
    userId: String;
  };
};
const Page = async ({ params }: Props) => {
  const user = await currentProfile();

  const level = await db.level.findUnique({
    where: {
      id: user.levelId,
    },
  });

  if(!level){
    return redirect("/")
  }
  
  return (
    <>
      <AnswerField question={level?.question} />
    </>
  );
};

export default Page;
