
export default function Footer() {
    return (
        <footer className="mt-4 bg-[#172A3A] text-white">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="border-t border-white/15 pt-8">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

                        {/* Copyright */}
                        <div className="text-center md:text-left text-sm text-gray-300">
                            <p>
                                Copyright © 2026 TheTechGossip |
                                All Rights Reserved.
                            </p>

                            <p className="mt-4">
                                <a
                                    href="https://b2btechbyte.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white underline hover:text-[#42C5C5] transition"
                                >
                                    Our Other Publication
                                </a>
                            </p>
                        </div>

                        {/* Social Media */}

                        {/* Social Media */}
                        <div className="flex justify-center items-center gap-4">

                            {/* Facebook */}
                            <a
                                href="https://www.facebook.com/koiNetMediaITES"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="jsx-5e267a2de91ac4f3 flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-lg bg-[#1769E8]">
                                
                                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
                                    <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.4v2.3H7.3v3.2h2.8V21z" />
                                </svg>
                            </a>

                            {/* Instagram */}
                            <a
                                href="https://www.instagram.com/koinetmedia/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="jsx-5e267a2de91ac4f3 flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-lg bg-gradient-to-br from-[#4F5BD5] via-[#D62976] to-[#FEDA75]"
                            >
                                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="3" width="18" height="18" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                </svg>
                            </a>

                            {/* Twitter */}
                            <a
                                href="https://x.com/MediaKoinet"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Twitter"
                                className="jsx-5e267a2de91ac4f3 flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-lg bg-[#1DA1F2]"
                            >
                                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
                                    <path d="M23 3a10.9 10.9 0 0 1-3.1 1.5 4.5 4.5 0 0 0-7.8 3v1A10.7 10.7 0 0 1 3 4s-4 9 5 13a11.6 11.6 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.1-.8A7.7 7.7 0 0 0 23 3z" />
                                </svg>
                            </a>

                            {/* LinkedIn */}
                            <a
                                href="https://www.linkedin.com/company/koinet-media/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="jsx-5e267a2de91ac4f3 flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-lg bg-[#078B8D]"
                            >
                                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
                                    <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM3.3 9h3.8v12H3.3zM9.5 9h3.6v1.6h.1A4 4 0 0 1 16.8 8c3.8 0 4.5 2.5 4.5 5.8V21h-3.8v-6.4c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.5z" />
                                </svg>
                            </a>

                        </div>


                        {/* Back to Top */}
                        <div className="text-center md:text-right">
                            <a
                                href="#top"
                                className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-[#42C5C5] transition"
                            >
                                Back to Top
                                <span className="text-lg">↑</span>
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
}
