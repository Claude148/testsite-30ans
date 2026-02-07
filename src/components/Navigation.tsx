'use client';

import React, { useState } from 'react';
import { MenuIcon, CloseIcon } from './icons';

const navLinks = [
    { href: '#hero', label: 'Accueil' },
    { href: '#program', label: 'Programme' },
    { href: '#activities', label: 'Activités' },
    { href: '#location', label: 'Lieu & RSVP' },
];

export const Navigation: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToRSVP = () => {
        const modal = document.getElementById('rsvp-trigger');
        if (modal) modal.click();
    };

    return (
        <>
            <nav className="nav-header" aria-label="Main navigation">
                <button
                    className="nav-hamburger"
                    onClick={() => setIsMenuOpen(true)}
                    aria-label="Open menu"
                    aria-expanded={isMenuOpen}
                >
                    <MenuIcon />
                </button>
                <button className="nav-rsvp" onClick={scrollToRSVP}>
                    RSVP
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}
                onClick={() => setIsMenuOpen(false)}
                aria-hidden="true"
            />

            {/* Mobile Menu */}
            <aside
                className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
            >
                <button
                    className="mobile-menu-close"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close menu"
                >
                    <CloseIcon />
                </button>
                <nav className="mobile-menu-links">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="mobile-menu-link"
                            onClick={(e) => handleNavClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Navigation;
