"use client";

import Link from "next/link";
import { Bell, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold border-2 border-accent">
            M
          </div>
          <span className="font-serif font-bold text-lg text-foreground">Momentin</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full relative">
            <Bell size={20} className="text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
          </Button>
          <Link href="/dashboard/settings">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Settings size={20} className="text-muted-foreground" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
