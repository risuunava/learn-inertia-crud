import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Package, ShoppingCart, Users, TrendingUp } from 'lucide-react';

export default function Dashboard() {
    return (
        <AppLayout>
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Dashboard
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Selamat datang di Sistem Kasir!
                        </p>
                    </div>

                    {/* Menu Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Barang Card */}
                        <Link href={route('barang.index')}>
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-lg font-medium">
                                        Data Barang
                                    </CardTitle>
                                    <Package className="w-8 h-8 text-blue-500" />
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        Kelola data barang, tambah, edit, dan hapus barang.
                                    </CardDescription>
                                    <Button className="mt-4 w-full" variant="outline">
                                        Lihat Barang
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>

                        {/* Transaksi Card */}
                        <Card className="hover:shadow-lg transition-shadow h-full opacity-75">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg font-medium">
                                    Transaksi
                                </CardTitle>
                                <ShoppingCart className="w-8 h-8 text-green-500" />
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Proses penjualan dan kelola transaksi kasir.
                                </CardDescription>
                                <Button className="mt-4 w-full" variant="outline" disabled>
                                    Coming Soon
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Pelanggan Card */}
                        <Card className="hover:shadow-lg transition-shadow h-full opacity-75">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg font-medium">
                                    Pelanggan
                                </CardTitle>
                                <Users className="w-8 h-8 text-purple-500" />
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Kelola data pelanggan dan riwayat pembelian.
                                </CardDescription>
                                <Button className="mt-4 w-full" variant="outline" disabled>
                                    Coming Soon
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Laporan Card */}
                        <Card className="hover:shadow-lg transition-shadow h-full opacity-75">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg font-medium">
                                    Laporan
                                </CardTitle>
                                <TrendingUp className="w-8 h-8 text-orange-500" />
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Lihat laporan penjualan dan analisis bisnis.
                                </CardDescription>
                                <Button className="mt-4 w-full" variant="outline" disabled>
                                    Coming Soon
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Sistem</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <p>
                                    <strong>Laravel:</strong> 12.x
                                </p>
                                <p>
                                    <strong>Frontend:</strong> React + TypeScript + Inertia.js
                                </p>
                                <p>
                                    <strong>Styling:</strong> Tailwind CSS + shadcn/ui
                                </p>
                                <p>
                                    <strong>Fitur Aktif:</strong> CRUD Barang
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}