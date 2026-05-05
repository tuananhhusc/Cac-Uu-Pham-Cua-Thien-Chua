import SectionHeading from "@/components/common/SectionHeading";
import TheologyTable from "@/components/common/TheologyTable";
import { historicalTable } from "@/content/data";

export default function SectionLichSu() {
  return (
    <section id="chieu-kich-lich-su" className="reveal">
      <SectionHeading id="chieu-kich-lich-su">Chiều Kích Lịch Sử Và Nhận Thức Luận Của Khái Niệm &ldquo;Ưu Phẩm&rdquo;</SectionHeading>

      <p>
        Việc sử dụng các thuật ngữ thần học để mô tả Thiên Chúa đã trải qua một quá trình tiến hóa phức tạp, chịu ảnh hưởng sâu sắc từ sự giao thoa giữa mặc khải Kinh Thánh và triết học Hy Lạp. Từ những thế kỷ đầu tiên, các tín biểu của Giáo hội, chẳng hạn như Tín biểu Cêsarê, Tín biểu Nixêa, và Tín biểu Nixêa-Constantinopolis, đã tập trung vào việc định hình các ưu phẩm cốt lõi như sự Toàn Năng (<em>omnipotens/pantokrator</em>) để khẳng định quyền tối thượng của Thiên Chúa trước các tà thuyết.
      </p>

      <p>
        Để suy xuất ra các thuộc tính này từ các dữ kiện mặc khải và quan sát tự nhiên, thần học kinh viện từ thời Trung Cổ đã thiết lập ba phương pháp luận hợp lý (<em>rational methods</em>) căn bản:
      </p>

      <div className="space-y-4 my-6 pl-4">
        <div className="gold-accent-left">
          <p className="font-semibold text-purple font-heading text-sm mb-1">Con đường Tuyệt hảo (Via Eminentiae)</p>
          <p className="text-[0.95rem]">Phương pháp lấy những phẩm chất cao quý nhất của nhân loại (như tình yêu, sự khôn ngoan) và gán chúng cho Thiên Chúa ở trạng thái hoàn hảo tuyệt đối.</p>
        </div>
        <div className="gold-accent-left">
          <p className="font-semibold text-purple font-heading text-sm mb-1">Con đường Phủ định (Via Negationis)</p>
          <p className="text-[0.95rem]">Hoạt động bằng cách loại bỏ mọi sự bất toàn, hữu hạn và khiếm khuyết của con người khỏi khái niệm về Thiên Chúa; ví dụ, vì con người thay đổi và phải chết, Thiên Chúa phải là Đấng bất biến và vĩnh cửu.</p>
        </div>
        <div className="gold-accent-left">
          <p className="font-semibold text-purple font-heading text-sm mb-1">Con đường Nguyên nhân (Via Causalitatis)</p>
          <p className="text-[0.95rem]">Suy luận về các thuộc tính của Nguyên nhân Đầu tiên (Thiên Chúa) thông qua việc quan sát những hiệu ứng trong thế giới tự nhiên, nơi sự hùng vĩ và trật tự của vũ trụ phản chiếu vinh quang và quyền năng của Đấng Sáng Tạo.</p>
        </div>
      </div>

      <TheologyTable
        columns={historicalTable.columns}
        data={historicalTable.data}
        caption="Tiến trình phát triển thuật ngữ 'Ưu Phẩm' trong lịch sử thần học"
      />

      <p>
        Sự chuyển dịch từ &ldquo;Danh xưng&rdquo; sang &ldquo;Ưu phẩm&rdquo; không chỉ là sự thay đổi về mặt ngữ nghĩa, mà còn đánh dấu sự trưởng thành của thần học hệ thống, nơi các nhà tư tưởng nỗ lực giải thích cách thức các đặc tính đa dạng có thể tồn tại trong một bản thể thần linh duy nhất mà không phá vỡ sự đơn thuần tuyệt đối của Ngài.
      </p>
    </section>
  );
}
