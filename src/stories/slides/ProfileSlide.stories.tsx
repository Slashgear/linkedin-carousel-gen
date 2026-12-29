import preview from "../../../.storybook/preview";
import { ProfileSlide } from "../../slides/generic";

/**
 * Introduces a person, such as a speaker or the author.
 *
 * - **Use it** to announce a speaker, or before the last slide to introduce yourself.
 * - **Photo:** square, at least 320x320px, with the face in the center.
 * - **Bio:** one or two sentences.
 */
const meta = preview.meta({
  title: "Slides/ProfileSlide",
  component: ProfileSlide,
});

/** All the details: photo, bio, badge and accounts. */
export const Full = meta.story({
  args: {
    name: "Jean Dupont",
    role: "Senior Developer @ Company",
    bio: "Passionné de JavaScript depuis 10 ans, j'aime partager mes connaissances et contribuer à l'open source.",
    avatarUrl: "avatar.svg",
    badge: "SPEAKER",
    socials: [
      { platform: "Twitter", handle: "@jeandupont" },
      { platform: "GitHub", handle: "jeandupont" },
      { platform: "LinkedIn", handle: "in/jeandupont" },
    ],
  },
});

/** Only the name and the role. */
export const Minimal = meta.story({
  args: {
    name: "Marie Martin",
    role: "Tech Lead",
  },
});

/** With a photo and a short bio. */
export const WithAvatar = meta.story({
  args: {
    name: "Pierre Durand",
    role: "Full Stack Developer",
    avatarUrl: "avatar.svg",
    bio: "Building great products with great people.",
  },
});

/** With the accounts to follow. */
export const WithSocials = meta.story({
  args: {
    name: "Sophie Bernard",
    role: "DevRel Engineer",
    socials: [
      { platform: "Twitter", handle: "@sophieb" },
      { platform: "YouTube", handle: "SophieCodes" },
    ],
  },
});

/** The logo goes in the top right corner. */
export const WithLogo = meta.story({
  args: {
    name: "Jean Dupont",
    role: "Senior Developer @ Company",
    bio: "Passionné de JavaScript depuis 10 ans, j'aime partager mes connaissances.",
    avatarUrl: "avatar.svg",
    badge: "SPEAKER",
    logoUrl: "logo.svg",
    socials: [
      { platform: "Twitter", handle: "@jeandupont" },
      { platform: "GitHub", handle: "jeandupont" },
    ],
  },
});
