"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function ServiceAC() {
    return (
        <section id="servicos-ac" className="py-24 bg-secondary text-white relative overflow-hidden">
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10 relative">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Serviços <span className="text-primary font-light">de Climatização</span>
                    </h2>
                    <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                        Somos especialistas em manutenção, reparo e instalação de ar condicionado residencial. Não são apenas as grandes empresas que podem contar com nossos serviços profissionais, sua casa também merece o conforto térmico ideal.
                    </p>
                    <Button variant="primary" size="lg" className="w-full md:w-auto font-bold text-lg">
                        Quero agendar esse serviço
                    </Button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="h-[400px] md:h-[500px] relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/5"
                >
                    <Image
                        src="/images/service_ac_install_1768758996696.png"
                        alt="Instalação de Ar Condicionado"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                </motion.div>

            </div>
        </section>
    );
}
