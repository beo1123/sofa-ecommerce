import Link from "next/link";
import Heading from "@/components/ui/Heading";
import { SafeImage } from "../ui/SafeImage";
import Button from "../ui/Button";

export function BrandMessage() {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* IMAGE */}
      <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-brand-100 bg-brand-50">
        <SafeImage
          src="https://res.cloudinary.com/dujhkokxp/image/upload/v1780828200/photo-1684165610413-2401399e0e59_z45sm9.avif"
          alt="Chất liệu da và khung gỗ tại xưởng Sofa Phạm Gia"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {/* TEXT */}
      <div className="lg:col-span-6 flex flex-col justify-center gap-4">
        <Heading level={2} className="text-text-default">
          Khung gỗ dầu tự nhiên, nệm D40 và vỏ bọc chọn tận tay
        </Heading>

        <p className="text-sm sm:text-base leading-relaxed text-text-muted">
          Khách hàng có thể ghé trực tiếp xưởng tại Bình Chánh để kiểm tra độ chắc của khung gỗ dầu, ngồi thử độ đàn hồi
          của nệm D40 và so màu da microfiber, simili hay vải bố dưới ánh sáng thực tế trước khi đặt đóng.
        </p>

        <div className="pt-1">
          <Link href="/gioi-thieu" className="inline-block w-full sm:w-auto">
            <Button variant="outline" size="lg" fullWidth>
              Tìm hiểu về xưởng
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
