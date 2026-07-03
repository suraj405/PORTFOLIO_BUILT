import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { AmbientBackground } from "../components/ui-fx/Background";
import { CustomCursor } from "../components/ui-fx/CustomCursor";
import { SmoothScroll } from "../components/ui-fx/SmoothScroll";
import { ScrollProgress } from "../components/ui-fx/ScrollProgress";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        <h1 className="font-display text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-white">Signal lost</h2>
        <p className="mt-2 text-sm text-slate-400">
          This coordinate does not exist on the grid.
        </p>
        <a href="/" className="mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold mag-btn-cyan">Return home</a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        <h1 className="font-display text-xl font-semibold text-white">System error</h1>
        <p className="mt-2 text-sm text-slate-400">Something glitched in the matrix.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full px-5 py-2.5 text-sm font-semibold mag-btn-cyan">Retry</button>
          <a href="/" className="glass rounded-full px-5 py-2.5 text-sm font-semibold text-white">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Suraj R — Software Developer Portfolio" },
      { name: "description", content: "Suraj R is a software & frontend developer crafting futuristic, AI-inspired interfaces with React, Vite, Node.js, Solidity and modern web tech." },
      { name: "author", content: "Suraj R" },
      { property: "og:title", content: "Suraj R — Software Developer Portfolio" },
      { property: "og:description", content: "Futuristic AI OS-inspired portfolio by a React developer building award-worthy interfaces." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AmbientBackground />
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="relative pt-24">
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
