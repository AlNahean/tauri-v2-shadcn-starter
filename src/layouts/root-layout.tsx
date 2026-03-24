import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toggle";
import { Outlet, Link, useLocation } from "react-router";
import { Button } from "@/components/ui/button";
import { Home, Info, Hexagon, Terminal, Minimize2, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCurrentWindow } from "@tauri-apps/api/window";

export default function RootLayout() {
  const location = useLocation();
  const appWindow = getCurrentWindow();

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background flex flex-col relative text-foreground selection:bg-primary selection:text-primary-foreground">
        
        {/* Unified App Bar & Titlebar */}
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl supports-backdrop-filter:bg-background/60 shadow-sm">
          <div className="flex h-16 items-center px-4 sm:px-6 lg:px-8">
            
            {/* Logo Section */}
            <div className="flex items-center gap-3 relative z-10">
              <div className="flex bg-primary/10 p-2 rounded-xl text-primary transition-transform hover:scale-105">
                <Hexagon className="size-6 fill-primary/20" />
              </div>
              <Link to="/" className="font-semibold text-lg tracking-tight hover:opacity-80 transition-opacity">
                Tauri<span className="text-primary font-bold">App</span>
              </Link>
            </div>

            {/* Draggable Space 1 */}
            <div data-tauri-drag-region className="w-8 h-full" />

            {/* Navigation links (Desktop) */}
            <nav className="hidden md:flex items-center gap-1 bg-muted/40 p-1 rounded-full border border-border/50 relative z-10">
              <Button
                asChild
                variant={location.pathname === "/" ? "secondary" : "ghost"}
                className={cn(
                  "rounded-full h-9 px-4 transition-all duration-300",
                  location.pathname === "/" ? "shadow-sm pointer-events-none" : "hover:bg-muted/60 text-muted-foreground hover:text-foreground"
                )}
              >
                <Link to="/">
                  <Home className="mr-2 size-4" />
                  Overview
                </Link>
              </Button>
              <Button
                asChild
                variant={location.pathname === "/about" ? "secondary" : "ghost"}
                className={cn(
                  "rounded-full h-9 px-4 transition-all duration-300",
                  location.pathname === "/about" ? "shadow-sm pointer-events-none" : "hover:bg-muted/60 text-muted-foreground hover:text-foreground"
                )}
              >
                <Link to="/about">
                  <Info className="mr-2 size-4" />
                  About
                </Link>
              </Button>
            </nav>

            {/* Draggable Space 2 (Takes up rest of space) */}
            <div data-tauri-drag-region className="flex-1 h-full" />

            {/* Actions / Right Section (Tauri Controls & Toggles) */}
            <div className="flex items-center relative z-10 gap-2">
              <Button variant="ghost" size="icon" className="group rounded-full hidden sm:flex">
                <Terminal className="size-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                <span className="sr-only">Cli</span>
              </Button>
              <ModeToggle />
              <div className="h-6 w-px bg-border/60 mx-1" />
              
              {/* Native Window Controls */}
              <div className="flex items-center -mr-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-none h-9 w-9 text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-colors"
                  onClick={() => appWindow.minimize()}
                  title="Minimize"
                >
                  <Minimize2 className="size-3.5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-none h-9 w-9 text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-colors"
                  onClick={() => appWindow.toggleMaximize()}
                  title="Maximize"
                >
                  <Maximize2 className="size-3.5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-none h-9 w-9 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors"
                  onClick={() => appWindow.close()}
                  title="Close"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>
            
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto p-4 sm:p-8 flex flex-col items-center justify-center animate-in fade-in duration-500">
          <Outlet />
        </main>
      </div>
    </ThemeProvider>
  );
}
