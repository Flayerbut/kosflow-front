import RingkasanSaldo from '../components/RingkasanSaldo'
import GrafikArusKas from '../components/GrafikArusKas'
import AnggaranKategori from '../components/AnggaranKategori'
import TagihanMendatang from '../components/TagihanMendatang'
import { hitungTotal, hitungSaldo } from '../utils/transaksi'
import ReferensiKebutuhan from '../components/ReferensiKebutuhan'

const KATEGORI_ANGGARAN = ['Makan', 'Minuman', 'Transport', 'Listrik', 'Laundry', 'Lainnya']

function Dashboard({
    daftarTransaksi,
    batasAnggaran,
    onUbahBatas,
    daftarTagihan,
    onTambahTagihan,
    onToggleLunas,
    onHapusTagihan,
}) {
    const totalPemasukan = hitungTotal(daftarTransaksi, 'pemasukan')
    const totalPengeluaran = hitungTotal(daftarTransaksi, 'pengeluaran')
    const saldo = hitungSaldo(daftarTransaksi)

    const pengeluaranPerKategori = daftarTransaksi
        .filter((t) => t.jenis === 'pengeluaran')
        .reduce((acc, t) => {
            acc[t.kategori] = (acc[t.kategori] || 0) + t.nominal
            return acc
        }, {})

    const dataBulanan = [
        { bulan: 'Okt', pemasukan: 1500000, pengeluaran: 1150000 },
        { bulan: 'Nov', pemasukan: 1650000, pengeluaran: 1280000 },
        { bulan: 'Des', pemasukan: totalPemasukan, pengeluaran: totalPengeluaran },
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-extrabold">Dashboard</h1>
                <p className="text-sm text-slate-500">Ringkasan keuangan Desember 2026</p>
            </div>

            <RingkasanSaldo
                totalPemasukan={totalPemasukan}
                totalPengeluaran={totalPengeluaran}
                saldo={saldo}
            />

            <GrafikArusKas dataBulanan={dataBulanan} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <AnggaranKategori
                    daftarKategori={KATEGORI_ANGGARAN}
                    pengeluaranPerKategori={pengeluaranPerKategori}
                    batasAnggaran={batasAnggaran}
                    onUbahBatas={onUbahBatas}
                />
                <TagihanMendatang
                    daftarTagihan={daftarTagihan}
                    onTambahTagihan={onTambahTagihan}
                    onToggleLunas={onToggleLunas}
                    onHapusTagihan={onHapusTagihan}
                />
            </div>

            <ReferensiKebutuhan />
        </div>
    )
}

export default Dashboard