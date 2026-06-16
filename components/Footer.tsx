"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, CalendarCheck, ArrowUp } from "lucide-react";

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

export default function Footer() {
    const whatsappLink = "https://wa.me/5581999259765?text=" + encodeURIComponent("Olá, Dra. Thays! Vim pelo site e gostaria de agendar uma consulta.");

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-[var(--color-brand-bg)] pt-20 pb-8 px-6 md:px-12 lg:px-20 border-t border-[var(--color-brand-accent)]/10">
            <div className="max-w-7xl mx-auto">

                {/* Grid Principal do Rodapé */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* Coluna 1: Marca, Bio e CTA */}
                    <div className="md:col-span-5 flex flex-col items-start">
                        <span className="text-xs font-bold tracking-widest text-[#9C795E] uppercase mb-6 block">
                            CRP 02/32365
                        </span>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 relative shrink-0">
                                <Image
                                    src="/logo.png"
                                    alt="Logo TK"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="flex flex-col justify-center">
                                {/* Nome com tipografia leve e na cor do logo */}
                                <h3 className="font-light text-2xl text-[#9C795E] leading-none mb-1">
                                    Dra. Thays Karolayne
                                </h3>
                                <span className="text-xs font-light text-[var(--color-brand-text)]/60 tracking-widest uppercase">
                                    Psicologia Clínica
                                </span>
                            </div>
                        </div>

                        <p className="text-[var(--color-brand-text)]/70 font-light leading-relaxed mb-8 max-w-sm">
                            Um espaço de acolhimento, ética e ciência dedicado a transformar trajetórias e promover saúde mental de forma integral.
                        </p>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-[#9C795E] text-white px-8 py-3.5 rounded-full text-xs font-medium tracking-[0.15em] uppercase transition-all hover:bg-[var(--color-brand-text)] shadow-lg shadow-[#9C795E]/20"
                        >
                            Agendar Consulta
                            <CalendarCheck size={18} strokeWidth={1.5} className="ml-1" />
                        </a>
                    </div>

                    {/* Coluna 2: Navegação */}
                    <div className="md:col-span-4 lg:col-span-3 lg:col-start-7 flex flex-col">
                        <h4 className="text-xs font-bold tracking-widest text-[#9C795E] uppercase mb-8">
                            Navegação
                        </h4>
                        <ul className="flex flex-col gap-4 text-[var(--color-brand-text)]/80 font-light">
                            <li><Link href="#inicio" className="hover:text-[var(--color-brand-accent)] transition-colors">Início</Link></li>
                            <li><Link href="#ajuda" className="hover:text-[var(--color-brand-accent)] transition-colors">Como Posso Ajudar</Link></li>
                            <li><Link href="#atendimentos" className="hover:text-[var(--color-brand-accent)] transition-colors">Modalidades de Atendimento</Link></li>
                            <li><Link href="#sobre" className="hover:text-[var(--color-brand-accent)] transition-colors">Sobre Mim</Link></li>
                            <li><Link href="#instagram" className="hover:text-[var(--color-brand-accent)] transition-colors">Conteúdos no Instagram</Link></li>
                            <li><Link href="#localizacao" className="hover:text-[var(--color-brand-accent)] transition-colors">Onde nos Encontrar</Link></li>
                        </ul>
                    </div>

                    {/* Coluna 3: Contato */}
                    <div className="md:col-span-3 lg:col-span-3 flex flex-col">
                        <h4 className="text-xs font-bold tracking-widest text-[#9C795E] uppercase mb-8">
                            Contato
                        </h4>
                        <ul className="flex flex-col gap-5 text-[var(--color-brand-text)]/80 font-light">
                            <li>
                                <a href="mailto:contato@thayskarolayne.com.br" className="flex items-center gap-3 hover:text-[var(--color-brand-accent)] transition-colors">
                                    <Mail size={18} strokeWidth={1.5} className="text-[#9C795E]" />
                                    contato@thayskarolayne.com.br
                                </a>
                            </li>
                            <li>
                                <a href="https://instagram.com/psi_thayskarolayne" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[var(--color-brand-accent)] transition-colors">
                                    <InstagramIcon size={18} strokeWidth={1.5} className="text-[#9C795E]" />
                                    @psi_thayskarolayne
                                </a>
                            </li>
                            <li>
                                <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[var(--color-brand-accent)] transition-colors">
                                    <MessageCircle size={18} strokeWidth={1.5} className="text-[#9C795E]" />
                                    WhatsApp
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Seta para Voltar ao Topo */}
                <div className="flex justify-center mb-10">
                    <button
                        onClick={scrollToTop}
                        className="text-[#9C795E] hover:text-[var(--color-brand-text)] transition-colors p-2"
                        aria-label="Voltar ao topo"
                    >
                        <ArrowUp size={24} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Copyright e Linha Divisória */}
                <div className="border-t border-black/5 pt-8 text-center flex flex-col md:flex-row items-center justify-center gap-2 text-xs text-[var(--color-brand-text)]/50 font-light">
                    <p>© 2026 Thays Karolayne. Todos os direitos reservados.</p>
                </div>

            </div>
        </footer>
    );
}