import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Keep the space between inline elements that are on separate lines, as before Astro 7.
  compressHTML: true,
  server: { host: true },
  // Prefetch all links by default
  prefetch: {
    prefetchAll: true
  }
});
