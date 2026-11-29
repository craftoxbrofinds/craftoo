import type { Metadata } from 'next'
import Script from 'next/script'
import { CookieConsent } from '@/components/cookie-consent'
import { StaleBuildReload } from '@/components/stale-build-reload'
import { CopyProtection } from '@/components/copy-protection'
import './globals.css'
import localFont from "next/font/local";
import { getSiteSettingServer } from '@/lib/site-settings'
import { resolveSiteUrl } from '@/lib/site-url'

const brandon = localFont({
  src: [
    { path: './fonts/brandon/brandon-regular.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-brandon-grotesque',
  display: 'swap',
  preload: true,
})

const syndicatgrotesk = localFont({
  src: [
    { path: './fonts/syndicatgrotesk/syndicatgrotesk-regular.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-syndicatgrotesk',
  display: 'swap',
  preload: true,
})

const simplyMono = localFont({
  src: [
    { path: './fonts/simply-mono/simplymono-regular.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-simply-mono',
  display: 'optional',
  preload: false,
})

const kapraneuepro = localFont({
  src: [
    { path: './fonts/kapraneuepro/kapraneuepro.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-kapraneuepro',
  display: 'optional',
  preload: false,
})

export async function generateMetadata(): Promise<Metadata> {
  const [brand, seo] = await Promise.all([
    getSiteSettingServer('brand'),
    getSiteSettingServer('seo'),
  ])

  const title = seo.title || brand.name || 'Craftoo'
  const configuredDescription = seo.description
  const description = /free[\s-]+shipping/i.test(configuredDescription)
    ? 'Handcrafted gifts and easy returns.'
    : configuredDescription || 'Handcrafted gifts and easy returns.'
  const siteUrl = resolveSiteUrl(brand.site_url)
  // There is no /favicon.ico, so fall back to the round Craftoo logo when settings don't set one.
  const favicon = brand.favicon_url || '/images/logo/craftoo-logo-round-256.png'

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    icons: {
      icon: [{ url: favicon, type: 'image/png' }],
      apple: favicon,
    },
    openGraph: seo.og_image
      ? {
          title,
          description,
          images: [{ url: seo.og_image, width: 1200, height: 630 }],
        }
      : undefined,
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${brandon.variable} ${syndicatgrotesk.variable} ${simplyMono.variable} ${kapraneuepro.variable}`}
    >
      <head>
        <link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL} />
        <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_SUPABASE_URL} />
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w.gtag=function(){w[l].push(arguments);};var consent='denied';try{if(w.localStorage.getItem('craftoo-cookie-consent-v2')==='all')consent='granted';}catch(e){}w.gtag('consent','default',{'analytics_storage':consent,'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','wait_for_update':500});w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K3GKFDVS');`}
        </Script>
      </head>
      <body className="font-brandon">
        {children}
        {/* Keeps analytics consent controls available across the site. */}
        <CookieConsent />
        <StaleBuildReload />
        <CopyProtection />
      </body>
    </html>
  )
}
