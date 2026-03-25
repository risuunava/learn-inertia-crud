import WelcomeLayout from '@/layouts/welcome-layout';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    BarChart3,
    CheckCircle2,
    ChevronRight,
    Crown,
    Globe,
    LayoutDashboard,
    Package,
    Rocket,
    Shield,
    ShoppingCart,
    Sparkles,
    Star,
    Store,
    TrendingUp,
    Truck,
    Users,
    Zap,
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const features = [
        {
            icon: Package,
            title: 'Inventory Management',
            description: 'Track stock levels, set low stock alerts, and manage multiple warehouses.',
            iconBg: 'bg-blue-50 dark:bg-blue-950/40',
            iconColor: 'text-blue-600 dark:text-blue-400',
        },
        {
            icon: ShoppingCart,
            title: 'Fast Checkout',
            description: 'Process transactions in seconds with barcode scanning and multiple payment methods.',
            iconBg: 'bg-green-50 dark:bg-green-950/40',
            iconColor: 'text-green-600 dark:text-green-400',
        },
        {
            icon: Users,
            title: 'Customer Management',
            description: 'Build customer profiles, track purchase history, and manage loyalty programs.',
            iconBg: 'bg-purple-50 dark:bg-purple-950/40',
            iconColor: 'text-purple-600 dark:text-purple-400',
        },
        {
            icon: TrendingUp,
            title: 'Analytics & Reports',
            description: 'Get real-time insights on sales, profits, and business performance.',
            iconBg: 'bg-orange-50 dark:bg-orange-950/40',
            iconColor: 'text-orange-600 dark:text-orange-400',
        },
    ];

    const partners = [
        { name: 'TechCorp', icon: Award },
        { name: 'RetailHub', icon: Globe },
        { name: 'ShopFlow', icon: Rocket },
        { name: 'BizMate', icon: Crown },
        { name: 'StorePro', icon: Store },
        { name: 'MarketPlus', icon: TrendingUp },
    ];

    const scrollingPartners = [...partners, ...partners, ...partners];

    return (
        <WelcomeLayout title="Sistem Kasir">
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden">
                    {/* Animated Background Elements */}
                    <div className="from-primary/5 to-primary/5 absolute inset-0 bg-gradient-to-br via-transparent" />
                    <div className="animate-pulse-slow bg-primary/10 absolute top-0 -left-40 h-80 w-80 rounded-full blur-3xl" />
                    <div
                        className="animate-pulse-slow bg-primary/10 absolute -right-40 bottom-0 h-80 w-80 rounded-full blur-3xl"
                        style={{ animationDelay: '2s' }}
                    />

                    {/* Floating Particles */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div className="bg-primary/20 animate-float absolute top-1/4 left-1/4 h-2 w-2 rounded-full" />
                        <div
                            className="bg-primary/20 animate-float absolute top-3/4 left-1/3 h-3 w-3 rounded-full"
                            style={{ animationDelay: '1s' }}
                        />
                        <div
                            className="bg-primary/20 animate-float absolute top-1/2 right-1/4 h-2 w-2 rounded-full"
                            style={{ animationDelay: '2s' }}
                        />
                        <div
                            className="bg-primary/20 animate-float absolute right-1/3 bottom-1/3 h-2 w-2 rounded-full"
                            style={{ animationDelay: '1.5s' }}
                        />
                    </div>

                    <div className="relative container mx-auto px-4 py-16 md:py-24 lg:py-32">
                        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                            {/* Left Content */}
                            <div className="flex flex-col justify-center space-y-8">
                                <div className="space-y-4">
                                    <span className="bg-primary/10 text-primary inline-flex animate-pulse items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
                                        <Sparkles className="h-3.5 w-3.5" />
                                        Smart Cashier Solution
                                    </span>
                                    <h1 className="text-foreground text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                        Modern POS System
                                        <br />
                                        <span className="from-primary to-primary/70 bg-gradient-to-r bg-clip-text text-transparent">
                                            For Your Business
                                        </span>
                                    </h1>
                                    <p className="text-muted-foreground text-lg">
                                        Transform your business with our cutting-edge cashier system. Streamline operations, boost efficiency, and
                                        delight your customers.
                                    </p>
                                </div>

                                {/* CTA Buttons */}
                                <div className="flex flex-wrap gap-4">
                                    {!auth.user ? (
                                        <>
                                            <Link
                                                href={route('register')}
                                                className="group bg-primary hover:bg-primary/90 relative inline-flex items-center justify-center overflow-hidden rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 ease-in-out hover:shadow-[0_0_25px_rgba(59,130,246,0.7)]"
                                            >
                                                <span className="relative z-10 flex items-center gap-2 text-black">
                                                    Get started now
                                                    <ArrowRight className="h-4 w-4" />
                                                </span>

                                                {/* SHINE LEBIH TERLIHAT */}
                                                <span className="pointer-events-none absolute inset-0 before:absolute before:top-0 before:left-[-120%] before:h-full before:w-[70%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/80 before:to-transparent before:opacity-0 before:transition-all before:duration-500 group-hover:before:left-[120%] group-hover:before:opacity-100" />
                                            </Link>
                                        </>
                                    ) : (
                                        <Link
                                            href={route('dashboard')}
                                            className="group bg-primary hover:bg-primary/90 inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
                                        >
                                            <span className="flex items-center gap-2 text-black">
                                                Go to Dashboard
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </span>
                                        </Link>
                                    )}
                                </div>

                                {/* Stats */}
                                <div className="border-border grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-4">
                                    {[
                                        { value: '10K+', label: 'Active Users', icon: Users },
                                        { value: '50K+', label: 'Daily Transactions', icon: ShoppingCart },
                                        { value: '99.9%', label: 'Uptime Guarantee', icon: Shield },
                                        { value: '24/7', label: 'Customer Support', icon: Zap },
                                    ].map((stat) => (
                                        <div key={stat.label} className="group text-center sm:text-left">
                                            <div className="flex items-center justify-center gap-2 sm:justify-start">
                                                <stat.icon className="text-muted-foreground group-hover:text-primary h-4 w-4 transition-colors" />
                                                <div className="text-foreground text-2xl font-bold">{stat.value}</div>
                                            </div>
                                            <div className="text-muted-foreground text-sm">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Content - Dashboard Preview */}
                            <div className="relative flex items-center justify-center">
                                <div className="animate-float-slow relative w-full max-w-md">
                                    <div className="from-primary/40 to-primary/20 animate-pulse-slow absolute -inset-1 rounded-2xl bg-gradient-to-r blur-xl" />
                                    <div className="border-border bg-card relative overflow-hidden rounded-2xl border shadow-2xl">
                                        <div className="border-border bg-muted/30 flex items-center justify-between border-b px-4 py-3">
                                            <div className="flex gap-1.5">
                                                <div className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
                                                <div
                                                    className="h-3 w-3 animate-pulse rounded-full bg-yellow-500"
                                                    style={{ animationDelay: '0.2s' }}
                                                />
                                                <div className="h-3 w-3 animate-pulse rounded-full bg-green-500" style={{ animationDelay: '0.5s' }} />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <LayoutDashboard className="text-primary h-4 w-4" />
                                                <span className="text-muted-foreground text-xs">Dashboard Preview</span>
                                            </div>
                                        </div>
                                        <div className="space-y-4 p-4">
                                            <div className="from-primary/10 to-primary/5 rounded-lg bg-gradient-to-r p-4 transition-all hover:scale-[1.02] hover:shadow-md">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-muted-foreground text-xs">Today's Sales</p>
                                                        <p className="text-foreground text-2xl font-bold">Rp 12.5M</p>
                                                        <p className="mt-1 text-xs text-green-600 dark:text-green-400">↑ +23% from yesterday</p>
                                                    </div>
                                                    <BarChart3 className="text-primary/50 h-8 w-8" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="border-border hover:border-primary rounded-lg border p-3 transition-all hover:shadow-md">
                                                    <Store className="text-primary mb-2 h-4 w-4" />
                                                    <p className="text-sm font-medium">Products</p>
                                                    <p className="text-lg font-bold">156</p>
                                                    <p className="text-muted-foreground text-xs">+12 this month</p>
                                                </div>
                                                <div className="border-border hover:border-primary rounded-lg border p-3 transition-all hover:shadow-md">
                                                    <Truck className="text-primary mb-2 h-4 w-4" />
                                                    <p className="text-sm font-medium">Orders</p>
                                                    <p className="text-lg font-bold">48</p>
                                                    <p className="text-muted-foreground text-xs">Pending: 3</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trusted by Section - Animated Marquee */}
                <section className="border-border bg-muted/50 overflow-hidden border-y py-8">
                    <div className="container mx-auto px-4">
                        <p className="text-muted-foreground mb-6 text-center text-sm font-medium">Trusted by businesses worldwide</p>
                        <div className="relative overflow-hidden">
                            <div className="animate-marquee flex whitespace-nowrap">
                                {scrollingPartners.map((partner, index) => (
                                    <div key={`${partner.name}-${index}`} className="mx-8 flex items-center gap-3">
                                        <div className="bg-primary/10 text-primary hover:bg-primary/20 flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-110">
                                            <partner.icon className="h-5 w-5" />
                                        </div>
                                        <span className="text-foreground text-sm font-medium">{partner.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="mx-auto mb-12 max-w-2xl text-center">
                            <div className="bg-primary/10 text-primary mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium">
                                <Rocket className="h-3.5 w-3.5" />
                                Powerful Features
                            </div>
                            <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to succeed</h2>
                            <p className="text-muted-foreground mt-4">Powerful features designed to help you manage your business efficiently</p>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((feature, index) => (
                                <div
                                    key={feature.title}
                                    className="group border-border bg-card relative overflow-hidden rounded-xl border p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className={`inline-flex rounded-xl ${feature.iconBg} p-3 transition-all group-hover:scale-110`}>
                                        <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                                    </div>
                                    <h3 className="text-foreground mt-4 text-lg font-semibold">{feature.title}</h3>
                                    <p className="text-muted-foreground mt-2 text-sm">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="bg-muted/30 py-20">
                    <div className="container mx-auto px-4">
                        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                            <div>
                                <div className="bg-primary/10 text-primary mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium">
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    Why Choose Us
                                </div>
                                <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">Why choose our platform?</h2>
                                <p className="text-muted-foreground mt-4">Join thousands of businesses that have transformed their operations</p>
                                <div className="mt-8 space-y-4">
                                    {[
                                        'Real-time inventory tracking',
                                        'Automated sales reports',
                                        'Multi-store management',
                                        'Customer loyalty program',
                                        'Mobile-friendly interface',
                                        '24/7 dedicated support',
                                    ].map((item, index) => (
                                        <div
                                            key={item}
                                            className="group flex cursor-pointer items-center gap-3"
                                            style={{ animationDelay: `${index * 100}ms` }}
                                        >
                                            <CheckCircle2 className="text-primary h-5 w-5 transition-all group-hover:scale-110" />
                                            <span className="text-foreground transition-transform group-hover:translate-x-1">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="border-border bg-card rounded-2xl border p-6 shadow-lg transition-all hover:shadow-xl">
                                    <div className="mb-4 flex gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                                        ))}
                                    </div>
                                    <p className="text-foreground text-lg italic">
                                        "This system has completely transformed how we manage our business. The interface is intuitive and the
                                        analytics are invaluable."
                                    </p>
                                    <div className="mt-4 flex items-center gap-3">
                                        <div className="from-primary to-primary/70 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r">
                                            <span className="text-sm font-bold text-white">RN</span>
                                        </div>
                                        <div>
                                            <p className="text-foreground font-semibold">Risuu Nava</p>
                                            <p className="text-muted-foreground text-sm">Business Owner</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-primary/20 animate-pulse-slow absolute -right-6 -bottom-6 -z-10 h-40 w-40 rounded-full blur-3xl" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="from-primary to-primary/80 relative overflow-hidden rounded-2xl bg-gradient-to-r p-8 md:p-12">
                            <div className="bg-grid-white/10 absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="animate-pulse-slow h-40 w-40 rounded-full bg-white/20 blur-3xl" />
                            </div>
                            <div className="relative z-10 text-center">
                                <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to grow your business?</h2>
                                <p className="mx-auto mt-3 max-w-md text-white/90">Start your journey today and see the difference</p>
                                <div className="mt-6">
                                    {!auth.user ? (
                                        <Link
                                            href={route('register')}
                                            className="group bg-primary hover:bg-primary/90 relative inline-flex items-center justify-center overflow-hidden rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 ease-in-out hover:shadow-[0_0_25px_rgba(59,130,246,0.7)]"
                                        >
                                            <span className="relative z-10 flex items-center gap-2 text-black">
                                                Get started now
                                                <ArrowRight className="h-4 w-4" />
                                            </span>

                                            {/* SHINE LEBIH TERLIHAT */}
                                            <span className="pointer-events-none absolute inset-0 before:absolute before:top-0 before:left-[-120%] before:h-full before:w-[70%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/80 before:to-transparent before:opacity-0 before:transition-all before:duration-500 group-hover:before:left-[120%] group-hover:before:opacity-100" />
                                        </Link>
                                    ) : (
                                        <Link
                                            href={route('dashboard')}
                                            className="group bg-primary hover:bg-primary/90 inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
                                        >
                                            <span className="flex items-center gap-2 text-black">
                                                Go to Dashboard
                                                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </WelcomeLayout>
    );
}
