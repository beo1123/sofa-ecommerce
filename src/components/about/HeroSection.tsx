import Link from "next/link";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { sofaImages } from "./images";

export default function HeroSection() {
  return (
    <section className="rounded-xl border border-brand-100 bg-bg-muted p-6 sm:p-8 lg:p-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5">
          <Heading level={1} className="text-text-default">
            Xưởng sản xuất & đóng sofa theo yêu cầu tại TP.HCM
          </Heading>

          <p className="text-sm sm:text-base leading-relaxed text-text-muted">
            Sofa Phạm Gia trực tiếp gia công khung gỗ dầu tự nhiên, bọc nệm D40 và hoàn thiện da microfiber, simili, vải
            bố theo đúng kích thước phòng khách căn hộ và nhà phố.
          </p>

          <div className="space-y-2.5 rounded-xl border border-brand-100 bg-bg-page p-4 sm:p-5">
            <p className="text-sm font-semibold text-text-default">Làm việc trực tiếp tại xưởng Bình Chánh</p>
            <ul className="space-y-1.5 text-sm text-text-muted">
              <li>• Đo đạc & tùy chỉnh kích thước theo diện tích thực tế</li>
              <li>• Xem trực tiếp khung gỗ, độ êm nệm và bảng màu da/vải</li>
              <li>• Giao lắp tận nơi tại TP.HCM, giá trực tiếp tại xưởng</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/san-pham">
              <Button size="lg">Xem mẫu sofa</Button>
            </Link>
            <Link href="/lien-he">
              <Button variant="outline" size="lg">
                Đặt lịch ghé xưởng
              </Button>
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-brand-100 bg-brand-50">
          <SafeImage
            src={sofaImages.hero}
            alt="Sofa hoàn thiện tại xưởng Sofa Phạm Gia"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
