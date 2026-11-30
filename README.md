[![CI](https://github.com/beo1123/sofa-ecommerce/actions/workflows/ci.yml/badge.svg)](https://github.com/beo1123/sofa-ecommerce/actions/workflows/ci.yml)

# Sofa Phạm Gia (`sofaphamgia.com`) — Web Cửa Hàng & Hệ Thống Quản Trị Xưởng Sofa

Ứng dụng thương mại điện tử và quản trị xưởng đóng sofa theo yêu cầu cho **Sofa Phạm Gia** (TP. Hồ Chí Minh — Hotline/Zalo: `0932 111 620`), xây dựng bằng **Next.js 16 (App Router)**, **TypeScript strict**, **Tailwind CSS v4** và **Prisma ORM + PostgreSQL**.

---

## 1. Công nghệ sử dụng (Tech Stack)

| Thành phần        | Công nghệ                                                                                                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework         | Next.js 16.4.6 (App Router, Server Components, Server Actions, `<Link transitionTypes>`), React 19 (`<ViewTransition>`, `use()`, direct `ref` prop), TypeScript                          |
| Styling & Icons   | Tailwind CSS v4 (design tokens & View Transition CSS recipes trong `src/app/globals.css`), React native `<ViewTransition>` (thay cho `framer-motion`), `@tabler/icons-react`             |
| Database & ORM    | PostgreSQL (Docker Local / Neon Cloud) + Prisma 6 (additive migrations)                                                                                                                  |
| Xác thực          | NextAuth v4 (`Credentials` + JWT session, phân quyền `Admin` / `Khách hàng`)                                                                                                             |
| Form & Validation | `react-hook-form` (`FormProvider` + `useFormContext`) + `zod` + `@hookform/resolvers`                                                                                                    |
| Rich Text Editor  | Tiptap v3 (`StarterKit`, `Link`, `Image`, `Placeholder`, `@tiptap/html` `generateHTML`)                                                                                                  |
| Biểu đồ & PDF     | Recharts (lazy-loaded qua `next/dynamic`), `@react-pdf/renderer` (xuất hóa đơn PDF tiếng Việt)                                                                                           |
| State & Media     | Zustand (Admin UI state), Redux Toolkit & React Query cô lập theo từng route (`/gio-hang`, `/thanh-toan`, `/tim-kiem`, `/admin/categories`, `/admin/article-categories`), Cloudinary CDN |
| Kiểm thử          | Jest + Testing Library (`npm test`)                                                                                                                                                      |

---

## 2. Kiến trúc dự án (Clean Architecture)

Dự án được tổ chức tách lớp rõ ràng theo hướng **Clean Architecture** cho Next.js App Router — tách biệt **UI**, **Delivery (Page / Server Actions / API)**, **Application Services (Use Cases)**, **Domain Validators** và **Infrastructure**:

```text
Presentation (src/components/*)
   │  UI thuần Tailwind v4, không import PrismaClient
   ▼
Delivery / Adapters (src/app/(admin)/*, src/app/(storefront)/*, src/app/api/*)
   │  Xác thực (requireAdmin), validate Zod, gọi Service, revalidatePath
   ▼
Application Services (src/services/*)
   │  Nghiệp vụ & transaction Prisma (Dependency Injection: new Service(prisma))
   ▼
Domain & Infrastructure (src/lib/*)
   ├─ Domain: workshop-types.ts, validators/*.ts, format.ts, slug.ts, tiptap-extensions.ts
   └─ Infra : prisma.ts, audit.ts, admin.ts, upload.ts, cache/categories.ts, cache/catalog.ts, cache/admin.ts
```

### Cấu trúc thư mục chính

```text
prisma/
├── schema.prisma                # Lược đồ DB (models gốc + mở rộng xưởng: Inquiry, Shipment, DepositLog)
├── migrations/                  # Prisma migrations (chỉ additive, an toàn cho dữ liệu live)
└── seed-admin.ts                # Script khởi tạo role & tài khoản Admin

src/
├── app/
│   ├── globals.css              # Design tokens nguồn (brand-50..400, MontserratLocal, .tiptap-editor-content)
│   ├── (storefront)/            # Giao diện khách hàng: /, /san-pham, /san-pham/[slug], /bai-viet/[slug], /lien-he
│   ├── (admin)/admin/           # Cổng quản trị (bảo vệ bằng requireAdmin):
│   │   ├── page.tsx             # 5a. Tổng quan (KPI + Recharts + Đơn gần nhất + Leads mới)
│   │   ├── orders/              # 5b. Đơn hàng (pipeline inline, Drawer 520px, cọc, vận chuyển, PDF)
│   │   ├── products/            # 5c. Sản phẩm (bảng + form 6 tab + duyệt đánh giá)
│   │   ├── articles/            # 5d. Bài đăng (Tiptap bodyJson + SEO + gắn sản phẩm)
│   │   ├── inquiries/           # 5e. Tư vấn & Leads (web/zalo/fb/tiktok/walk-in)
│   │   ├── returns/             # 5f. Bảo hành, Đổi trả & Hoàn tiền (lightbox bằng chứng)
│   │   ├── shipments/           # 5g. Vận chuyển (chế độ Bảng & Lịch tuần)
│   │   ├── customers/           # 5h. Khách hàng (sổ địa chỉ, lịch sử đơn, đánh giá)
│   │   ├── coupons/             # 5i. Khuyến mãi (PERCENT / FIXED / BOGO)
│   │   └── settings/            # 5j. Cài đặt & Nhật ký AuditLog
│   └── api/                     # REST Route Handlers (public /api/inquiries + /api/admin/*)
├── services/                    # Application Services (DI với PrismaClient, dễ unit test)
│   ├── storefront.service.ts
│   └── admin/                   # dashboard, order, product, article, inquiry, return, shipment, customer, coupon, auditLog
├── components/
│   ├── ui/                      # Primitives React 19 (ref prop & Compound Components): Button, Badge, Card, Input, Select, Drawer, Modal, DirectionalTransition, StatusBadge
│   ├── admin/                   # AdminSidebar, AdminHeader, dashboard/DashboardChartsLazy.tsx, orders/detail/*, products/form/*, articles/form/*
│   └── store/                   # StoreNavbar, StoreProductCard, StoreProductListing (+ catalog/*), StoreProductDetail (+ product-detail/*), ConsultationForm
├── lib/
│   ├── validators/              # Zod schemas khớp Prisma models (order, product, article, inquiry, return, coupon)
│   ├── cache/                   # categories.ts, catalog.ts (unstable_cache + React.cache), admin.ts (React.cache)
│   ├── prisma.ts                # Singleton PrismaClient + type exports
│   ├── audit.ts                 # Ghi nhận AuditLog tự động lấy IP & User-Agent
│   └── workshop-types.ts        # Enums, nhãn tiếng Việt & JSON parsers an toàn cho Client/Server
└── store/
    └── useAdminUIStore.ts       # Zustand store chỉ quản lý trạng thái UI Admin
```

---

## 3. Hướng dẫn cài đặt & khởi chạy

### Bước 1: Cài đặt thư viện

```bash
npm install
```

### Bước 2: Tạo file biến môi trường `.env`

Sao chép từ `.env.example`:

```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

Cấu hình các biến quan trọng trong `.env`:

```env
# App & Auth
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<chuoi-ngau-nhien-64-ky-tu>

# Database — Chọn 1 trong 2:
# Option 1: Docker PostgreSQL Local (cổng 5433)
DATABASE_URL="postgresql://postgres:1234@localhost:5433/sofa?schema=public"

# Option 2: Neon Cloud PostgreSQL (Server / Production)
# DATABASE_URL="postgresql://<USER>:<PASSWORD>@<HOST>/<DB>?sslmode=require&channel_binding=require"

# Cloudinary (Upload ảnh sản phẩm, bài viết, hóa đơn PDF)
CLOUDINARY_CLOUD_NAME=<cloud_name>
CLOUDINARY_API_KEY=<api_key>
CLOUDINARY_API_SECRET=<api_secret>

# Tạo tài khoản Admin lần đầu (dùng với npm run prisma:seed:admin)
ADMIN_EMAIL=admin@sofaphamgia.com
ADMIN_PASSWORD=<mat-khau-manh>

# Tùy chọn: Bật log SQL khi debug (mặc định tắt ở production)
# PRISMA_LOG_QUERIES=true

# Tùy chọn: Gửi email thông báo cho Admin khi có khách gửi form /lien-he (Resend)
# RESEND_API_KEY=<resend_api_key>
# ADMIN_NOTIFY_EMAIL=admin@sofaphamgia.com
```

### Bước 3: Khởi động Database & chạy Migration

**Nếu dùng Docker PostgreSQL Local:**

```bash
npm run db:up
npx prisma migrate deploy
npx prisma generate
```

**Nếu dùng Neon Cloud Server DB (hoặc DB đã có dữ liệu live):**

```bash
npx prisma migrate status
npx prisma migrate deploy
npx prisma generate
```

> **Lưu ý an toàn dữ liệu:** Luôn dùng `npx prisma migrate dev --name <ten_migration>` ở môi trường local khi thêm trường/bảng mới (chỉ bổ sung cột mới có `DEFAULT` hoặc nullable) và dùng `npx prisma migrate deploy` trên server/production. **Không bao giờ** chạy `prisma migrate reset` hoặc `prisma db push` trên cơ sở dữ liệu có dữ liệu thực tế.

### Bước 4: Tạo tài khoản Admin & chạy ứng dụng

```bash
# Tạo role Admin và tài khoản quản trị (chạy 1 lần)
npm run prisma:seed:admin

# Chạy môi trường phát triển
npm run dev
```

Truy cập:

- **Cửa hàng:** `http://localhost:3000`
- **Đăng nhập quản trị:** `http://localhost:3000/dang-nhap` → sau khi đăng nhập tài khoản `Admin`, vào `http://localhost:3000/admin`.

---

## 4. Hướng dẫn sử dụng Cửa hàng (Storefront)

1. **Thanh điều hướng (Navbar):**
   - Cố định khi cuộn trang, tự động hiển thị danh mục từ bảng `Category`.
   - Biểu tượng kính lúp mở ô tìm kiếm nhanh (`/tim-kiem?q=...`), nút hotline `0932 111 620` gọi trực tiếp, trên di động mở menu dạng ngăn kéo trượt.
2. **Danh sách sản phẩm (`/san-pham`):**
   - Lọc theo **Danh mục**, **Chất liệu bọc**, **Bảng màu (Color swatch)** và **Khoảng giá**; sắp xếp theo _Mới nhất_, _Giá thấp → cao_, _Giá cao → thấp_.
   - Mỗi thẻ hiển thị ảnh chính tỷ lệ `4/3`, mã xưởng (`workshopCode`), giá khởi điểm thấp nhất từ biến thể và các chip chất liệu.
3. **Chi tiết sản phẩm (`/san-pham/[slug]`):**
   - Xem bộ ảnh gallery + dải ảnh thu nhỏ.
   - Chọn **Kích thước tiêu chuẩn** hoặc bật **Đặt kích thước riêng** (nhập Dài × Sâu × Cao theo cm), chọn **Chất liệu** (tự động cộng chênh lệch `priceDelta` & cập nhật bảng **Bảo hành Khung / Bề mặt / Đệm** tương ứng) và chọn **Màu sắc**.
   - Bấm **Nhắn tư vấn Zalo**, **Gọi Mr. Giang**, hoặc bấm gửi báo giá để tự động điền sẵn cấu hình vừa chọn sang `/lien-he`.
   - Bên dưới hiển thị **Đánh giá đã duyệt** và **Sản phẩm tương tự**.
4. **Form tư vấn (`/lien-he`):**
   - Khách nhập Họ tên, SĐT, Quận/Huyện, Loại phòng, Ngân sách dự kiến và Ghi chú → gọi `POST /api/inquiries` tạo bản ghi `Inquiry` mới (xuất hiện ngay trên badge sidebar & trang `/admin/inquiries`).
5. **Bài viết kinh nghiệm (`/bai-viet/[slug]`):**
   - Nội dung Tiptap JSON được render qua `@tiptap/html` (`generateHTML`) kết hợp thẻ sản phẩm liên kết (`linkedProductId`) cuối bài.

---

## 5. Hướng dẫn sử dụng Cổng Quản Trị (`/admin`)

| Phân hệ                | Đường dẫn          | Hướng dẫn thao tác chính                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tổng quan**          | `/admin`           | Xem 4 chỉ số KPI (Đơn hôm nay, Chờ sản xuất, Đang giao, Doanh thu tháng), biểu đồ doanh thu 30 ngày, đơn theo danh mục, thẻ Leads mới chờ xử lý và 10 đơn hàng gần nhất.                                                                                                                                                                                                                                                                                                                 |
| **Đơn hàng**           | `/admin/orders`    | • Nhấn trực tiếp vào **badge trạng thái xưởng** để chuyển bước (`Đơn mới → Đã cọc → Đang sản xuất → Đang giao → Hoàn thành / Bảo hành / Đã hủy`) không cần tải lại trang.<br>• Nhấn vào **dòng đơn hàng** để mở Drawer 520px: sửa lịch vận chuyển, ghi nhận **Thêm cọc** (tự động cộng `depositPaid` và chuyển trạng thái `new → deposited`), xem lịch sử trạng thái, ghi chú nội bộ (tự động lưu sau 0.7 giây) và bấm **In hóa đơn PDF** (xuất file A4 tiếng Việt & lưu `invoiceUrl`).  |
| **Sản phẩm**           | `/admin/products`  | • Nhấn badge trạng thái để chuyển nhanh `PUBLISHED / DRAFT / ARCHIVED`.<br>• Trang Thêm/Sửa gồm **6 tab**: _Cơ bản_ (mã xưởng tự gợi ý `PGG-`/`PGB-` theo danh mục, tự tạo slug), _Giá & Biến thể_ (bảng `ProductVariant` + bộ cấu hình `materialOptions` & bảng màu), _Kích thước_ (`W×D×H` + bật/tắt đặt riêng), _Hình ảnh_ (kéo-thả lên Cloudinary, sắp xếp thứ tự, chọn radio ảnh chính), _SEO_ (`metadata` key-value + xem trước URL), _Đánh giá_ (duyệt/ẩn/xóa review khách hàng). |
| **Bài đăng**           | `/admin/articles`  | Soạn thảo bằng **Tiptap** (H2/H3, Bold/Italic, List, Blockquote, Link, upload ảnh trực tiếp trong bài, xóa định dạng — tự động đồng bộ `bodyJson` và `content`), tạo danh mục bài viết ngay tại chỗ, tải ảnh bìa (`coverImageUrl`), tìm & gắn **Sản phẩm liên kết**, tùy chỉnh SEO, chọn **Lưu nháp**, **Xuất bản** hoặc **Xem trước**.                                                                                                                                                  |
| **Tư vấn & Leads**     | `/admin/inquiries` | Lọc theo trạng thái (`Mới / Đang tư vấn / Chốt đơn / Không chốt`) và nguồn (`Website / Zalo / Facebook / TikTok / Showroom`). Chọn nhân viên phụ trách & đổi trạng thái trực tiếp trên bảng, hoặc bấm **Thêm Lead mới** để nhập khách từ Zalo/Showroom.                                                                                                                                                                                                                                  |
| **Bảo hành & Đổi trả** | `/admin/returns`   | Chuyển đổi giữa tab **Yêu cầu bảo hành/đổi trả** và **Lịch sử hoàn tiền**. Nhấn **Xem ảnh** để mở lightbox phóng to minh chứng, đổi trạng thái phiếu (`PENDING / APPROVED / RECEIVED / REJECTED`), và mở Drawer để tạo/cập nhật giao dịch hoàn tiền (`Refund`).                                                                                                                                                                                                                          |
| **Vận chuyển**         | `/admin/shipments` | Bấm chuyển đổi giữa chế độ **Bảng** và **Lịch tuần** (màu theo trạng thái, nút Tuần trước / Tuần này / Tuần sau). Lọc nhanh các đơn **cần xe cẩu**, kiểm tra tầng & thang máy, hoặc bấm **Lên lịch giao** cho đơn chưa có lịch.                                                                                                                                                                                                                                                          |
| **Khách hàng**         | `/admin/customers` | Tìm kiếm theo tên, email, SĐT, thành phố; nhấn vào khách để mở Drawer xem sổ địa chỉ, lịch sử đơn hàng và các đánh giá đã viết.                                                                                                                                                                                                                                                                                                                                                          |
| **Khuyến mãi**         | `/admin/coupons`   | Bật/tắt công tắc `active` trực tiếp trên bảng; bấm **Tạo mã khuyến mãi** để cấu hình mã giảm `%`, giảm tiền cố định hoặc `BOGO`, giới hạn lượt dùng và thời gian hiệu lực.                                                                                                                                                                                                                                                                                                               |
| **Cài đặt & Log**      | `/admin/settings`  | Xem thông tin tổng quan xưởng và tra cứu bảng `AuditLog` (lọc theo đối tượng, tài khoản, khoảng ngày); nhấn vào từng dòng để xem chi tiết JSON thay đổi, địa chỉ IP và User-Agent.                                                                                                                                                                                                                                                                                                       |

---

## 6. Danh sách Scripts & REST API

### Scripts phổ biến

```bash
npm run dev                  # Chạy Next.js dev server
npm run build                # Build production (Next.js Turbopack + TypeScript check)
npm run start                # Khởi chạy bản production build
npm run typecheck            # Kiểm tra TypeScript (tsc --noEmit)
npm test                     # Chạy toàn bộ bộ unit test Jest
npm run lint                 # Kiểm tra ESLint
npm run lint:fix             # Tự động sửa lỗi ESLint & format Prettier
npm run format               # Format toàn bộ mã nguồn với Prettier
npm run db:up                # Khởi động Docker PostgreSQL local (cổng 5433)
npm run db:down              # Dừng Docker PostgreSQL local
npm run prisma:generate      # Sinh Prisma Client
npm run prisma:migrate:deploy # Áp dụng migration an toàn (production / server)
npm run prisma:studio        # Mở Prisma Studio
npm run prisma:seed:admin    # Khởi tạo tài khoản Admin
```

### REST API Endpoints chính (bổ trợ Server Actions)

- **Public Storefront:**
  - `POST /api/inquiries` — Nhận yêu cầu tư vấn từ `/lien-he`
  - `GET /api/products`, `GET /api/products/[slug]`, `GET /api/categories`, `GET /api/articles`, `GET /api/search`, `POST /api/checkout`
- **Admin (yêu cầu session `Admin` qua `requireAdmin()`):**
  - `GET /api/admin/orders`, `GET|PATCH /api/admin/orders/[id]`
  - `GET|POST /api/admin/orders/[id]/deposits`
  - `PUT /api/admin/orders/[id]/shipment`
  - `GET|POST /api/admin/orders/[id]/invoice` (xuất PDF hóa đơn `@react-pdf/renderer`)
  - `GET|POST /api/admin/inquiries`, `PATCH|DELETE /api/admin/inquiries/[id]`
  - `GET /api/admin/returns`, `PATCH|PUT /api/admin/returns/[id]`
  - `GET /api/admin/shipments`, `PATCH /api/admin/shipments/[id]`
  - `GET /api/admin/customers`
  - `GET|POST /api/admin/coupons`, `PATCH|DELETE /api/admin/coupons/[id]`
  - `GET /api/admin/audit-logs`
  - `POST|DELETE /api/admin/upload` (Cloudinary upload)
  - `GET|POST /api/admin/products`, `GET|PATCH|DELETE /api/admin/products/[id]`, `POST /api/admin/products/import`
  - `GET|POST /api/admin/articles`, `GET|PATCH|DELETE /api/admin/articles/[id]`

---

## 7. Triển khai lên Production (Vercel + Neon)

1. Tạo PostgreSQL database trên [Neon](https://neon.tech/) và lấy chuỗi `DATABASE_URL` có `sslmode=require`.
2. Khai báo đủ biến môi trường trên Vercel (`DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `NEXT_PUBLIC_API_BASE_URL`, các biến `CLOUDINARY_*`, và tùy chọn `RESEND_API_KEY` + `ADMIN_NOTIFY_EMAIL`).
3. Áp dụng migration an toàn lên server DB trước hoặc ngay khi deploy:

```bash
npx prisma migrate deploy --schema=prisma/schema.prisma
```

4. Kiểm tra build local trước khi đẩy code:

```bash
npm run typecheck && npm test && npm run build
```

> **Lưu ý build trên Windows local:** Nếu `npm run build` (mặc định dùng Turbopack ở Next.js 16.4.6) gặp lỗi nội bộ khi khởi tạo worker PostCSS trên Windows, có thể chạy `npx next build --webpack` để kiểm tra build production local. Lệnh `npm run build` vẫn giữ nguyên chuẩn mặc định cho môi trường deploy Linux/Vercel.

---

## 8. Nhật ký Tái cấu trúc & Tối ưu (Thay đổi / Thêm / Xóa & Lý do)

Hệ thống vừa được rà soát và tái cấu trúc toàn diện theo 4 bộ chuẩn Vercel (`vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions`, `vercel-optimize`) nhằm giảm kích thước bundle, triệt tiêu database waterfall, chuẩn hóa kiến trúc component dễ mở rộng (scale) và dùng View Transitions gốc của React 19 / Next.js 16.

### 8.1. Đã thêm mới (Added) & Lý do

| Thành phần thêm mới                                | Vị trí                                                                                                                                                                                                                                                             | Tại sao phải làm vậy                                                                                                                                                                                                                                             |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tầng Cache dùng chung**                          | `src/lib/cache/catalog.ts`, `src/lib/cache/admin.ts`                                                                                                                                                                                                               | Gộp truy vấn danh mục/sản phẩm (`unstable_cache` + `React.cache()` với tags `["catalog", "products", "categories"]`) và đếm leads (`getNewInquiriesCount`) giữa Layout, Metadata và Page, giúp giảm query DB trùng lặp và hỗ trợ làm mới cache tức thì theo tag. |
| **Route-scoped Provider Layouts**                  | `src/app/(storefront)/{gio-hang,thanh-toan,tim-kiem}/layout.tsx`, `src/app/(admin)/admin/{categories,article-categories}/layout.tsx`                                                                                                                               | Cô lập `ReduxProvider` và `ReactQueryProvider` chỉ tải ở các route thực sự sử dụng, thay vì nhồi store/query client vào `RootLayout` của toàn bộ website.                                                                                                        |
| **Loading & View Transitions**                     | `src/components/ui/DirectionalTransition.tsx`, `src/app/(storefront)/san-pham/loading.tsx`, `src/app/(storefront)/bai-viet/loading.tsx`                                                                                                                            | Kích hoạt streaming UI khi chuyển trang, điều hướng có hướng (`nav-forward` / `nav-back`) và hiệu ứng shared-element morph (`product-image-*`, `article-cover-*`).                                                                                               |
| **Lazy-load biểu đồ Admin**                        | `src/components/admin/dashboard/DashboardChartsLazy.tsx`                                                                                                                                                                                                           | Tách `recharts` ra khỏi bundle JS ban đầu của trang tổng quan `/admin` bằng `next/dynamic` (`ssr: false`), giảm thời gian TTI và kích thước chunk.                                                                                                               |
| **Tách nhỏ Monolith Storefront Catalog**           | `src/components/store/catalog/` (`CatalogFilterProvider`, `CatalogFilterSidebar`, `CatalogActiveChips`, `CatalogToolbar`)                                                                                                                                          | Tách khối `StoreProductListing` lớn thành từng phần độc lập dùng Context chung, giúp lọc giá/chất liệu/màu sắc dễ bảo trì, tái sử dụng và mở rộng bộ lọc mới.                                                                                                    |
| **Tách nhỏ Monolith Product Detail**               | `src/components/store/product-detail/` (`ProductConfiguratorProvider`, `ProductGallery`, `ProductConfiguratorPanel`, `ProductDetailsTabs`)                                                                                                                         | Tách state cấu hình sofa (kích thước, chất liệu, màu, giá cộng thêm, bảo hành) khỏi phần giao diện gallery/tab, tránh re-render chéo và dễ thêm tùy chọn biến thể sau này.                                                                                       |
| **Tách nhỏ Monolith Admin Order Drawer**           | `src/components/admin/orders/detail/` (`OrderFinancialSummary`, `OrderShipmentSection`, `OrderDepositsSection`, `OrderStatusHistorySection`, `OrderInternalNoteSection`)                                                                                           | Chia Drawer chi tiết đơn hàng thành từng phân hệ nghiệp vụ rõ ràng (tài chính, vận chuyển, cọc, lịch sử trạng thái, ghi chú), dễ sửa và kiểm thử độc lập.                                                                                                        |
| **Tách nhỏ Monolith Admin Article & Product Form** | `src/components/admin/articles/form/` (`ArticleMainEditor`, `ArticleSeoPanel`, `ArticleSidebarControls`), `src/components/admin/products/form/` (`ProductFormContext`, `BasicInfoTab`, `PricingVariantsTab`, `DimensionsTab`, `ImagesTab`, `SeoTab`, `ReviewsTab`) | Tránh file form khổng lồ hàng nghìn dòng; đưa state sản phẩm vào `ProductFormContext` giúp các tab đọc/cập nhật dữ liệu đồng bộ không cần prop drilling nhiều tầng.                                                                                              |

### 8.2. Đã thay đổi & Tối ưu (Changed) & Lý do

- **Nâng cấp nền tảng & cấu hình build (`package.json`, `next.config.ts`, `eslint.config.js`, `tsconfig.json`):**
  - Nâng `next@16.4.6`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `eslint-config-next@16.4.6` để sử dụng trực tiếp `<ViewTransition>`, `addTransitionType` và `<Link transitionTypes>` không cần tự viết wrapper hay type augmentation.
  - Bật `experimental.optimizePackageImports: ["lucide-react", "@tabler/icons-react", "recharts"]` để tree-shake icon/chart tốt hơn; sửa script `lint`/`lint:fix` (`eslint .`) và chuyển `@tanstack/react-query-devtools` sang `devDependencies` để không lẫn vào production dependencies.
- **Tối ưu Bundle & Provider (`src/app/layout.tsx`, `ReduxProvider.tsx`, `ReactQueryProvider.tsx`, `ProductCard.tsx`, `AdminHeader.tsx`):**
  - Gỡ `ReduxProvider`/`ReactQueryProvider` khỏi `RootLayout`; bỏ `SessionProvider` & `<PersistGate loading={null}>` dư thừa ở `ReduxProvider`; chỉ lazy-load `ReactQueryDevtools` ở môi trường dev; dynamic import `TiptapBodyEditor` và `xlsx` (`AdminProductService.importFromExcel`) khi cần dùng.
  - Chuyển `ProductCard` thành Server Component (giảm JS client) và sửa lỗi hiển thị số `0` ngoài ý muốn khi dùng toán tử `&&` với `compareAtPrice`. Bỏ `useSession()` dư thừa trong `AdminHeader` (nhận trực tiếp props từ Server Layout).
- **Triệt tiêu Database Waterfall & Sửa lỗi truy vấn** (`src/services/*`, `src/app/**/actions.ts`, `src/app/sitemap.ts`):
  - Chuyển các chuỗi truy vấn DB tuần tự sang song song với `Promise.all` (`products.service.ts`, `bai-viet/page.tsx`, `sitemap.ts`, `api/orders/route.ts`, `order.service.ts`, `admin/articles/actions.ts`, `admin/products/actions.ts`) và dùng `Map` lookup cho `inventories` trong `order.service.ts` để giảm độ phức tạp tra cứu.
  - Sửa bug logic trong `getRelatedArticleBySlug` (`src/services/article.service.ts`) vốn lọc nhầm `slug: slug` làm bài viết liên quan không trả về kết quả; gộp truy vấn trang chi tiết bài viết bằng `React.cache()`; giới hạn truy vấn đơn hàng thống kê dashboard trong 180 ngày gần nhất (`dashboard.service.ts`) để tránh quét toàn bộ lịch sử bảng.
- **Caching, Edge Headers & Background `after()`** (`src/server/utils/api.ts`, `src/app/api/**`, `admin/*/actions.ts`):
  - Kích hoạt `revalidateTag("catalog", "max")` sau các thao tác cập nhật sản phẩm/danh mục để đồng bộ cache ngay lập tức.
  - Gắn `PUBLIC_CACHE_HEADERS` (`Cache-Control: public, s-maxage=60, stale-while-revalidate=300`) cho toàn bộ 13 public GET API routes nhằm giảm tải Server/DB khi có traffic cao.
  - Đẩy `recordAuditLog` và gửi thông báo email Admin vào `after()` (`next/server`) trong `api/inquiries/route.ts`, `admin/articles/actions.ts`, `admin/products/actions.ts` để phản hồi người dùng ngay mà không phải chờ tác vụ phụ.
- **Streaming `<Suspense>` & Render Hygiene (`src/app/globals.css`, `StoreNavbar.tsx`, các bảng & form):**
  - Bọc `<Suspense>` cho các section trên trang chủ, sản phẩm liên quan, bài viết liên quan và đẩy `<Suspense>` vào sát phần đọc `useSearchParams()` trong `StoreNavbar` để không chặn render toàn thanh điều hướng.
  - Thêm lớp `.cv-auto` / `.cv-row` (`content-visibility: auto`) cho danh sách/bảng nhiều dòng (`StoreProductListing`, `ProductTable`, `OrdersTableClient`, `CustomersClient`, `SettingsAuditClient`); ghi nhớ `statusCounts` bằng `useMemo` và sửa điều kiện render tối ưu ở `SafeImage`, `Dropdown`, `Radio`, `Button`, `Spinner`.
- **Chuẩn hóa React 19 & Composition Patterns (`src/components/ui/*`, `src/components/checkout/*`):**
  - Chuyển `Button`, `Card`, `Grid`, `Input`, `Select` sang nhận `ref` trực tiếp theo React 19 (bỏ `forwardRef`), gỡ `"use client"` khỏi `Card`/`Input`/`Select`.
  - Chuyển `Drawer` và `Modal` sang mô hình Compound Components (`*.Root`, `*.Header`, `*.Title`, `*.Close`, `*.Body`, `*.Footer` dùng `use(Context)`) mà vẫn giữ default export tương thích ngược.
  - Chuyển `CheckoutForm` cùng `RecipientForm`, `AddressForm`, `ShippingOptions` sang `<FormProvider>` + `useFormContext()` để bỏ truyền props lồng nhau nhiều tầng.
- **Native View Transitions (`src/app/globals.css`, `StoreNavbar.tsx`, gallery & card sản phẩm/bài viết):**
  - Thêm hệ thống CSS View Transition recipes & tôn trọng `@media (prefers-reduced-motion: reduce)` trong `globals.css`.
  - Cố định `viewTransitionName` cho `StoreNavbar` và `AdminHeader`, thêm tab indicator mượt bằng `useOptimistic`, thiết lập shared-element morph cho ảnh sản phẩm/bài viết (kèm guard chống trùng tên `viewTransitionName`), và đồng bộ chuyển động cho gallery, chip lọc, modal và drawer.

### 8.3. Đã xóa bỏ (Removed) & Lý do

| Thành phần đã xóa                     | Chi tiết                                                                                                                                                                                                                                                                                                                                                                                                          | Tại sao phải làm vậy                                                                                                                                                                      |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Thư viện `framer-motion`**          | Gỡ khỏi `package.json`, `Modal.tsx` và `tim-kiem/page.tsx`                                                                                                                                                                                                                                                                                                                                                        | Đã thay bằng React `<ViewTransition>` và CSS transitions gốc của trình duyệt, giúp giảm dung lượng client bundle và loại bỏ dependency không còn cần thiết.                               |
| **Dead UI Components (0 nơi import)** | `src/components/Header.tsx`, `src/components/Header/*`, `src/components/Product-Detail/*`, `src/components/cart/MiniCartDrawer.tsx`, `src/components/products/{ProductsPageClient,ProductList,ProductFilters}.tsx` (+ `__tests__/ProductFilters.test.tsx`), `src/components/ui/RichTextEditor.tsx`, `src/components/admin/products/ExcelImport.tsx`, `src/components/admin/articles/ArticleThumbnailUploader.tsx` | Mã UI thế hệ cũ đã bị thay thế bởi các component `store/*` và `admin/*` hiện tại; giữ lại gây nhiễu khi tìm kiếm, tăng thời gian lint/typecheck và dễ sửa nhầm file chết.                 |
| **Dead Routes & Debug APIs**          | `src/app/ui-demo/page.tsx`, `src/app/api/db-test/route.ts`, `src/app/api/products/UniqueAttibutes/route.ts`                                                                                                                                                                                                                                                                                                       | Các trang thử nghiệm/endpoint debug (bao gồm route sai chính tả `UniqueAttibutes`) không còn được sử dụng; xóa để giảm bề mặt phơi bày nội bộ và route thừa khi build.                    |
| **Dead Hooks, Libs, SEO & Types**     | `src/hooks/articles/*`, `src/hooks/auth/useUserSync.ts`, `src/hooks/category/useCategories.ts`, 6 hooks cũ trong `src/hooks/products/*`, `src/lib/persistUtils.ts`, `src/lib/products/{queries,productSSR}.ts`, `src/seo/schema/*` (và dòng export tương ứng trong `src/seo/schema.ts`), `src/types/order/OrderItem.ts`, `src/types/products/{BestSellerProduct ,ProductImageGallery.types}.ts`                   | Đều là code sót lại từ giai đoạn client-fetching trước khi chuyển sang Next.js App Router Server Components & Service layer; loại bỏ để codebase gọn gàng và nhất quán một luồng dữ liệu. |
| **Cấu hình trùng lặp / sai chỗ**      | `eslint.config.mjs`, alias `@features/*` trong `tsconfig.json`, block `compilerOptions` trong `package.json`                                                                                                                                                                                                                                                                                                      | Hợp nhất cấu hình ESLint về một file `eslint.config.js` duy nhất và dọn các khóa cấu hình chết/sai vị trí gây nhầm lẫn cho IDE và tooling.                                                |
