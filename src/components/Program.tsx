'use client';

import React from 'react';
import { BeachIcon, DiningIcon, FireIcon, DancingIcon, HikeIcon, TrophyIcon } from './icons';

interface ProgramItem {
    id: string;
    title: string;
    description: string;
    day: string;
    icon: 'beach' | 'dining' | 'fire' | 'dancing' | 'hike' | 'trophy';
}

const defaultProgram: ProgramItem[] = [
    {
        id: '1',
        title: 'Vendredi Soir',
        description: 'Soirée pizza i tutti quanti.',
        day: 'Vendredi',
        icon: 'dining',
    },
    {
        id: '2',
        title: 'Samedi Après-Midi',
        description: 'Olympiades organisée par Kéké et Alex.',
        day: 'Samedi',
        icon: 'trophy',
    },
    {
        id: '3',
        title: 'Samedi Soir',
        description: 'Soirée de fou malade tous ensemble.',
        day: 'Samedi',
        icon: 'dancing',
    },
    {
        id: '4',
        title: 'Dimanche Midi',
        description: 'Petit burger des familles pour éponger.',
        day: 'Dimanche',
        icon: 'dining',
    },
];

const iconMap = {
    beach: BeachIcon,
    dining: DiningIcon,
    fire: FireIcon,
    dancing: DancingIcon,
    hike: HikeIcon,
    trophy: TrophyIcon,
};

interface ProgramProps {
    items?: ProgramItem[];
    title?: string;
    subtitle?: string;
}

export const Program: React.FC<ProgramProps> = ({
    items = defaultProgram,
    title = 'Le Programme',
    subtitle = 'Rejoignez-nous pour un weekend de soleil, mer et célébration.',
}) => {
    return (
        <section id="program" className="program-section" aria-label="Program">
            <div className="container">
                <header className="program-header">
                    <h2 className="title-section">{title}</h2>
                    <p className="text-italic">{subtitle}</p>
                </header>

                <div className="timeline">
                    {items.map((item, index) => {
                        const IconComponent = iconMap[item.icon];
                        return (
                            <article
                                key={item.id}
                                className={`timeline-card animate-slideUp stagger-${index + 1}`}
                            >
                                <div className="timeline-icon">
                                    <IconComponent style={{ width: 24, height: 24 }} />
                                </div>
                                <div className="timeline-content">
                                    <h3 className="timeline-title">{item.title}</h3>
                                    <p className="timeline-description">{item.description}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Program;
