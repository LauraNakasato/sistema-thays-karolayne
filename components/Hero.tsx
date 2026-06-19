"use client";

import { motion, Variants } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    const mensagem = "Olá, Dra. Thays! Vim pelo site e gostaria de saber mais sobre o agendamento de consultas.";
    const whatsappLink = `https://wa.me/5581999259765?text=${encodeURIComponent(mensagem)}`;

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const photoVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut", delay: 0.2 } },
    };

    return (
        <section id="inicio" className="relative min-h-[calc(100vh-80px)] w-full px-6 md:px-12 lg:px-20 overflow-hidden bg-[var(--color-brand-bg)] flex items-center py-16 md:py-0">

            {/* Elementos decorativos de fundo */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[var(--color-brand-accent)]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-[#E3D5CA]/40 rounded-full blur-3xl pointer-events-none" />

            {/* Container Principal */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10 lg:gap-16"
            >
                {/* Coluna da Esquerda: Textos */}
                <div className="w-full md:w-[50%] lg:w-[55%] flex flex-col items-center md:items-start text-center md:text-left">
                    <motion.div variants={itemVariants} className="mb-6 lg:mb-8">
                        <span className="inline-block border border-[var(--color-brand-accent)]/30 px-4 py-2 rounded-full text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-brand-accent)] bg-white/40 backdrop-blur-sm mt-4 md:mt-0">
                            Psicóloga Clínica • CRP 02/32365
                        </span>
                    </motion.div>

                    {/* Título Principal */}
                    <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-[var(--color-brand-text)] mb-6 leading-[1.15] w-full">
                        Cuidar da mente é <br className="hidden sm:block" />
                        <span className="font-serif italic text-[var(--color-brand-accent)]">transformar vidas.</span>
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-base md:text-lg lg:text-xl text-[var(--color-brand-text)]/80 mb-8 max-w-lg font-light leading-relaxed">
                        Atendimento on-line e presencial para crianças, adolescentes e adultos. Um espaço seguro para você se sentir ouvido(a) e acolhido(a).
                    </motion.p>

                    <motion.div variants={itemVariants}>
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-3 bg-[var(--color-brand-cta)] text-white px-8 py-4 rounded-full text-xs md:text-sm font-medium tracking-[0.15em] uppercase shadow-xl shadow-[var(--color-brand-cta)]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[var(--color-brand-cta)]/30 hover:bg-[var(--color-brand-cta)]/90"
                        >
                            <MessageCircle size={20} strokeWidth={1.5} />
                            Agendar Consulta
                        </a>
                    </motion.div>
                </div>

                {/* Coluna da Direita: Foto da Thays */}
                <motion.div
                    variants={photoVariants}
                    className="w-full md:w-[50%] lg:w-[45%] flex justify-center md:justify-end"
                >
                    {/* Limites de largura ajustados: md:max-w-[360px] lg:max-w-[420px] para evitar o corte no fundo */}
                    <div className="relative w-[280px] sm:w-[320px] md:w-full md:max-w-[360px] lg:max-w-[420px] aspect-[4/5] shadow-2xl shadow-black/5 flex items-center justify-center overflow-hidden
                                    rounded-t-[10rem] rounded-b-[1.5rem] md:rounded-b-[2rem]">

                        <Image
                            src="/perfil-thays.jpg"
                            alt="Foto Profissional da Dra. Thays Karolayne"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-center"
                            priority
                        />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}