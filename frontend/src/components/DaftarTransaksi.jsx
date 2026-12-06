import KartuTransaksi from './KartuTransaksi'

function DaftarTransaksi({ daftar, onHapus }) {
  return (
    <section className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold text-teal-800">
        Daftar Transaksi ({daftar.length})
      </h2>

      {daftar.length === 0 ? (
        <p className="py-6 text-center text-gray-500">Belum ada data transaksi</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {daftar.map((t) => (
            <KartuTransaksi key={t.id} transaksi={t} onHapus={onHapus} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default DaftarTransaksi