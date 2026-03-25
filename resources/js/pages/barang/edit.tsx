import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { ArrowLeft, Save } from 'lucide-react';
import InputError from '@/components/input-error';

interface Barang {
    id: number;
    nama_barang: string;
    harga: number;
    stok: number;
}

export default function BarangEdit() {
    const { barang } = usePage<{
        barang: Barang;
    }>().props;

    const { data, setData, put, processing, errors } = useForm({
        nama_barang: barang.nama_barang,
        harga: String(barang.harga),
        stok: String(barang.stok),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('barang.update', barang.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Barang" />

            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Link href={route('barang.index')}>
                                <Button variant="outline" size="icon">
                                    <ArrowLeft className="w-4 h-4" />
                                </Button>
                            </Link>
                            <CardTitle className="text-2xl font-bold">
                                Edit Barang
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="nama_barang">
                                        Nama Barang <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="nama_barang"
                                        type="text"
                                        value={data.nama_barang}
                                        onChange={(e) =>
                                            setData('nama_barang', e.target.value)
                                        }
                                        placeholder="Masukkan nama barang"
                                        className="w-full"
                                    />
                                    <InputError message={errors.nama_barang} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="harga">
                                        Harga (Rp) <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="harga"
                                        type="number"
                                        value={data.harga}
                                        onChange={(e) => setData('harga', e.target.value)}
                                        placeholder="Masukkan harga barang"
                                        className="w-full"
                                        min="0"
                                    />
                                    <InputError message={errors.harga} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="stok">
                                        Stok <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="stok"
                                        type="number"
                                        value={data.stok}
                                        onChange={(e) => setData('stok', e.target.value)}
                                        placeholder="Masukkan jumlah stok"
                                        className="w-full"
                                        min="0"
                                    />
                                    <InputError message={errors.stok} />
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <Link
                                        href={route('barang.index')}
                                        className="flex-1"
                                    >
                                        <Button
                                            variant="outline"
                                            className="w-full"
                                            type="button"
                                        >
                                            Batal
                                        </Button>
                                    </Link>
                                    <Button
                                        type="submit"
                                        className="flex-1 flex items-center justify-center gap-2"
                                        disabled={processing}
                                    >
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Update'}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}