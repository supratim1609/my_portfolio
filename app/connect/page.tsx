import type { Metadata } from "next";
import ConnectClient from "./ConnectClient";

export const metadata: Metadata = {
  title: "Connect & Frequencies | Supratim Dhara",
  description:
    "Official frequencies, socials, GitHub, Instagram (@dhara_apk), X (@supratimtwt), LinkedIn, writing, and direct transmission channels for Supratim Dhara — Systems Architect & Founder.",
  openGraph: {
    title: "Supratim Dhara | Connect & Frequencies",
    description:
      "All official links: GitHub, X / Twitter (@supratimtwt), Instagram (@dhara_apk), LinkedIn, Technical Writing, and direct email channels.",
    url: "https://supratimdev.qzz.io/connect",
    siteName: "Supratim Dhara",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Supratim Dhara | Connect & Frequencies",
    description:
      "All official links: GitHub, X / Twitter (@supratimtwt), Instagram (@dhara_apk), LinkedIn, and direct channels.",
    creator: "@supratimtwt",
  },
};

export default function ConnectPage() {
  return <ConnectClient />;
}

