import { formatRupiah, formatTanggal } from '../utils/transaksi'

function KartuTransaksi({ transaksi, onHapus }) {
  const { id, tanggal, jenis, kategori, nominal, metode, catatan } = transaksi
  const masuk = jenis === 'pemasukan'

  return (
    <li className="flex items-start justify-between gap-3 py-3">
      <div>
        <p className="font-medium">{kategori}</p>
        <p className="text-sm text-gray-500">{formatTanggal(tanggal)} &middot; {metode}</p>
        {catatan && <p className="text-sm text-gray-600">{catatan}</p>}
      </div>
      <div className="text-right">
        <p className={`font-semibold ${masuk ? 'text-green-700' : 'text-red-700'}`}>
          {masuk ? '+' : '-'}{formatRupiah(nominal)}
        </p>
        <button
          type="button"
          onClick={() => onHapus(id)}
          className="mt-1 text-xs font-semibold text-red-600 hover:underline"
        >
          Hapus
        </button>
      </div>
    </li>
  )
}

export default KartuTransaksi