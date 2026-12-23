# MyNotes

MyNotes — React, Hono və Cloudflare D1 üzərində qurulmuş tam funksional not idarəetmə tətbiqidir.
İstifadəçi qeydiyyatdan keçə, daxil ola, profilini redaktə edə və yalnız özünə məxsus notları yarada, dəyişdirə və silə bilər.

## İcarəçi ekranları

<p align="center">
  <img src="docs/screenshots/demo1.png" alt="MyNotes giriş ekranı" width="49%" />
  <img src="docs/screenshots/demo2.png" alt="MyNotes qeydiyyat ekranı" width="49%" />
</p>

<p align="center">
  <img src="docs/screenshots/demo3.png" alt="MyNotes notlar ekranı" width="49%" />
  <img src="docs/screenshots/demo4.png" alt="MyNotes profil ekranı" width="49%" />
</p>

## Əsas imkanlar

- JWT ilə qeydiyyat, giriş və çıxış
- Tənzimlənən istifadəçi profili
- Not yaratma, baxma, yeniləmə və silmə
- Not kateqoriyası, saxlanma və arxivləmə sahələri
- İstifadəçiyə məxsus məlumatların məhdudlaşdırılması
- API səviyyəsində CORS, security headers və rate limit
- Cloudflare Workers və D1 üzərində serverless backend
- Vite və Vitest ilə frontend testləri

## Texnologiyalar

### Frontend

- React 19
- React Router 7
- Vite 8
- Tailwind CSS 4
- React Hook Form
- Zod
- Vitest və Testing Library
- ESLint

### Backend

- Hono
- Cloudflare Workers
- Cloudflare D1 (SQLite)
- JWT/Jose
- bcryptjs
- Wrangler

## Layihə strukturu

```text
MyNotes-App/
├── backend/
│   ├── controllers/        # API iş məntiqi
│   ├── middleware/         # JWT autentifikasiya
│   ├── migrations/         # D1 SQLite migrasiyaları
│   ├── models/             # Database əməliyyatları
│   ├── routes/             # Hono route-ları
│   ├── scripts/            # API test scripti
│   └── src/                # Worker və tətbiq konfiqurasiyası
├── frontend/
│   ├── public/             # Statik resurslar
│   └── src/
│       ├── api/            # Backend API klienti
│       ├── components/     # UI və funksional komponentlər
│       ├── context/        # Authentication və notes state-i
│       ├── hooks/         # Yenidən istifadə olunan hook-lar
│       ├── pages/          # Səhifə komponentləri
│       ├── routes/         # Public/protected route-lar
│       └── test/           # Vitest testləri
└── docs/screenshots/       # README üçün ekran görüntüləri
```

## Tələblər

- Node.js 20 və ya daha yeni versiya
- npm
- Cloudflare hesabı
- Wrangler autentifikasiyası

## Lokal işə salma

### 1. Reponu klonlayın

```bash
git clone <repository-url>
cd MyNotes-App
```

### 2. Frontend-i quraşdırın və işə salın

```bash
cd frontend
npm install
npm run dev
```

Frontend standart olaraq `http://localhost:5173` ünvanında başlayır.

### 3. Backend-i quraşdırın və işə salın

Yeni terminaldə:

```bash
cd backend
npm install
npm run dev
```

Backend Wrangler ilə lokal Cloudflare Worker olaraq işə düşür. Hazır mənbəyə görə backend portu Wrangler default portudur.

## Ətraf mühit dəyişənləri

Frontend Vite mühit dəyişəni olaraq API ünvanını alır:

```env
VITE_API_URL=http://localhost:8787
```

Backenddə Cloudflare secret kimi `JWT_SECRET` müəyyən edilməlidir:

```bash
wrangler secret put JWT_SECRET
```

`backend/wrangler.jsonc` daxilində aşağıdakı ayarlar mövcuddur:

- `CLIENT_URL`: Frontend domeni
- `NODE_ENV`: Runtime mühiti
- `DB`: Cloudflare D1 binding-i
- `API_LIMITER`: Cloudflare rate limit binding-i

Həssas məlumatları Git reponuza əlavə etməyin.

