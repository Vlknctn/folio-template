import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@cerenbulut",
    icon: Icons.gitHub,
    link: "https://github.com/cerenbulut",
  },
  {
    name: "LinkedIn",
    username: "Ceren Bulut",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/cerenbulut",
  },
  {
    name: "Twitter",
    username: "@cerenbulut",
    icon: Icons.twitter,
    link: "https://twitter.com/cerenbulut",
  },
  {
    name: "Gmail",
    username: "ceren.bulut",
    icon: Icons.gmail,
    link: "mailto:ceren.bulut@example.com",
  },
];
