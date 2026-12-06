import { useState } from 'react'
import { formatRupiah, formatTanggal } from '../utils/transaksi'

const TAGIHAN_AWAL_FORM = {
  nama: '',
  tanggalJatuhTempo: '',
  nominal: '',
}

function TagihanMendatang({ daftarTagihan, onTambahTagihan, onToggleLunas, onHapusTagihan }) {
  const [form, setForm] = useState(TAGIHAN_AWAL_FORM)

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nama.trim() || !form.tanggalJatuhTempo || Number(form.nominal) <= 0) {
      return
    }
    onTambahTagihan({
      nama: form.nama.trim(),
      tanggalJatuhTempo: form.tanggalJatuhTempo,
      nominal: Number(form.nominal),
      lunas: false,
    })
    setForm(TAGIHAN_AWAL_FORM)
  }

  return (
    <section className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold text-teal-800">
        Tagihan Mendatang ({daftarTagihan.length})
      </h2>

      <form onSubmit={handleSubmit} className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-4">
        <input
          type="text"
          name="nama"
          placeholder="Contoh: Bayar kos"
          value={form.nama}
          onChange={handleChange}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
        />
        <input
          type="date"
          name="tanggalJatuhTempo"
          value={form.tanggalJatuhTempo}
          onChange={handleChange}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
        />
        <input
          type="number"
          name="nominal"
          min="0"
          placeholder="Nominal (Rp)"
          value={form.nominal}
          onChange={handleChange}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
        >
          + Tagihan
        </button>
      </form>

      {daftarTagihan.length === 0 ? (
        <p className="py-4 text-center text-sm text-gray-500">
          Belum ada tagihan mendatang
        </p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {daftarTagihan.map((tagihan) => (
            <li
              key={tagihan.id}
              className="flex items-center justify-between gap-3 py-2.5 text-sm"
            >
              <div>
                <p
                  className={`font-semibold ${
                    tagihan.lunas ? 'text-gray-400 line-through' : 'text-gray-800'
                  }`}
                >
                  {tagihan.nama}
                </p>
                <p className="text-xs text-gray-500">
                  Jatuh tempo: {formatTanggal(tagihan.tanggalJatuhTempo)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-semibold text-red-700">
                  {formatRupiah(tagihan.nominal)}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleLunas(tagihan.id)}
                  className={`rounded px-2.5 py-1 text-xs font-semibold ${
                    tagihan.lunas
                      ? 'bg-green-100 text-green-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {tagihan.lunas ? 'Lunas' : 'Belum Bayar'}
                </button>
                <button
                  type="button"
                  onClick={() => onHapusTagihan(tagihan.id)}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TagihanMendatang