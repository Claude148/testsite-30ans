'use client';

import React, { useState, useEffect, useRef } from 'react';
import { CheckCircleIcon, CalendarIcon } from './icons';
import type { RSVPFormData } from '@/lib/types';

interface RSVPModalProps {
    isOpen: boolean;
    onClose: () => void;
    eventTitle?: string;
    eventDate?: string;
}

export const RSVPModal: React.FC<RSVPModalProps> = ({
    isOpen,
    onClose,
    eventTitle = 'Nos 30 ans',
    eventDate = '12-14 Juillet 2024',
}) => {
    const [formData, setFormData] = useState<RSVPFormData>({
        name: '',
        email: '',
        guest_count: 1,
        dietary_restrictions: '',
        accommodation_needed: false,
    });
    const [errors, setErrors] = useState<Partial<Record<keyof RSVPFormData, string>>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);

    // Focus trap
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            modalRef.current?.focus();
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Close on escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const validateForm = (): boolean => {
        const newErrors: Partial<Record<keyof RSVPFormData, string>> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Le nom est requis';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'L\'email est requis';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Veuillez entrer un email valide';
        }

        if (formData.guest_count < 1 || formData.guest_count > 5) {
            newErrors.guest_count = 'Le nombre d\'invités doit être entre 1 et 5';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/rsvp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSuccess(true);
            } else {
                const data = await response.json();
                setErrors({ email: data.error || 'Une erreur est survenue. Veuillez réessayer.' });
            }
        } catch {
            setErrors({ email: 'Erreur réseau. Veuillez réessayer.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'number' ? parseInt(value, 10) : value,
        }));
        // Clear error on change
        if (errors[name as keyof RSVPFormData]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleToggle = () => {
        setFormData((prev) => ({
            ...prev,
            accommodation_needed: !prev.accommodation_needed,
        }));
    };

    const generateCalendarLink = () => {
        const start = '20240712';
        const end = '20240714';
        const title = encodeURIComponent(eventTitle);
        const location = encodeURIComponent('Cap Ferret, France');
        return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&location=${location}`;
    };

    const handleClose = () => {
        setFormData({
            name: '',
            email: '',
            guest_count: 1,
            dietary_restrictions: '',
            accommodation_needed: false,
        });
        setErrors({});
        setIsSuccess(false);
        onClose();
    };

    return (
        <div
            className={`modal-overlay ${isOpen ? 'open' : ''}`}
            onClick={(e) => e.target === e.currentTarget && handleClose()}
            aria-hidden={!isOpen}
        >
            <div
                ref={modalRef}
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                tabIndex={-1}
            >
                <div className="modal-handle" />

                {isSuccess ? (
                    <div className="success-state">
                        <CheckCircleIcon className="success-icon" />
                        <h2 className="success-title">C&apos;est noté !</h2>
                        <p className="success-message">
                            On a hâte de fêter ça avec toi. Un email de confirmation arrive bientôt !
                        </p>
                        <a
                            href={generateCalendarLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            <CalendarIcon style={{ width: 18, height: 18 }} />
                            Ajouter au calendrier
                        </a>
                        <button
                            className="btn btn-secondary"
                            onClick={handleClose}
                            style={{ marginTop: '12px' }}
                        >
                            Fermer
                        </button>
                    </div>
                ) : (
                    <>
                        <h2 id="modal-title" className="modal-title">
                            RSVP
                        </h2>
                        <p className="modal-subtitle">
                            {eventTitle} • {eventDate}
                        </p>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name" className="form-label">
                                    Votre Nom *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className={`form-input ${errors.name ? 'error' : ''}`}
                                    placeholder="Entrez votre nom"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                                {errors.name && <p className="form-error">{errors.name}</p>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="email" className="form-label">
                                    Adresse Email *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className={`form-input ${errors.email ? 'error' : ''}`}
                                    placeholder="votre@email.com"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                                {errors.email && <p className="form-error">{errors.email}</p>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="guest_count" className="form-label">
                                    Nombre d&apos;Invités
                                </label>
                                <select
                                    id="guest_count"
                                    name="guest_count"
                                    className="form-input form-select"
                                    value={formData.guest_count}
                                    onChange={handleInputChange}
                                >
                                    {[1, 2, 3, 4, 5].map((num) => (
                                        <option key={num} value={num}>
                                            {num} {num === 1 ? 'invité' : 'invités'}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="dietary_restrictions" className="form-label">
                                    Restrictions Alimentaires
                                </label>
                                <textarea
                                    id="dietary_restrictions"
                                    name="dietary_restrictions"
                                    className="form-input form-textarea"
                                    placeholder="Des allergies ou régimes particuliers ?"
                                    value={formData.dietary_restrictions}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="form-toggle">
                                <label htmlFor="accommodation" className="form-label" style={{ marginBottom: 0 }}>
                                    Besoin d&apos;aide pour l&apos;hébergement ?
                                </label>
                                <button
                                    type="button"
                                    id="accommodation"
                                    className={`toggle-switch ${formData.accommodation_needed ? 'active' : ''}`}
                                    onClick={handleToggle}
                                    role="switch"
                                    aria-checked={formData.accommodation_needed}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary form-submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Envoi en cours...' : 'Confirmer ma présence'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default RSVPModal;
