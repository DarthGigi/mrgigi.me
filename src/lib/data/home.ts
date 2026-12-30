import AstroLogo from "#lib/components/svg/astro.svelte";
import DrizzleORMLogo from "#lib/components/svg/drizzle.svelte";
import {
  SvglNuxtLogo,
  SvglPostgreSQLLogo,
  SvglShadcnuiLogo,
  SvglSvelteLogo,
  SvglTailwindCSSLogo,
  SvglVueLogo
} from "@selemondev/svgl-svelte";

export const skills = [
  { name: "SvelteKit", icon: SvglSvelteLogo },
  { name: "TailwindCSS", icon: SvglTailwindCSSLogo },
  { name: "Drizzle ORM", icon: DrizzleORMLogo },
  { name: "Shadcn UI", icon: SvglShadcnuiLogo },
  { name: "PostgreSQL", icon: SvglPostgreSQLLogo },
  { name: "Astro", icon: AstroLogo },
  { name: "Vue", icon: SvglVueLogo },
  { name: "Nuxt", icon: SvglNuxtLogo }
];

export const projects = [
  {
    title: "MC-ID",
    url: "https://mc-id.com",
    source: "https://github.com/Tonantzintla/MC-ID",
    image:
      "https://raw.githubusercontent.com/Tonantzintla/MC-ID/refs/heads/main/website/static/assets/images/MC-ID.png",
    description:
      "Created a Minecraft authentication service that's more secure and RAT-proof than authenticating with your Microsoft account. It functions like 'Login with Google', but for Minecraft accounts, allowing users to prove their ownership of their accounts without sharing sensitive credentials.",
    technologies: [
      "SvelteKit",
      "TypeScript",
      "TailwindCSS",
      "shadcn/ui",
      "PostgreSQL",
      "Drizzle ORM",
      "Java",
      "Gradle"
    ]
  },
  {
    title: "SkyCrypt",
    url: "https://sky.shiiyu.moe",
    source: "https://github.com/SkyCryptWebsite/SkyCrypt-Frontend",
    image:
      "https://raw.githubusercontent.com/SkyCryptWebsite/SkyCrypt-Frontend/dev/static/img/screenshots/desktop.avif",
    description:
      "Rewrote the entirety of SkyCrypt (a popular Minecraft Skyblock stats viewer) from scratch in SvelteKit, improving performance and user experience while adding a ton of new features like a pet simulator and profile comparison. The project is no longer using legacy technologies and is easier to maintain and contribute to.",
    technologies: ["SvelteKit", "TypeScript", "TailwindCSS"]
  },
  {
    title: "MinionAH",
    url: "https://minionah.com",
    source: "https://github.com/Tonantzintla/MinionAH",
    image:
      "https://raw.githubusercontent.com/Tonantzintla/MinionAH/refs/heads/main/static/assets/images/ogBanner.png",
    description:
      "Built a marketplace for Hypixel Skyblock minions, allowing users to easily buy and sell their minions with an intuitive interface and real-time pricing data.",
    technologies: [
      "SvelteKit",
      "TypeScript",
      "TailwindCSS",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma ORM"
    ]
  },
  {
    title: "Sirius",
    url: "https://sirius.menu",
    source: "https://github.com/SiriusSoftwareLtd/Website",
    image:
      "https://raw.githubusercontent.com/SiriusSoftwareLtd/Website/refs/heads/main/public/assets/images/png/embedBanner.png",
    description:
      "Built all the websites for a popular Roblox Script Hub, including the main marketing website with amazing animations, the store/purchase website, docs, and an internal admin dashboard. This was my first time working with and learning a Frontend/JavaScript framework.",
    technologies: ["AstroJS", "TypeScript", "TailwindCSS", "GSAP", "Express", "Stripe"]
  }
];

export type Project = (typeof projects)[number];
