import './globals.css';

const SITE = 'https://surat-aktif-ormawa-hima-ilmu-komput.vercel.app';
export const metadata = {
  metadataBase: new URL(SITE),
  title: 'Surat Keterangan Aktif Organisasi — HIMA ILKOM Universitas Narotama',
  description: 'Buat Surat Keterangan Aktif Organisasi Himpunan Mahasiswa Ilmu Komputer Universitas Narotama Surabaya. Isi nama, NIM, program studi, dan jabatan, lalu cetak atau unduh sebagai PDF dan DOCX.',
  openGraph: { title: 'Surat Aktif Ormawa — HIMA ILKOM Universitas Narotama', description: 'Buat Surat Keterangan Aktif Organisasi HIMA Ilmu Komputer Universitas Narotama Surabaya, lalu cetak atau unduh PDF/DOCX.', url: SITE, siteName: 'Surat Aktif Ormawa HIMA ILKOM', locale: 'id_ID', type: 'website', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Surat Aktif Ormawa HIMA ILKOM' }] },
  twitter: { card: 'summary_large_image', title: 'Surat Aktif Ormawa — HIMA ILKOM', description: 'Buat Surat Keterangan Aktif Organisasi HIMA Ilmu Komputer Universitas Narotama Surabaya.', images: ['/og-image.png'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
