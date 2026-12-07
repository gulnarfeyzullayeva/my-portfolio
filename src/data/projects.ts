import type { Project } from "../type/Project";

export const projects: Project[] = [
    {
        id: 1,
        image: "/public/dark-light-mode.png",
        title: "Dark & Light Mode",
        description: "A simple theme switcher that allows users to toggle between dark and light modes. The selected theme is saved in localStorage and remains active after refreshing the page.",
        technologies: ["React", "JavaScript", "CSS"],
        github: "https://github.com/gulnarfeyzullayeva/dark-light-mode",
        demo: "https://dark-light-modee.netlify.app",
    },
    {
        id: 2,
        image: "/public/smart-gadget.png",
        title: "Smart Gadget Shopping Cart",
        description: "An interactive shopping cart application with product listings, stock availability, add-to-cart functionality, quantity management, and automatic price calculation.",
        technologies: ["JavaScript", "HTML", "CSS"],
        github: "https://github.com/gulnarfeyzullayeva/smart-gadget",
        demo: "https://smart-gadget-task.netlify.app",
    },
    {
        id: 3,
        image: "/public/techstore.png",
        title: "TechStore",
        description: "A modern technology store website built with Next.js, featuring product listings, about and contact pages, and responsive design.",
        technologies: ["Next.js", "React", "TypeScript", "CSS"],
        github: "https://github.com/gulnarfeyzullayeva/techstore",
        demo: "https://techstore-nextjs.netlify.app",
    },
    {
        id: 4,
        image: "/public/color-palette.png",
        title: "Color Palette",
        description: "An interactive color palette that allows users to choose from different colors and instantly change the page background. The selected color and its HEX code are displayed on the screen.",
        technologies: ["React", "JavaScript", "CSS"],
        github: "https://github.com/gulnarfeyzullayeva/color-btns",
        demo: "https://colorss-palette.netlify.app"
    },
]