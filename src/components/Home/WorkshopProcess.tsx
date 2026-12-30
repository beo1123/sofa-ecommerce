import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

const PROCESS_STEPS = [
  {
    title: "Đo đạc & tư vấn dáng ghế",
    description:
      "Gửi ảnh phòng khách hoặc kích thước tường, góc L để thợ xưởng tư vấn chiều sâu lòng ngồi và lối đi hợp lý.",
  },
  {
    title: "Chọn khung, nệm & chất liệu bọc",
    description:
      "Xem mẫu da microfiber, simili hoặc vải bố trực tiếp tại xưởng Bình Chánh, kiểm tra khung gỗ dầu và nệm D40.",
  },
  {
    title: "Đóng mới & giao lắp tại TP.HCM",
    description: "Sản xuất theo đúng số đo đã chốt, kiểm tra đường may và giao lắp gọn gàng tận phòng khách.",
  },
] as const;

export default function WorkshopProcess() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5 space-y-4">
        <Heading level={2} className="text-text-default">
          Đóng sofa chuẩn kích thước phòng khách
        </Heading>
        <p className="text-sm sm:text-base leading-relaxed text-text-muted">
          Làm việc trực tiếp với xưởng giúp bạn chủ động kích thước từng centimet, chọn đúng chất liệu phù hợp gia đình
          có trẻ nhỏ hoặc thú cưng.
        </p>
        <div className="pt-1">
          <a href="https://zalo.me/0932111620" target="_blank" rel="noopener noreferrer" className="inline-block">
            <Button size="md">Nhắn Zalo gửi kích thước</Button>
          </a>
        </div>
      </div>

      <div className="lg:col-span-7 divide-y divide-brand-100 border-y border-brand-100">
        {PROCESS_STEPS.map((step) => (
          <div key={step.title} className="py-5 first:pt-4 last:pb-4">
            <h3 className="text-base sm:text-lg font-semibold text-text-default">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
