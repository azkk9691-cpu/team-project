# Local Face

Atir do‘konining React va Vite loyihasi. Bosh sahifa, mahsulot sahifalari, savat va hisob oynasi tayyor. Shop, Collections, Articles, About va Contact uchun boshlang‘ich komponentlar `src/pages/` ichida.

## Ishga tushirish

Node.js 24 va npm kerak. Loyiha papkasida quyidagilarni bajaring.

```sh
npm ci
npm run dev
```

Terminal ko‘rsatgan mahalliy manzilni oching. Vite orqali hisoblar API’si ham ishga tushadi. SQLite bazasi birinchi so‘rovda `.local-face/` ichida yaratiladi. Har bir dasturchida alohida mahalliy baza bo‘ladi.

## Build va server

```sh
npm run lint
npm run build
npm start
```

Serverning standart manzili `http://127.0.0.1:5184`. Hostingda `HOST`, `PORT` va `LOCAL_FACE_DATA` orqali tinglash manzili, port va doimiy saqlash papkasini belgilang. Haqiqiy hisoblar ishlashi uchun HTTPS va Node.js serveri kerak. GitHub Pages faqat statik fayllarni tarqatadi.
