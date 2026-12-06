import { formatRupiah } from '../utils/transaksi'

function GrafikArusKas({ dataBulanan }) {
  const lebar = 520
  const tinggi = 180
  const paddingX = 40
  const paddingY = 24

  const nilaiMaks = Math.max(
    1,
    ...dataBulanan.flatMap((d) => [d.pemasukan, d.pengeluaran])
  )

  function getTitik(index, nilai) {
    const pembagi = dataBulanan.length > 1 ? dataBulanan.length - 1 : 1
    const x = paddingX + (index / pembagi) * (lebar - paddingX * 2)
    const y =
      tinggi - paddingY - (nilai / nilaiMaks) * (tinggi - paddingY * 2)
    return { x, y }
  }

  const titikMasuk = dataBulanan.map((d, i) => getTitik(i, d.pemasukan))
  const titikKeluar = dataBulanan.map((d, i) => getTitik(i, d.pengeluaran))

  const jalurMasuk = titikMasuk.map((p) => `${p.x},${p.y}`).join(' ')
  const jalurKeluar = titikKeluar.map((p) => `${p.x},${p.y}`).join(' ')

  return (
    <section className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-teal-800">
          Arus Kas Beberapa Bulan
        </h2>
        <div className="flex items-center gap-4 text-xs font-medium">
          <span className="flex items-center gap-1.5 text-green-700">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-600" />
            Pemasukan
          </span>
          <span className="flex items-center gap-1.5 text-red-700">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-600" />
            Pengeluaran
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${lebar} ${tinggi}`}
          className="h-44 w-full min-w-90"
          role="img"
          aria-label="Grafik garis arus kas bulanan"
        >
          <polyline
            fill="none"
            stroke="#16a34a"
            strokeWidth="2.5"
            points={jalurMasuk}
          />
          <polyline
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.5"
            points={jalurKeluar}
          />

          {titikMasuk.map((p, i) => (
            <g key={`masuk-${dataBulanan[i].bulan}`}>
              <circle cx={p.x} cy={p.y} r="4" fill="#16a34a" />
              <text
                x={p.x}
                y={tinggi - 6}
                textAnchor="middle"
                className="fill-gray-600 text-[11px]"
              >
                {dataBulanan[i].bulan}
              </text>
            </g>
          ))}

          {titikKeluar.map((p, i) => (
            <circle
              key={`keluar-${dataBulanan[i].bulan}`}
              cx={p.x}
              cy={p.y}
              r="4"
              fill="#dc2626"
            />
          ))}
        </svg>
      </div>

      <div className="mt-3 divide-y divide-gray-100 text-sm">
        {dataBulanan.map((d) => (
          <div
            key={d.bulan}
            className="flex items-center justify-between py-1.5"
          >
            <span className="font-medium text-gray-700">{d.bulan}</span>
            <span className="text-gray-600">
              Masuk: <strong className="text-green-700">{formatRupiah(d.pemasukan)}</strong>{' '}
              | Keluar: <strong className="text-red-700">{formatRupiah(d.pengeluaran)}</strong>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default GrafikArusKas