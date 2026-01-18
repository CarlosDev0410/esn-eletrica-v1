"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Zap, Check, Lightbulb } from "lucide-react";

export function ServiceElectrical() {
    return (
        <section className="py-24 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Content */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-3xl md:text-5xl font-bold text-secondary">Serviços de Elétrica</h2>
                        <Zap className="w-8 h-8 md:w-10 md:h-10 text-secondary" strokeWidth={1} />
                    </div>

                    <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-xl">
                        Trabalhar com eletricidade requer muita atenção, conhecimento e atitudes seguras por parte do profissional para garantir 100% de sucesso em sua construção ou reforma.
                    </p>

                    <div className="space-y-4 mb-10">
                        {[
                            "Instalação e manutenção elétrica completa",
                            "Serviços de emergência 24h",
                            "Instalação de Padrão Light",
                            "Troca de fiação e quadros de distribuição"
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-3"
                            >
                                <Check className="text-primary w-6 h-6 flex-shrink-0" strokeWidth={3} />
                                <span className="text-secondary font-medium text-lg">{item}</span>
                            </motion.div>
                        ))}
                    </div>

                    <Button variant="primary" size="lg" className="w-full md:w-auto font-bold text-lg">
                        Quero agendar esse serviço
                    </Button>

                    {/* Icons Decor */}
                    <div className="mt-12 flex gap-6 opacity-30">
                        <Lightbulb className="w-8 h-8" />
                        <Zap className="w-8 h-8" />
                        <div className="w-8 h-8 border-2 border-black rounded-full flex items-center justify-center">
                            <div className="w-4 h-4 bg-black rounded-full" />
                        </div>
                    </div>
                </div>

                {/* Images Composition */}
                <div className="relative mt-12 lg:mt-0">
                    <div className="relative h-[400px] md:h-[500px] w-full z-10 rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src="/images/service_electrician_fusebox_1768759082629.png"
                            alt="Eletricista Profissional"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    {/* Dark box overlapping */}
                    <motion.div
                        initial={{ x: 100 }}
                        whileInView={{ x: 0 }}
                        viewport={{ once: true }}
                        className="absolute -right-4 -bottom-8 w-2/3 h-1/2 bg-secondary rounded-2xl -z-0 hidden md:block"
                    />
                    {/* Top box overlapping */}
                    <motion.div
                        initial={{ y: -50 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true }}
                        className="absolute -top-8 left-1/4 w-1/3 h-24 bg-secondary rounded-lg -z-0 hidden md:block"
                    />
                </div>

            </div>
        </section>
    );
}
