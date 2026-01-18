export type EventCategory = 'WORK' | 'EDUCATION' | 'PERSONAL' | 'FAILURE' | 'TRAVEL' | 'MILESTONE';

export interface LifeEvent {
    id: string;
    date: string; // YYYY-MM or YYYY
    title: string;
    description: string;
    category: EventCategory;
    icon?: string; // Optional custom icon override
}

export interface Person {
    id: string;
    name: string;
    headline: string; // e.g., "Founder of Apple"
    bio: string;
    imageUrl: string;
    events: LifeEvent[];
}
