import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Package, ShoppingCart, Users, TrendingUp, ArrowRight, LogIn, UserPlus } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const features = [
        {
            icon: Package,
            title: 'Kelola Barang',
            description: 'Tambah, edit, dan hapus data barang dengan mudah.',
            color: 'text-blue-500',
            bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        },
        {
            icon: ShoppingCart,
            title: 'Proses Transaksi',
            description: 'Lakukan penjualan dan cetak struk dengan cepat.',
            color: 'text-green-500',
            bgColor: 'bg-green-50 dark:bg-green-950/30',
        },
        {
            icon: Users,
            title: 'Manajemen Pelanggan',
            description: 'Catat data pelanggan dan riwayat pembelian.',
            color: 'text-purple-500',
            bgColor: 'bg-purple-50 dark:bg-purple-950/30',
        },
        {
            icon: TrendingUp,
            title: 'Laporan & Analisis',
            description: 'Pantau penjualan dan kinerja bisnis Anda.',
            color: 'text-orange-500',
            bgColor: 'bg-orange-50 dark:bg-orange-950/30',
        },
    ];

    return (
        <>
            <Head title="Sistem Kasir">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 to-white dark:from-[#0a0a0a] dark:to-[#0f0f0f]">
                {/* Navigation */}
                <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-black/80">
                    <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
                                <span className="text-sm font-bold text-white">K</span>
                            </div>
                            <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                Sistem Kasir
                            </span>
                        </div>
                        <nav className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                                >
                                    Dashboard
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link
                                        href={route('login')}
                                        className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                    >
                                        <LogIn className="mr-2 h-4 w-4" />
                                        Masuk
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                                    >
                                        <UserPlus className="mr-2 h-4 w-4" />
                                        Daftar
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <main className="flex-1">
                    <div className="container mx-auto px-4 py-12 md:py-24 lg:py-32">
                        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
                            <div className="flex flex-col justify-center space-y-6 text-center lg:text-left">
                                <div className="space-y-4">
                                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
                                        Kelola Penjualan{' '}
                                        <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                                            Lebih Mudah
                                        </span>
                                    </h1>
                                    <p className="mx-auto max-w-[600px] text-lg text-slate-600 dark:text-slate-400 lg:mx-0">
                                        Sistem kasir modern untuk membantu bisnis Anda mengelola stok, transaksi, dan pelanggan dalam satu platform terintegrasi.
                                    </p>
                                </div>
                                <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                                    {!auth.user && (
                                        <>
                                            <Link
                                                href={route('register')}
                                                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                                            >
                                                Mulai Gratis
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                            <Link
                                                href={route('login')}
                                                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-800 dark:bg-transparent dark:text-white dark:hover:bg-slate-900"
                                            >
                                                Sudah punya akun?
                                            </Link>
                                        </>
                                    )}
                                    {auth.user && (
                                        <Link
                                            href={route('dashboard')}
                                            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                                        >
                                            Buka Dashboard
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    )}
                                </div>
                            </div>
                            <div className="relative flex items-center justify-center">
                                <div className="relative rounded-2xl bg-gradient-to-br from-slate-100 to-white p-1 shadow-xl dark:from-slate-900 dark:to-black">
                                    <div className="rounded-xl bg-white p-4 dark:bg-slate-950">
                                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                            <div className="flex gap-1.5">
                                                <div className="h-3 w-3 rounded-full bg-red-500" />
                                                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                                                <div className="h-3 w-3 rounded-full bg-green-500" />
                                            </div>
                                            <span className="text-xs text-slate-400">Dashboard Preview</span>
                                        </div>
                                        <div className="mt-4 space-y-3">
                                            <div className="h-20 w-full rounded-lg bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-950/50 dark:to-teal-950/50" />
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-800" />
                                                <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-800" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 -z-10 h-40 w-40 rounded-full bg-emerald-200 opacity-30 blur-3xl dark:bg-emerald-900" />
                                <div className="absolute -top-6 -left-6 -z-10 h-40 w-40 rounded-full bg-teal-200 opacity-30 blur-3xl dark:bg-teal-900" />
                            </div>
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="border-t border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-black/30">
                        <div className="container mx-auto px-4 py-16 md:py-24">
                            <div className="mx-auto max-w-2xl text-center">
                                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                    Fitur Lengkap untuk Bisnis Anda
                                </h2>
                                <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                                    Semua yang Anda butuhkan untuk mengelola toko atau usaha Anda dengan efisien.
                                </p>
                            </div>
                            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                {features.map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:shadow-lg dark:border-slate-800 dark:bg-slate-950"
                                    >
                                        <div
                                            className={`inline-flex rounded-xl ${feature.bgColor} p-3 text-slate-900 dark:text-white`}
                                        >
                                            <feature.icon className={`h-6 w-6 ${feature.color}`} />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-2 text-slate-600 dark:text-slate-400">
                                            {feature.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-black dark:to-slate-900">
                        <div className="container mx-auto px-4 py-16 text-center md:py-24">
                            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                Siap Memulai?
                            </h2>
                            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
                                Bergabunglah dengan ribuan pengguna yang telah merasakan kemudahan mengelola bisnis dengan Sistem Kasir.
                            </p>
                            <div className="mt-8">
                                {!auth.user ? (
                                    <Link
                                        href={route('register')}
                                        className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
                                    >
                                        Daftar Sekarang
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                ) : (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
                                    >
                                        Buka Dashboard
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-black">
                    <div className="container mx-auto px-4 py-8">
                        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                            <div className="flex items-center gap-2">
                                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
                                    <span className="text-xs font-bold text-white">K</span>
                                </div>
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