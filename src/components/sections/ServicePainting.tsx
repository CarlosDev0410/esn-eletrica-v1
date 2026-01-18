"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function ServicePainting() {
    return (
        <section className="py-24 bg-gray-100">
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="h-[500px] relative ml-8"
                >
                    {/* Decorative Backdrops */}
                    <div className="absolute top-8 -left-8 w-2/3 h-full bg-secondary rounded-2xl -z-0" />
                    <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl z-10 w-5/6 h-5/6 bg-white">
                        <Image
                            src="/images/service_painter_professional_1768759010557.png"
                            alt="Serviços de Pintura"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
                        Serviços de Pintura <span className="font-light">sem Estresse</span>
                    </h2>
                    <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                        Levamos uma equipe de qualidade e confiança com equipamento adequado para resolver a sua necessidade de renovação e acabamento.
                    </p>

                    <ul className="space-y-4 mb-10">
                        {["Pintura residencial completa", "Pintura industrial (peças, tubulações)", "Pintura de fachada", "Tratamento de infiltrações"].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 font-medium text-secondary">
                                <Check className="text-primary w-6 h-6" strokeWidth={3} />
                                {item}
                            </li>
                        ))}
                    </ul>

                    <Button variant="primary" size="lg" className="w-full md:w-auto font-bold text-lg shadow-lg shadow-primary/20">
                        Quero agendar esse serviço
                    </Button>
                </motion.div>

            </div>
        </section>
    );
}
