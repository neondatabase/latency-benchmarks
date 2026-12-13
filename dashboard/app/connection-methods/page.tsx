import { BenchNav } from "@/components/bench-nav";
import { ConnectionMethodBench } from "@/components/connection-method-bench";
import { benchmarkMetadata } from "@/lib/benchmark-metadata";

export const metadata = benchmarkMetadata({
  path: "/connection-methods",
  title: "Postgres connection methods | Neon Benchmarks",
  description:
    "Run the same query on Neon Postgres with the Data API, the Neon serverless driver, and node-postgres. Compare server and end-to-end latency.",
  image: "connection-methods.png",
  alt: "Connection methods chart comparing four ways to query Neon Postgres.",
});

export default function ConnectionMethodsPage() {
  return (
    <main className="mx-auto max-w-6xl p-4 md:p-6">
      <div className="space-y-6">
        <BenchNav title="Connection Methods" />
        <ConnectionMethodBench />
      </div>
    </main>
  );
}
