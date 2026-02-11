import { Metadata } from 'next';

interface SEOProps {
    title: string;
    description: string;
    keywords?: string[];
    ogImage?: string;
    ogType?: 'website' | 'article';
    canonical?: string;
}

export function generateSEO({
    title,
    description,
    keywords = [],
    ogImage = '/og-image.jpg',
    ogType = 'website',
    canonical,
}: SEOProps): Metadata {
    const siteName = 'Luxe Store';
    const fullTitle = `${title} | ${siteName}`;
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    return {
        title: fullTitle,
        description,
        keywords: keywords.join(', '),
        authors: [{ name: siteName }],
        creator: siteName,
        publisher: siteName,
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
        alternates: {
            canonical: canonical || baseUrl,
        },
        openGraph: {
            title: fullTitle,
            description,
            url: canonical || baseUrl,
            siteName,
            images: [
                {
                    url: ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: 'en_US',
            type: ogType,
        },
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description,
            images: [ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`],
            creator: '@luxestore',
        },
        verification: {
            google: 'your-google-verification-code',
        },
    };
}

export function generateProductSchema(product: {
    name: string;
    description: string;
    image: string;
    price: number;
    currency?: string;
    availability?: 'InStock' | 'OutOfStock' | 'PreOrder';
    rating?: number;
    reviewCount?: number;
    brand?: string;
    sku?: string;
}) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: product.image.startsWith('http') ? product.image : `${baseUrl}${product.image}`,
        sku: product.sku || 'N/A',
        brand: {
            '@type': 'Brand',
            name: product.brand || 'Luxe Store',
        },
        offers: {
            '@type': 'Offer',
            url: baseUrl,
            priceCurrency: product.currency || 'USD',
            price: product.price,
            availability: `https://schema.org/${product.availability || 'InStock'}`,
            seller: {
                '@type': 'Organization',
                name: 'Luxe Store',
            },
        },
        ...(product.rating && {
            aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: product.rating,
                reviewCount: product.reviewCount || 0,
                bestRating: 5,
                worstRating: 1,
            },
        }),
    };
}
