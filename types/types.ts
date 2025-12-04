export interface User {
    id: number;
    name: string;
    email: string;
    role: 'Student' | 'Instructor' | 'Admin';
    createdAt?: string;
    profileImageUrl?: string;
}

export interface Subtopic {
    id: string;
    title: string;
    content: string;
    orderIndex: number;
    estimatedMinutes?: number;
    videoUrl?: string;
}

export interface Topic {
    id: string;
    title: string;
    description: string;
    orderIndex: number;
    subtopics: Subtopic[];
    estimatedHours?: number;
}

export type CourseDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface Course {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    difficulty: CourseDifficulty;
    learningObjectives: string[];
    coverImageUrl?: string;
    authorId: number;
    topics: Topic[];
    tags?: string[];
    duration?: string;
    enrollmentCount?: number;
    rating?: number;
    createdAt?: string;
    updatedAt?: string;
}