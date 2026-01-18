"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center bg-secondary overflow-hidden pt-20">
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                        Precisa de um <span className="text-primary">Eletricista Profissional</span> em Santa Cruz da Serra?
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl">
                        Conte com a ESN Elétrica para instalações e reparos rápidos. Segurança e qualidade garantida para sua residência ou comércio.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-secondary group text-lg">
                            Agendar um serviço agora
                        </Button>
                        <Button size="lg" variant="primary" className="text-lg">
                            Solicitar serviço
                        </Button>
                    </div>
                </motion.div>

                {/* Image Content */}
                <div className="relative h-[500px] lg:h-[700px] flex items-end justify-center lg:justify-end">
                    {/* Yellow Card Bg Effect */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="absolute right-0 top-10 w-[300px] h-[400px] md:w-[400px] md:h-[600px] bg-primary rounded-lg -z-0"
                    >
                        <div className="p-8 flex flex-col items-center justify-start h-full pt-20 opacity-20">
                            <Lightbulb className="w-32 h-32 text-black" />
                        </div>
                    </motion.div>

                    {/* Person Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="z-10 relative h-full w-full max-w-[500px]"
                    >
                        <Image
                            src="/images/hero_electrician_professional_1768758982870.png"
                            alt="Eletricista Profissional"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-contain object-bottom drop-shadow-2xl"
                            priority
                        />
                    </motion.div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-black/50 to-transparent pointer-events-none" />
        </section>
    );
}
