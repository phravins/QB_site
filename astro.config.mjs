// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// SITE_URL and BASE_PATH let the same build work on the custom domain ("/")
// or on a project page such as https://phravins.github.io/QB_site ("/QB_site").
const site = process.env.SITE_URL ?? "https://quantumbilling.online";
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [
    icon({
      include: {
        heroicons: ["*"],
        "simple-icons": ["github", "elixir", "phoenixframework", "postgresql", "docker", "nginx", "razorpay", "googlecalendar", "coolify"],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
