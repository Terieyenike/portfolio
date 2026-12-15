export interface Talk {
  title: string;
  organization: string;
  date: string;
  description: string;
  url: string;
  linkLabel: string;
}

export interface SpeakingOption {
  title: string | null;
  description: string | null;
  todo?: string;
}

// Existing talk records are moved here so About, Résumé, and Speaking share them.
export const talks: Talk[] = [
  {
    title: "No more Node: Build APIs with Flask and test it with Postman",
    organization: "WeAreDevelopers LIVE",
    date: "2023",
    description: "A practical walkthrough of building APIs with Flask and testing them with Postman.",
    url: "https://www.wearedevelopers.com/en/videos/563/no-more-node-build-apis-with-flask-and-test-it-with-postman",
    linkLabel: "Watch the talk",
  },
  {
    title: "Raw JSON doesn’t have to stay raw",
    organization: "Infobip Devs Talk · Lagos",
    date: "2023",
    description: "My first talk as a Postman Supernova, demonstrating how to turn JSON into tables, graphs, charts, and other visualizations, and use Postbot to generate code faster with AI.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7118727501878616064/",
    linkLabel: "Read the event recap",
  },
];

// These topics are supported by the existing talks and writing on this site.
export const topics: SpeakingOption[] = [
  { title: "Building and testing APIs", description: "Practical API development with Flask and testing workflows with Postman." },
  { title: "Making API responses useful", description: "Turning JSON into tables, charts, and visual explanations with Postman." },
  { title: "Building with AI and developer tools", description: "Hands-on lessons from the MCP, image captioning, and AI application tutorials on this site." },
  { title: null, description: null, todo: "TODO: Supply additional approved speaking topics and abstracts." },
];

export const formats: SpeakingOption[] = [
  { title: null, description: null, todo: "TODO: Confirm offered formats (talk, workshop, panel), durations, and remote/in-person availability." },
];

export const speaking = {
  title: "Speaking",
  intro: "Practical sessions about building software and helping developers put tools to work.",
  topicsIntro: "Topics grounded in my talks and published work. Tell me what your audience wants to learn.",
  formatsFallback: "Share your preferred format, duration, and whether the event is remote or in person. We’ll discuss what fits.",
  mediaKitUrl: "/media-kit/",
  bookingUrl: "/contact/?intent=speaking",
  todo: "TODO: Supply any additional past talks with title, event, date, and recording or event URL.",
};
