"use client";

import { motion, Variants } from "framer-motion";
import { HeartHandshake, Brain, Puzzle } from "lucide-react";

export default function Services() {
    const services = [
        {
            icon: <HeartHandshake size={32} strokeWidth={1.2} />,
            title: "Psicologia Clínica",
            description: "Atendimento on-line e presencial para crianças, adolescentes e adultos, proporcionando um espaço seguro de escuta e acolhimento.",
        },
        {
            icon: <Brain size={32} strokeWidth={1.2} />,
            title: "Neuropsicologia",
            description: "Cuidado especializado para avaliar e estimular habilidades cognitivas, como memória, atenção e raciocínio, contribuindo para o bem-estar e a qualidade de vida.",
        },
        {
            icon: <Puzzle size={32} strokeWidth={1.2} />,
            title: "Terapia ABA no TEA",
            description: "Acompanhamento focado em desenvolver a comunicação, habilidades sociais e a autonomia de pessoas no espectro autista.",
        },
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="ajuda" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16 md:mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-5xl font-light text-[var(--color-brand-text)]"
                    >
                        Meus pilares de <span className="font-serif italic text-[var(--color-brand-accent)]">atuação</span>
                    </motion.h2>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className="bg-[var(--color-brand-bg)]/30 border border-[var(--color-brand-accent)]/10 p-10 lg:p-12 rounded-3xl hover:bg-[var(--color-brand-bg)]/60 transition-colors duration-300 flex flex-col items-center text-center group"
                        >
                            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[var(--color-brand-accent)] mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-medium text-[var(--color-brand-text)] mb-4">{service.title}</h3>
                            <p className="text-[var(--color-brand-text)]/70 font-light leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}