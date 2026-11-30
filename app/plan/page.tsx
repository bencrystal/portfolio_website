"use client";

import { useEffect, useState } from "react";
import PlanView from "./PlanView";

// Same device token as /list; this page never asks for it itself.
const STORAGE_KEY = "scribe_list_token";
const ENABLED = process.env.NEXT_PUBLIC_PLANNER_ENABLED !== "0";

export default function PlanPage() {
  const [token, setToken] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setToken(localStorage.getItem(STORAGE_KEY));
    setLoaded(true);
  }, []);

  if (!ENABLED) {
    return <main className="p-10 text-neutral-400">The planner is turned off.</main>;
  }
  if (!loaded) return <main className="p-10 text-neutral-200">Loading...</main>;
  if (!token) {
    return (
      <main className="mx-auto min-h-screen max-w-xl bg-neutral-950 px-5 py-10 text-neutral-100">
        <h1 className="mb-2 text-xl font-semibold">Plan</h1>
        <p className="text-sm text-neutral-400">
          Enter your list token on{" "}
          <a href="/list" className="underline">
            the list page
          </a>{" "}
          first. This page uses the same one.
        </p>
      </main>
    );
  }
  return <PlanView token={token} />;
}
