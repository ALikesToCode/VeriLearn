"use client";

import { useRouter } from "next/navigation";
import { Hero } from "../components/features/Hero";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-transparent p-4">
      <Hero onStart={() => router.push("/dashboard")} isLoading={false} />
    </main>
  );
}
