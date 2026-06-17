"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Community Root Page
 * Redirects to Community Hub
 */
export default function CommunityPage() {
  const router = useRouter();
  
  useEffect(() => {
    router.replace("/community/hub");
  }, [router]);

  return null;
}

