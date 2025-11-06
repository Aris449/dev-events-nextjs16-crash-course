export interface EventItem {
  title: string;
  image: string; // path from /public/images
  slug: string;
  location: string;
  date: string; // human‑readable date or range
  time: string; // local time window
}

export const events: EventItem[] = [
  {
    title: "AWS re:Invent 2025",
    image: "/images/event1.png",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV, USA",
    date: "Dec 1–5, 2025",
    time: "08:30–18:00 PT",
  },
  {
    title: "Next.js Conf 2025",
    image: "/images/event2.png",
    slug: "nextjs-conf-2025",
    location: "San Francisco, CA + Online",
    date: "Oct 15, 2025",
    time: "09:00–17:00 PT",
  },
  {
    title: "KubeCon + CloudNativeCon Europe 2026",
    image: "/images/event3.png",
    slug: "kubecon-cloudnativecon-europe-2026",
    location: "Vienna, Austria",
    date: "Apr 1–3, 2026",
    time: "09:00–18:00 CET",
  },
  {
    title: "React Summit 2026",
    image: "/images/event4.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "Jun 10–12, 2026",
    time: "09:00–18:00 CEST",
  },
  {
    title: "ETHGlobal NYC 2026 (Hackathon)",
    image: "/images/event5.png",
    slug: "ethglobal-nyc-2026",
    location: "New York, NY, USA",
    date: "Sep 18–20, 2026",
    time: "48‑hour hackathon (ET)",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event6.png",
    slug: "google-io-2026",
    location: "Shoreline Amphitheatre, Mountain View, CA + Online",
    date: "May 12–14, 2026",
    time: "Keynotes 10:00 PT; Sessions 11:00–17:00 PT",
  },

];
