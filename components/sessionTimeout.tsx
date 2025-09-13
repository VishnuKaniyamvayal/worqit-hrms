"use client"

import { useEffect } from "react";
import { signOut, useSession } from "next-auth/react";

export default function SessionTimeout() {
  const { data: session } = useSession();

  useEffect(() => {
    if (!session?.expires) return;

    const expiresAt = new Date(session.expires).getTime();
    const now = Date.now();
    const timeout = expiresAt - now;

    if (timeout <= 0) {
      signOut({ callbackUrl: '/login' });
      return;
    }

    const t = setTimeout(() => {
      signOut({ callbackUrl: '/login' });
    }, timeout);

    return () => clearTimeout(t);
  }, [session]);

  return null;
}
