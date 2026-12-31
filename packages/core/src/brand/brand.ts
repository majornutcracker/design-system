/**
 * Public data of Majornutcracker. Only what can go on any website or app: no
 * login addresses, phones or private links.
 */
export const brand = {
  name: "Majornutcracker",
  tagline: "We crack complex problems",
  urls: {
    website: "https://majornutcracker.com",
    developers: "https://developer.majornutcracker.com",
    cdn: "https://cdn.majornutcracker.com",
    github: "https://github.com/majornutcracker",
    npm: "https://www.npmjs.com/org/majornutcracker",
  },
  emails: {
    /** General contact. */
    contact: "contact@majornutcracker.com",
    /** Help for the people who use our products, and security reports. */
    support: "support@majornutcracker.com",
    /** Technical contact for developers. */
    developers: "dev@majornutcracker.com",
    /** Social media. */
    social: "social@majornutcracker.com",
  },
} as const;

export type Brand = typeof brand;
