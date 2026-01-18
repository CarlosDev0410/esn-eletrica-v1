"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function ServiceHydraulic() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">

                <div className="bg-secondary rounded-3xl overflow-hidden relative shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* Content */}
                        <div className="p-8 md:p-16 flex flex-col justify-center order-2 lg:order-1 relative z-10">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-4xl font-bold text-white mb-6"
                            >
                                Serviços <span className="text-gray-400">de Hidráulica</span>
                            </motion.h2>

                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Os serviços hidráulicos são essenciais para o funcionamento adequado de qualquer residência. Para garantir que a água e o esgoto fluam de forma correta e não causem danos às instalações, conte conosco.
                            </p>

                            <ul className="space-y-3 mb-10 text-white">
                                {["Hidráulica Residencial/Predial", "Limpeza de caixa d'água", "Desentupimento", "Conserto e manutenção de bombas d'água"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <Check className="text-primary w-5 h-5 flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <Button variant="primary" size="lg" className="w-full md:w-auto font-bold self-start">
                                Quero agendar esse serviço
                            </Button>
                        </div>

                        {/* Image */}
                        <div className="relative h-[400px] lg:h-auto bg-primary lg:bg-transparent order-1 lg:order-2">
                            {/* Yellow background shape only on desktop if needed, but handled by parent bg */}
                            <div className="absolute inset-0 bg-primary lg:w-4/5 lg:ml-auto" />

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="relative h-full w-full"
                            >
                                <Image
                                    src="/images/service_plumber_thumbsup_1768759067959.png"
                                    alt="Serviços de Hidráulica"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover object-top lg:object-center"
                                />
                            </motion.div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
