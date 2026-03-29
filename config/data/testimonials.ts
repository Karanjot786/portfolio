export interface Testimonial {
    id: string;
    quote: string;
    name: string;
    role: string;
}

export const testimonials: Testimonial[] = [
    {
        id: "1",
        quote: "Karanjot shipped our MVP fast. Clean codebase, easy to extend.",
        name: "Aman Gupta",
        role: "Product Lead, Early-stage SaaS",
    },
    {
        id: "2",
        quote: "Strong ownership from architecture to execution. Communication was clear the entire time.",
        name: "Ritika Sharma",
        role: "Founder, Community Platform",
    },
    {
        id: "3",
        quote: "He improved performance and DX in one sprint. Our team onboarded faster because of the structure he set up.",
        name: "Nikhil Arora",
        role: "Engineering Manager, Open Source Org",
    },
    {
        id: "4",
        quote: "Practical and product-minded. Karanjot turned rough ideas into working features every time.",
        name: "Priya Bansal",
        role: "Design Partner, Indie Studio",
    },
];
