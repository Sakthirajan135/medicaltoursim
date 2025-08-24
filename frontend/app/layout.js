import './globals.css';
import { Inter, Poppins, Roboto } from 'next/font/google';
import { Toaster } from 'react-hot-toast';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata = {
  title: {
    default: 'Medical Tourism Discovery Platform | Find Affordable Healthcare Abroad',
    template: '%s | Medical Tourism Discovery'
  },
  description: 'Discover affordable medical procedures worldwide. Compare costs, read patient testimonials, and find accredited medical tourism destinations for dental work, cosmetic surgery, and more.',
  keywords: [
    'medical tourism',
    'affordable healthcare',
    'dental implants abroad',
    'cosmetic surgery overseas',
    'medical procedures abroad',
    'healthcare cost comparison',
    'international medical travel',
    'medical tourism destinations',
    'patient testimonials',
    'medical tourism calculator'
  ],
  authors: [{ name: 'Medical Tourism Team' }],
  creator: 'Medical Tourism Discovery Platform',
  publisher: 'Medical Tourism Discovery Platform',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://medicaltourism.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://medicaltourism.com',
    title: 'Medical Tourism Discovery Platform | Find Affordable Healthcare Abroad',
    description: 'Discover affordable medical procedures worldwide. Compare costs, read patient testimonials, and find accredited medical tourism destinations.',
    siteName: 'Medical Tourism Discovery Platform',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Medical Tourism Discovery Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Tourism Discovery Platform | Find Affordable Healthcare Abroad',
    description: 'Discover affordable medical procedures worldwide. Compare costs, read patient testimonials, and find accredited medical tourism destinations.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${roboto.variable}`}>
      <head>
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_title: document.title,
                    page_location: window.location.href,
                  });
                `,
              }}
            />
          </>
        )}
        
        {/* Google AdSense */}
        {process.env.NEXT_PUBLIC_ADSENSE_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`}
            crossOrigin="anonymous"
          />
        )}

        {/* Chatbot Integration */}
        {process.env.NEXT_PUBLIC_CHATBOT_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(d, w, c) {
                  w[c] = w[c] || [];
                  w[c].push(function() {
                    (w[c] = w[c] || []).push({
                      gtag: 'gtag',
                      u: 'https://www.chatbase.co',
                      chatbotId: '${process.env.NEXT_PUBLIC_CHATBOT_ID}',
                      domain: window.location.hostname
                    });
                  });
                  var n = d.getElementsByTagName("script")[0],
                  s = d.createElement("script");
                  s.async = true;
                  s.src = "https://www.chatbase.co/embed.min.js";
                  n.parentNode.insertBefore(s, n);
                })(document, window, 'chatbase');
              `,
            }}
          />
        )}
      </head>
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />

      </body>
    </html>
  );
}
