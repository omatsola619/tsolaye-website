import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter, Genos, DM_Sans, Manrope } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const happyGo = localFont({
  src: "../../public/font/HAPPY GO REGULAR/happy go.ttf",
  variable: "--font-happy-go",
  weight: "400",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const genos = Genos({
  subsets: ["latin"],
  variable: "--font-genos",
  weight: ["700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eyeoyibotsolaye.com"),
  title: {
    default: "Tsolaye Eyeoyibo, Product Designer and Design Engineer",
    template: "%s | Tsolaye Eyeoyibo",
  },
  description:
    "Tsolaye Eyeoyibo is a product designer and design engineer who designs and ships clear mobile and web products across fintech, health and consumer apps, tested with real users. Case studies: Hollis, Stikko, Pill Pal and Culture Scape.",
  keywords: [
    "Product Designer",
    "Design Engineer",
    "UX Designer",
    "UI Designer",
    "Product Design",
    "UX/UI",
    "Design Systems",
    "Figma",
    "Front-end",
    "Mobile app design",
    "Web design",
    "Tsolaye Eyeoyibo",
  ],
  openGraph: {
    title: "Tsolaye Eyeoyibo, Product Designer and Design Engineer",
    description:
      "Designs and ships clear mobile and web products across fintech, health and consumer apps, tested with real users.",
    type: "website",
    siteName: "Tsolaye Eyeoyibo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tsolaye Eyeoyibo, Product Designer and Design Engineer",
    description:
      "Designs and ships clear mobile and web products across fintech, health and consumer apps, tested with real users.",
  },
};

// Structured data (schema.org Person): lets ATS, search engines and AI tools
// read who Tsolaye is, the role, skills and verified links as plain data.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tsolaye Eyeoyibo",
  jobTitle: "Product Designer & Design Engineer",
  url: "https://eyeoyibotsolaye.com",
  email: "mailto:suntsola924@gmail.com",
  description:
    "Product designer and design engineer who designs and ships clear mobile and web products across fintech, health and consumer apps, tested with real users before they launch.",
  knowsAbout: [
    "Product Design",
    "UX Design",
    "UI Design",
    "Design Systems",
    "User Research",
    "Usability Testing",
    "Design Engineering",
    "Front-end Development",
    "Figma",
    "Mobile App Design",
    "Web Design",
  ],
  sameAs: [
    "https://www.linkedin.com/in/eyeoyibo/",
    "https://www.behance.net/sundaysola",
    "https://github.com/Blaqforce999",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){document.documentElement.classList.add('js');setTimeout(function(){document.querySelectorAll('[data-reveal]:not([data-reveal-state])').forEach(function(e){e.setAttribute('data-reveal-state','done');});},4000);try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${happyGo.variable} ${genos.variable} ${dmSans.variable} ${manrope.variable} antialiased font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

