import { defineConfig } from "astro/config"
import tailwind from "@astrojs/tailwind"

// https://astro.build/config
export default defineConfig({
  // URL pública del sitio. Si algún día usás un dominio propio, cambiala solo acá:
  // se usa para el SEO (canonical, Open Graph) y el sitemap.
  site: "https://diego-pizarro.netlify.app",
  integrations: [tailwind()],
})
