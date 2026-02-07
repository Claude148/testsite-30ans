export interface Guest {
    id: string;
    name: string;
    email: string;
    guest_count: number;
    dietary_restrictions: string | null;
    accommodation_needed: boolean;
    rsvp_date: string;
    status: 'attending' | 'declined' | 'pending';
}

export interface Event {
    id: string;
    title: string;
    date_start: string;
    date_end: string;
    location: string;
    capacity: number;
}

export interface ProgramItem {
    id: string;
    title: string;
    description: string;
    day: string;
    time: string;
    icon: 'beach' | 'dining' | 'dancing' | 'fire' | 'hike' | 'trophy';
}

export interface Activity {
    id: string;
    name: string;
    time: string;
    icon: 'games' | 'walk' | 'drinks' | 'fire';
}

export interface MenuItem {
    course: 'entree' | 'plat' | 'dessert';
    name: string;
    description: string;
}

export interface DressCodeItem {
    icon: 'sun' | 'linen' | 'sandals';
    title: string;
    description: string;
}

export interface RSVPFormData {
    name: string;
    email: string;
    guest_count: number;
    dietary_restrictions: string;
    accommodation_needed: boolean;
}
