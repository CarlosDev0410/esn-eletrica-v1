"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function About() {
    return (
        <section id="sobre" className="py-24 bg-gray-50">
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <div className="order-2 lg:order-1 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="absolute -top-6 left-0 bg-secondary text-white px-6 py-2 rounded-full font-bold shadow-lg"
                    >
                        Sobre nós
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="border border-gray-200 bg-white p-8 md:p-12 rounded-2xl shadow-sm mt-6"
                    >
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                            Nossa empresa oferece serviços de instalação e manutenção realizados por uma equipe técnica altamente qualificada.
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed font-medium">
                            Profissionalismo, responsabilidade e compromisso com um excelente atendimento são os valores fundamentais que norteiam nosso trabalho na ESN Elétrica.
                        </p>
                    </motion.div>
                </div>

                {/* Image */}
                <div className="order-1 lg:order-2 h-[400px] relative rounded-2xl overflow-hidden shadow-xl">
                    <Image
                        src="/images/about_team_professional_1768759052937.png"
                        alt="Equipe ESN Elétrica"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>

            </div>
        </section>
    );
}
