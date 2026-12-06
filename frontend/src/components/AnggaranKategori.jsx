import { formatRupiah } from '../utils/transaksi'

function AnggaranKategori({
  daftarKategori,
  pengeluaranPerKategori,
  batasAnggaran,
  onUbahBatas,
}) {
  return (
    <section className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold text-teal-800">
        Pengeluaran & Batas Anggaran Kategori
      </h2>

      <div className="space-y-4">
        {daftarKategori.map((kategori) => {
          const terpakai = pengeluaranPerKategori[kategori] || 0
          const nilaiInput = batasAnggaran[kategori] ?? ''
          const batas = nilaiInput === '' ? 0 : Number(nilaiInput)
          const persen = batas > 0 ? Math.round((terpakai / batas) * 100) : 0
          const lebarBar = Math.min(persen, 100)
          const lewatBatas = batas > 0 && terpakai > batas

          return (
            <div key={kategori} className="rounded-lg border border-gray-100 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-800">{kategori}</p>
                  <p className="text-xs text-gray-500">
                    Terpakai: {formatRupiah(terpakai)} dari {formatRupiah(batas)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor={`batas-${kategori}`}
                    className="text-xs font-medium text-gray-600"
                  >
                    Batas (Rp):
                  </label>
                  <input
                    id={`batas-${kategori}`}
                    type="number"
                    min="0"
                    placeholder="0"
                    value={nilaiInput}
                    onChange={(e) => onUbahBatas(kategori, e.target.value)}
                    className="w-28 rounded border border-gray-300 px-2 py-1 text-right text-sm focus:border-teal-600 focus:outline-none"
                  />
                  <span
                    className={`min-w-12 text-right text-sm font-bold ${
                      lewatBatas ? 'text-red-600' : 'text-teal-700'
                    }`}
                  >
                    {batas > 0 ? `${persen}%` : '0%'}
                  </span>
                </div>
              </div>

              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className={`h-full transition-all ${
                    lewatBatas ? 'bg-red-600' : 'bg-teal-600'
                  }`}
                  style={{ width: `${lebarBar}%` }}
                />
              </div>

              {lewatBatas && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  Melebihi batas anggaran kategori!
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default AnggaranKategori