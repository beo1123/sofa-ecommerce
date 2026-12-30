import Link from "next/link";
import { IconPhone } from "@tabler/icons-react";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

export default function HomeContactCta() {
  return (
    <div className="rounded-xl border border-brand-100 bg-bg-muted p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 space-y-2.5">
          <Heading level={2} className="text-text-default">
            Cần báo giá theo kích thước phòng khách?
          </Heading>
          <p className="text-sm sm:text-base leading-relaxed text-text-muted">
            Ghé trực tiếp xưởng tại{" "}
            <span className="font-medium text-text-default">C12/17, Ấp 3, Bình Chánh, TP.HCM</span> (08:00 – 20:00 mỗi
            ngày) hoặc gửi ảnh phòng khách qua Zalo để Mr. Giang tư vấn phương án phù hợp.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap gap-3 lg:justify-end">
          <a href="tel:0932111620" className="w-full sm:w-auto">
            <Button size="lg" fullWidth leftIcon={<IconPhone size={18} stroke={1.75} />} className="tabular-nums">
              Gọi 0932 111 620
            </Button>
          </a>
          <Link href="/lien-he" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" fullWidth>
              Gửi form tư vấn
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
