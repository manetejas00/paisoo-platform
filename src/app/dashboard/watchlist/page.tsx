import type { Metadata } from "next";
import { WatchlistClient } from "@/components/watchlist-client";
export const metadata: Metadata = { title: "Watchlist", description: "Your Paisoo demo watchlist." };
export default function Page() { return <WatchlistClient />; }
