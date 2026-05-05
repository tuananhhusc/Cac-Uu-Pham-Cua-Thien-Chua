import SectionHeading from "@/components/common/SectionHeading";
import BlockQuote from "@/components/common/BlockQuote";

export default function SectionUngDung() {
  return (
    <section id="ung-dung-thuc-tien" className="reveal">
      <SectionHeading id="ung-dung-thuc-tien">Ứng Dụng Thực Tiễn Của Các Ưu Phẩm Trong Đời Sống Đức Tin</SectionHeading>

      <p>
        Đích đến cuối cùng của thần học về các ưu phẩm không dừng lại ở việc thỏa mãn trí tò mò trí thức, mà là tạo ra một sức mạnh biến đổi tâm hồn, chi phối đời sống thực hành luân lý, cầu nguyện và phụng vụ của Kitô giáo.
      </p>

      <SectionHeading id="nen-tang-tam-ly" level={3}>Kiến Tạo Nền Tảng Tâm Lý và Niềm Tin</SectionHeading>
      <p>
        Nhận thức về Sự Tự Hữu, Sự Vĩnh Cửu và Tính Bất Biến cung cấp một mỏ neo kiên cố cho linh hồn giữa một xã hội đầy biến động. Vì Thiên Chúa là nguồn suối bất tận của hạnh phúc thánh khiết, tín hữu có thể vững tin rằng chỉ có Ngài mới đủ khả năng làm trái tim họ thỏa mãn đến tận cùng. Các lời hứa, giao ước và sự tha thứ của Ngài trong Kinh Thánh vẫn giữ nguyên hiệu lực vào ngày hôm nay cũng như trong hàng tỷ năm sắp tới.
      </p>

      <SectionHeading id="cau-nguyen" level={3}>Định Hình Chiều Sâu Của Sự Cầu Nguyện</SectionHeading>
      <p>
        Hiểu biết về sự Toàn Tri và Toàn Tại triệt tiêu mọi nỗ lực giả tạo hay đạo đức giả khi đến trước mặt Chúa. Cầu nguyện không phải là để cung cấp thông tin cho Thiên Chúa, mà là sự thuận phục hoàn toàn, sự trung thực phơi bày mọi nỗi sợ hãi, tội lỗi và khao khát trước sự hiện diện liên tục của Ngài.
      </p>

      <SectionHeading id="luan-ly" level={3}>Tham Vấn Tâm Lý Học Cơ Đốc và Luân Lý</SectionHeading>
      <p>
        Các thuộc tính đạo đức của Chúa như sự Công Chính, Cơn Thịnh Nộ, Lòng Thương Xót và Sự Thánh Khiết là cơ sở cốt lõi cho mục vụ tham vấn và luân lý xã hội. Vì Thiên Chúa là sự thật và định nghĩa công lý, người tín hữu bị ràng buộc bởi mệnh lệnh phải sống trung thực, theo đuổi sự công bằng.
      </p>

      <SectionHeading id="phung-tho" level={3}>Sự Phụng Thờ và Tôn Vinh</SectionHeading>
      <BlockQuote source="Mt 11:29">
        &ldquo;Ta hiền lành và khiêm nhường trong lòng&rdquo; — Lời tuyên bố của Chúa Giêsu phá vỡ mọi quan niệm trần tục về quyền lực.
      </BlockQuote>
      <p>
        Tri thức đúng đắn về Thiên Chúa là phương tiện tối thượng để dâng cho Ngài vinh quang xứng đáng, và là cội nguồn của niềm vui thực sự.
      </p>

      {/* Conclusion */}
      <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-purple-faint to-gold-faint border border-border-gold">
        <h3 className="font-heading text-xl font-bold text-purple mb-4">Tổng Kết</h3>
        <p className="text-[0.95rem] leading-relaxed">
          Việc khám phá các ưu phẩm của Thiên Chúa là một tiến trình thăng hoa liên tục của lý trí và tâm linh. Dù tiếp cận qua hệ thống hữu thể luận khắt khe của truyền thống Tôma, hệ thống phân loại sư phạm của thần học Cải chánh, hay qua góc nhìn Ba Ngôi tương quan đương đại, tất cả đều hòa quyện để phác họa nên một bức chân dung huy hoàng về Đấng Tối Cao. Nơi Ngài, sự vĩ đại siêu việt của Đấng Toàn Năng, Đấng Bất Biến, Đấng Tự Hữu không hề làm lu mờ, mà trái lại, làm nổi bật lên vẻ đẹp của một tình yêu nội tại, một lòng thương xót thẳm sâu tuôn đổ không ngừng vào dòng chảy lịch sử của nhân loại.
        </p>
      </div>
    </section>
  );
}
