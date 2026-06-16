"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Link do WhatsApp padronizado com a mensagem de agendamento
    const whatsappLink = "https://wa.me/5581999259765?text=" + encodeURIComponent("Olá, Dra. Thays! Vim pelo site e gostaria de agendar uma consulta.");

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isMenuOpen]);

    // Menu atualizado com os nomes corretos e a seção de localização incluída
    const navLinks = [
        { name: "Início", href: "#inicio" },
        { name: "Como Posso Ajudar", href: "#ajuda" },
        { name: "Modalidades de Atendimento", href: "#atendimentos" },
        { name: "Sobre Mim", href: "#sobre" },
        { name: "Conteúdos no Instagram", href: "#instagram" },
        { name: "Onde nos Encontrar", href: "#localizacao" },
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
    };

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-40 bg-[var(--color-brand-bg)]/80 backdrop-blur-md border-b border-[var(--color-brand-accent)]/10">
                <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between relative">

                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="p-2 -ml-2 text-[var(--color-brand-text)] hover:text-[var(--color-brand-accent)] transition-colors"
                        aria-label="Abrir menu"
                    >
                        <Menu size={32} strokeWidth={1.2} />
                    </button>

                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mt-1">
                        <motion.div
                            initial={{ opacity: 0, y: -15, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 15,
                                delay: 0.1
                            }}
                        >
                            {/* Animação Contínua (Flutuação/Respiração) */}
                            <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                <Link href="#inicio" className="block w-28 md:w-32 h-auto">
                                    <Image
                                        src="/logo.png"
                                        alt="Logo Thays Karolayne"
                                        width={128}
                                        height={128}
                                        className="w-full h-auto object-contain"
                                        priority
                                    />
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>

                    <div className="w-10"></div>
                </div>
            </header>

            <AnimatePresence>
                {isMenuOpen && (
                    <div className="fixed inset-0 z-50 flex">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            onClick={() => setIsMenuOpen(false)}
                            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 200 }}
                            className="relative w-[85%] max-w-sm h-full bg-[var(--color-brand-bg)] shadow-2xl flex flex-col"
                        >
                            <div className="h-24 flex items-center justify-between px-8 border-b border-[var(--color-brand-accent)]/10">
                                <span className="font-serif italic text-[var(--color-brand-accent)] text-xl">Menu</span>
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="p-2 -mr-2 text-[var(--color-brand-text)] hover:text-[var(--color-brand-accent)] transition-transform hover:rotate-90 duration-300"
                                >
                                    <X size={28} strokeWidth={1.2} />
                                </button>
                            </div>

                            <motion.nav
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="flex-1 flex flex-col py-8 px-8 gap-5 overflow-y-auto"
                            >
                                {navLinks.map((link) => (
                                    <motion.div key={link.name} variants={itemVariants}>
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="text-lg md:text-xl text-[var(--color-brand-text)] font-light hover:text-[var(--color-brand-accent)] transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </motion.nav>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="p-8 border-t border-[var(--color-brand-accent)]/10 bg-white/30"
                            >
                                <div className="flex flex-col gap-4 text-sm text-[var(--color-brand-text)]/80">
                                    <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[var(--color-brand-accent)] transition-colors">
                                        <Phone size={18} strokeWidth={1.5} className="shrink-0" />
                                        +55 81 99925-9765
                                    </a>

                                    <a href="https://instagram.com/psi_thayskarolayne" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[var(--color-brand-accent)] transition-colors">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                        </svg>
                                        @psi_thayskarolayne
                                    </a>

                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=Av.+Olegário+Fonseca,+360,+Condado+-+PE"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-start gap-3 hover:text-[var(--color-brand-accent)] transition-colors mt-1"
                                    >
                                        <MapPin size={18} strokeWidth={1.5} className="shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">
                                            Av. Olegário Fonseca, 360<br />
                                            Condado - PE
                                        </span>
                                    </a>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}