import Link from "next/link";
import Image from "next/image";
import { Youtube, Facebook, Instagram, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-secondary text-gray-300 pt-16 pb-8 border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        {/* <h3 className="text-2xl font-bold text-white mb-4">ESN Elétrica</h3> */}
                        <div className="relative w-64 h-24 mb-6">
                            <Image
                                src="/images/logo_esn.png"
                                alt="ESN Elétrica"
                                fill
                                className="object-contain brightness-0 invert opacity-90"
                            />
                        </div>
                        <p className="mb-6 text-sm">
                            Precisando fazer algum reparo na sua casa ou estabelecimento? Conte com a nossa equipe especializada em serviços elétricos.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="bg-red-600 p-2 rounded-lg hover:opacity-80 transition-opacity text-white" aria-label="Youtube"><Youtube size={20} /></Link>
                            <Link href="#" className="bg-blue-600 p-2 rounded-lg hover:opacity-80 transition-opacity text-white" aria-label="Facebook"><Facebook size={20} /></Link>
                            <Link href="#" className="bg-pink-600 p-2 rounded-lg hover:opacity-80 transition-opacity text-white" aria-label="Instagram"><Instagram size={20} /></Link>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-lg">Links Úteis</h4>
                        <div className="flex flex-col gap-2">
                            <Link href="/politica-privacidade" className="hover:text-primary transition-colors text-sm">Política de privacidade</Link>
                            <Link href="/termos" className="hover:text-primary transition-colors text-sm">Termos de uso</Link>
                            <span className="text-sm mt-4 italic">&quot;Efésios 3:20&quot;</span>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-lg">Contato</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-primary" />
                                <span>(21) 99195-8742</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-primary mt-1" />
                                <span>Santa Cruz da Serra,<br />Duque de Caxias - RJ</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
                    <p>Copyright 2026 © ESN Elétrica. Todos os direitos reservados.</p>
                    <p>Criado por Antigravity</p>
                </div>
            </div>

            {/* Floating WhatsApp Button */}
            <a
                href="https://whats.link/esneletrica"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition-all hover:scale-110 animate-bounce"
                aria-label="Fale conosco no WhatsApp"
            >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            </a>
        </footer>
    );
}
