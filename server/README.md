# PEMANGGILAN Backend API

## 1. Project Overview

PEMANGGILAN adalah backend RESTful API untuk manajemen data siswa, kelas, dan user, yang digunakan pada sistem penjemputan sekolah. Backend ini dibangun dengan Go (Golang), menggunakan Gin sebagai web framework, GORM sebagai ORM, dan database MySQL/PostgreSQL. API ini mendukung autentikasi JWT, CRUD, serta integrasi QR code untuk siswa.

## 2. Features

- User authentication (JWT)
- CRUD Siswa (Student)
- CRUD Kelas (Class)
- CRUD User
- Generate & serve QR code siswa
- Middleware: Auth, Error handler
- Global error response
- Seeder data admin

## 3. Tech Stack

- **Backend Framework:** Go (Golang) + Gin
- **ORM/Database:** GORM + MySQL/PostgreSQL
- **Authentication:** JWT
- **Utilities:** QR Code (go-qrcode), bcrypt, validator

## 4. Project Structure

```
server/
├── cmd/                # Entry point (main.go)
├── internal/
│   ├── class/          # Modul kelas (controller, model, repo, service)
│   ├── student/        # Modul siswa (controller, model, repo, service)
│   ├── user/           # Modul user (controller, model, repo, service, seeder)
├── pkg/
│   ├── config/         # Konfigurasi database & env
│   ├── middlewares/    # Middleware (auth, error)
│   ├── response/       # Response helper
│   ├── validator/      # Custom validator
├── go.mod, go.sum      # Dependency Go
```

- **cmd/**: Entry point aplikasi
- **internal/**: Modul utama (domain logic)
- **pkg/**: Helper, middleware, config

## 5. Installation

```bash
# Clone repository
$ git clone https://github.com/yourusername/PEMANGGILAN.git
$ cd PEMANGGILAN/server

# Install dependencies
$ go mod tidy
```

## 6. Environment Variables

Buat file `.env` di folder `server/` dengan isi seperti berikut:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=yourpassword
DB_NAME=pemanggilan
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
PORT=8080
```

**Penjelasan:**

- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`: Konfigurasi database
- `JWT_SECRET`: Secret untuk JWT
- `CORS_ORIGIN`: Origin frontend
- `NODE_ENV`: Mode aplikasi
- `PORT`: Port server

## 7. Database Setup

```bash
# Jalankan migrasi
$ go run cmd/main.go
# Seeder admin user otomatis saat start
- Username : admin
- Password : 11111111
```

## 8. Running the App

### Development

```bash
$ go run cmd/main.go
```

### Production

Build binary dan jalankan:

```bash
$ go build -o app cmd/main.go
$ ./app
```

## 9. API Documentation

### Endpoint Utama

- **Auth**
  - `POST /api/auth/login` - Login user
- **User**
  - `GET /api/users` - List user
  - `POST /api/users` - Create user
- **Kelas**
  - `GET /api/classes` - List kelas
  - `POST /api/classes` - Create kelas
- **Siswa**
  - `GET /api/students` - List siswa
  - `POST /api/students` - Create siswa
  - `GET /api/students/:id/qr` - Get QR siswa

## 10. Authentication

- Sistem login menggunakan JWT
- Token dikirim via header `Authorization: Bearer <token>`
- Middleware `auth.go` melindungi route private

## 11. Error Handling

- Semua error dikembalikan dalam format JSON:

```bash
$ go test ./...
```

## 12. License

MIT

---
