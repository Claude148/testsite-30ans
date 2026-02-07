'use client';

import React from 'react';
import {
    NavigationIcon,
    ExternalLinkIcon,
    SunIcon,
    LinenIcon,
    SandalsIcon
} from './icons';

interface DressCodeItem {
    icon: 'sun' | 'linen' | 'sandals';
    title: string;
    description: string;
}

const defaultDressCode: DressCodeItem[] = [
    {
        icon: 'sun',
        title: 'Protection Soleil',
        description: 'Chapeau & lunettes de soleil',
    },
    {
        icon: 'linen',
        title: 'Lin & Légèreté',
        description: 'Tissus respirants',
    },
    {
        icon: 'sandals',
        title: 'Chaussures de Plage',
        description: "On sera sur le sable, sandales ou pieds nus recommandés !",
    },
];

const iconMap = {
    sun: SunIcon,
    linen: LinenIcon,
    sandals: SandalsIcon,
};

interface LocationRSVPProps {
    venueName?: string;
    venueLocation?: string;
    venueDescription?: string;
    mapUrl?: string;
    mapsLink?: string;
    distance?: string;
    dressCode?: DressCodeItem[];
    rsvpDeadline?: string;
    onRSVPClick?: () => void;
}

export const LocationRSVP: React.FC<LocationRSVPProps> = ({
    venueName = 'Les Roches',
    venueLocation = 'Rue des Roches, 14150 Ouistreham',
    venueDescription = "Rejoignez-nous dans cette magnifique villa côtière. Nichée au cœur des dunes, c'est l'endroit parfait pour un weekend de fête et de détente.",
    mapsLink = 'https://maps.google.com/?q=Rue+des+Roches+14150+Ouistreham+France',
    distance = 'À 2.4 km',
    dressCode = defaultDressCode,
    rsvpDeadline = '15 Juin',
    onRSVPClick,
}) => {
    return (
        <section id="location" className="location-section container" aria-label="Location and RSVP">
            {/* Header */}
            <header className="location-header">
                <p className="location-pretitle">Célébration des 30 ans</p>
                <h2 className="location-title">
                    L&apos;Escapade du <span>Weekend</span>
                </h2>
            </header>

            {/* Map */}
            <div className="map-container">
                <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-0.265%2C49.270%2C-0.245%2C49.282&layer=mapnik&marker=49.2763%2C-0.2545"
                    title="Venue location map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
                <span className="map-badge">
                    ↗ {distance}
                </span>
            </div>

            {/* Venue Card */}
            <article className="venue-card">
                <div className="venue-header">
                    <div>
                        <h3 className="venue-name">{venueName}</h3>
                        <p className="venue-location">{venueLocation}</p>
                    </div>
                    <NavigationIcon className="venue-icon" style={{ width: 24, height: 24 }} />
                </div>
                <p className="venue-description">{venueDescription}</p>
                <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="venue-link"
                >
                    Ouvrir dans Maps
                    <ExternalLinkIcon />
                </a>
            </article>

            {/* Dress Code */}
            <div className="dresscode-section">
                <h3 className="dresscode-title">Code Vestimentaire</h3>
                <p className="dresscode-description">
                    L&apos;ambiance sera <strong>Chic Côtier</strong>. Pensez tissus légers,
                    couleurs claires et élégance décontractée.
                </p>

                <div className="dresscode-grid">
                    {dressCode.map((item, index) => {
                        const IconComponent = iconMap[item.icon];
                        const isFullWidth = index === dressCode.length - 1 && dressCode.length % 2 !== 0;
                        return (
                            <div
                                key={item.icon}
                                className={`dresscode-card ${isFullWidth ? 'full-width' : ''}`}
                            >
                                <IconComponent className="dresscode-icon" />
                                <div>
                                    <h4 className="dresscode-card-title">{item.title}</h4>
                                    <p className="dresscode-card-description">{item.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Fixed RSVP Bar */}
            <div className="rsvp-bar">
                <div className="rsvp-deadline">
                    <span className="rsvp-deadline-label">Date limite</span>
                    <span className="rsvp-deadline-date">{rsvpDeadline}</span>
                </div>
                <button
                    id="rsvp-trigger"
                    className="rsvp-bar-btn"
                    onClick={onRSVPClick}
                >
                    Je viens ! (RSVP)
                </button>
            </div>
        </section>
    );
};

export default LocationRSVP;
