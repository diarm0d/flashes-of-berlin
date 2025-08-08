"use client";
import { Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ClaimProfileButton() {
  const handleClaim = () => {
    alert("We out here building shit!");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleClaim();
    }
  };

  return (
    <div className="w-full max-w-xl">
      <div className="flex items-center justify-between p-2 rounded-md bg-black border-2 border-white shadow-[4px_4px_0px_0px_white] hover:shadow-[1px_1px_0px_0px_white] hover:translate-y-[2px] transition-all duration-150">
        <div className="flex items-center gap-2 px-3">
          <Link className="w-5 h-5 text-white" />
          <div className="flex items-center">
            <span className="text-lg text-white">flashesofberlin.xyz/</span>
            <Input
              className="ml-1 pl-0 text-lg text-white !border-transparent !focus:border-transparent !hover:border-transparent !ring-0 !focus:ring-0 !focus-visible:ring-0"
              type="text"
              placeholder="username"
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>
        <Button
          onClick={handleClaim}
          variant="default"
          className="rounded-md bg-white text-black hover:bg-gray-200"
        >
          Claim
        </Button>
      </div>
    </div>
  );
}
