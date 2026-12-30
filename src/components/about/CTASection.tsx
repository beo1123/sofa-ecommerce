import { IconPhone } from "@tabler/icons-react";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

export default function CTASection() {
  const phone = process.env.NEXT_PUBLIC_PHONE_URL || "0932 111 620";
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <section className="rounded-xl border border-brand-100 bg-bg-muted p-6 sm:p-10 text-center">
      <div className="mx-auto max-w-2xl space-y-4">
        <Heading level={2} className="text-text-default">
          Cần tư vấn kích thước & chất liệu sofa?
        </Heading>

        <p className="text-sm sm:text-base leading-relaxed text-text-muted">
          Gọi trực tiếp hoặc nhắn Zalo để nhận tư vấn mẫu phù hợp, báo giá tại xưởng và hẹn lịch ghé xem khung mộc.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <a href={phoneHref} className="w-full sm:w-auto">
            <Button size="lg" fullWidth leftIcon={<IconPhone size={18} stroke={1.75} />} className="tabular-nums">
              Gọi {phone}
            </Button>
          </a>
          <a href="https://zalo.me/0932111620" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" fullWidth>
              Nhắn Zalo Mr. Giang
            </Button>
          </a>
        </div>

        <p className="text-xs sm:text-sm text-text-muted">
          Xưởng mở cửa 08:00 – 20:00 (Thứ 2 – Chủ Nhật) tại C12/17, Ấp 3, Bình Chánh, TP.HCM
        </p>
      </div>
    </section>
  );
}
