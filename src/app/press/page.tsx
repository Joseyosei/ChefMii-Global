'use client'

import Link from 'next/link'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import {
    Newspaper, Download, Mail, ExternalLink, Sparkles,
    Calendar, ArrowRight, Award, Globe, CheckCircle2
} from 'lucide-react'

const BRAND_ASSETS = [
    { title: 'ChefMii Global logo (SVG)', desc: 'The vector logo used on this website.' },
]

export default function PressPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-stone-50 dark:bg-stone-950 pt-28 sm:pt-32 pb-20 text-foreground">
                {/* Hero */}
                <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-16 sm:mb-20">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta/10 text-terracotta text-xs font-bold mb-6">
                        <Newspaper className="w-3.5 h-3.5" />
                        Press & Media Hub
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
                        ChefMii Global Media Resources
                    </h1>
                    <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
                        Find the ChefMii Global logo and company information for editorial enquiries.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href="mailto:press@chefmii.com"
                            className="px-8 py-3.5 rounded-2xl gradient-brand text-white font-bold text-sm shadow-xl hover:opacity-90 transition-all flex items-center gap-2"
                        >
                            <Mail className="w-4 h-4" />
                            Press enquiries
                        </a>
                        <a
                            href="#media-kit"
                            className="px-8 py-3.5 rounded-2xl border border-border bg-card hover:bg-muted font-bold text-sm text-foreground transition-all flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            View brand asset
                        </a>
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-24">
                    <div className="p-8 rounded-3xl bg-white dark:bg-stone-900 border border-border space-y-3">
                        <h2 className="text-2xl font-serif font-bold text-foreground">Company information</h2>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            ChefMii Global is developing a private dining discovery and booking concept. This website includes sample content and prototype features.
                            Published third-party coverage and company announcements will be added here when they can be verified.
                        </p>
                        <Link href="/about" className="text-sm text-terracotta font-bold hover:underline">About ChefMii Global</Link>
                    </div>
                </section>

                {/* Media Kit Download */}
                <section id="media-kit" className="max-w-5xl mx-auto px-4 sm:px-6 mb-20 scroll-mt-28">
                    <div className="p-8 sm:p-12 rounded-3xl bg-stone-900 text-white border border-stone-800 shadow-2xl">
                        <div className="max-w-2xl mb-8">
                            <span className="text-xs font-bold uppercase tracking-wider text-terracotta">Brand Assets & Media Kit</span>
                            <h2 className="text-2xl sm:text-3xl font-serif font-bold mt-1 mb-3">Official Media Resources</h2>
                            <p className="text-sm text-stone-300">
                                The website logo is available below. Contact us for other materials or permission enquiries.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {BRAND_ASSETS.map((asset, i) => (
                                <div
                                    key={i}
                                    className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700/80 flex items-center justify-between gap-4"
                                >
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold text-sm text-white">{asset.title}</p>
                                        </div>
                                        <p className="text-xs text-stone-400">{asset.desc}</p>
                                    </div>
                                    <a
                                        href="/icon.svg"
                                        download="chefmii_logo.svg"
                                        className="px-4 py-2.5 rounded-xl bg-white text-black font-bold text-xs hover:bg-stone-200 transition-all flex items-center gap-1.5 shrink-0"
                                    >
                                        <Download className="w-3.5 h-3.5" />
                                        Download
                                    </a>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-400">
                            <p>For press enquiries, email <a href="mailto:press@chefmii.com" className="text-terracotta underline font-bold">press@chefmii.com</a>.</p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
