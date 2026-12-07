export type Project = {
    id: number;
    image: string;
    title: string;
    description: string;
    technologies: string[];
    github?: string;
    demo?: string;
}