// All of the site's words, numbers and links live here.
// Swap the [placeholder] values for Elodie's real details.

export const site = {
  name: "Elodie O'Sullivan",
  tagline: "Baseball player",
  intro: "[Short intro line — e.g. position, team, and what drives her.]",
  heroImage: null, // e.g. "/images/hero.jpg" once the photo is in public/images
  email: "[email@example.com]",
  instagram: "[@instagram-handle]",
  instagramUrl: "#",
};

// Highlight reels. Paste a YouTube embed link into `embed`
// (e.g. "https://www.youtube.com/embed/VIDEO_ID") and it will show the player.
export const videos = [
  { title: "[Season highlight reel]", meta: "[Year · Team]", embed: null },
  { title: "[Hitting reel]", meta: "[Year]", embed: null },
  { title: "[Fielding reel]", meta: "[Year]", embed: null },
];

export const profile = [
  { label: "Position", value: "[Position]" },
  { label: "Bats / Throws", value: "[R / R]" },
  { label: "Height", value: "[Height]" },
  { label: "Hometown", value: "[Hometown, NSW]" },
  { label: "Current team", value: "[Team]" },
  { label: "Nationality", value: "Australian" },
];

export const experience = [
  { country: "Japan", teams: "[Club name]" },
  { country: "Australia", teams: "[Club · State team]" },
];

export const numbers = [
  { value: "[0]", label: "Countries played" },
  { value: "[0]×", label: "National titles" },
  { value: "[0]×", label: "Club MVP" },
];

export const timeline = [
  { years: "2025 to Present", country: "Japan", team: "[Japanese club]", note: "[One-line achievement.]" },
  { years: "[Year] to Present", country: "Australia", team: "[Club name]", note: "[One-line achievement.]" },
  { years: "[Year] to [Year]", country: "Australia", team: "[Junior club]", note: "" },
];

export const highlights = [
  { badge: "[1×]", title: "[Award or achievement]", sub: "[Competition · Year]" },
  { badge: "[MVP]", title: "[Award or achievement]", sub: "[Competition · Year]" },
  { badge: "[2×]", title: "[Award or achievement]", sub: "[Competition · Year]" },
  { badge: "[U18]", title: "[Representative team]", sub: "[Year]" },
];

export const press = [
  {
    type: "Article",
    title: "O'Sullivan sisters, Elodie & Claire, sign on to play in Japan",
    source: "Baseball.com.au · July 2025",
    blurb: "Elodie and her sister Claire sign with different Japanese clubs ahead of the 2025 All Japan Women's Baseball Championship.",
    url: "#", // add the article link
  },
  { type: "[Article]", title: "[Headline]", source: "[Outlet · Date]", blurb: "[One-line summary.]", url: "#" },
];
