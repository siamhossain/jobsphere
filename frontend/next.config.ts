import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js normally streams metadata from generateMetadata into the page body.
  // Treating every visitor as "HTML-limited" puts it in <head> instead, so all
  // crawlers and link previews see a job's title and description. Only the job
  // page uses generateMetadata, and its data request is cached, so this is cheap.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
