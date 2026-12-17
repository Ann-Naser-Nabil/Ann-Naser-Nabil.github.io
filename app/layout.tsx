import { fontStyle } from '@/data/website.config';
import './globals.css';
import { websiteInfo } from '@/data/website.config';
import Header from '@/components/Header';
import { ThemeProvider } from '@/components/ThemeProvider';
import { FamilyFooter } from '@/components/Family';
import { BASE } from '@/lib/family';

const fontClasses = {
  sans: 'font-sans',
  serif: 'font-serif',
  mono: 'font-mono',
}[fontStyle];

export const metadata = {
  metadataBase: new URL('https://ann-naser-nabil.github.io'),
  title: websiteInfo.title,
  description: websiteInfo.description,
  openGraph: {
    type: 'website',
    url: 'https://ann-naser-nabil.github.io/',
    siteName: websiteInfo.title,
    title: websiteInfo.title,
    description: websiteInfo.description,
  },
  twitter: {
    card: 'summary',
    site: '@ann_naser',
    creator: '@ann_naser',
    title: websiteInfo.title,
    description: websiteInfo.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <link rel='preload' href={`${BASE}/glyphsmith/fonts/chakra-petch-600.woff2`} as='font' type='font/woff2' crossOrigin='' />
        <link rel='preload' href={`${BASE}/glyphsmith/fonts/inter-400.woff2`} as='font' type='font/woff2' crossOrigin='' />
        {/* eslint-disable-next-line @next/next/no-css-tags -- vendored family kit, served as a static file so it stays byte-identical across sites */}
        <link rel='stylesheet' href={`${BASE}/glyphsmith/glyphsmith-family.css`} />
      </head>
      <body data-gs-site='academic' className={`${fontClasses} bg-page text-ink antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"@id\":\"https://glyphsmith.dev/#person\",\"name\":\"Ann Naser Nabil\",\"url\":\"https://glyphsmith.dev/\",\"mainEntityOfPage\":\"https://ann-naser-nabil.github.io/\",\"worksFor\":{\"@type\":\"Organization\",\"@id\":\"https://glyphsmith.dev/#org\",\"name\":\"Glyphsmith\",\"url\":\"https://glyphsmith.dev/\",\"sameAs\":[\"https://www.linkedin.com/company/glyphsmith\"]},\"sameAs\":[\"https://glyphsmith.dev/\",\"https://github.com/nabil0x\",\"https://www.linkedin.com/in/ann-naser-nabil\",\"https://scholar.google.com/citations?user=QtwobpUAAAAJ\",\"https://orcid.org/0009-0006-3561-045X\",\"https://x.com/ann_naser\",\"https://huggingface.co/AnnNaserNabil\",\"https://www.kaggle.com/annnasernabil\",\"https://ann-naser.medium.com/\",\"https://github.com/ann-naser-nabil\",\"https://ann.iam.bd/\",\"https://nabil.iam.bd/\",\"https://nabil.ami.bd/\",\"https://nabil.dev.bd/\",\"https://ubermensch.is-a.dev/\"]}" }} />
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          disableTransitionOnChange
        >
          <Header />
          {children}
          <FamilyFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
