# PEMANGGILAN Frontend

## 1. Project Overview

PEMANGGILAN adalah aplikasi frontend berbasis React/Next.js untuk manajemen data siswa, kelas, dan penjemputan sekolah. Aplikasi ini terintegrasi penuh dengan backend API PEMANGGILAN untuk autentikasi, CRUD data, dan fitur QR code siswa.

## 2. Features

- Authentication UI (login, protected route)
- CRUD Siswa & Kelas
- Responsive UI (mobile & desktop)
- Component Library: shadcn/ui
- Modern layout: sidebar
- Integrasi API backend
- QR code scan & kartu siswa

## 3. Tech Stack

- **Framework:** React 18 + Next.js 14
- **Styling:** TailwindCSS
- **Component Library:** shadcn/ui
- **HTTP Client:** Axios
- **State Management:** React useState/useEffect

## 4. Project Structure

```
client/
├── src/
│   ├── app/                # Halaman utama (Next.js routing)
│   │   ├── dashboard/      # Halaman dashboard (kelas, siswa, scan)
│   │   ├── /               # Halaman login
│   ├── components/
│   │   ├── kelas/          # Komponen kelas (table, dialog, confirm)
│   │   ├── student/        # Komponen siswa (table, dialog, QR)
│   │   ├── ui/             # Komponen UI shadcn (button, table, dialog, dll)
│   ├── services/           # Service API (axios)
│   ├── lib/                # Helper, util, card generator
│   ├── hooks/              # Custom hooks
├── public/                 # Static files
├── package.json, tsconfig.json, next.config.ts
```

- **app/**: Routing dan halaman utama
- **components/**: Komponen UI dan domain
- **services/**: API client
- **lib/**: Helper dan util

## 5. Installation

```bash
# Clone repository
$ git clone https://github.com/bertoale/PemanggilanQR.git
$ cd PemanggilanQR/client

# Install dependencies
$ npm install
```

## 6. Environment Variables

Buat file `.env.local` di folder `client/` dengan isi seperti berikut:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

**Penjelasan:**

- `NEXT_PUBLIC_API_URL`: URL backend API

## 7. Running the App

### Development

```bash
$ npm run dev
```

### Production

```bash
$ npm run build
$ npm start
```

## 8. Authentication Flow

- Login via halaman `/`
- Token JWT disimpan di localStorage
- Protected route: redirect ke login jika belum login
- Logout: hapus token dan redirect

## 9. UI Components

- **shadcn/ui**: Button, Table, Dialog, Input, Label, Sidebar
- **Layout**: Sidebar, header, responsive grid
- **Custom**: QR dialog, kartu siswa

## 10. API Integration

- Semua request ke backend via service di `src/services/`

## 11. License

MIT

---
