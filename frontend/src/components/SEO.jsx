import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url, schema, faq }) => {
  const siteTitle = title ? `${title} | Stay Here` : 'Stay Here | Best Hotels & Vacation Rentals Booking';
  const siteDescription = description || 'Find and book the best hotels, homestays, and affordable vacation rentals. Safe, secure, and instant booking with Stay Here.';
  
  // High-intent keywords for booking platforms
  const defaultKeywords = 'book hotels online, affordable vacation rentals, best places to stay, homestays, luxury resorts, cheap hotels near me, staycation, secure hotel booking, Stay Here';
  const siteKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;
  
  const siteImage = image || 'https://stayhere.madhab-mondal.me/default-og-image.jpg';
  const siteUrl = url || 'https://stayhere.madhab-mondal.me';

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      <meta name="keywords" content={siteKeywords} />
      
      {/* Open Graph (Facebook/LinkedIn) */}
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:type" content="website" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={siteImage} />

      {/* JSON-LD Structured Data */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}

      {/* AEO: FAQ Schema for AI Engines like ChatGPT/Gemini */}
      {faq && faq.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faq.map((item) => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
              }
            }))
          })}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
