import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Plus, Pencil, Trash2 } from 'lucide-react';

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
        if (confirm(`Apakah Anda yakin ingin menghapus \"${namaBarang}\"?`)) {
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

    return (
        <AppLayout>
            <Head title="Data Barang" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-2xl font-bold">
                                Data Barang
                            </CardTitle>
                            <Link href={route('barang.create')}>
                                <Button className="flex items-center gap-2">
                                    <Plus className="w-4 h-4" />
                                    Tambah Barang
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent>
                            {flash?.success && (
                                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
                                    {flash.success}
                                </div>
                            )}

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th className="px-6 py-3">No</th>
                                            <th className="px-6 py-3">Nama Barang</th>
                                            <th className="px-6 py-3">Harga</th>
                                            <th className="px-6 py-3">Stok</th>
                                            <th className="px-6 py-3 text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {barangs.length === 0 ? (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="text-center py-8 text-gray-500"
                                                >
                                                    Tidak ada data barang
                                                </td>
                                            </tr>
                                        ) : (
                                            barangs.map((barang, index) => (
                                                <tr key={barang.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
                                                    <td className="px-6 py-4">{index + 1}</td>
                                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                        {barang.nama_barang}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {formatRupiah(barang.harga)}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span
                                                            className={`px-2 py-1 rounded text-sm ${
                                                                barang.stok <= 5
                                                                    ? 'bg-red-100 text-red-700'
                                                                    : 'bg-green-100 text-green-700'
                                                            }`}
                                                        >
                                                            {barang.stok}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Link
                                                                href={route(
                                                                    'barang.edit',
                                                                    barang.id
                                                                )}
                                                            >
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    className="flex items-center gap-1"
                                                                >
                                                                    <Pencil className="w-4 h-4" />
                                                                    Edit
                                                                </Button>
                                                            </Link>
                                                            <Button
                                                                variant="destructive"
                                                                size="sm"
                                                                className="flex items-center gap-1"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        barang.id,
                                                                        barang.nama_barang
                                                                    )
                                                                }
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                                Hapus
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
            </div>
        </AppLayout>
    );
}