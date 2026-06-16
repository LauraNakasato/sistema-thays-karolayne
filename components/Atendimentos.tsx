"use client";

import { motion, Variants } from "framer-motion";
import { Laptop, MapPin } from "lucide-react";

export default function Atendimentos() {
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
        <section id="atendimentos" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[var(--color-brand-bg)]">
            <div className="max-w-6xl mx-auto">

                {/* Cabeçalho da Seção */}
                <div className="text-center mb-16 md:mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-5xl font-light text-[var(--color-brand-text)]"
                    >
                        Modalidades de <span className="font-serif italic text-[var(--color-brand-accent)]">atendimento</span>
                    </motion.h2>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
                >
                    {/* Card: Atendimento Online */}
                    <motion.div variants={cardVariants} className="bg-white p-10 md:p-14 rounded-[2rem] shadow-sm border border-[var(--color-brand-accent)]/5 flex flex-col items-start group hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-[var(--color-brand-bg)] flex items-center justify-center text-[var(--color-brand-accent)] mb-8">
                            <Laptop size={28} strokeWidth={1.2} />
                        </div>
                        <h3 className="text-2xl font-medium text-[var(--color-brand-text)] mb-4">Atendimento On-line</h3>
                        <p className="text-[var(--color-brand-text)]/70 font-light leading-relaxed mb-10 flex-1">
                            Sessões realizadas por videochamada, garantindo a mesma ética, eficácia e sigilo do formato presencial. Ideal para quem busca flexibilidade de horários, conforto e a facilidade de ser atendido(a) de qualquer lugar.
                        </p>
                        <ul className="flex flex-col gap-4 text-sm text-[var(--color-brand-text)]/80 font-light w-full">
                            <li className="flex items-center gap-3 border-b border-black/5 pb-3">
                                <span className="text-[var(--color-brand-accent)]">•</span> Maior flexibilidade na sua rotina
                            </li>
                            <li className="flex items-center gap-3 border-b border-black/5 pb-3">
                                <span className="text-[var(--color-brand-accent)]">•</span> Conforto do seu próprio ambiente
                            </li>
                            <li className="flex items-center gap-3 border-b border-black/5 pb-3">
                                <span className="text-[var(--color-brand-accent)]">•</span> Sem tempo gasto com deslocamento
                            </li>
                        </ul>
                    </motion.div>

                    {/* Card: Atendimento Presencial */}
                    <motion.div variants={cardVariants} className="bg-white p-10 md:p-14 rounded-[2rem] shadow-sm border border-[var(--color-brand-accent)]/5 flex flex-col items-start group hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-[var(--color-brand-bg)] flex items-center justify-center text-[var(--color-brand-accent)] mb-8">
                            <MapPin size={28} strokeWidth={1.2} />
                        </div>
                        <h3 className="text-2xl font-medium text-[var(--color-brand-text)] mb-4">Atendimento Presencial</h3>
                        <p className="text-[var(--color-brand-text)]/70 font-light leading-relaxed mb-10 flex-1">
                            Um espaço físico cuidadosamente preparado para oferecer o máximo de acolhimento e privacidade. Um ambiente tranquilo e confortável, pensado para que você se sinta à vontade durante todo o processo terapêutico.
                        </p>
                        <ul className="flex flex-col gap-4 text-sm text-[var(--color-brand-text)]/80 font-light w-full">
                            <li className="flex items-center gap-3 border-b border-black/5 pb-3">
                                <span className="text-[var(--color-brand-accent)]">•</span> Ambiente seguro e acolhedor
                            </li>
                            <li className="flex items-center gap-3 border-b border-black/5 pb-3">
                                <span className="text-[var(--color-brand-accent)]">•</span> Privacidade total durante a sessão
                            </li>
                            <li className="flex items-center gap-3 border-b border-black/5 pb-3">
                                <span className="text-[var(--color-brand-accent)]">•</span> Imersão completa no processo terapêutico
                            </li>
                        </ul>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}