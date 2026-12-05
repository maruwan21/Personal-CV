# Web CV

React + Vite + Motion.

    npm install
    cp .env.example .env   # isi akun
    npm run dev            # http://localhost:5173
    npm run build          # hasil di folder dist/

- Isi CV: `private/data.js`. Foto: `private/foto.jpg` (setelah menambah foto, jalankan ulang dev server).
- Akun login: `.env` (tidak masuk Git). Di hosting, isi variabel `CV_...` yang sama pada pengaturan build.
- Data dienkripsi saat build, jadi tidak terbaca tanpa login. Kekuatannya bergantung pada kode akses.
