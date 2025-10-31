"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils"; // se não tiver utils, explico logo abaixo

interface SpinnerProps {
  className?: string;
  size?: number;
}

export function Spinner({ className, size = 20 }: SpinnerProps) {
  return (
    <Loader2
      className={cn("animate-spin text-white", className)}
      size={size}
      strokeWidth={2.5}
    />
  );
}
