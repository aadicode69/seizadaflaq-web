import {
  Unbounded,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const display = Unbounded({
  subsets: ["latin"],
  weight: ["400", "600", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE = "https://seizedaflaq.cyberonites.com";

export const metadata = {
  metadataBase: new URL(SITE),

  title: {
    default: "Seize da Flaq | Cyberonites Club",
    template: "%s · Seize da Flaq",
  },

  description:
    "Seize da Flaq 2026 is an 24-hour offensive-security Capture The Flag (CTF) organized by Cyberonites Club on 21–22 November 2026 in Miami. Compete in web exploitation, reverse engineering, cryptography, digital forensics, pwn and more.",

  keywords: [
    "Seize da Flaq",
    "Seize da Flaq 2026",
    "Seize da Flaq CTF",
    "Seize da Flaq cybersecurity",
    "Seize da Flaq competition",
    "Seize da Flaq Cyberonites",
    "Seize da Flaq Miami",

    "Cyberonites",
    "Cyberonites Club",
    "Cyberonites CTF",
    "Cyberonites cybersecurity",
    "Cyberonites GLA",
    "Cyberonites GLA University",

    "GLA University",
    "GLA University Mathura",
    "GLA University CTF",
    "GLA University cybersecurity",
    "GLA cybersecurity event",

    "CTF",
    "CTF competition",
    "Capture The Flag",
    "Capture The Flag competition",
    "cybersecurity CTF",
    "cybersecurity competition",
    "cybersecurity event",
    "offensive security CTF",
    "offensive security competition",
    "hacking competition",
    "ethical hacking competition",
    "jeopardy CTF",
    "18 hour CTF",
    "18 hour cybersecurity competition",
    "CTF 2026",
    "cybersecurity events 2026",
    "CTF India",
    "cybersecurity competition India",

    "web exploitation",
    "web exploitation CTF",
    "web security",
    "web hacking",
    "reverse engineering",
    "reverse engineering CTF",
    "cryptography",
    "cryptography CTF",
    "crypto challenges",
    "digital forensics",
    "forensics CTF",
    "pwn",
    "binary exploitation",
    "OSINT",
    "network security",
    "offensive security",

    "ethical hacking",
    "cybersecurity",
    "information security",
    "infosec",
    "penetration testing",
    "cybersecurity students",
    "cybersecurity community",
    "hacking event",
    "cybersecurity event 2026",

    "GTA themed CTF",
    "GTA inspired CTF",
    "GTA cybersecurity event",
    "neon city CTF",
  ],

  applicationName: "Seize da Flaq",

  authors: [
    {
      name: "Cyberonites Club",
      url: "https://cyberonites.com",
    },
  ],

  creator: "Cyberonites Club",
  publisher: "Cyberonites Club",

  category: "technology",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Seize da Flaq",
    title: "Seize da Flaq by Cyberonites Club",
    description:
      "18 hours. One neon city. Flags hidden across web exploitation, reversing, crypto, forensics and pwn. An offensive-security Capture The Flag by Cyberonites Club on 21–22 November 2026.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Seize da Flaq by Cyberonites Club",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Seize da Flaq 2026 — CTF Competition by Cyberonites Club",
    description:
      "An 18-hour offensive-security CTF featuring web exploitation, reverse engineering, cryptography, forensics and pwn. 21–22 November 2026.",
    images: ["/og.png"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,

    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  themeColor: "#080503",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Event",
        "@id": `${SITE}/#event`,

        name: "Seize da Flaq 2026",

        description:
          "Seize da Flaq 2026 is an 18-hour offensive-security Capture The Flag competition organized by Cyberonites Club, featuring web exploitation, reverse engineering, cryptography, digital forensics, pwn and other cybersecurity challenges.",

        url: SITE,

        image: [`${SITE}/og.png`],

        startDate: "2026-11-21",
        endDate: "2026-11-22",

        eventStatus: "https://schema.org/EventScheduled",

        eventAttendanceMode:
          "https://schema.org/OfflineEventAttendanceMode",

        location: {
          "@type": "Place",
          name: "Miami",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Miami",
            addressRegion: "Florida",
            addressCountry: "US",
          },
        },

        organizer: {
          "@type": "Organization",
          "@id": `${SITE}/#organization`,
          name: "Cyberonites Club",
          url: "https://cyberonites.com",
        },

        performer: {
          "@type": "Organization",
          name: "Cyberonites Club",
          url: "https://cyberonites.com",
        },

        keywords:
          "Seize da Flaq, Seize da Flaq CTF, Cyberonites, Cyberonites Club, GLA University, cybersecurity CTF, Capture The Flag, offensive security, ethical hacking, web exploitation, reverse engineering, cryptography, digital forensics, pwn",
      },

      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,

        name: "Cyberonites Club",

        url: "https://cyberonites.com",

        description:
          "Cyberonites Club is a cybersecurity community at GLA University focused on cybersecurity competitions, Capture The Flag events, ethical hacking and offensive security.",

        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "GLA University",
          url: "https://www.gla.ac.in",
        },
      },

      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,

        url: SITE,

        name: "Seize da Flaq",

        description:
          "Official website of Seize da Flaq 2026, an 18-hour offensive-security Capture The Flag competition by Cyberonites Club.",

        publisher: {
          "@id": `${SITE}/#organization`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/pricedown"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>

      <body className="bg-ink text-sand font-body antialiased overflow-hidden overscroll-none">
        {children}
      </body>
    </html>
  );
}