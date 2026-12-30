import Link from "next/link";
import { IconArrowUpRight, IconPhone } from "@tabler/icons-react";
import Button from "../ui/Button";
import { SafeImage } from "../ui/SafeImage";

const BANNER_URL =
  "https://res.cloudinary.com/dujhkokxp/image/upload/v1780828202/photo-1583847268964-b28dc8f51f92_yhftyj.avif";

export function Hero() {
  return (
    <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left Editorial Column (6 cols) */}
      <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center gap-4 sm:gap-5">
        <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] text-text-default leading-[1.15]">
          Đóng sofa theo kích thước phòng khách tại TP.HCM
        </h1>

        <p className="max-w-xl text-sm sm:text-base leading-relaxed text-text-muted">
          Xưởng Sofa Phạm Gia sản xuất trực tiếp theo số đo căn hộ và nhà phố — tùy chỉnh khung gỗ dầu, nệm D40 và chất
          liệu da hoặc vải ngay tại xưởng Bình Chánh.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
          <Link href="/san-pham" className="w-full sm:w-auto">
            <Button size="lg" fullWidth rightIcon={<IconArrowUpRight size={18} stroke={1.75} />}>
              Xem mẫu sofa
            </Button>
          </Link>

          <a href="tel:0932111620" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              leftIcon={<IconPhone size={18} stroke={1.75} />}
              className="tabular-nums">
              Gọi 0932 111 620
            </Button>
          </a>
        </div>

        <p className="text-xs sm:text-sm text-text-muted">
          Hoặc{" "}
          <a
            href="https://zalo.me/0932111620"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-400 underline underline-offset-4 hover:text-brand-300">
            nhắn Zalo gửi kích thước phòng khách
          </a>{" "}
          để xưởng báo giá trực tiếp.
        </p>
      </div>

      {/* Right Visual Column (6 cols) */}
      <div className="order-1 lg:order-2 lg:col-span-6 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] w-full overflow-hidden rounded-xl border border-brand-100 bg-brand-50">
        <SafeImage
          src={BANNER_URL}
          alt="Mẫu sofa phòng khách đóng tại xưởng Sofa Phạm Gia TP.HCM"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
          priority
        />
      </div>
    </div>
  );
}
