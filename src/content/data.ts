export interface ContentSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export const historicalTable = {
  columns: [
    { header: "Giai Đoạn Thần Học", accessor: "period" },
    { header: "Tác Giả Tiêu Biểu", accessor: "authors" },
    { header: "Thuật Ngữ", accessor: "term" },
    { header: "Nhận Định", accessor: "note", className: "min-w-[260px]" },
  ],
  data: [
    { period: "Nửa đầu Thế kỷ 13 (1155–1227)", authors: "Peter Lombard, Alexander of Hales, Bonaventure", term: "\"Danh xưng\" (Names / Nomen)", note: "Các nhà thần học thời kỳ này không sử dụng thuật ngữ \"ưu phẩm\" mà gọi các đặc tính thần linh là những \"danh xưng\" của Thiên Chúa." },
    { period: "Giai đoạn chuyển tiếp (sau 1230)", authors: "Moses Maimonides (bản dịch Latinh)", term: "\"Ưu phẩm\" (Attributes)", note: "Mang triết lý Do Thái giáo vào không gian học thuật Latinh, tạo tiền đề cho các phân tích khái niệm chi tiết hơn." },
    { period: "Nửa sau Thế kỷ 13 (1240–1250)", authors: "Albert the Great, Thomas Aquinas", term: "\"Ưu phẩm\" (Attributum)", note: "Được giới thiệu vào các bài bình giảng về sách Sentences. Thuật ngữ trở thành tiêu chuẩn cho giới học giả moderni." },
  ],
};

export const scriptureTable = {
  columns: [
    { header: "Ưu Phẩm", accessor: "attribute" },
    { header: "Ý Nghĩa Thần Học", accessor: "meaning", className: "min-w-[240px]" },
    { header: "Phân Đoạn Kinh Thánh", accessor: "scripture" },
  ],
  data: [
    { attribute: "Đấng Tự Hữu (I AM)", meaning: "Khẳng định bản thể độc lập, vĩnh cửu, không nguồn gốc.", scripture: "Xuất Hành 3:14; Giăng 8:58" },
    { attribute: "Đấng Toàn Tri", meaning: "Thấu suốt mọi tư tưởng, hành động và vạn vật.", scripture: "Thi Thiên 139:1-6; 1 Giăng 3:20; Hê-bơ-rơ 4:11-13" },
    { attribute: "Đấng Toàn Tại", meaning: "Sự hiện diện bao trùm, không bị giới hạn.", scripture: "Thi Thiên 139:7-12; Giê-rê-mi 23:23-24" },
    { attribute: "Đấng Toàn Năng", meaning: "Thực hiện những điều kỳ diệu vượt quá sự hiểu biết.", scripture: "Gióp 42:2; Giê-rê-mi 32:17; Thi Thiên 115:3" },
    { attribute: "Sự Thánh Khiết", meaning: "Bản thể hoàn toàn tinh sạch, vinh quang chói lọi.", scripture: "Xuất Hành 15:11; Khải Huyền 4:8" },
    { attribute: "Tính Bất Biến", meaning: "Bản tính trung tín, giao ước vững bền.", scripture: "Ma-la-chi 3:6-18; Hê-bơ-rơ 13:8; Gia-cơ 1:17" },
    { attribute: "Tính Vĩnh Cửu", meaning: "Đấng Alpha và Omega, tồn tại trước và sau vạn vật.", scripture: "Khải Huyền 1:4-8; Thi Thiên 90" },
    { attribute: "Sự Khôn Ngoan", meaning: "Thiết lập thế giới và định hướng lịch sử cứu chuộc.", scripture: "Giê-rê-mi 10:12; Gia-cơ 1:5; Đa-ni-ên 2:20-22" },
    { attribute: "Sự Công Lý", meaning: "Đấng xét xử công minh, không thiên vị.", scripture: "Phục Truyền 32:4; Thi Thiên 7:17; Rô-ma 3:25-26" },
    { attribute: "Tình Yêu", meaning: "Trao ban Người Con duy nhất cho nhân loại.", scripture: "1 Giăng 4:8; Giăng 3:16; Rô-ma 5:8" },
  ],
};

