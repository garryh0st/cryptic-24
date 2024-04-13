import { ModeToggle } from "@/components/Mode-toggle";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";
import { DM_Sans } from "next/font/google";
import Image from "next/image";
import { url } from "inspector";
const dm = DM_Sans({ subsets: ["latin"], weight: ["1000"] });
export default function Home() {
  return (
    <>
  
      <div className="w-screen">
        {" "}
        <Navbar />
        <div className="flex w-full justify-center items-center">
          <div className="flex items-center max-w-6xl w-full px-4 md:px-0 h-screen">
            <h1
              className={cn(
                "text-4xl md:text-6xl uppercase xl:text-7xl font-black"
              )}
            >
              Welcome to Cryptix
            </h1>
          </div>
        </div>
      </div>
    </>
  );
}
