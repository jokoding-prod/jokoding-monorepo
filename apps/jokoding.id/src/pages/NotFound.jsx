import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LANDINGS } from '../landing/landings';
import { NOT_FOUND_TITLE } from '../blog/seo';
import { useOrderForm } from '../order/OrderFormProvider';
import { useDocumentTitle } from '../lib/useDocumentTitle';

// Tampil untuk alamat yang tidak ada (dist/404.html), dengan jalan pintas ke layanan dan order.
const NotFound = () => {
  const { open: openOrderForm } = useOrderForm();
  useDocumentTitle(NOT_FOUND_TITLE);

  return (
    <main className="min-h-screen bg-[#f7f7f2] pt-32 pb-24">
      <div className="container mx-auto max-w-3xl px-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">404</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">Halaman tidak ditemukan</h1>
        <p className="mt-4 text-gray-600">
          Alamatnya mungkin salah ketik atau halamannya sudah dipindah. Coba salah satu layanan di bawah, atau
          ceritakan kebutuhanmu langsung ke kami.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
          >
            Ke beranda
          </Link>
          <button
            type="button"
            onClick={openOrderForm}
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition-colors hover:border-emerald-500 hover:text-emerald-700"
          >
            Konsultasi gratis
          </button>
        </div>

        <h2 className="mt-14 text-lg font-bold text-gray-900">Layanan Jokoding</h2>
        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {LANDINGS.map((l) => (
            <li key={l.path}>
              <Link
                to={l.path}
                className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-500 hover:text-emerald-700"
              >
                {l.navLabel}
                <ArrowRight size={16} className="text-gray-400 transition-colors group-hover:text-emerald-600" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default NotFound;
