"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm border-b border-white/10">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between text-white">
                <Link href="/" className="flex items-center gap-2">
                    {/* <span className="text-primary">ESN</span> Elétrica */}
                    <div className="relative w-48 h-12 md:w-60 md:h-16">
                        <Image
                            src="/images/logo_esn.png"
                            alt="ESN Elétrica"
                            fill
                            className="object-contain brightness-0 invert"
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#sobre" className="hover:text-primary transition-colors">Sobre nós</Link>
                    <Link href="#servicos" className="hover:text-primary transition-colors">Serviços</Link>
                    <Link href="#contato" className="hover:text-primary transition-colors">Contato</Link>
                    <Button variant="primary" className="font-bold">Solicitar serviço</Button>
                </nav>

                {/* Mobile Nav Toggle */}
                <button
                    className="md:hidden p-2 transition-colors hover:text-primary"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="absolute top-20 left-0 right-0 bg-secondary border-b border-white/10 p-4 md:hidden flex flex-col gap-4 shadow-xl overflow-hidden"
                        >
                            <Link href="#sobre" className="hover:text-primary transition-colors p-2 border-b border-white/5" onClick={() => setIsMenuOpen(false)}>Sobre nós</Link>
                            <Link href="#servicos" className="hover:text-primary transition-colors p-2 border-b border-white/5" onClick={() => setIsMenuOpen(false)}>Serviços</Link>
                            <Link href="#contato" className="hover:text-primary transition-colors p-2 border-b border-white/5" onClick={() => setIsMenuOpen(false)}>Contato</Link>
                            <Button variant="primary" className="w-full mt-2">Solicitar serviço</Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
