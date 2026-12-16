import { fontStyle } from '@/data/website.config';
import './globals.css';
import { websiteInfo } from '@/data/website.config';
import Header from '@/components/Header';
import { ThemeProvider } from '@/components/ThemeProvider';

const fontClasses = {
  sans: 'font-sans',
  serif: 'font-serif',
  mono: 'font-mono',
}[fontStyle];

export const metadata = {
  title: websiteInfo.title,
  description: websiteInfo.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${fontClasses} bg-neutral-50 dark:bg-neutral-800`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"@id\":\"https://glyphsmith.dev/#person\",\"name\":\"Ann Naser Nabil\",\"url\":\"https://glyphsmith.dev/\",\"mainEntityOfPage\":\"https://ann-naser-nabil.github.io/\",\"worksFor\":{\"@type\":\"Organization\",\"@id\":\"https://glyphsmith.dev/#org\",\"name\":\"Glyphsmith\",\"url\":\"https://glyphsmith.dev/\"},\"sameAs\":[\"https://glyphsmith.dev/\",\"https://github.com/nabil0x\",\"https://www.linkedin.com/in/ann-naser-nabil\",\"https://scholar.google.com/citations?user=QtwobpUAAAAJ\",\"https://orcid.org/0009-0006-3561-045X\",\"https://x.com/ann_naser\",\"https://huggingface.co/AnnNaserNabil\",\"https://ann.iam.bd/\",\"https://nabil.iam.bd/\",\"https://nabil.ami.bd/\",\"https://nabil.dev.bd/\",\"https://ubermensch.is-a.dev/\"]}" }} />
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          disableTransitionOnChange
        >
          <Header />
          {children}
          <footer className='mx-auto max-w-3xl px-6 pb-10 pt-6 text-sm text-neutral-500'>
            <p className='mb-2 font-medium'>My other sites</p>
            <nav aria-label='My other sites' className='flex flex-wrap gap-x-4 gap-y-1'>
              <a href='https://glyphsmith.dev/' rel='me' className='hover:underline'>glyphsmith.dev</a>
              <a href='https://ann.iam.bd/' rel='me' className='hover:underline'>ann.iam.bd</a>
              <a href='https://nabil.iam.bd/' rel='me' className='hover:underline'>nabil.iam.bd</a>
              <a href='https://nabil.ami.bd/' rel='me' className='hover:underline'>nabil.ami.bd</a>
              <a href='https://nabil.dev.bd/' rel='me' className='hover:underline'>nabil.dev.bd</a>
              <a href='https://ubermensch.is-a.dev/' rel='me' className='hover:underline'>ubermensch.is-a.dev</a>
            </nav>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
