import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Plus, Pencil, Trash2, Package, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Barang {
    id: number;
    nama_barang: string;
    harga: number;
    stok: number;
}

export default function BarangIndex() {
    const { barangs, flash } = usePage<{
        barangs: Barang[];
        flash?: {
            success?: string;
        };
    }>().props;

    const handleDelete = (id: number, namaBarang: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus "${namaBarang}"?`)) {
            router.delete(route('barang.destroy', id));
        }
    };

    const formatRupiah = (harga: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(harga);
    };

    const getStokBadge = (stok: number) => {
        if (stok <= 0) {
            return <Badge variant="destructive" className="gap-1"><AlertCircle className="h-3 w-3" /> Habis</Badge>;
        } else if (stok <= 5) {
            return <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-400 gap-1"><AlertCircle className="h-3 w-3" /> {stok}</Badge>;
        }
        return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">{stok}</Badge>;
    };

    return (
        <AppLayout>
            <Head title="Data Barang" />

            <div className="space-y-6 p-4 md:p-6">
                {/* Header Section */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Data Barang</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Kelola data barang, stok, dan harga produk Anda
                        </p>
                    </div>
                    <Link href={route('barang.create')}>
                        <Button className="gap-2 shadow-sm">
                            <Plus className="h-4 w-4" />
                            Tambah Barang
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card className="border-l-4 border-l-blue-500">
                        <CardHeader className="pb-2">
                            <CardDescription>Total Barang</CardDescription>
                            <CardTitle className="text-3xl">{barangs.length}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Package className="h-3 w-3" />
                                <span>Produk terdaftar</span>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-l-4 border-l-green-500">
                        <CardHeader className="pb-2">
                            <CardDescription>Total Stok</CardDescription>
                            <CardTitle className="text-3xl">
                                {barangs.reduce((sum, item) => sum + item.stok, 0)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span>Unit tersedia</span>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-l-4 border-l-orange-500">
                        <CardHeader className="pb-2">
                            <CardDescription>Stok Menipis</CardDescription>
                            <CardTitle className="text-3xl">
                                {barangs.filter(item => item.stok > 0 && item.stok <= 5).length}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <AlertCircle className="h-3 w-3" />
                                <span>Perlu perhatian</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Table Card */}
                <Card className="shadow-sm">
                    <CardHeader className="border-b bg-muted/10">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-xl">Daftar Barang</CardTitle>
                                <CardDescription>
                                    {barangs.length} barang ditemukan
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        {flash?.success && (
                            <div className="m-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg dark:bg-green-950/30 dark:border-green-800 dark:text-green-400">
                                {flash.success}
                            </div>
                        )}

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/50">
                                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">No</th>
                                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Nama Barang</th>
                                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Harga</th>
                                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Stok</th>
                                        <th className="px-4 py-3 text-right font-medium text-muted-foreground">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {barangs.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="text-center py-12">
                                                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                                    <Package className="h-12 w-12 opacity-50" />
                                                    <p className="text-sm">Belum ada data barang</p>
                                                    <Link href={route('barang.create')}>
                                                        <Button variant="outline" size="sm" className="mt-2 gap-1">
                                                            <Plus className="h-3 w-3" />
                                                            Tambah barang pertama
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        barangs.map((barang, index) => (
                                            <tr key={barang.id} className="border-b transition-colors hover:bg-muted/30">
                                                <td className="px-4 py-3 text-muted-foreground">
                                                    {String(index + 1).padStart(2, '0')}
                                                </td>
                                                <td className="px-4 py-3 font-medium">
                                                    {barang.nama_barang}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-sm">
                                                    {formatRupiah(barang.harga)}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {getStokBadge(barang.stok)}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Link href={route('barang.edit', barang.id)}>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 gap-1 text-muted-foreground hover:text-foreground"
                                                            >
                                                                <Pencil className="h-3.5 w-3.5" />
                                                                <span className="hidden sm:inline">Edit</span>
                                                            </Button>
                                                        </Link>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 gap-1 text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
                                                            onClick={() => handleDelete(barang.id, barang.nama_barang)}
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                            <span className="hidden sm:inline">Hapus</span>
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}