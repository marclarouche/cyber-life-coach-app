"use client";

import { CyberLifeCoachLogo } from "@/components/icons";
import { Progress } from "@/components/ui/progress";

type LoadingScreenProps = {
  progress: number;
};

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex justify-center">
            <CyberLifeCoachLogo />
        </div>
        <Progress value={progress} className="w-full h-2" />
        <p className="text-center text-muted-foreground animate-pulse">
            Calibrating security matrix...
        </p>
      </div>
    </div>
  );
}
