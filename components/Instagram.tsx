"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// Ícone customizado do Instagram
const InstagramIcon = ({ size = 24, className = "", strokeWidth = 1.5 }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);

// Array com os links LIMPOS (sem a tag ?igsh=...)
const instagramPosts = [
    { id: 1, image: "/insta-1.jpg", link: "https://www.instagram.com/p/DZGTSuSpNYZ/" },
    { id: 2, image: "/insta-2.jpg", link: "https://www.instagram.com/p/DZaqsRQCRvH/" },
];

export default function Instagram() {
    return (
        <section id="instagram" className="py-24 md:py-32 bg-[var(--color-brand-bg)]/40 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

                {/* CABEÇALHO DA SECÇÃO */}
                <div className="mb-16 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-[var(--color-brand-accent)] font-medium tracking-widest uppercase text-xs mb-4 block">
                            Redes Sociais
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light text-[var(--color-brand-text)] mb-4">
                            Acompanhe no <span className="font-serif italic text-[#9C795E]">Instagram</span>
                        </h2>
                        <p className="text-[var(--color-brand-text)]/70 text-lg font-light max-w-xl mx-auto md:mx-0">
                            Siga <a href="https://instagram.com/psi_thayskarolayne" target="_blank" rel="noreferrer" className="text-[var(--color-brand-accent)] font-medium hover:underline">@psi_thayskarolayne</a> para conteúdos sobre psicologia, neuropsicologia e saúde mental.
                        </p>
                    </motion.div>
                </div>

                {/* GRID PARA OS 2 POSTS */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-center md:justify-start gap-6 lg:gap-10"
                >
                    {instagramPosts.map((post) => (
                        <div
                            key={post.id}
                            className="w-full sm:w-[350px] lg:w-[400px]"
                        >
                            <a
                                href={post.link}
                                target="_blank"
                                rel="noreferrer"
                                className="block relative aspect-square rounded-[2rem] overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:shadow-[var(--color-brand-accent)]/20 bg-white"
                            >
                                <Image
                                    src={post.image}
                                    alt={`Postagem do Instagram da Dra. Thays ${post.id}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 400px"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* OVERLAY DE HOVER */}
                                <div className="absolute inset-0 bg-[#9C795E]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                                    <InstagramIcon size={48} className="text-white" strokeWidth={1.2} />
                                </div>
                            </a>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}