## D1 verilənlər bazası

Lokal və ya remote D1 bazasında migrasiyanı tətbiq edin:

```bash
cd backend
npx wrangler d1 migrations apply mynotes-db
```

Migrasiya `users` və `notes` cədvəllərini yaradır. Notlar `user_id` sahəsi ilə istifadəçilərə bağlıdır və istifadəçi silindikdə onun notları da silinir.

## API marşrutları

### Health və məlumat

| Metod | Endpoint | Təsvir | Auth |
|---|---|---|---|
| GET | `/api/health` | API sağlamlıq statusu | Xeyr |
| GET | `/api` | API məlumatı və endpoint siyahısı | Xeyr |
| GET | `/api/db-test` | D1 cədvəllərini yoxlamaq | Xeyr |

### Autentifikasiya

| Metod | Endpoint | Təsvir | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Yeni istifadəçi yaratmaq | Xeyr |
| POST | `/api/auth/login` | Daxil olmaq | Xeyr |
| POST | `/api/auth/logout` | Çıxış etmək | Bəli |
| GET | `/api/auth/me` | Cari istifadəçi | Bəli |

### Profil

| Metod | Endpoint | Təsvir | Auth |
|---|---|---|---|
| GET | `/api/profile` | Profil məlumatı | Bəli |
| PUT | `/api/profile` | Profil məlumatını yeniləmək | Bəli |

### Notlar

| Metod | Endpoint | Təsvir | Auth |
|---|---|---|---|
| GET | `/api/notes` | İstifadəçinin bütün notları | Bəli |
| GET | `/api/notes/:id` | Bir notun məlumatı | Bəli |
| POST | `/api/notes` | Yeni not yaratmaq | Bəli |
| PUT | `/api/notes/:id` | Notu tam yeniləmək | Bəli |
| PATCH | `/api/notes/:id` | Not sahələrini yeniləmək | Bəli |
| DELETE | `/api/notes/:id` | Notu silmək | Bəli |

Qorunan endpointlər `Authorization: Bearer <token>` başlığı tələb edir.

## Skriptlər

### Frontend

```bash
cd frontend
npm run dev       # Lokal development server
npm run build     # Production build
npm run preview   # Build nəticəsini önizləmək
npm run test      # Testləri watch rejimində işə salmaq
npm run test:run  # Testləri bir dəfə işə salmaq
npm run lint      # ESLint yoxlaması
```

### Backend

```bash
cd backend
npm run dev       # Lokal Wrangler server
npm run start     # Wrangler development server
npm run deploy    # Cloudflare Workers-ə deploy
npm run test:api  # API endpoint test scripti
```

## Test və keyfiyyət

Frontend üçün Vitest və Testing Library testləri mövcuddur:

```bash
cd frontend
npm run test:run
npm run lint
npm run build
```

Backend API canlı serverə qarşı əl ilə və ya `test-api` scripti ilə yoxlana bilər. Scriptin istifadə etdiyi API ünvanı lokal və remote konfiqurasiyaya uyğunlaşdırılmalıdır.

## Deploy

### Frontend

Vite tətbiqini Cloudflare Pages və ya seçilmiş static hosting platformasına deploy edin:

```bash
cd frontend
npm run build
```

Yaradılan `dist/` qovluğu publish olunmalıdır. Production mühitində `VITE_API_URL` backend Worker-un URL-i kimi müəyyən edilməlidir.

### Backend

Cloudflare Worker konfiqurasiyasını deploymentə uyğun olaraq yeniləyin və deploy edin:

```bash
cd backend
npx wrangler secret put JWT_SECRET
npm run deploy
```

Deploydən sonra Worker URL-i ilə frontend `VITE_API_URL` və backend `CLIENT_URL` ayarlarını bir-biri ilə uyğunlaşdırmaq lazımdır.

## Kontribusiya

1. Yeni branch yaradın.
2. Dəyişiklikləri müvafiq frontend və ya backend modullarında edin.
3. Lint, test və build yoxlamalarını keçirin.
4. Təsviri commit və pull request yaradın.

## Lisenziya

Bu layihə `ISC` lisenziyası altında paylanır.
