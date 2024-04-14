import { currentProfile } from "@/lib/currentProfile";
import { db } from "@/lib/db";
import { auth, currentUser } from "@clerk/nextjs";
import { User } from "lucide-react";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  try {
    const profile = await currentProfile();

    const { userId } = profile.userId;

    if (!profile) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const currentLevel = await db.level.findUnique({
      where: {
        id: profile.levelId,
      },
    });

    if (!currentLevel) {
      return new NextResponse("Unauthorized", { status: 500 });
    }

    const { answer } = await req.json();

    if (currentLevel?.answer === answer) {
      const update = await db.profile.update({
        where: {
          id: profile.id,
          userId,
        },
        data: {
          levelId: profile.levelId + 1,
        },
      });

      return NextResponse.json(update);
    }

    return NextResponse.json({
      message: "Wrong answer",
    });
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 });
  }
}
