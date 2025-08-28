"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PanelLeftOpen, PanelRightOpen, MessagesSquare, Settings, Info } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "border-r bg-background/100",
        collapsed ? "w-14" : "w-64",
        "transition-[width] ease-in-out duration-200 min-h-dvh flex flex-col"
      )}
    >
      <div className="flex items-center justify-between p-3 border-b">
        <div className={cn("font-semibold text-left", collapsed && "sr-only")}>EmpathiCode</div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle sidebar"
          onClick={() => setCollapsed((v) => !v)}
        >
          {collapsed ? <PanelRightOpen className="size-5" /> : <PanelLeftOpen className="size-5" />}
        </Button>
      </div>
      <div className="p-3">
        <Tabs defaultValue="review" className="w-full">
          <TabsList className={cn("grid w-full", collapsed ? "grid-cols-1 gap-2" : "grid-cols-1 gap-2")}>            
            <TabsTrigger
              value="review"
              className={cn(
                "flex items-center justify-start gap-2",
                pathname === "/" && "bg-accent text-accent-foreground"
              )}
              asChild
            >
              <Link href="/" className="w-full">
                <MessagesSquare className="size-4" />
                <span className={cn(collapsed && "sr-only")}>Review</span>
              </Link>
            </TabsTrigger>
            <TabsTrigger
              value="examples"
              className={cn(
                "flex items-center justify-start gap-2",
                pathname === "/examples" && "bg-accent text-accent-foreground"
              )}
              asChild
            >
              <Link href="/examples" className="w-full">
                <Info className="size-4" />
                <span className={cn(collapsed && "sr-only")}>Examples</span>
              </Link>
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className={cn(
                "flex items-center justify-start gap-2",
                pathname === "/settings" && "bg-accent text-accent-foreground"
              )}
              asChild
            >
              <Link href="/settings" className="w-full">
                <Settings className="size-4" />
                <span className={cn(collapsed && "sr-only")}>Settings</span>
              </Link>
            </TabsTrigger>
            <TabsTrigger
              value="about"
              className={cn(
                "flex items-center justify-start gap-2",
                pathname === "/about" && "bg-accent text-accent-foreground"
              )}
              asChild
            >
              <Link href="/about" className="w-full">
                <Info className="size-4" />
                <span className={cn(collapsed && "sr-only")}>About</span>
              </Link>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className={cn("mt-auto p-3 text-xs text-muted-foreground", collapsed && "sr-only")}>        
        Built with shadcn/ui
      </div>
      <div className={cn("p-3 border-t", collapsed && "sr-only")}>
        <ThemeToggle />
      </div>
    </aside>
  );
}


