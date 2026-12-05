// Semua isi halaman ada di file ini. Dienkripsi saat build, lihat vault/plugin.js.

export const profile = {
  name: 'Marwan',
  role: 'Project Manager',
  startYear: 2017,
  // Foto: simpan sebagai private/foto.jpg, ikut dienkripsi saat build.
  photo: '',
  // Isi kontak di bawah ini. Yang kosong tidak akan ditampilkan.
  email: '',
  linkedin: '',
  whatsapp: '', // format internasional tanpa tanda +, contoh: 628xxxxxxxxxx
}

export const flows = [
  {
    id: 'approval',
    name: 'Persetujuan berjenjang',
    steps: [
      ['Pengajuan', 'Pengguna mengirim permintaan'],
      ['Review', 'Data dan kelengkapan diperiksa'],
      ['Persetujuan', 'Disetujui sesuai jenjang'],
      ['Proses', 'Diteruskan ke tim terkait'],
      ['Laporan', 'Status dan riwayat terpantau'],
    ],
  },
  {
    id: 'document',
    name: 'Dokumen digital',
    steps: [
      ['Permintaan', 'Kebutuhan dokumen masuk'],
      ['Review', 'Isi dokumen diperiksa'],
      ['Persetujuan', 'Dokumen disetujui'],
      ['Tanda tangan', 'Ditandatangani secara digital'],
      ['Arsip', 'Tersimpan dan mudah dilacak'],
    ],
  },
  {
    id: 'integration',
    name: 'Integrasi sistem',
    steps: [
      ['Input', 'Data diisi lewat aplikasi'],
      ['Validasi', 'Dicek sesuai aturan bisnis'],
      ['Persetujuan', 'Disetujui pihak berwenang'],
      ['Sinkronisasi', 'Dikirim ke sistem lain'],
      ['Monitoring', 'Hasilnya dipantau'],
    ],
  },
]

export const services = [
  {
    title: 'Aplikasi workflow dan persetujuan',
    body: 'Pengajuan, approval berjenjang, delegasi dan re-assign tugas, notifikasi email otomatis, serta konfigurasi berbasis parameter agar perubahan tidak selalu bergantung pada tim IT.',
  },
  {
    title: 'Integrasi antar sistem',
    body: 'Menghubungkan aplikasi baru dengan sistem yang sudah dipakai: SAP, SharePoint, portal perusahaan, Identity Server, Master Data, dan layanan tanda tangan digital.',
  },
  {
    title: 'Modernisasi dan keamanan',
    body: 'Upgrade framework, remediasi kerentanan CVE, pencegahan XSS, autentikasi dan otorisasi, refactoring, dan dokumentasi teknis.',
  },
  {
    title: 'Migrasi data dan pelaporan',
    body: 'Paket SSIS untuk memindahkan data dari aplikasi lama, dashboard monitoring, dan laporan Excel terformat yang siap dipakai tim keuangan.',
  },
  {
    title: 'Memimpin proyek sampai go-live',
    body: 'Kickoff, analisis kebutuhan, pengaturan timeline dan resource, komunikasi dengan stakeholder, SIT, UAT, demo, hingga deployment. Terbiasa dengan Scrum.',
  },
]

