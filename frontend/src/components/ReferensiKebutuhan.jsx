import { useEffect, useState } from 'react'

const URL_PRODUK = 'https://dummyjson.com/products/category/groceries?limit=6'

function ReferensiKebutuhan() {
  const [produk, setProduk] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function ambilProduk() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(URL_PRODUK)

      if (!response.ok) {
        throw new Error(`Server menjawab dengan status ${response.status}`)
      }

      const data = await response.json()

      if (!Array.isArray(data.products)) {
        throw new Error('Format data dari server tidak sesuai')
      }

      setProduk(data.products)
    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Tidak bisa terhubung ke server. Periksa koneksi internet Anda.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    ambilProduk()
  }, [])

  return (
    <section className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-teal-800">Referensi Kebutuhan Harian</h2>
        <p className="mt-1 text-sm text-gray-500">
          Contoh produk dan harga untuk membantu merencanakan anggaran belanja.
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Harga adalah data contoh dari API dalam USD, bukan harga pasar Indonesia.
        </p>
      </div>

      {loading && (
        <div role="status" className="py-8 text-center">
          <p className="text-sm text-teal-600">Sedang mengambil data kebutuhan harian...</p>
        </div>
      )}

      {!loading && error && (
        <div role="alert" className="rounded-xl bg-red-50 p-5 text-center">
          <p className="font-semibold text-red-600">Gagal mengambil data</p>
          <p className="mt-1 text-sm text-red-500">{error}</p>
          <button
            type="button"
            onClick={ambilProduk}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {!loading && !error && produk.length === 0 && (
        <p className="py-6 text-center text-sm text-gray-500">Belum ada data produk</p>
      )}

      {!loading && !error && produk.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {produk.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-xl border border-gray-200">
              <img
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
                className="h-40 w-full bg-gray-100 object-contain p-3"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="mt-1 text-xs text-gray-500">{item.category}</p>
                <p className="mt-3 font-bold text-teal-700">${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default ReferensiKebutuhan