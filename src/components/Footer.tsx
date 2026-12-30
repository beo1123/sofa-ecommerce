// components/Footer.tsx
import React from "react";
import Container from "@/components/ui/Container";
import Link from "next/link";
import { getSharedCategories } from "@/lib/cache/categories";

export default async function Footer() {
  const categories = await getSharedCategories();
  const socialLinks = [
    ["Facebook", process.env.NEXT_PUBLIC_FACEBOOK_URL],
    ["Instagram", process.env.NEXT_PUBLIC_INSTAGRAM_URL],
    ["TikTok", process.env.NEXT_PUBLIC_TIKTOK_URL],
  ].filter(([, href]) => Boolean(href));

  return (
    <footer className="mt-16 border-t border-brand-100 bg-bg-muted text-text-muted">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* 1. Xưởng Sofa Phạm Gia */}
          <div className="space-y-3 lg:col-span-4">
            <h4 className="text-base font-bold text-brand-400">Sofa Phạm Gia</h4>
            <p className="text-sm leading-relaxed">
              Xưởng sản xuất và đóng sofa phòng khách theo yêu cầu trực tiếp tại TP.HCM. Tùy chỉnh kích thước, khung gỗ
              dầu, nệm D40 và chất liệu da/vải theo từng không gian căn hộ, nhà phố.
            </p>
            <div className="space-y-1 pt-1 text-sm text-text-default">
              <p>
                <span className="text-text-muted">Địa chỉ xưởng:</span> C12/17, Ấp 3, Bình Chánh, TP. Hồ Chí Minh
              </p>
              <p>
                <span className="text-text-muted">Giờ mở cửa:</span> 08:00 – 20:00 (Thứ 2 – Chủ Nhật)
              </p>
            </div>
          </div>

          {/* 2. Danh mục sản phẩm */}
          <div className="lg:col-span-3">
            <h4 className="mb-3 text-sm font-semibold text-text-default">Danh mục sofa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/san-pham" className="transition-colors hover:text-brand-400">
                  Tất cả mẫu sofa
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/san-pham?category=${cat.slug}`} className="transition-colors hover:text-brand-400">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Chính sách & Hỗ trợ */}
          <div className="lg:col-span-3">
            <h4 className="mb-3 text-sm font-semibold text-text-default">Chính sách & Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              {[
                ["Giới thiệu xưởng", "/gioi-thieu"],
                ["Kinh nghiệm chọn sofa", "/bai-viet"],
                ["Chính sách bảo hành", "/chinh-sach-bao-hanh"],
                ["Chính sách vận chuyển", "/chinh-sach-van-chuyen"],
                ["Chính sách thanh toán", "/chinh-sach-thanh-toan"],
                ["Chính sách đổi trả", "/chinh-sach-doi-tra"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-brand-400">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Tư vấn trực tiếp */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 text-sm font-semibold text-text-default">Tư vấn trực tiếp</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <a href="tel:0932111620" className="font-semibold tabular-nums text-brand-400 hover:text-brand-300">
                0932 111 620
              </a>
              <a
                href="https://zalo.me/0932111620"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-brand-400">
                Nhắn Zalo Mr. Giang
              </a>
              <Link href="/lien-he" className="transition-colors hover:text-brand-400">
                Gửi kích thước báo giá
              </Link>
              {socialLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand-400">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bản quyền */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-brand-100 py-6 text-xs text-text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Sofa Phạm Gia — Xưởng đóng sofa tại TP.HCM.</p>
          <p>
            Hotline:{" "}
            <a href="tel:0932111620" className="font-medium tabular-nums text-brand-400 hover:underline">
              0932 111 620
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
