import SectionHeading from "@/components/common/SectionHeading";

export default function SectionOmni() {
  return (
    <section id="omni-attributes" className="reveal">
      <SectionHeading id="omni-attributes">Các Ưu Phẩm Cốt Lõi Đặc Biệt (The Omni-Attributes)</SectionHeading>

      <p>
        Một số học giả nhận thấy các ưu phẩm &ldquo;Omni&rdquo; (Toàn...) dường như nằm trên ranh giới giữa việc có thể và không thể thông truyền. Nếu loại bỏ tiền tố &ldquo;omni&rdquo; (vô hạn), những khái niệm như quyền năng, tri thức và sự hiện diện đều có tính tương đồng trong sự tồn tại của con người. Khi thêm &ldquo;omni&rdquo;, chúng trở thành uy quyền thần linh tuyệt đối:
      </p>

      <div className="space-y-6 my-8">
        <div className="p-6 rounded-xl bg-parchment-deep/60 border border-border-light">
          <h4 className="font-heading font-bold text-purple mb-2">Sự Toàn Tri (Omniscience)</h4>
          <p className="text-[0.95rem]">Vì Thiên Chúa là Đấng Sáng Tạo tạo ra vạn vật từ thinh không (<em>ex nihilo</em>), Ngài bắt buộc phải là Đấng Toàn Tri. Ngài hiểu biết trọn vẹn đồng thời tất cả mọi sự đang xảy ra, đã xảy ra, sẽ xảy ra và tất cả những gì có thể xảy ra.</p>
        </div>
        <div className="p-6 rounded-xl bg-parchment-deep/60 border border-border-light">
          <h4 className="font-heading font-bold text-purple mb-2">Sự Toàn Năng (Omnipotence)</h4>
          <p className="text-[0.95rem]">Quyền năng vô song để thực thi vạn sự tương thích với bản thể trọn vẹn của Ngài. Thiên Chúa không bị hạn chế trong năng lực hiện thực hóa bất cứ ý định nào Ngài muốn, nhưng Ngài tuyệt đối không hành động trái với bản tính công chính và chân thật của Ngài.</p>
        </div>
        <div className="p-6 rounded-xl bg-parchment-deep/60 border border-border-light">
          <h4 className="font-heading font-bold text-purple mb-2">Sự Toàn Tại (Omnipresence)</h4>
          <p className="text-[0.95rem]">Thiên Chúa hiện diện đầy đủ, trọn vẹn tại mọi định vị không gian vật lý và các chiều kích siêu việt phi không gian.</p>
        </div>
      </div>
    </section>
  );
}
