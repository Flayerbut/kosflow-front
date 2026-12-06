import FormTransaksi from '../components/FormTransaksi'
import DaftarTransaksi from '../components/DaftarTransaksi'

function Transaksi({ daftar, onTambah, onHapus }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Transaksi</h1>
        <p className="text-sm text-slate-500">Catat pemasukan dan pengeluaran harian</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div>
          <FormTransaksi onTambah={onTambah} />
        </div>
        <div className="lg:col-span-2">
          <DaftarTransaksi daftar={daftar} onHapus={onHapus} />
        </div>
      </div>
    </div>
  )
}

export default Transaksi