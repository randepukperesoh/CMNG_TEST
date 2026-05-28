"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusCircle } from "lucide-react";

import { OrganisationEditorDialog } from "@/features/organisation-editor";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { ThemeToggle } from "@/shared/ui/theme-toggle";

const NAVIGATION_ITEMS = [
  {
    href: "/",
    icon: Home,
    label: "Главная",
  },
] as const;

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="bg-background/95 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <nav aria-label="Основная навигация" className="flex min-w-0 flex-1 items-center gap-1">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-muted-foreground hover:text-foreground hover:bg-secondary inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors",
                  isActive && "bg-secondary text-foreground",
                )}
                href={item.href}
                key={item.href}
              >
                <Icon aria-hidden="true" className="size-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <OrganisationEditorDialog mode="create">
          {({ open }) => (
            <Button onClick={open} type="button" variant="outline">
              <PlusCircle aria-hidden="true" className="size-4" />
              Создать
            </Button>
          )}
        </OrganisationEditorDialog>

        <ThemeToggle />
      </div>
    </header>
  );
}
