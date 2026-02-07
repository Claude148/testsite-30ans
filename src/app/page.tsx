'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Program from '@/components/Program';
import Activities from '@/components/Activities';
import LocationRSVP from '@/components/LocationRSVP';
import RSVPModal from '@/components/RSVPModal';

export default function Home() {
    const [isRSVPOpen, setIsRSVPOpen] = useState(false);

    return (
        <main>
            <Navigation />

            <Hero />

            <Program />

            <Activities />

            <LocationRSVP
                onRSVPClick={() => setIsRSVPOpen(true)}
            />

            <RSVPModal
                isOpen={isRSVPOpen}
                onClose={() => setIsRSVPOpen(false)}
            />
        </main>
    );
}
