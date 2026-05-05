import SectionHeading from "@/components/common/SectionHeading";
import TheologyTable from "@/components/common/TheologyTable";
import { scriptureTable } from "@/content/data";

export default function SectionKinhThanh() {
  return (
    <section id="khao-sat-kinh-thanh" className="reveal">
      <SectionHeading id="khao-sat-kinh-thanh">Khảo Sát Kinh Thánh Về Các Ưu Phẩm Của Thiên Chúa</SectionHeading>

      <p>
        Kinh Thánh, dù không phải là một văn bản triết học hệ thống, chứa đựng một nguồn dữ liệu phong phú và sinh động nhất về bản tính của Đấng Tạo Hóa, được mặc khải qua dòng chảy lịch sử của dân Israel và được kiện toàn nơi Đức Giêsu Kitô. Nền tảng thần học đầu tiên được đặt ra ngay từ Sáng thế ký 1:1, trong đó thuật ngữ &ldquo;sáng tạo&rdquo; (<em>bara</em>) được sử dụng một cách độc đáo và chỉ có Thiên Chúa mới là chủ thể duy nhất có khả năng thực hiện hành động này.
      </p>

      <TheologyTable
        columns={scriptureTable.columns}
        data={scriptureTable.data}
        caption="Đối chiếu các ưu phẩm với Thánh Kinh"
      />

      <p>
        Mọi thuộc tính này tỏa sáng rõ ràng và trọn vẹn nhất trong ngôi vị và công trình của Đức Kitô. Ngài là hình ảnh của Thiên Chúa vô hình, là sự hội tụ hoàn hảo của công lý thánh khiết và lòng yêu thương vô bờ bến. Sự trung tín của Ngài đã phá vỡ quyền lực của tội lỗi, và qua sự phục sinh, Ngài đánh bại kẻ thù cuối cùng là sự chết (1 Cr 15:25-26).
      </p>
    </section>
  );
}
