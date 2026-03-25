<?php

namespace Database\Seeders;

use App\Models\Barang;
use Illuminate\Database\Seeder;

class BarangSeeder extends Seeder
{
    public function run(): void
    {
        $barangs = [
            [
                'nama_barang' => 'Laptop ASUS',
                'harga' => 8500000,
                'stok' => 10,
            ],
            [
                'nama_barang' => 'Mouse Logitech',
                'harga' => 150000,
                'stok' => 50,
            ],
            [
                'nama_barang' => 'Keyboard Mechanical',
                'harga' => 450000,
                'stok' => 25,
            ],
            [
                'nama_barang' => 'Monitor 24 inch',
                'harga' => 2100000,
                'stok' => 15,
            ],
            [
                'nama_barang' => 'Headset Gaming',
                'harga' => 350000,
                'stok' => 30,
            ],
        ];

        foreach ($barangs as $barang) {
            Barang::create($barang);
        }
    }
}