// Sitemap Generator for BloodHero
// This utility generates a comprehensive sitemap for all website routes

export const generateSitemap = () => {
  const baseUrl = 'https://www.thebloodhero.com';
  const currentDate = new Date().toISOString();
  
  const routes = [
    // Main Pages
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/emergency-blood', priority: '0.9', changefreq: 'hourly' },
    { path: '/volunteer', priority: '0.8', changefreq: 'weekly' },
    { path: '/projects', priority: '0.8', changefreq: 'daily' },
    { path: '/gallery', priority: '0.7', changefreq: 'weekly' },
    { path: '/search-requests', priority: '0.8', changefreq: 'hourly' },
    
    // Authentication Pages
    { path: '/login', priority: '0.6', changefreq: 'monthly' },
    { path: '/register', priority: '0.6', changefreq: 'monthly' },
    { path: '/register-donor', priority: '0.7', changefreq: 'monthly' },
    { path: '/register-hospital', priority: '0.7', changefreq: 'monthly' },
    { path: '/forgot-password', priority: '0.5', changefreq: 'monthly' },
    { path: '/reset-password', priority: '0.5', changefreq: 'monthly' },
    
    // NGO Pages
    { path: '/ngo-registration', priority: '0.8', changefreq: 'monthly' },
    { path: '/ngo/login', priority: '0.6', changefreq: 'monthly' },
    
    // Vehicle Pages
    { path: '/register-vehicle', priority: '0.7', changefreq: 'monthly' },
    { path: '/vehicle/login', priority: '0.6', changefreq: 'monthly' },
    { path: '/vehicle/register', priority: '0.6', changefreq: 'monthly' },
    { path: '/vehicle/book-vehicle', priority: '0.8', changefreq: 'hourly' },
    { path: '/vehicle/check-booking', priority: '0.7', changefreq: 'daily' },
    
    // Hospital Pages
    { path: '/hospital/login', priority: '0.6', changefreq: 'monthly' },
    
    // Admin Pages
    { path: '/admin/login', priority: '0.5', changefreq: 'monthly' },
    { path: '/admin/register', priority: '0.5', changefreq: 'monthly' },
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${routes.map(route => `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return sitemap;
};

// Generate robots.txt content
export const generateRobotsTxt = () => {
  return `User-agent: *
Allow: /

# Sitemap
Sitemap: https://www.thebloodhero.com/sitemap.xml

# Disallow admin and private areas
Disallow: /admin/
Disallow: /dashboard/
Disallow: /ngo/dashboard/
Disallow: /vehicle/dashboard/
Disallow: /hospital/dashboard/

# Allow public access to these areas
Allow: /projects/
Allow: /emergency-blood/
Allow: /search-requests/
Allow: /gallery/

# Crawl delay (optional)
Crawl-delay: 1`;
};

// Generate structured data for different page types
export const generateStructuredData = (pageType, data = {}) => {
  const baseData = {
    "@context": "https://schema.org",
    "@type": pageType,
    "url": "https://www.thebloodhero.com",
    "name": "BloodHero",
    "description": "Blood donation platform connecting donors with those in need"
  };

  switch (pageType) {
    case 'WebSite':
      return {
        ...baseData,
        "@type": "WebSite",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.thebloodhero.com/search-requests?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      };
      
    case 'Organization':
      return {
        ...baseData,
        "@type": "Organization",
        "logo": "https://www.thebloodhero.com/images/logo1.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-9992396623",
          "contactType": "customer service",
          "availableLanguage": "English, Hindi"
        },
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "IN",
          "addressRegion": "Haryana",
          "addressLocality": "Yamuna Nagar"
        }
      };
      
    case 'Service':
      return {
        ...baseData,
        "@type": "Service",
        "serviceType": "Blood Donation Platform",
        "areaServed": {
          "@type": "Country",
          "name": "India"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Blood Donation Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Emergency Blood Request"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Blood Donation Coordination"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "NGO Project Management"
              }
            }
          ]
        }
      };
      
    default:
      return baseData;
  }
};
