import type { Chapter, FarewellEvent, Highlight, Player } from "@/types";

export const player: Player = {
  portrait: "https://unsplash.com/photos/xmeVX0l2S_w/download?force=true&w=800", // placeholder: use '/henry.jpg' from public/
  name: "Achanza",
  position: "ST",
  rating: 94,
  stats: [
    { label: "PAC", value: 94 },
    { label: "DRI", value: 93 },
    { label: "SHO", value: 92 },
    { label: "DEF", value: 75 },
    { label: "PAS", value: 85 },
    { label: "PHY", value: 93 },
  ],
};
export const nicknames = [
  "Achanza",
  "Jatugo",
  "Master Ochang",
  "The Wizard",
  "Nding Ndong",
];
export const chapters: readonly Chapter[] = [
  {
    pick: "Kibuye",
    title: "Kibuye Mixed Primary School",
    text: "His school football began here, a boy from Ondiek with a ball at his feet.",
  },
  {
    pick: "Kisumu Day",
    title: "Kisumu Day High School",
    text: "At the heart of the Golden Era with Boazizi and Okothe, he helped take the school to the KSSSA National Finals at Moi Stadium.",
  },
  {
    pick: "Union",
    title: "Blackburn FC and Kisumu Union",
    text: "He sharpened his craft with Blackburn FC in Ondiek and later played for Kisumu Union.",
  },
  {
    pick: "Zone 6",
    title: "Zone 6, Ondiek Estate",
    text: "He stayed close to home, served as a local leader and mentored young footballers.",
  },
];
export const achievements: readonly Highlight[] = [
  {
    title: "National finals at Moi Stadium",
    text: "Kisumu Day lost the KSSSA final to Green Commandos, narrowly, on penalties.",
  },
  {
    title: "East Africa Secondary Schools Games",
    text: "He and his Kisumu Day teammates went on to represent Kenya.",
  },
  {
    title: "A striker people came to watch",
    text: "Close control, creativity and clinical finishing. Even rivals from Kisumu Boys praised him.",
  },
];
export const events: readonly FarewellEvent[] = [
  {
    date: "2026-12-29",
    title: "Harambee",
    text: "The fundraiser, on what would have been his 37th birthday.",
  },
  {
    date: "2026-12-30",
    title: "Body removal",
    text: "New Nyanza General Hospital Mortuary.",
  },
  {
    date: "2026-12-31",
    title: "Burial",
    text: "Chebulat, near Obujoy Police Post, just past Serem.",
    map: "https://www.google.com/maps/search/?api=1&query=Obujoy+Police+Post+Serem",
  },
];