export const projects = [
  {
    name: 'Trakindo Rebuild Application (TRA)',
    client: 'Trakindo',
    role: 'Lead developer',
    tags: ['.NET Core API', 'React.js', 'SQL Server', 'SSIS'],
    summary: 'Aplikasi baru untuk mendukung proses rebuild komponen.',
    detail: 'Mencakup modul Outside Work Service & Supplies (OWSS), Component Tracking, dan FAR Sent to Customer, termasuk migrasi data dari aplikasi lama.',
    work: 'Merancang arsitektur, menggali kebutuhan bersama pengguna, memimpin dan mereview kode, membuat paket SSIS, demo, dan deployment.',
  },
  {
    name: 'E-Filing System',
    client: 'Frisian Flag Indonesia',
    role: 'Senior developer',
    tags: ['.NET Core 8', 'API', 'Document management'],
    summary: 'Penyimpanan file dan manajemen dokumen terpusat, serupa SharePoint.',
    detail: 'Upload, pengelompokan, berbagi, dan pengelolaan file. Dipakai sebagai layanan file bersama oleh semua aplikasi Frisian Flag.',
    work: 'Merancang arsitektur dan database, membangun fitur file dan folder beserta API untuk aplikasi lain, pengujian, demo, dan deployment.',
  },
  {
    name: 'Legal Application',
    client: 'Frisian Flag Indonesia',
    role: 'Senior developer',
    tags: ['.NET', 'E-Sign', 'Approval'],
    summary: 'Dokumen legal dari permintaan sampai penandatanganan.',
    detail: 'Permintaan, review, persetujuan, dan tanda tangan elektronik lewat layanan E-Sign, lengkap dengan pelacakan dokumen untuk tim Legal.',
    work: 'Merancang database, membangun modul dokumen dan approval, mengembangkan integrasi E-Sign, pengujian, demo, dan deployment.',
  },
  {
    name: 'TBEST, Trakindo Budgeting and Expense',
    client: 'Trakindo',
    role: 'Senior developer',
    tags: ['.NET', 'Scrum', 'Budgeting'],
    summary: 'Perencanaan anggaran tahunan dan pencatatan biaya, dibangun dari nol.',
    detail: 'Anggaran untuk semua divisi, departemen, dan posisi. Perjalanan dinas, pelatihan, reimbursement, dan tunjangan dicatat terhadap anggaran dengan approval dan monitoring.',
    work: 'Merancang database, membangun modul anggaran dan transaksi (backend dan frontend), memecah user story, demo sprint, dan deployment.',
  },
  {
    name: 'MSIS Enhancement',
    client: 'Trakindo',
    role: 'Project lead',
    tags: ['.NET', 'SAP MM', 'CAP'],
    summary: 'Modul Material Request baru di portal Marketing dan Sales.',
    detail: 'Material Master, approval GM berdasarkan tipe request, input Product Segment dan Type Engine, serta integrasi CAP / SAP (MM) untuk pembuatan material.',
    work: 'Memimpin dari kickoff sampai go-live, analisis kebutuhan, mengatur timeline dan tim, SIT dan UAT, hingga sign-off SIT dan BAST Go Live.',
  },
  {
    name: 'TSES, Trakindo Experience Survey',
    client: 'Trakindo',
    role: 'Project lead',
    tags: ['.NET', 'Survey', 'SIT / UAT'],
    summary: 'Survei kepuasan pelanggan terhadap layanan Trakindo.',
    detail: 'Membantu manajemen mengukur kepuasan pelanggan dan menindaklanjuti masukan.',
    work: 'Memimpin proyek, menyiapkan materi kickoff, mengelola timeline dan resource, koordinasi stakeholder, SIT, UAT, demo, dan deployment.',
  },
  {
    name: 'LeMon, Lexia Monitoring',
    client: 'Frisian Flag Indonesia',
    role: 'Lead developer',
    tags: ['.NET', 'Dashboard', 'Reporting'],
    summary: 'Monitoring data dan transaksi dari sistem penjualan Lexia.',
    detail: 'Menggabungkan data penjualan dan trade spend seluruh distributor dan area, dengan dashboard dan laporan Excel untuk rekonsiliasi.',
    work: 'Merancang solusi dan database, mengelola kode dan versi, code review, pengujian, presentasi progres mingguan, dan deployment.',
  },
  {
    name: 'ROI, MT Claim, dan MARS Enhancement',
    client: null,
    role: 'Senior developer',
    tags: ['Bootstrap 5.3', 'AdminLTE', 'CVE'],
    summary: 'Upgrade Bootstrap 3.3 ke 5.3 pada tiga aplikasi untuk menutup celah CVE.',
    detail: 'Assessment, penyesuaian UI, refactoring, pengecekan kompatibilitas komponen, dan Technical Design Document 203 halaman. Semua sudah di production.',
    work: 'Menilai halaman terdampak, refactoring, koordinasi SIT dan UAT, dokumentasi, deployment, dan dukungan setelah go-live.',
  },
  {
    name: 'Budget System',
    client: 'Trakindo',
    role: 'Senior developer',
    tags: ['.NET', 'Budgeting', 'Approval'],
    summary: 'Anggaran tim Marketing dan Sales per segmen industri.',
    detail: 'Perencanaan, pengajuan, dan monitoring anggaran dengan persetujuan berjenjang sebelum difinalkan.',
    work: 'Merancang database, membangun modul perencanaan, segmentasi industri, dan approval, pengujian, demo, dan deployment.',
  },
  {
    name: 'E-Tax Payment System',
    client: 'Trakindo',
    role: 'Lead developer',
    tags: ['.NET', 'TFS', 'SAP export'],
    summary: 'Monitoring dan persetujuan request pajak dari seluruh cabang.',
    detail: 'Konsolidasi request untuk manajemen dan treasury, terintegrasi dengan Portal Trakindo, dengan laporan Excel untuk posting ke SAP.',
    work: 'Memimpin pengembangan, menggabungkan kode, menjaga versi, pengujian, presentasi progres mingguan, demo, dan deployment.',
  },
  {
    name: 'E-Tax Cancellation System',
    client: 'Trakindo',
    role: 'Senior developer',
    tags: ['.NET', 'Approval', 'SAP export'],
    summary: 'Alur pembatalan pajak dari cabang sampai treasury.',
    detail: 'Monitoring, persetujuan, dan konsolidasi request pembatalan, terintegrasi dengan Portal Trakindo.',
    work: 'Menggabungkan kode, menjaga versi, pengujian internal dan UAT, presentasi progres, demo, dan deployment.',
  },
  {
    name: 'Portal Refund System',
    client: 'Trakindo',
    role: 'Lead developer',
    tags: ['.NET', 'SAP', 'Chart.js'],
    summary: 'Request refund dari seluruh cabang, diteruskan ke SAP.',
    detail: 'Monitoring dan approval untuk tim Treasury, dengan laporan lanjutan dan dashboard Chart.js.',
    work: 'Memimpin pengembangan, menjaga versi, pengujian, presentasi progres mingguan, demo, dan deployment.',
  },
  {
    name: 'E-CWO Cancellation',
    client: 'Frisian Flag Indonesia',
    role: 'Senior developer',
    tags: ['.NET', 'Identity Server', 'Supply chain'],
    summary: 'Pembatalan Complete Weekly Order untuk tim Supply Chain.',
    detail: 'Monitoring, persetujuan, dan konsolidasi request dari cabang, terintegrasi dengan Identity Server dan Master Data.',
    work: 'Menggabungkan kode, menjaga versi, pengujian, presentasi progres mingguan, demo, dan deployment.',
  },
  {
    name: 'IT Service Management (ITSM)',
    client: null,
    role: 'System developer',
    tags: ['.NET', 'SharePoint', 'Single sign-on'],
    summary: 'Semua request karyawan ke divisi IT dalam satu aplikasi, 20 alur.',
    detail: 'Re-assign dan delegasi tugas, parameter yang bisa diubah pengguna, single logon dengan SharePoint, dan notifikasi email otomatis.',
    work: 'Build, deployment ke production, UAT, dan perbaikan bug selama masa garansi.',
  },
  {
    name: 'iFinancing Core System',
    client: 'Verena Multi Finance',
    role: 'Lead support developer',
    tags: ['.NET', 'Core system', 'Finance'],
    summary: 'Sistem inti untuk seluruh divisi Finance.',
    detail: 'Berbasis parameter, single logon dengan Portal Verena, dan notifikasi email otomatis ke PIC.',
    work: 'Build, deployment ke production, UAT, dan dukungan bug selama masa garansi.',
  },
  {
    name: 'iFinancing Core System',
    client: 'MNC Finance',
    role: 'Support developer',
    tags: ['.NET', 'Core system', 'Finance'],
    summary: 'Sistem inti untuk seluruh divisi Finance.',
    detail: 'Berbasis parameter, single logon, dan notifikasi email otomatis ke PIC.',
    work: 'Build, deployment ke production, UAT, dan dukungan bug selama masa garansi.',
  },
  {
    name: 'E-Commerce Ponny Beauty',
    client: 'Ponny Beauty',
    role: 'Developer',
    tags: ['.NET', 'E-commerce', 'Front-end'],
    summary: 'Toko online untuk brand kecantikan.',
    detail: 'Pelanggan dapat membuat wishlist, membeli produk, dan checkout.',
    work: 'Mengembangkan modul repository idea generation dan sistem e-commerce.',
  },
]

