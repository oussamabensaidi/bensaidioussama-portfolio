import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "@fontsource-variable/caveat/wght.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "Oussama Bensaidi · Full-Stack Developer",
  description:
    "Full-stack developer (Laravel, Symfony, React/TypeScript) building AI document pipelines and internal tools. Document handling cut from 10 min to 17 s.",
  openGraph: {
    title: "Oussama Bensaidi · Full-Stack Developer",
    description: "Laravel · Symfony · React/TypeScript. AI pipelines and internal tools that ship.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#f6f4ee",
  colorScheme: "light",
}

/**
 * Scroll reveal, kept as a tiny inline script at the end of <body> so it runs before
 * first paint: anything already on screen is shown immediately (never delayed by
 * JS loading), only content further down fades in. Skipped entirely under
 * prefers-reduced-motion, and nothing is hidden if JS is off.
 */
const revealScript = `(()=>{try{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var els=[].slice.call(document.querySelectorAll('[data-reveal]')),h=innerHeight;
els.forEach(function(e){if(e.getBoundingClientRect().top<h*0.95)e.classList.add('is-in')});
document.documentElement.classList.add('reveal-on');
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
els.forEach(function(e){if(!e.classList.contains('is-in'))io.observe(e)});
}catch(e){}})()`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </body>
    </html>
  )
}
