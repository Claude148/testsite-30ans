'use client';

import React from 'react';
import Image from 'next/image';
import { GamesIcon, WalkIcon, DrinksIcon, FireIcon, MapPinIcon } from './icons';

interface Activity {
    id: string;
    name: string;
    time: string;
    icon: 'games' | 'walk' | 'drinks' | 'fire';
}

interface MenuItem {
    course: 'mise_en_bouche' | 'entree' | 'plat' | 'dessert';
    name: string;
    description: string;
}

const defaultActivities: Activity[] = [
    { id: '1', name: 'Beach Volley et Pétanque', time: 'Samedi 14:00', icon: 'games' },
    { id: '2', name: 'Olympiades', time: 'Samedi 16:00', icon: 'drinks' },
    { id: '3', name: 'Ouverture des hostilités', time: 'Samedi 18:30', icon: 'fire' },
    { id: '4', name: 'Balade à la pointe du siège', time: 'Dimanche 14:30', icon: 'walk' },
];

const defaultMenu: MenuItem[] = [
    {
        course: 'mise_en_bouche',
        name: 'Charcuterie & Bouchées végétales fumées',
        description: 'Sélection artisanale de terrines et rillettes du terroir, accompagnée de légumes grillés au feu de bois.',
    },
    {
        course: 'entree',
        name: 'Duo truite du pays d\'Auge et bar normand fumé',
        description: 'Fumage maison au bois de pommier, crème fraîche d\'Isigny et blinis tièdes.',
    },
    {
        course: 'plat',
        name: 'Effiloché de basse côte de bœuf Normand',
        description: 'Fumé au bois de hêtre, cuisson 12h à basse température. Servi avec pommes de terre fondantes et légumes de saison.',
    },
    {
        course: 'dessert',
        name: 'Le GATO D\'ANNIVERSAIRE avé les bougies',
        description: 'La pièce montée surprise pour célébrer nos 30 ans comme il se doit ! 🎂',
    },
];

const iconMap = {
    games: GamesIcon,
    walk: WalkIcon,
    drinks: DrinksIcon,
    fire: FireIcon,
};

interface ActivitiesProps {
    activities?: Activity[];
    menu?: MenuItem[];
    onLocationClick?: () => void;
}

export const Activities: React.FC<ActivitiesProps> = ({
    activities = defaultActivities,
    menu = defaultMenu,
    onLocationClick,
}) => {
    const scrollToLocation = () => {
        const element = document.getElementById('location');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        onLocationClick?.();
    };

    return (
        <section id="activities" aria-label="Weekend activities and dinner menu">
            {/* Hero Image */}
            <div className="activities-hero">
                <Image
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"
                    alt="Beach waves at sunset"
                    fill
                    style={{ objectFit: 'cover' }}
                />
            </div>

            <div className="activities-section container">
                <h2 className="activities-title">Activités</h2>

                {/* Activities Grid */}
                <div className="activities-grid">
                    {activities.map((activity) => {
                        const IconComponent = iconMap[activity.icon];
                        return (
                            <article key={activity.id} className="activity-card">
                                <IconComponent className="activity-icon" />
                                <h3 className="activity-name">{activity.name}</h3>
                                <p className="activity-time">{activity.time}</p>
                            </article>
                        );
                    })}
                </div>

                {/* Location Map Button */}
                <button className="location-map-btn" onClick={scrollToLocation}>
                    <span>
                        <MapPinIcon style={{ width: 16, height: 16 }} />
                        VOIR LE LIEU
                    </span>
                </button>

                {/* Menu Section */}
                <div className="menu-section">
                    <h2 className="menu-title">Le Dîner</h2>
                    <p className="menu-subtitle">Servi au Coucher du Soleil</p>

                    {menu.map((item, index) => (
                        <React.Fragment key={item.course}>
                            <div className="menu-course">
                                <p className="menu-course-label">
                                    {item.course === 'mise_en_bouche' ? 'Mise en Bouche' :
                                        item.course === 'entree' ? 'Entrée' :
                                            item.course === 'plat' ? 'Plat Principal' : 'Dessert'}
                                </p>
                                <h3 className="menu-course-name">{item.name}</h3>
                                <p className="menu-course-description">{item.description}</p>
                            </div>
                            {index < menu.length - 1 && <div className="menu-divider" />}
                        </React.Fragment>
                    ))}

                    <p className="menu-note">Merci de nous informer de vos restrictions alimentaires.</p>
                </div>
            </div>
        </section>
    );
};

export default Activities;
