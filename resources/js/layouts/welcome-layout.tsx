// resources/js/layouts/welcome-layout.tsx
import AppLogoIcon from '@/components/app-logo-icon';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Briefcase, Folder, Gamepad2, Home, Info, Mail, Menu, Sparkles, User, X } from 'lucide-react';
import { useState } from 'react';

interface WelcomeLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export default function WelcomeLayout({ children, title = 'Welcome' }: WelcomeLayoutProps) {
    const { auth } = usePage<SharedData>().props;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: route('home'), icon: Home },
        { name: 'Profile', href: auth.user ? route('dashboard') : route('login'), icon: User },
    ];

    const footerLinks = [
        { name: 'Work', href: '#', icon: Briefcase },
        { name: 'About', href: '#', icon: Info },
        { name: 'Playground', href: '#', icon: Gamepad2 },
        { name: 'Resource', href: '#', icon: Folder },
    ];

    return (
        <>
            <Head title={title}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-[#0a0a0a] dark:via-[#0f0f0f] dark:to-[#0a0a0a]">
                {/* Navigation - Glassmorphism Bubble Style */}
                <header className="sticky top-4 z-50 w-full px-4 md:px-6">
                    <div className="container mx-auto">
                        <div className="mx-auto max-w-5xl">
                            <div className="relative">
                                {/* Background blur effect */}
                                <div className="absolute inset-0 rounded-full bg-white/80 shadow-lg shadow-black/5 backdrop-blur-md dark:bg-black/50 dark:shadow-white/5" />
                                <div className="absolute inset-0 rounded-full border border-white/20 dark:border-white/10" />

                                {/* Navigation content */}
                                <div className="relative flex h-14 items-center justify-between px-4 md:px-6">
                                    {/* Logo */}
                                    <Link href={route('home')} className="group flex items-center gap-2">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg transition-all group-hover:scale-105">
                                            <AppLogoIcon className="size-5 fill-current text-white" />
                                        </div>
                                        <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">Sistem Kasir</span>
                                    </Link>

                                    {/* Desktop Navigation Links - Bubble Style */}
                                    <nav className="hidden items-center gap-1 md:flex">
                                        {navLinks.map((link) => (
                                            <Link
                                                key={link.name}
                                                href={link.href}
                                                className="group relative px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                            >
                                                <span className="relative z-10 flex items-center gap-2">
                                                    <link.icon className="h-4 w-4" />
                                                    {link.name}
                                                </span>
                                                <div className="absolute inset-0 rounded-full bg-slate-100 opacity-0 transition-opacity group-hover:opacity-100 dark:bg-slate-800" />
                                            </Link>
                                        ))}

                                        {/* Auth Buttons */}
                                        {!auth.user ? (
                                            <div className="ml-2 flex items-center gap-2">
                                                <Link
                                                    href={route('login')}
                                                    className="relative overflow-hidden rounded-full bg-slate-100/70 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-all duration-300 ease-in-out before:absolute before:inset-0 before:bg-blue-400/10 before:opacity-0 before:transition-opacity before:duration-300 hover:bg-blue-500/10 hover:text-blue-600 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:before:opacity-100 dark:bg-slate-800/70 dark:text-slate-400 dark:hover:text-blue-400"
                                                >
                                                    Masuk
                                                </Link>
                                                <Link
                                                    href={route('register')}
                                                    className="relative overflow-hidden rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 ease-in-out before:absolute before:inset-0 before:bg-blue-400/20 before:opacity-0 before:transition-opacity before:duration-300 hover:from-blue-500 hover:to-cyan-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.7)] hover:before:opacity-100"
                                                >
                                                    Daftar
                                                </Link>
                                            </div>
                                        ) : (
                                            <Link
                                                href={route('dashboard')}
                                                className="relative ml-2 overflow-hidden rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 ease-in-out before:absolute before:inset-0 before:bg-blue-400/20 before:opacity-0 before:transition-opacity before:duration-300 hover:from-blue-500 hover:to-cyan-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.7)] hover:before:opacity-100"
                                            >
                                                Dashboard
                                            </Link>
                                        )}
                                    </nav>

                                    {/* Mobile Menu Button */}
                                    <button
                                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                        className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 transition-all hover:bg-slate-200 md:hidden dark:bg-slate-800 dark:hover:bg-slate-700"
                                    >
                                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
                        <div
                            className="absolute top-20 right-4 left-4 rounded-2xl bg-white/95 shadow-xl backdrop-blur-md dark:bg-black/95"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="space-y-2 p-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-700 transition-all hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <link.icon className="h-5 w-5" />
                                        <span className="font-medium">{link.name}</span>
                                    </Link>
                                ))}
                                <div className="my-2 border-t border-slate-200 dark:border-slate-700" />
                                {!auth.user ? (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-700 transition-all hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <User className="h-5 w-5" />
                                            <span className="font-medium">Masuk</span>
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3 text-white transition-all hover:shadow-lg"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <Sparkles className="h-5 w-5" />
                                            <span className="font-medium">Daftar Sekarang</span>
                                        </Link>
                                    </>
                                ) : (
                                    <Link
                                        href={route('dashboard')}
                                        className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3 text-white transition-all hover:shadow-lg"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <Home className="h-5 w-5" />
                                        <span className="font-medium">Dashboard</span>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Content */}
                {children}

                {/* Footer - Glassmorphism Style */}
                <footer className="mt-auto border-t border-slate-200 bg-white/50 backdrop-blur-sm dark:border-slate-800 dark:bg-black/30">
                    <div className="container mx-auto px-4 py-12">
                        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                            {/* Logo & Description */}
                            <div className="text-center md:text-left">
                                <div className="flex items-center justify-center gap-2 md:justify-start">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
                                        <AppLogoIcon className="size-5 fill-current text-white" />
                                    </div>
                                    <span className="text-lg font-semibold text-slate-900 dark:text-white">Sistem Kasir</span>
                                </div>
                                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Solusi kasir modern untuk bisnis Anda</p>
                            </div>

                            {/* Footer Links - Bubble Style */}
                            <div className="flex flex-wrap items-center justify-center gap-4">
                                {footerLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="group relative px-3 py-1.5 text-sm text-slate-600 transition-all hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                    >
                                        <span className="relative z-10 flex items-center gap-2">
                                            <link.icon className="h-3.5 w-3.5" />
                                            {link.name}
                                        </span>
                                        <div className="absolute inset-0 rounded-full bg-slate-100 opacity-0 transition-opacity group-hover:opacity-100 dark:bg-slate-800" />
                                    </Link>
                                ))}
                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                <Mail className="h-4 w-4" />
                                <span>ihyaet@gmail.com</span>
                            </div>
                        </div>

                        {/* Copyright */}
                        <div className="mt-8 border-t border-slate-200 pt-8 text-center dark:border-slate-800">
                            <p className="text-sm text-slate-500 dark:text-slate-500">
                                © {new Date().getFullYear()} Sistem Kasir. All rights reserved.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
