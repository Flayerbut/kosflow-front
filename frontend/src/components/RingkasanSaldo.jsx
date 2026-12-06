import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react'
import { formatRupiah } from '../utils/transaksi'

function RingkasanSaldo({ totalPemasukan, totalPengeluaran, saldo }) {
  const kartu = [
    { judul: 'Total Pemasukan', nilai: totalPemasukan, ikon: ArrowDownLeft, warnaIkon: 'bg-green-100 text-green-700' },
    { judul: 'Total Pengeluaran', nilai: totalPengeluaran, ikon: ArrowUpRight, warnaIkon: 'bg-red-100 text-red-700' },
    { judul: 'Saldo', nilai: saldo, ikon: Wallet, warnaIkon: 'bg-teal-100 text-teal-700' },
  ]

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Ringkasan keuangan">
      {kartu.map(({ judul, nilai, ikon: Ikon, warnaIkon }) => (
        <div key={judul} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${warnaIkon}`}>
            <Ikon size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">{judul}</p>
            <p className="text-xl font-extrabold">{formatRupiah(nilai)}</p>
          </div>
        </div>
      ))}
    </section>
  )
}

export default RingkasanSaldo