export const journey = [
  {
    period: 'Agustus 2019 sampai sekarang',
    place: 'PT iForce Consulting Indonesia',
    role: 'Project Manager',
    note: 'Bergabung sebagai System Developer, berkembang menjadi Senior System Developer, dan sekarang Project Manager.',
  },
  {
    period: 'Juli 2018 sampai Juli 2019',
    place: 'PT Inovasi Mitra Sejati',
    role: '.NET Developer',
    note: 'Mengerjakan dan mendukung sistem inti pembiayaan untuk Verena Multi Finance dan MNC Finance.',
  },
  {
    period: 'Maret sampai September 2017',
    place: 'Startup Roojak',
    role: 'Front-End Developer',
    note: 'Membangun e-commerce untuk Ponny Beauty.',
  },
]

export const stack = [
  ['Bahasa', ['C#', 'JavaScript', 'TypeScript', 'Java', 'HTML5', 'CSS3']],
  ['Backend', ['.NET 8', 'ASP.NET MVC', 'ASP.NET Core Web API', 'REST API', 'Entity Framework', 'Node.js', 'Express.js', 'SSIS']],
  ['Frontend', ['React.js', 'Bootstrap', 'AdminLTE', 'DevExtreme']],
  ['Database', ['SQL Server', 'PostgreSQL', 'MySQL', 'MariaDB']],
  ['Keamanan dan mutu', ['JWT', 'Identity Server', 'Session management', 'Pencegahan XSS', 'Remediasi CVE', 'Code review', 'Dokumentasi teknis']],
  ['Alat kerja', ['Git', 'TFS', 'Visual Studio', 'DBeaver', 'SSMS']],
]
