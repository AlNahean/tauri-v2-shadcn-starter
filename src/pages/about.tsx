import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  return (
    <div className="max-w-2xl w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-border/50 shadow-md">
        <CardHeader>
          <CardTitle className="text-3xl">About This App</CardTitle>
          <CardDescription className="text-lg mt-2">
            Built using proper routing and modern web stack patterns.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-foreground/80 leading-relaxed">
          <p>
            This application uses <strong>React Router v7</strong> to handle navigation on the client-side within the Tauri wrapper. Client-side routing allows instant, app-like navigation without full page reloads.
          </p>
          <div className="bg-muted/40 p-4 rounded-xl border border-border/40">
            <h3 className="font-semibold text-foreground mb-2">Technology Stack</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Tauri v2:</strong> Rust-based lightweight desktop environment.</li>
              <li><strong>React 18 & Vite:</strong> For lightning-fast module replacement and UI declarative rendering.</li>
              <li><strong>React Router v7:</strong> Using the latest version for robust data-fetching capabilities and client-side history.</li>
              <li><strong>Tailwind CSS v4 & shadcn/ui:</strong> A premium, custom-variant design system that looks stunning instantly.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
