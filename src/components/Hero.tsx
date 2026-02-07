'use client';

import React from 'react';
import Image from 'next/image';
import { SparkleIcon, ChevronDownIcon, ArrowRightIcon } from './icons';

interface HeroProps {
    title?: string;
    subtitle?: string;
    dateStart?: string;
    dateEnd?: string;
    location?: string;
    onDiscover?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
    title = 'Nos 30 ans',
    subtitle = 'Célébrons ensemble',
    dateStart = '26',
    dateEnd = '28 Juin',
    location = 'Les Roches à Ouistreham',
    onDiscover,
}) => {
    const scrollToProgram = () => {
        const element = document.getElementById('program');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        onDiscover?.();
    };

    return (
        <section id="hero" className="hero" aria-label="Hero section">
            {/* Background Image */}
            <div className="hero-background">
                <Image
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"
                    alt="Sandy beach dunes with ocean view"
                    fill
                    priority
                    style={{ objectFit: 'cover' }}
                />
                <div className="hero-overlay" />
            </div>

            {/* Content */}
            <div className="hero-content animate-fadeIn">
                <p className="subtitle">{subtitle}</p>
                <h1 className="title-hero">{title}</h1>
                <div className="hero-divider" />
                <p className="hero-date">{dateStart}–{dateEnd}</p>
                <p className="hero-location">{location}</p>
            </div>

            {/* CTA */}
            <div className="cta-wrapper animate-slideUp stagger-2">
                <button className="cta-button" onClick={scrollToProgram}>
                    <SparkleIcon className="cta-icon" />
                    <span>DÉCOUVRIR LE WEEKEND</span>
                    <span className="cta-arrow">
                        <ArrowRightIcon style={{ width: 16, height: 16 }} />
                    </span>
                </button>
                <div className="scroll-indicator">
                    <span>DÉFILER POUR EXPLORER</span>
                    <ChevronDownIcon style={{ width: 20, height: 20 }} />
                </div>
            </div>
        </section>
    );
};

export default Hero;
