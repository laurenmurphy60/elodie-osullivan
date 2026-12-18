// All of the site's words, numbers and links live here.
// Values in [brackets] are still placeholders.

export const site = {
  name: "Elodie O'Sullivan",
  heroVideo: "/video/hero.mp4",
  heroPoster: "/video/hero-poster.jpg",
  heroVideoMobile: "/video/hero-mobile.mp4",
  heroPosterMobile: "/video/hero-mobile-poster.jpg",
  heroAlt: "Elodie O'Sullivan hitting and running the bases",
  intro: "Australian international with experience in Japan's top women's league and at two Women's Baseball World Cups. National champion,",
  introUnderline: "always chasing the next level",
  email: "elodie.osullivan@gmail.com",
  instagram: "[@instagram]",
  instagramUrl: "#",
};

// Sponsor logos: add files to public/images/sponsors and list them here,
// e.g. { name: "Club name", logo: "/images/sponsors/club.png", url: "https://..." }.
// Empty entries show a "Sponsor logo" placeholder.
export const sponsors = [{}, {}, {}, {}, {}];

// Highlight reels. Paste a YouTube embed link into `embed`
// (e.g. "https://www.youtube.com/embed/VIDEO_ID") to show the player.
export const featuredReel = { title: "[Season highlight reel]", meta: "Featured reel · [Year]", embed: null };
export const reels = [
  { title: "[Hitting reel]", year: "[Year]", embed: null },
  { title: "[Fielding reel]", year: "[Year]", embed: null },
];

export const resumeIntro =
  "An Australian international who has played at two Women's Baseball World Cups and in Japan's top women's league. She won a national title with Western Australia, came back from a foot injury to keep competing at the top level, and works as an engineer off the field.";

export const timeline = [
  { years: "2026", team: "Australia · Women's World Cup", note: "Walk-off single to beat Canada 14–13 in Rockford, sending Australia to the 2027 Finals. Named Player of the Day.", country: "USA" },
  { years: "2025", team: "Tokai Nexus", note: "Runner-up at the All Japan Women's Baseball Championship.", country: "Japan" },
  { years: "2024", team: "Brisbane Bandits", note: "Won the 2024 Showcase.", country: "Australia" },
  { years: "2023 – 2024", team: "Tokai Nexus", note: "Played in Japan's top women's league.", country: "Japan" },
  { years: "2023", team: "Western Australia", note: "National champions: WA's first women's national title in 11 years.", country: "Australia" },
  { years: "2018", team: "Australia · Women's World Cup", note: "Hit .500 with 6 RBI and 2 doubles.", country: "USA" },
];

export const stats = [
  { value: ".500", label: "Batting average, 2018 World Cup (6 for 12)" },
  { value: "1.292", label: "OPS, 2018 World Cup" },
  { value: "6", label: "RBI, 2018 World Cup" },
  { value: "14–13", label: "Walk-off win over Canada, 2026 World Cup" },
];

export const press = [
  { meta: "Article · Jul 2025", title: "O'Sullivan sisters, Elodie & Claire, sign on to play in Japan", source: "Baseball.com.au", url: "#" },
  { meta: "[Type · Date]", title: "[Headline]", source: "[Outlet]", url: "#" },
];
