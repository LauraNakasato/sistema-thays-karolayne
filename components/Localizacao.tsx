"use client";

import { motion, Variants } from "framer-motion";
import { MapPin } from "lucide-react";

export default function Localizacao() {
    const textVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const mapVariants: Variants = {
        hidden: { opacity: 0, x: 40 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.2 } },
    };

    // URL formatada para o Google Maps (Iframe)
    const embedMapsUrl = "https://maps.google.com/maps?q=Av.+Oleg%C3%A1rio+Fonseca,+360,+Condado+-+PE&output=embed";

    return (
        <section id="localizacao" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-white overflow-hidden border-t border-[var(--color-brand-accent)]/10">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                {/* Coluna da Esquerda: Textos e Endereço */}
                <motion.div
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full lg:w-[40%] flex flex-col items-start text-left"
                >
                    <span className="text-[var(--color-brand-accent)] font-medium tracking-widest uppercase text-xs mb-4">
                        Localização
                    </span>

                    <h2 className="text-4xl md:text-5xl font-light text-[var(--color-brand-text)] mb-6 leading-tight tracking-tight">
                        Onde nos <span className="font-serif italic text-[#9C795E]">encontrar</span>
                    </h2>

                    <p className="text-base md:text-lg text-[var(--color-brand-text)]/80 font-light leading-relaxed mb-10">
                        O consultório foi pensado detalhadamente para ser um ambiente seguro e acolhedor, garantindo total conforto e privacidade durante os seus atendimentos presenciais.
                    </p>

                    <div className="flex items-start gap-5 bg-[var(--color-brand-bg)]/50 p-6 rounded-3xl border border-[var(--color-brand-accent)]/10 w-full">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[var(--color-brand-accent)] shrink-0 shadow-sm">
                            <MapPin size={24} strokeWidth={1.2} />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-[#9C795E] mb-2">Endereço</h3>
                            <p className="text-[var(--color-brand-text)]/80 font-light leading-relaxed">
                                Av. Olegário Fonseca, 360<br />
                                Condado - PE
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Coluna da Direita: Mapa Interativo */}
                <motion.div
                    variants={mapVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full lg:w-[60%] flex justify-center lg:justify-end"
                >
                    <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/5 border border-[var(--color-brand-accent)]/10 bg-[var(--color-brand-bg)]">
                        <iframe
                            src={embedMapsUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 w-full h-full"
                        ></iframe>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}