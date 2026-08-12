export const channel = {
  name: "NORTHLANE",
  handle: "@northlane",
  tagline: "Speedruns, deep dives, and the occasional 3 a.m. boss fight.",
  youtubeUrl: "https://youtube.com/@northlane",
  subscriberCount: "128K",
  videoCount: "312",
  uploadCadence: "New run every Tue / Fri",
  live: false,
  socials: [
    { label: "Twitch", url: "https://twitch.tv" },
    { label: "X", url: "https://x.com" },
    { label: "Discord", url: "https://discord.com" },
  ],
};

export type Video = {
  id: string;
  title: string;
  tag: string;
  duration: string;
  views: string;
  published: string;
  url: string;
};

export const videos: Video[] = [
  {
    id: "v1",
    title: "Any% in under 19 minutes — new personal best",
    tag: "SPEEDRUN",
    duration: "19:42",
    views: "84K",
    published: "3 days ago",
    url: "https://youtube.com",
  },
  {
    id: "v2",
    title: "Every boss, ranked from free win to actual nightmare",
    tag: "RANKING",
    duration: "24:10",
    views: "112K",
    published: "1 week ago",
    url: "https://youtube.com",
  },
  {
    id: "v3",
    title: "I let chat pick every decision for 6 hours straight",
    tag: "VOD",
    duration: "58:03",
    views: "201K",
    published: "2 weeks ago",
    url: "https://youtube.com",
  },
  {
    id: "v4",
    title: "The glitch that skips act 2 entirely (patch incoming?)",
    tag: "GUIDE",
    duration: "8:51",
    views: "63K",
    published: "2 weeks ago",
    url: "https://youtube.com",
  },
  {
    id: "v5",
    title: "Blind first playthrough, no commentary edit",
    tag: "FIRST LOOK",
    duration: "41:27",
    views: "38K",
    published: "3 weeks ago",
    url: "https://youtube.com",
  },
  {
    id: "v6",
    title: "Building the most broken loadout the game allows",
    tag: "BUILD",
    duration: "15:33",
    views: "97K",
    published: "1 month ago",
    url: "https://youtube.com",
  },
];

export const about = {
  heading: "Playing everything twice — once to enjoy it, once to break it.",
  body: "This channel runs on curiosity and a stopwatch. Expect deep dives into mechanics most people skip, honest first impressions, and the occasional speedrun when a game clicks a little too hard. New uploads twice a week, streams whenever a boss demands a rematch.",
};
