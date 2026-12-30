import GitHubLogo from "#lib/components/svg/github.svelte";
import TwitterLogo from "#lib/components/svg/twitter.svelte";

export const DATA = {
  name: "Gigi",
  url: "https://mrgigi.me",
  description:
    "Software & Design Engineer focused on building beautiful interfaces with Svelte and Tailwind CSS.",
  avatarUrl: "https://avatars.githubusercontent.com/u/47110839?s=256",
  social: {
    GitHub: { name: "GitHub", url: "https://github.com/DarthGigi", icon: GitHubLogo },
    X: { name: "X (Twitter)", url: "https://x.com/iDarthGigi", icon: TwitterLogo }
  }
};