export const references: string[] = [
  "Have God's Attributes Changed Your Life Yet? - The Gospel Coalition, https://www.thegospelcoalition.org/article/gods-attributes-life/",
  "What Makes God \"God\"? | Catholic Answers Podcasts, https://www.catholic.com/audio/cot/what-makes-god-god-a-k-a-gods-most-important-attribute",
  "Divine Simplicity - Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/entries/divine-simplicity/",
  "12 đặc tính của Đức Chúa Trời - Oneway Radio, https://oneway.vn/tin-tuc/12-dac-tinh-cua-duc-chua-troi-50240.html",
  "The Incommunicable Attributes of God | InterVarsity, https://intervarsity.org/blog/incommunicable-attributes-god",
  "Các Ưu Phẩm Của Thiên Chúa Theo Thánh Tôma Aquinô - GIÁO XỨ TÂN VIỆT, http://giaoxutanviet.com/cac-uu-pham-cua-thien-chua-theo-thanh-toma-aquino/",
  "Divine Attributes Introduction: Thomas Aquinas - Brill, https://brill.com/display/book/9789004478084/B9789004478084_s006.pdf",
  "20: What are the 8 attributes of God? - Pints With Aquinas, https://pintswithaquinas.libsyn.com/20-what-are-the-8-attributes-of-god",
  "The Divine Attributes in Aquinas - Project MUSE, https://muse.jhu.edu/article/638081/summary",
  "Systematic Theology – Paterology (6) – Incommunicable and Communicable Attributes, https://orthopathos.wordpress.com/2015/09/13/systematic-theology-paterology-6-incommunicable-and-communicable-attributes/",
  "The Divine Attributes (Aquinas 101) - YouTube, https://www.youtube.com/watch?v=53wHJiGoBpI",
  "The Attributes of God - The Gospel Coalition, https://www.thegospelcoalition.org/essay/the-attributes-of-god/",
  "Classification of the attributes of God - Theopedia, https://theopedia.com/classification-of-the-attributes-of-god",
  "What are the communicable and incommunicable attributes of God? | GotQuestions.org, https://www.gotquestions.org/communicable-incommunicable-attributes.html",
  "Cơ Đốc Nhân - Những Thuộc Tính Của Đức Chúa Trời, https://sites.google.com/site/codocnhandn/",
  "Knowing God's Attributes Is More Practical Than You Think - Radical, https://radical.net/article/knowing-gods-attributes-is-more-practical-than-you-think/",
  "The Attributes of God: Who God Is & Why It Matters - Logos Bible Study, https://www.logos.com/grow/nook-attributes-of-god/",
  "Divine attributes and their theological implications | Fiveable, https://fiveable.me/introduction-christianity/unit-2/divine-attributes-theological-implications/study-guide/ncFke5XcHaPYgRRs",
  "Attributes of God - Crossway, https://uploads.crossway.org/extra/pdf-attributes-of-god-chart-january-2024.pdf",
  "Counseling Theology - The Attributes of God - Reformed & Confessional, https://www.reformconfess.com/blog/attributes-of-god",
  "Praying the Names and Attributes of God - The Navigators, https://www.navigators.org/resource/praying-names-attributes-god/",
  "31 Scriptures about the Attributes of God | Sweet To The Soul, https://sweettothesoul.com/blog/2022/02/09/31-scriptures-about-the-attributes-of-god",
  "God's Attributes - The Clever Catholic, https://www.clevercatholic.com/god-s-attributes",
  "Tiết 1: Tôi tin kính Đức Chúa Trời (199-231) - Augustinô, https://augustino.net/giao-ly-so-199-231",
  "Đức Giê-su Ki-tô – Đường Củng Cố Đức Tin - Hội Đồng Giám Mục Việt Nam, https://hdgmvietnam.com/chi-tiet/duc-gie-su-ki-to",
  "Attributes of God - Christ Community Church, https://ccclife.org/attributesofgod/",
  "Attributes of God From A to Z | ThePreachersWord, https://thepreachersword.com/2018/08/16/attributes-of-god-from-a-z/",
  "10 Things You Should Know about God's Attributes | Crossway, https://www.crossway.org/articles/10-things-you-should-know-about-gods-attributes/",
  "Lòng Thương Xót: Kinh Thánh Và Thần Học | Giáo Phận Thanh Hóa, https://giaophanthanhhoa.net/kinh-thanh/long-thuong-xot-kinh-thanh-va-than-hoc-21502.html",
  "Lòng Thương Xót Của Chúa Qua Sự Trung Tín & Thứ Tha, https://www.liengiaophan.de/tam-linh/",
  "Lòng Thương Xót Của Thiên Chúa Được Biểu Tỏ Trong Phụng Vụ, https://www.thoisuthanhoc.net/2016/03/long-thuong-xot-cua-thien-chua-uoc-bieu.html",
  "Bài 23: Các đặc tính của Hội Thánh Công Giáo, https://bangiaolyhangbot.wordpress.com/2017/05/25/bai-23-cac-dac-tinh-cua-hoi-thanh-cong-giao/",
  "7 Key Differences Between Protestant and Catholic Doctrine - DTS Voice, https://voice.dts.edu/article/7-key-differences-between-protestant-and-catholic-doctrine/",
  "Do Catholics and Protestants believe in the same God? - GoThereFor.com, https://gotherefor.com/offer.php?intid=29537",
  "Catholics vs Protestants: God Intended the Conflict - Reddit, https://www.reddit.com/r/DebateReligion/comments/1pli8wa/",
  "Divine attributes in a trinitarian key | Deetlefs - Verbum et Ecclesia, https://verbumetecclesia.org.za/index.php/ve/article/view/2665/5982",
  "The Paradox Of The Divine Attributes - Reddit, https://www.reddit.com/r/DebateAChristian/comments/1jgao2l/",
  "Theodicies - Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/entries/theodicies/",
  "Theodicy: An Overview - DBU, https://www.dbu.edu/mitchell/_documents/theodicy-overview-010.pdf",
];
