import { GoogleTagManager } from '@next/third-parties/google';
import './globals.css';

export const metadata = {
    metadataBase: new URL('https://vials-shiny.vercel.app'),
    title: 'Thibault Vialatou (VialsShiny) | Recherche Alternance Développeur Fullstack',
    description:
        "Thibault Vialatou (VialsShiny), développeur Fullstack spécialisé en React, Next.js, JavaScript et PHP, recherche une alternance. Découvrez mon portfolio, mes projets et mes compétences.",
    keywords:
        'alternance développeur, recherche alternance, alternance développeur web, alternance fullstack, développeur Fullstack, développeur React, Next.js, JavaScript, TypeScript, PHP, portfolio développeur, Thibault Vialatou, VialsShiny, React, Node.js',
    authors: [
        { name: 'Thibault Vialatou', url: 'https://vials-shiny.vercel.app' },
        { name: 'VialsShiny', url: 'https://github.com/VialsShiny' },
        { name: 'Vials', url: 'https://vials-shiny.vercel.app' },
    ],
    openGraph: {
        title: 'Recherche Alternance Développeur Fullstack | Thibault Vialatou',
        description:
            "Développeur Fullstack spécialisé en React, Next.js, JavaScript et PHP, je recherche une alternance. Découvrez mon portfolio et mes réalisations.",
        url: '/',
        siteName: 'Portfolio',
        images: [
            {
                url: '/og-image.webp',
                width: 1200,
                height: 630,
                alt: 'Portfolio de Thibault Vialatou - Recherche d’alternance Développeur Fullstack',
            },
        ],
        locale: 'fr_FR',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Recherche Alternance Développeur Fullstack | Thibault Vialatou',
        description:
            "Développeur Fullstack React / Next.js / JavaScript / PHP, je recherche une alternance. Découvrez mon portfolio.",
        images: ['/og-image.webp'],
        creator: '@VialsShiny',
    },
    verification: {
        google: 'UEuRcAxf1ul07aumSUX_6oSxBnWhQTUD4cRBFcyP1yo',
    },
};
export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <body>
                <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
                {children}
            </body>
        </html>
    );
}
