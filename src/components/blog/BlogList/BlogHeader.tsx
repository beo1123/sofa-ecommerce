import Link from "next/link";
import Heading from "@/components/ui/Heading";

export default function BlogHeader() {
  return (
    <section className="border-b border-brand-100 pb-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-text-muted">
        <Link href="/" className="hover:text-brand-300">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="font-medium text-brand-400">Kinh nghiệm chọn sofa</span>
      </nav>
      <Heading level={1} className="mt-2 text-text-default">
        Kinh nghiệm chọn & bảo quản sofa
      </Heading>
      <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-text-muted">
        Chia sẻ thực tế từ xưởng Sofa Phạm Gia về cách đo kích thước phòng khách, chọn chất liệu da/vải và giữ phom nệm
        bền đẹp.
      </p>
    </section>
  );
}
