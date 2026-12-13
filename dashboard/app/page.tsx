import { BenchmarkDashboard } from "@/components/benchmark-dashboard";
import { benchmarkMetadata } from "@/lib/benchmark-metadata";
import {
  getAllDatabases,
  getAllFunctions,
  getLast30DaysAvgLatency,
} from "@/lib/db";

export const metadata = benchmarkMetadata({
  path: "",
  title: "Regional latency | Neon Benchmarks",
  description:
    "Compare 30-day average query latency from Vercel Functions and Neon Functions to Neon Postgres across AWS regions.",
  image: "regional-latency.png",
  alt: "Regional latency grid comparing function regions with Neon Postgres regions.",
});

// Revalidate the page every 15 minutes
export const revalidate = 900; // 15 minutes in seconds

export default async function Home() {
  const [functions, databases, stats] = await Promise.all([
    getAllFunctions(),
    getAllDatabases(),
    getLast30DaysAvgLatency(),
  ]);

  return (
    <main>
      <BenchmarkDashboard
        initialDatabases={databases}
        initialFunctions={functions}
        initialStats={stats}
      />
    </main>
  );
}
