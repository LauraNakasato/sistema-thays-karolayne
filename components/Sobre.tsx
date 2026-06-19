"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

export default function Sobre() {
    const imageVariants: Variants = {
        hidden: { opacity: 0, x: -40 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    const textVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="sobre" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-white overflow-hidden">

            {/* Mudámos para flex-col normal, assim a ordem no código é a ordem que aparece no ecrã do telemóvel */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-20">

                {/* 1. TÍTULO NO MOBILE (Aparece em cima da foto, mas fica ESCONDIDO no PC) */}
                <motion.div
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:hidden flex flex-col items-start text-left"
                >
                    <span className="text-[var(--color-brand-text)]/50 font-medium tracking-widest uppercase text-xs mb-4">
                        Sobre Mim
                    </span>
                    <div>
                        <h2 className="text-4xl font-light text-[#9C795E] leading-tight tracking-tight mb-2">
                            Dra. Thays Karolayne
                        </h2>
                        <h3 className="text-lg font-light text-[var(--color-brand-text)]/70 tracking-wide">
                            Psicóloga Clínica • CRP 02/32365
                        </h3>
                    </div>
                </motion.div>

                {/* 2. FOTO (Fica no meio no telemóvel, e na Esquerda no PC) */}
                <motion.div
                    variants={imageVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-[40%] flex justify-center"
                >
                    <div className="relative w-full max-w-[300px] md:max-w-full aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-xl shadow-black/5 bg-[var(--color-brand-bg)] border border-[var(--color-brand-accent)]/10">
                        <Image
                            src="/sobre.png"
                            alt="Dra. Thays Karolayne"
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover object-center"
                        />
                    </div>
                </motion.div>

                {/* 3. TEXTO (Parágrafos ficam em baixo da foto no telemóvel. No PC, agrupa o Título + Parágrafos na Direita) */}
                <motion.div
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-[60%] flex flex-col items-start text-left"
                >
                    {/* TÍTULO NO PC (Fica ESCONDIDO no telemóvel, mas visível no PC) */}
                    <div className="hidden md:block mb-8">
                        <span className="text-[var(--color-brand-text)]/50 font-medium tracking-widest uppercase text-xs mb-4 block">
                            Sobre Mim
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light text-[#9C795E] leading-tight tracking-tight mb-2">
                            Dra. Thays Karolayne
                        </h2>
                        <h3 className="text-lg md:text-xl font-light text-[var(--color-brand-text)]/70 tracking-wide">
                            Psicóloga Clínica • CRP 02/32365
                        </h3>
                    </div>

                    {/* PARÁGRAFOS (Visíveis em todos os ecrãs) */}
                    <div className="space-y-6 text-base md:text-lg text-[var(--color-brand-text)]/80 font-light leading-relaxed max-w-2xl">
                        <p>
                            Sou psicóloga dedicada a transformar vidas através de uma escuta ética, acolhedora e fundamentada na ciência. O meu compromisso é proporcionar um espaço de cuidado seguro e confidencial, onde cada paciente seja compreendido na sua individualidade.
                        </p>
                        <p>
                            Com especializações focadas na <strong>Neuropsicologia</strong> e na <strong>Terapia ABA voltada para o Transtorno do Espectro Autista (TEA)</strong>, atuo tanto na avaliação e reabilitação de funções cognitivas quanto no desenvolvimento de habilidades essenciais para a autonomia e qualidade de vida.
                        </p>
                        <p>
                            Acredito que cuidar da mente é o primeiro passo para construir uma trajetória com mais equilíbrio, autoconhecimento e bem-estar. Estou aqui para caminhar ao seu lado nesse processo.
                        </p>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}