import type { Metadata } from "next";

const baseUrl = "https://neon.com/demos/regional-latency";

export function benchmarkMetadata(benchmark: {
  path: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}): Metadata {
  const { title, description, alt } = benchmark;
  const url = baseUrl + benchmark.path;
  const images = [
    {
      url: `${baseUrl}/${benchmark.image}`,
      width: 1200,
      height: 630,
      type: "image/png",
      alt,
    },
  ];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Neon Benchmarks",
      url,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
