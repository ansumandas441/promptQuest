"use client";

import { redirect } from "next/navigation";
import { use } from "react";

// Realm page just redirects to the map — missions are shown inline there
export default function RealmPage({
  params,
}: {
  params: Promise<{ realmId: string }>;
}) {
  use(params);
  redirect("/map");
}
