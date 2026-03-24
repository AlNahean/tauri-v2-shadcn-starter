import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function greet() {
    if (!name.trim()) return;
    
    setIsLoading(true);
    try {
      const message = await invoke<string>("greet", { name });
      setGreetMsg(message);
    } catch (error) {
      console.error("Failed to greet:", error);
      setGreetMsg("Failed to connect to Tauri backend");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-2xl w-full space-y-8 animate-in fade-in zoom-in duration-500 fade-in-0 zoom-in-95">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent">
          Tauri + shadcn/ui + Tailwind
        </h1>
        <p className="text-xl text-muted-foreground font-medium">
          Custom desktop application
        </p>
        <div className="flex justify-center gap-2">
          <Badge variant="secondary" className="px-3 py-1">Tauri v2</Badge>
          <Badge variant="secondary" className="px-3 py-1">React Router v7</Badge>
          <Badge variant="secondary" className="px-3 py-1">TypeScript</Badge>
        </div>
      </div>

      {/* Demo Card */}
      <Card className="border-border/50 shadow-md">
        <CardHeader>
          <CardTitle>Demo</CardTitle>
          <CardDescription>
            Test the Tauri backend integration natively
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && greet()}
              className="focus-visible:ring-primary/50"
            />
            <Button 
              onClick={greet} 
              disabled={isLoading || !name.trim()}
              className="transition-all active:scale-95"
            >
              {isLoading ? "..." : "Greet"}
            </Button>
          </div>
          {greetMsg && (
            <div className="p-3 bg-muted/60 backdrop-blur rounded-md border border-border/50 animate-in slide-in-from-top-2 fade-in">
              <p className="text-sm font-medium">{greetMsg}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-card/50 backdrop-blur border-border/40 hover:bg-card/80 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">⚡ Fast</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="leading-snug">
              Rust-powered backend with blazing performance
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/40 hover:bg-card/80 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">🎨 Modern</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="leading-snug">
              Beautiful UI with shadcn/ui and Tailwind CSS v4
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/40 hover:bg-card/80 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">🔗 Routed</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="leading-snug">
              Using React Router v7 components for SPA navigation
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
