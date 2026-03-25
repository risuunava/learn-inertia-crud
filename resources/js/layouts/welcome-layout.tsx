// resources/js/layouts/welcome-layout.tsx
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';

interface WelcomeLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export default function WelcomeLayout({ children, title = 'Welcome' }: WelcomeLayoutProps) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title={title}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 to-white dark:from-[#0a0a0a] dark:to-[#0f0f0f]">
                {/* Navigation */}
                <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-black/80">
                    <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                        <Link href={route('home')} className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
                                <AppLogoIcon className="size-5 fill-current text-white" />
                            </div>
                            <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                Sistem Kasir
                            </span>
                        </Link>
                        <nav className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link
                                        href={route('login')}
                                        className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                                    >
                                        Daftar
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </div>
                </header>

                {children}

                {/* Footer */}
                <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-black">
                    <div className="container mx-auto px-4 py-8">
                        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                            <div className="flex items-center gap-2">
                                <AppLogoIcon className="size-5 fill-current text-slate-600 dark:text-slate-400" />
                                <span className="text-sm text-slate-600 dark:text-slate-400">
                                    Sistem Kasir
                                </span>
                            </div>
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