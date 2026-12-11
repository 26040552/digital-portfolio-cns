/* =========================================================
   COMPLETE LESSONS DATA — ĐỖ GIA HÂN (26040552)
   Nguồn đối chiếu:
   - 1.4_BT1 đến 6.4_BT4
   - Tong_Hop_Ngoai_Bai_Tap_Cong_Nghe_So(1).pdf
   ========================================================= */

/* Bảng cấu hình link Google Docs riêng cho từng bài (1 đến 6).
   Để chuỗi rỗng "" nếu bài chưa có link; app.js sẽ tự động ẩn nút. */
const GOOGLE_DOCS_LINKS = {
  1: 'https://docs.google.com/document/d/1pRymVE0rc1OZRa0ywrcMZA8FacmKzsOOCATl6klYzCo/edit',
  2: 'https://docs.google.com/document/d/1w7MHMBG3hSivVZYmJET05qu__YJU7qKgKjjh_QqgrEA/edit',
  3: 'https://docs.google.com/document/d/1GAfqZpD3Jt_U2fM3Qd60A7LXOtIkiHgiD4g-nVv8jG0/edit',
  4: 'https://docs.google.com/document/d/1ucgSFk3lo8lUmI2zLmW8VnwciOlNIC-kP-NUo9HyBmw/edit',
  5: 'https://docs.google.com/document/d/1jk1iW-aYw12_CEUv71uLAJg2KN5prxhqKuZbeJOJdDU/edit',
  6: 'https://docs.google.com/document/d/1HifXy49KNccQ1O7vdx0uA9g2VrGBJltNQueYFq6n1sA/edit'
};

const SHARED_LINKS = [
  {
    label: 'Liên kết lớp học tham chiếu (LMS VNU)',
    url: 'https://lms.vnu.edu.vn/learn/lop-hoc/chi-tiet/2e957abb-32e8-44d8-8ed4-a3a3678cc49f'
  }
];

/* Helper to render an interactive clickable screenshot figure */
function fig(src, caption, tall = false) {
  const safeSrc = src.replace(/'/g, "\\'");
  const safeCap = caption.replace(/'/g, "\\'");
  const heightCls = tall ? 'max-h-[540px] object-contain bg-y2kWhite' : 'max-h-72 object-cover object-top';
  return `
    <figure class="evidence-figure my-3" onclick="openLightbox('${safeSrc}', '${safeCap}')">
      <img src="${src}" alt="${caption}" loading="lazy" class="${heightCls}" />
      <figcaption class="px-3 py-2 text-xs font-y2k-code text-y2kMuted border-t border-y2kLavender/60 flex items-center justify-between gap-2 bg-y2kWhite">
        <span>${caption}</span>
        <span class="text-y2kIris font-bold shrink-0">Phóng to ⤢</span>
      </figcaption>
    </figure>
  `;
}

/* Helper to render a copyable prompt box */
function promptBox(id, label, text) {
  return `
    <div class="prompt-box my-2.5">
      <div class="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-y2kPeriwinkle/30">
        <span class="text-xs font-y2k-code font-bold text-y2kPeach">${label}</span>
        <button
          type="button"
          onclick="copyPromptText('${id}', this)"
          class="copy-btn px-2.5 py-1 rounded-lg text-[11px] font-y2k-code cursor-pointer"
        >
          Sao chép Prompt
        </button>
      </div>
      <pre id="${id}" class="whitespace-pre-wrap text-xs sm:text-sm font-y2k-code text-y2kWhite/95 leading-relaxed">${text}</pre>
    </div>
  `;
}

/* Bài 2 structured 10 sources for interactive filtering */
const BAI2_SOURCES = [
  {
    stt: 1,
    title: 'Stańczak & Augenstein (2021)',
    paper: 'A survey on gender bias in natural language processing',
    type: 'Pre-print',
    typeLabel: 'Bài báo Khoa học / Pre-print',
    authorsOrg: '<strong>Tác giả:</strong> K. Stańczak &amp; I. Augenstein (Giáo sư ĐH Copenhagen).<br/><strong>NXB:</strong> arXiv (ĐH Cornell).',
    method: 'Tổng quan hệ thống (Systematic Survey), phân loại các định nghĩa và phép đo bias trong NLP.',
    citations: '<strong>Trích dẫn:</strong> &gt;150+.<br/><strong>Cập nhật:</strong> 2021 (giai đoạn Transformer bùng nổ).',
    prosCons: '<strong>Ưu điểm:</strong> Khái quát hóa toàn diện bức tranh lý thuyết về bias trong NLP.<br/><strong>Nhược điểm:</strong> Là bản pre-print, chưa qua phản biện tạp chí chính thức.',
    rank: 'Cao (A)',
    rankGroup: 'Cao'
  },
  {
    stt: 2,
    title: 'The Oxford Handbook of the Foundations and Regulation of Generative AI (2026)',
    paper: 'Sách chuyên khảo chuẩn hóa Generative AI',
    type: 'Sách chuyên khảo',
    typeLabel: 'Sách chuyên khảo',
    authorsOrg: '<strong>Tác giả:</strong> Nhóm chuyên gia quốc tế.<br/><strong>NXB:</strong> Oxford University Press (OUP Oxford).',
    method: 'Phân tích lý thuyết, chính sách pháp lý và nền tảng chuẩn hóa AI tạo sinh.',
    citations: '<strong>Trích dẫn:</strong> Tài liệu mới công bố.<br/><strong>Cập nhật:</strong> 2026 (Rất mới).',
    prosCons: '<strong>Ưu điểm:</strong> Uy tín học thuật tuyệt đối từ NXB hàng đầu thế giới.<br/><strong>Nhược điểm:</strong> Tập trung vào chính sách/quản lý hơn kĩ thuật mô hình.',
    rank: 'Rất cao',
    rankGroup: 'Rất cao'
  },
  {
    stt: 3,
    title: 'Kotek, Dockum & Sun (2023)',
    paper: 'Gender bias and stereotypes in large language models',
    type: 'Hội thảo',
    typeLabel: 'Bài báo Hội thảo khoa học',
    authorsOrg: '<strong>Tác giả:</strong> H. Kotek, R. Dockum, D. Sun (Nhà ngôn ngữ học &amp; Dữ liệu).<br/><strong>NXB:</strong> ACM (Collective Intelligence).',
    method: 'Thực nghiệm định lượng đo lường khuôn mẫu giới (stereotypes) trên các mô hình LLMs.',
    citations: '<strong>Trích dẫn:</strong> Trích dẫn tốt trong mảng LLM.<br/><strong>Cập nhật:</strong> 2023.',
    prosCons: '<strong>Ưu điểm:</strong> Đánh giá trực tiếp trên các mô hình LLMs hiện đại (GPT series).<br/><strong>Nhược điểm:</strong> Quy mô tập mẫu câu hỏi thực nghiệm ở mức vừa phải.',
    rank: 'Rất cao',
    rankGroup: 'Rất cao'
  },
  {
    stt: 4,
    title: 'Vig et al. (2020)',
    paper: 'Investigating gender bias in language models using causal mediation analysis',
    type: 'Hội thảo',
    typeLabel: 'Bài báo Hội thảo khoa học',
    authorsOrg: '<strong>Tác giả:</strong> Nhóm nghiên cứu ĐH Harvard &amp; Salesforce Research.<br/><strong>NXB:</strong> NeurIPS (Hội thảo Top 1 về AI/ML).',
    method: 'Phân tích can thiệp nguyên nhân (Causal Mediation Analysis) giải thích cơ chế neural.',
    citations: '<strong>Trích dẫn:</strong> &gt;250+.<br/><strong>Cập nhật:</strong> 2020.',
    prosCons: '<strong>Ưu điểm:</strong> Phương pháp toán học đột phá giúp "mổ xẻ" cơ chế nội tại của AI.<br/><strong>Nhược điểm:</strong> Yêu cầu năng lực tính toán và lý thuyết cao.',
    rank: 'Rất cao',
    rankGroup: 'Rất cao'
  },
  {
    stt: 5,
    title: 'Dinan et al. (2020)',
    paper: 'Queens are powerful too: Mitigating gender bias in dialogue generation',
    type: 'Hội thảo',
    typeLabel: 'Bài báo Hội thảo khoa học',
    authorsOrg: '<strong>Tác giả:</strong> Nhóm nghiên cứu Meta AI (FAIR).<br/><strong>NXB:</strong> EMNLP (Hội thảo Top 1 về NLP).',
    method: 'Thực nghiệm thu thập dữ liệu hội thoại và kỹ thuật giảm bias (counterfactual data augmentation).',
    citations: '<strong>Trích dẫn:</strong> &gt;200+.<br/><strong>Cập nhật:</strong> 2020.',
    prosCons: '<strong>Ưu điểm:</strong> Giải pháp giảm thiểu định kiến có tính ứng dụng thực tiễn cao cho Chatbot.<br/><strong>Nhược điểm:</strong> Thực nghiệm chủ yếu trên dữ liệu tiếng Anh.',
    rank: 'Rất cao',
    rankGroup: 'Rất cao'
  },
  {
    stt: 6,
    title: 'Shang et al. (2025)',
    paper: 'Can LLMs deeply detect complex malicious queries? A framework for jailbreaking via obfuscating intent',
    type: 'Tạp chí',
    typeLabel: 'Bài báo Tạp chí chuyên ngành',
    authorsOrg: '<strong>Tác giả:</strong> S. Shang, X. Zhao, Z. Jiang et al.<br/><strong>NXB:</strong> <em>The Computer Journal</em> (Oxford / BCS, Q2).',
    method: 'Thực nghiệm tấn công Black-box Jailbreak (IntentObfuscator) kiểm thử trên ChatGPT-4, Qwen.',
    citations: '<strong>Trích dẫn:</strong> Bài mới công bố.<br/><strong>Cập nhật:</strong> 2025.',
    prosCons: '<strong>Ưu điểm:</strong> Thực nghiệm chặt chẽ, số liệu thuyết phục trên 100M người dùng ChatGPT.<br/><strong>Nhược điểm:</strong> Thiên về khía cạnh An toàn mạng/Jailbreak hơn Gender Bias.',
    rank: 'Rất cao',
    rankGroup: 'Rất cao'
  },
  {
    stt: 7,
    title: 'Bartl et al. (2025)',
    paper: 'Gender bias in natural language processing and computer vision: A comparative survey',
    type: 'Tạp chí',
    typeLabel: 'Bài báo Tạp chí chuyên ngành',
    authorsOrg: '<strong>Tác giả:</strong> M. Bartl, A. Mandal, S. Leavy, S. Little.<br/><strong>NXB:</strong> <em>ACM Computing Surveys</em> (ACM, Q1 / IF rất cao).',
    method: 'So sánh đối chiếu (Comparative Survey) giữa hai lĩnh vực xử lý ngôn ngữ và thị giác máy tính.',
    citations: '<strong>Trích dẫn:</strong> Công bố 2025.<br/><strong>Cập nhật:</strong> 2025.',
    prosCons: '<strong>Ưu điểm:</strong> Tạp chí Review danh giá nhất Khoa học máy tính; tầm nhìn đa lĩnh vực.<br/><strong>Nhược điểm:</strong> Dung lượng dài, đòi hỏi tổng hợp lượng kiến thức lớn.',
    rank: 'Rất cao',
    rankGroup: 'Rất cao'
  },
  {
    stt: 8,
    title: 'Lu et al. (2020)',
    paper: 'Gender bias in neural natural language processing',
    type: 'Sách chuyên khảo',
    typeLabel: 'Chương sách chuyên khảo',
    authorsOrg: '<strong>Tác giả:</strong> K. Lu, P. Mardziel, A. Datta (ĐH Carnegie Mellon - CMU).<br/><strong>NXB:</strong> Springer International Publishing.',
    method: 'Phân tích định lượng định kiến giới trong không gian nhúng từ (Word Embeddings).',
    citations: '<strong>Trích dẫn:</strong> &gt;90+.<br/><strong>Cập nhật:</strong> 2020.',
    prosCons: '<strong>Ưu điểm:</strong> Nền tảng lý thuyết vững chắc từ trường ĐH hàng đầu về máy tính (CMU).<br/><strong>Nhược điểm:</strong> Chưa bao quát sâu mô hình sinh (Generative AI) thế hệ 2023+.',
    rank: 'Cao',
    rankGroup: 'Cao'
  },
  {
    stt: 9,
    title: 'Sharma, Dey & Sinha (2021)',
    paper: 'Evaluating gender bias in natural language inference',
    type: 'Pre-print',
    typeLabel: 'Bài báo Khoa học / Pre-print',
    authorsOrg: '<strong>Tác giả:</strong> S. Sharma, M. Dey, K. Sinha (ĐH McGill / Viện Mila).<br/><strong>NXB:</strong> arXiv (ĐH Cornell).',
    method: 'Đánh giá thực nghiệm định kiến giới trên bài toán Suy luận Ngôn ngữ Tự nhiên (NLI).',
    citations: '<strong>Trích dẫn:</strong> Trích dẫn khá trong mảng NLI.<br/><strong>Cập nhật:</strong> 2021.',
    prosCons: '<strong>Ưu điểm:</strong> Đi sâu giải quyết một tác vụ cụ thể trong xử lý ngôn ngữ.<br/><strong>Nhược điểm:</strong> Chưa xuất bản trên tạp chí chuyên ngành có phản biện kín.',
    rank: 'Khá/Cao',
    rankGroup: 'Khá/Cao'
  },
  {
    stt: 10,
    title: 'Costa-Jussà (2019)',
    paper: 'An analysis of gender bias studies in natural language processing',
    type: 'Tạp chí',
    typeLabel: 'Bài báo Tạp chí chuyên ngành',
    authorsOrg: '<strong>Tác giả:</strong> Marta R. Costa-Jussà (Chuyên gia uy tín về NLP).<br/><strong>NXB:</strong> <em>Nature Machine Intelligence</em> (Nature Publishing Group, Q1).',
    method: 'Phân tích meta-analysis và bình luận khoa học về lịch sử nghiên cứu bias trong NLP.',
    citations: '<strong>Trích dẫn:</strong> &gt;180+.<br/><strong>Cập nhật:</strong> 2019 (Mang tính định hướng nền tảng).',
    prosCons: '<strong>Ưu điểm:</strong> Công bố trên Tạp chí Nature danh giá nhất thế giới; tầm nhìn chiến lược.<br/><strong>Nhược điểm:</strong> Dung lượng ngắn (Perspective/Analysis article).',
    rank: 'Rất cao',
    rankGroup: 'Rất cao'
  }
];

const LESSONS_DATA = [
  /* =========================================================
     BÀI 1: 1.4_BT1
     ========================================================= */
  {
    id: 1,
    code: '1.4_BT1',
    title: 'Bài 1: Máy tính và các thiết bị ngoại vi',
    subtitle: 'BÁO CÁO THỰC HÀNH THAO TÁC CƠ BẢN VỚI TỆP TIN VÀ THƯ MỤC — Môn học: Nhập môn Công nghệ số | Hệ điều hành Windows',
    tag: 'Windows · File & Folder',
    pipelineShort: 'Tổ chức không gian lưu trữ và an toàn tệp tin',
    pipelineValue: 'Nền tảng kỷ luật quản lý dữ liệu cá nhân',
    extraGoal: 'Xây dựng nền tảng tổ chức dữ liệu có kỷ luật, đặt tên chuẩn quy ước và thao tác quản lý tệp an toàn trên hệ điều hành Windows để không thất lạc tài liệu ở các học phần tiếp theo.',
    extraLesson: 'Kỷ luật đặt tên tệp/thư mục (như ThucHanh_hotensinhvien, GhiChuQuanTrong.txt, TaiLieu) và phân biệt rõ Copy/Cut/Delete/Shift+Delete/Restore giúp giảm rủi ro mất dữ liệu và tạo thói quen làm việc ngăn nắp ngay từ bước cơ bản nhất.',
    evidenceCount: 14,
    attachedLinks: SHARED_LINKS,
    sections: [
      {
        heading: '📌 MỤC TIÊU VÀ YÊU CẦU BÀI THỰC HÀNH',
        bodyHtml: `
          <p>Tài liệu này ghi lại chi tiết quy trình thực hành thao tác với tệp tin và thư mục trên hệ điều hành Windows. Sinh viên thực hiện đầy đủ các bước từ khởi tạo, đổi tên, sao chép, di chuyển cho đến quản lý tệp tin trong Thùng rác (Recycle Bin).</p>
        `
      },
      {
        heading: 'NỘI DUNG QUY TRÌNH THỰC HÀNH (12 BƯỚC KÈM MINH CHỨNG)',
        bodyHtml: `
          <div class="space-y-5">
            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 1: Mở File Explorer</p>
              <p class="mt-1">Nhấn tổ hợp phím <strong>Windows + E</strong> hoặc nhấp vào biểu tượng thư mục màu vàng trên thanh tác vụ (<strong>Taskbar</strong>) để khởi động trình quản lý tệp tin <strong>File Explorer</strong>.</p>
              ${fig('assets/evidence/b1_01_obj57.jpg', 'Minh chứng Bước 1: Biểu tượng File Explorer trên thanh Taskbar Windows')}
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 2: Truy cập ổ đĩa / thư mục thực hành</p>
              <p class="mt-1">Ở cột bên trái (<strong>Navigation Pane</strong>), nhấp vào <strong>This PC</strong>, sau đó nhấp đúp vào một ổ đĩa không phải ổ hệ thống (ví dụ: ổ <strong>D:</strong> hoặc <strong>E:</strong>). Nếu máy tính chỉ có ổ <strong>C:</strong>, truy cập vào thư mục <strong>Documents</strong>.</p>
              ${fig('assets/evidence/b1_02_obj79.jpg', 'Minh chứng Bước 2: Mở Quick Access / Local Disk (D:) từ Desktop')}
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 3: Tạo thư mục mới</p>
              <p class="mt-1">Nhấp chuột phải vào một khoảng trống trong thư mục -&gt; chọn <strong>New</strong> -&gt; chọn <strong>Folder</strong>. Đặt tên thư mục theo cú pháp <strong>ThucHanh_hotensinhvien</strong> (ví dụ: <strong>ThucHanh_DoGiaHan</strong>), sau đó nhấn <strong>Enter</strong>.</p>
              ${fig('assets/evidence/b1_03_obj85.png', 'Minh chứng Bước 3: Tạo thư mục ThucHanh_DoGiaHan trong Local Disk (D:)')}
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 4: Truy cập vào thư mục vừa tạo</p>
              <p class="mt-1">Nhấp đúp chuột vào thư mục <strong>ThucHanh_DoGiaHan</strong> vừa khởi tạo để mở thư mục.</p>
              ${fig('assets/evidence/b1_04_obj91.png', 'Minh chứng Bước 4: Mở vào bên trong thư mục ThucHanh_DoGiaHan')}
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 5: Tạo tệp tin văn bản</p>
              <p class="mt-1">Nhấp chuột phải vào khoảng trống bên trong thư mục -&gt; chọn <strong>New</strong> -&gt; chọn <strong>Text Document</strong>. Đặt tên tệp tin là <strong>GhiChu.txt</strong> và nhấn <strong>Enter</strong>.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                ${fig('assets/evidence/b1_05_obj92.jpg', 'Minh chứng Bước 5a: Menu chuột phải New → Text Document')}
                ${fig('assets/evidence/b1_06_obj100.png', 'Minh chứng Bước 5b: Tệp GhiChu.txt được khởi tạo')}
              </div>
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 6: Đổi tên tệp tin</p>
              <p class="mt-1">Nhấp chuột phải vào tệp <strong>GhiChu.txt</strong> -&gt; chọn <strong>Rename</strong> (hoặc nhấn phím <strong>F2</strong>). Đổi tên tệp thành <strong>GhiChuQuanTrong.txt</strong> và nhấn <strong>Enter</strong>.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                ${fig('assets/evidence/b1_07_obj106.jpg', 'Minh chứng Bước 6a: Chọn Rename trên GhiChu.txt')}
                ${fig('assets/evidence/b1_08_obj107.png', 'Minh chứng Bước 6b: Tệp sau khi đổi tên thành GhiChuQuanTrong.txt')}
              </div>
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 7: Tạo thư mục con</p>
              <p class="mt-1">Trong thư mục <strong>ThucHanh_DoGiaHan</strong>, nhấp chuột phải vào khoảng trống -&gt; chọn <strong>New</strong> -&gt; chọn <strong>Folder</strong>. Đặt tên thư mục con là <strong>TaiLieu</strong> và nhấn <strong>Enter</strong>.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                ${fig('assets/evidence/b1_09_obj114.png', 'Minh chứng Bước 7a: Khởi tạo New folder')}
                ${fig('assets/evidence/b1_10_obj117.png', 'Minh chứng Bước 7b: Đặt tên thư mục con là TaiLieu')}
              </div>
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 8: Sao chép tệp tin (Copy &amp; Paste)</p>
              <ul class="list-disc pl-5 mt-1 space-y-1">
                <li>Nhấp chuột phải vào tệp <strong>GhiChuQuanTrong.txt</strong> -&gt; chọn <strong>Copy</strong> (hoặc chọn tệp rồi nhấn <strong>Ctrl + C</strong>).</li>
                <li>Nhấp đúp vào thư mục <strong>TaiLieu</strong>, nhấp chuột phải vào khoảng trống bên trong -&gt; chọn <strong>Paste</strong> (hoặc nhấn <strong>Ctrl + V</strong>).</li>
              </ul>
              <p class="mt-1"><strong>Kết quả:</strong> Xuất hiện một bản sao của tệp <strong>GhiChuQuanTrong.txt</strong> bên trong thư mục <strong>TaiLieu</strong>.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                ${fig('assets/evidence/b1_11_obj123.png', 'Minh chứng Bước 8a: Copy tệp GhiChuQuanTrong.txt')}
                ${fig('assets/evidence/b1_12_obj124.png', 'Minh chứng Bước 8b: Paste vào thư mục con TaiLieu')}
              </div>
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 9: Di chuyển tệp tin (Cut &amp; Paste)</p>
              <ul class="list-disc pl-5 mt-1 space-y-1">
                <li>Quay lại thư mục <strong>ThucHanh_DoGiaHan</strong>. Nhấp chuột phải -&gt; <strong>New</strong> -&gt; <strong>Text Document</strong>, tạo một tệp mới tên là <strong>DiChuyen.txt</strong>.</li>
                <li>Nhấp chuột phải vào tệp <strong>DiChuyen.txt</strong> -&gt; chọn <strong>Cut</strong> (hoặc chọn tệp rồi nhấn <strong>Ctrl + X</strong>).</li>
                <li>Nhấp đúp vào thư mục <strong>TaiLieu</strong>, nhấp chuột phải vào khoảng trống -&gt; chọn <strong>Paste</strong> (hoặc nhấn <strong>Ctrl + V</strong>).</li>
              </ul>
              <p class="mt-1"><strong>Kết quả:</strong> Tệp gốc <strong>DiChuyen.txt</strong> đã biến mất khỏi vị trí cũ và chuyển sang vị trí mới trong thư mục <strong>TaiLieu</strong>.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                ${fig('assets/evidence/b1_14_obj132.png', 'Minh chứng Bước 9a: Cut tệp DiChuyen.txt')}
                ${fig('assets/evidence/b1_16_obj137.png', 'Minh chứng Bước 9b: DiChuyen.txt đã nằm trong thư mục TaiLieu')}
              </div>
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 10: Xóa tệp tin vào Thùng rác</p>
              <p class="mt-1">Trong thư mục <strong>TaiLieu</strong>, nhấp chuột phải vào tệp <strong>GhiChuQuanTrong.txt</strong> -&gt; chọn <strong>Delete</strong> (hoặc nhấn phím <strong>Delete</strong>). Tệp tin sẽ được chuyển tạm thời vào Thùng rác (<strong>Recycle Bin</strong>).</p>
              ${fig('assets/evidence/b1_17_obj145.png', 'Minh chứng Bước 10: Xóa GhiChuQuanTrong.txt vào Recycle Bin')}
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 11: Xóa vĩnh viễn tệp tin</p>
              <p class="mt-1">Trong thư mục <strong>TaiLieu</strong>, chọn tệp <strong>DiChuyen.txt</strong>, nhấn giữ phím <strong>Shift + Delete</strong>. Hộp thoại cảnh báo xuất hiện xác nhận xóa vĩnh viễn. Nhấp <strong>Yes</strong> để xóa tệp mà không chuyển qua Thùng rác.</p>
              ${fig('assets/evidence/b1_18_obj146.png', 'Minh chứng Bước 11: Hộp thoại xác nhận xóa vĩnh viễn Shift + Delete')}
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-y2kWhite border border-y2kLavender/80">
              <p class="font-bold text-y2kDeep">Bước 12: Khôi phục tệp tin từ Thùng rác (Recycle Bin)</p>
              <p class="mt-1">Tìm biểu tượng <strong>Recycle Bin</strong> trên màn hình nền (<strong>Desktop</strong>), nhấp đúp để mở. Tìm tệp <strong>GhiChuQuanTrong.txt</strong> đã xóa trước đó, nhấp chuột phải vào tệp và chọn <strong>Restore</strong>. Tệp sẽ tự động quay trở lại vị trí ban đầu (thư mục <strong>TaiLieu</strong>).</p>
              ${fig('assets/evidence/b1_19_obj156.jpg', 'Minh chứng Bước 12: Khôi phục GhiChuQuanTrong.txt từ Recycle Bin về đúng thư mục gốc')}
            </div>
          </div>
        `
      }
    ]
  },

  /* =========================================================
     BÀI 2: 2.4_BT2
     ========================================================= */
  {
    id: 2,
    code: '2.4_BT2',
    title: 'Bài 2: Khai thác dữ liệu và thông tin',
    subtitle: 'BÁO CÁO THU THẬP VÀ ĐÁNH GIÁ ĐỘ TIN CỦA NGUỒN THÔNG TIN KHOA HỌC — Chủ đề: Định kiến giới và An toàn trong NLP & LLMs',
    tag: 'Academic Search · 10 Sources',
    pipelineShort: 'Thẩm định độ tin cậy đa nguồn & khoảng trống nghiên cứu',
    pipelineValue: 'Nền tảng chọn lọc bằng chứng khoa học tin cậy',
    extraGoal: 'Rèn năng lực truy xuất, sàng lọc và xếp hạng độ tin cậy của 10 nguồn khoa học đa dạng (từ tạp chí Q1, hội thảo hàng đầu, sách chuyên khảo đến bản thảo mở) phục vụ chủ đề định kiến giới và an toàn mô hình ngôn ngữ lớn.',
    extraLesson: 'Không phải nguồn nào có bề ngoài học thuật cũng có cùng mức độ kiểm chứng; việc đánh giá theo tác giả, nhà xuất bản, phương pháp thực nghiệm, trích dẫn và tính cập nhật giúp nhận diện rõ khoảng trống nghiên cứu (như lỗ hổng đánh lừa ý định phức tạp và chuẩn mực quản lý AI).',
    evidenceCount: 0,
    attachedLinks: SHARED_LINKS,
    sections: [
      {
        heading: 'I. GIỚI THIỆU CHỦ ĐỀ VÀ PHẠM VI TÌM KIẾM',
        bodyHtml: `
          <p><strong>Chủ đề nghiên cứu:</strong> Định kiến giới và An toàn trong Xử lý Ngôn ngữ Tự nhiên &amp; Mô hình Ngôn ngữ Lớn (Gender Bias and Safety in Natural Language Processing &amp; Large Language Models)</p>
          <p><strong>Ngành học:</strong> Ngôn ngữ học / Ngôn ngữ học Máy tính (Computational Linguistics) / Khoa học Máy tính</p>
          <p><strong>Người thực hiện:</strong> Đỗ Gia Hân (Mã số sinh viên: 26040552)</p>

          <p class="mt-3 font-bold text-y2kDeep">1. Lý do chọn chủ đề (Rationale)</p>
          <p class="mt-1">Trong kỷ nguyên trí tuệ nhân tạo (AI) bùng nổ, Xử lý Ngôn ngữ Tự nhiên (Natural Language Processing - NLP) và các Mô hình Ngôn ngữ Lớn (Large Language Models - LLMs) như ChatGPT, Claude, LLaMA đã trở thành công cụ cốt lõi trong giao tiếp, sáng tạo nội dung và giáo dục. Tuy nhiên, các mô hình này thường vô tình học và khuếch đại các định kiến giới (<strong>gender bias</strong>) cũng như các khuôn mẫu văn hóa xuất hiện trong dữ liệu huấn luyện. Việc nghiên cứu cơ chế phát sinh, phương pháp đo lường, kỹ thuật giảm thiểu định kiến giới, cũng như đánh giá khả năng nhận diện các truy vấn độc hại của LLMs là một hướng đi mang tính thời sự, thách thức cao và có ý nghĩa quan trọng đối với cả Ngôn ngữ học Ứng dụng lẫn An toàn AI.</p>

          <p class="mt-3 font-bold text-y2kDeep">2. Phạm vi và chiến lược tìm kiếm</p>
          <p class="mt-1"><strong>Từ khóa tìm kiếm (Keywords):</strong> <code>"Gender bias in NLP"</code>, <code>"Language models stereotypes"</code>, <code>"Causal mediation analysis gender bias"</code>, <code>"Mitigating bias in dialogue generation"</code>, <code>"Jailbreaking LLMs obfuscating intent"</code>, <code>"Gender bias comparative survey NLP CV"</code>.</p>
          <p class="mt-1"><strong>Phạm vi thời gian:</strong> Ưu tiên các nghiên cứu được công bố trong giai đoạn <strong>2019 – 2026</strong> nhằm bắt kịp tốc độ phát triển cực nhanh của mô hình Transformer và AI tạo sinh (Generative AI).</p>
          <p class="mt-1"><strong>Phạm vi nguồn tài liệu (Khai thác đủ 4 loại nguồn theo yêu cầu):</strong></p>
          <ul class="list-disc pl-5 mt-1 space-y-1">
            <li><strong>Cơ sở dữ liệu học thuật:</strong> Google Scholar, ACM Digital Library, arXiv (Đại học Cornell).</li>
            <li><strong>Tạp chí khoa học chuyên ngành:</strong> <em>Nature Machine Intelligence</em> (Springer Nature), <em>ACM Computing Surveys</em> (ACM, Q1), <em>The Computer Journal</em> (Oxford University Press).</li>
            <li><strong>Sách chuyên khảo / Hội thảo hàng đầu:</strong> <em>NeurIPS</em>, <em>EMNLP</em>, <em>ACM Collective Intelligence Conference</em>, Nhà xuất bản Đại học Oxford (<em>OUP Oxford</em>), Springer.</li>
            <li><strong>Nguồn mở / Bản thảo tiền xuất bản (Pre-prints):</strong> Các công trình nghiên cứu mở trên kho lưu trữ arXiv từ các viện nghiên cứu lớn (Copenhagen, McGill/Mila).</li>
          </ul>
        `
      },
      {
        heading: 'II. ĐÁNH GIÁ ĐỘ TIN CỦA NGUỒN THÔNG TIN',
        bodyHtml: `
          <p>Độ tin cậy của 10 tài liệu thu thập được đánh giá khắt khe và hệ thống dựa trên <strong>5 tiêu chí cốt lõi</strong>:</p>
          <ul class="list-disc pl-5 mt-2 space-y-1.5">
            <li><strong>Tác giả (Author):</strong> Uy tín học thuật, chỉ số trích dẫn, đơn vị công tác của tác giả (các Đại học hàng đầu như Harvard, Copenhagen, CMU, McGill hoặc các phòng lab lớn như Meta AI, Salesforce Research).</li>
            <li><strong>Cơ quan / Nhà xuất bản (Publisher / Affiliation):</strong> Các tổ chức/NXB danh tiếng thế giới (ACM, IEEE, Oxford University Press, Springer, Nature Publishing Group).</li>
            <li><strong>Phương pháp nghiên cứu (Methodology):</strong> Tính thực chứng, độ minh bạch của quy trình thực nghiệm (Causal mediation analysis, Black-box jailbreaking, Systematic review, Counterfactual data augmentation).</li>
            <li><strong>Trích dẫn (Citations):</strong> Số lượng và chất lượng trích dẫn từ cộng đồng khoa học quốc tế (kiểm tra trên Google Scholar).</li>
            <li><strong>Tính cập nhật (Currency):</strong> Xuất bản trong giai đoạn <strong>2019 – 2026</strong>, phản ánh trực tiếp các mô hình ngôn ngữ thế hệ mới.</li>
          </ul>
        `
      },
      {
        heading: 'III. BẢNG TỔNG HỢP VÀ XẾP HẠNG ĐỘ TIN CỦA CÁC NGUỒN THÔNG TIN',
        bodyHtml: `
          <div id="bai2-interactive-wrapper">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-3 p-3.5 rounded-xl bg-y2kPeach/35 border border-y2kLavender">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-y2k-code font-bold text-y2kDeep">Lọc phân loại:</span>
                <button type="button" onclick="filterBai2('all', this)" class="b2-filter-btn px-2.5 py-1 rounded-lg text-xs font-y2k-code font-bold bg-y2kIris text-y2kWhite cursor-pointer">Tất cả (10)</button>
                <button type="button" onclick="filterBai2('Tạp chí', this)" class="b2-filter-btn px-2.5 py-1 rounded-lg text-xs font-y2k-code font-bold bg-y2kWhite text-y2kDeep border border-y2kLavender cursor-pointer">Tạp chí (3)</button>
                <button type="button" onclick="filterBai2('Hội thảo', this)" class="b2-filter-btn px-2.5 py-1 rounded-lg text-xs font-y2k-code font-bold bg-y2kWhite text-y2kDeep border border-y2kLavender cursor-pointer">Hội thảo (3)</button>
                <button type="button" onclick="filterBai2('Sách chuyên khảo', this)" class="b2-filter-btn px-2.5 py-1 rounded-lg text-xs font-y2k-code font-bold bg-y2kWhite text-y2kDeep border border-y2kLavender cursor-pointer">Sách chuyên khảo (2)</button>
                <button type="button" onclick="filterBai2('Pre-print', this)" class="b2-filter-btn px-2.5 py-1 rounded-lg text-xs font-y2k-code font-bold bg-y2kWhite text-y2kDeep border border-y2kLavender cursor-pointer">Pre-print (2)</button>
              </div>
              <input
                type="search"
                id="b2-search-input"
                oninput="searchBai2(this.value)"
                placeholder="Tìm tác giả, từ khóa (vd: NeurIPS, Q1)..."
                class="px-3 py-1.5 rounded-lg border border-y2kLavender bg-y2kWhite text-xs sm:text-sm text-y2kInk focus:outline-none focus:border-y2kIris w-full sm:w-64"
              />
            </div>
            <div class="overflow-x-auto rounded-xl border border-y2kLavender">
              <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
                <thead class="bg-y2kDeep text-y2kWhite">
                  <tr>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">STT</th>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tên tài liệu &amp; Tác giả</th>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">Phân loại nguồn</th>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tiêu chí 1: Tác giả &amp; Cơ quan xuất bản</th>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tiêu chí 2: Phương pháp nghiên cứu</th>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tiêu chí 3: Trích dẫn &amp; Cập nhật</th>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tổng quan Đánh giá &amp; Ưu / Nhược điểm</th>
                    <th class="p-2.5 border-b border-y2kPeriwinkle/30">Phân hạng Độ tin cậy</th>
                  </tr>
                </thead>
                <tbody id="b2-sources-tbody" class="divide-y divide-y2kLavender/60">
                  <!-- Rendered dynamically by JS -->
                </tbody>
              </table>
            </div>
          </div>
        `
      },
      {
        heading: 'IV. ĐÁNH GIÁ TỔNG KẾT VÀ KẾT LUẬN',
        bodyHtml: `
          <p><strong>1. Chất lượng và độ tin cậy của bộ tài liệu:</strong> 10 tài liệu thu thập được có độ tin cậy đạt mức <strong>Cao đến Rất cao</strong>. Danh mục bao gồm:</p>
          <ul class="list-disc pl-5 mt-1.5 space-y-1">
            <li><strong>6 bài báo khoa học xuất sắc</strong> đăng trên các tạp chí Q1 và hội thảo hàng đầu (<em>Nature Machine Intelligence</em>, <em>ACM Computing Surveys</em>, <em>The Computer Journal</em>, <em>NeurIPS</em>, <em>EMNLP</em>).</li>
            <li><strong>2 sách / chương sách chuyên khảo</strong> từ các Nhà xuất bản học thuật hàng đầu (<em>Oxford University Press</em>, <em>Springer</em>).</li>
            <li><strong>2 bài báo nghiên cứu mở (Pre-prints)</strong> từ các đơn vị đào tạo uy tín (<em>Đại học Copenhagen</em>, <em>Đại học McGill / Viện Mila</em>).</li>
          </ul>
          <p class="mt-3 font-bold text-y2kDeep">2. Khoảng trống nghiên cứu (Research Gap) rút ra:</p>
          <p class="mt-1">Qua việc tổng hợp 10 tài liệu trên, nhận thấy nghiên cứu về định kiến giới trong NLP đã phát triển từ việc đo lường đơn giản trong vector nhúng từ (Lu et al., 2020) sang phân tích nguyên nhân nội tại (Vig et al., 2020) và đánh giá trên LLMs (Kotek et al., 2023). Tuy nhiên, rào cản lớn nhất hiện nay là:</p>
          <ul class="list-disc pl-5 mt-1 space-y-1">
            <li>Các mô hình ngôn ngữ lớn (LLMs) vẫn dễ bị "bẫy" hoặc che giấu ý định độc hại khi đối mặt với các câu hỏi phức tạp (Shang et al., 2025).</li>
            <li>Cần xây dựng các khung pháp lý và chuẩn hóa toàn cầu để quản lý Generative AI một cách công bằng và không định kiến (<em>Oxford Handbook</em>, 2026).</li>
          </ul>
        `
      },
      {
        heading: 'V. DANH MỤC TÀI LIỆU THAM KHẢO (ĐỊNH DẠNG HARVARD)',
        bodyHtml: `
          <ol class="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
            <li>Bartl, M., Mandal, A., Leavy, S. and Little, S., 2025. Gender bias in natural language processing and computer vision: A comparative survey. <em>ACM Computing Surveys</em>, 57(6), pp.1-36.</li>
            <li>Costa-Jussà, M.R., 2019. An analysis of gender bias studies in natural language processing. <em>Nature Machine Intelligence</em>, 1(11), pp.495-496.</li>
            <li>Dinan, E., Fan, A., Williams, A., Urbanek, J., Kiela, D. and Weston, J., 2020. Queens are powerful too: Mitigating gender bias in dialogue generation. In <em>Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP)</em> (pp. 8173-8188).</li>
            <li>Kotek, H., Dockum, R. and Sun, D., 2023. Gender bias and stereotypes in large language models. In <em>Proceedings of the ACM collective intelligence conference</em> (pp. 12-24).</li>
            <li>Lu, K., Mardziel, P., Wu, F., Amancharla, P. and Datta, A., 2020. Gender bias in neural natural language processing. In <em>Logic, language, and security: essays dedicated to Andre Scedrov on the occasion of his 65th birthday</em> (pp. 189-202). Cham: Springer International Publishing.</li>
            <li><em>The Oxford Handbook of the Foundations and Regulation of Generative AI</em>. (2026). Oxford: OUP Oxford.</li>
            <li>Shang, S., Zhao, X., Yao, Z., Yao, Y., Su, L., Fan, Z., Zhang, X. và Jiang, Z. (2025) 'Can LLMs deeply detect complex malicious queries? A framework for jailbreaking via obfuscating intent', <em>The Computer Journal</em>, 68(5), tr. 460–478.</li>
            <li>Sharma, S., Dey, M. and Sinha, K., 2021. Evaluating gender bias in natural language inference. <em>arXiv preprint arXiv:2105.05541</em>.</li>
            <li>Stanczak, K. and Augenstein, I., 2021. A survey on gender bias in natural language processing. <em>arXiv preprint arXiv:2112.14168</em>.</li>
            <li>Vig, J., Gehrmann, S., Belinkov, Y., Qian, S., Nevo, D., Singer, Y. and Shieber, S., 2020. Investigating gender bias in language models using causal mediation analysis. <em>Advances in Neural Information Processing Systems (NeurIPS)</em>, 33, pp.12388-12401.</li>
          </ol>
        `
      }
    ]
  },

  /* =========================================================
     BÀI 3: 3.4_BT2
     ========================================================= */
  {
    id: 3,
    code: '3.4_BT2',
    title: 'Bài 3: Tổng quan về trí tuệ nhân tạo',
    subtitle: 'BÁO CÁO THỰC HÀNH PROMPT ENGINEERING TRONG HỌC TẬP HÀN LÂM — Chủ đề tích hợp: Kính thông minh (AI Smart Glasses) & Sự minh bạch kép (Dual Transparency) trong Giáo dục Đại học',
    tag: 'Prompt Engineering · C-A-R-E-S',
    pipelineShort: 'Kỹ thuật định hướng ngữ cảnh và mức độ tư duy',
    pipelineValue: 'Nâng chất lượng khai thác AI phục vụ học sâu',
    extraGoal: 'Khám phá cách thiết kế prompt có cấu trúc (vai trò, chuỗi suy luận, ví dụ mẫu, ràng buộc định dạng) trên tài liệu Corbin et al. (2026) để nâng cao chất lượng tóm tắt, giải thích khái niệm trừu tượng và tạo câu hỏi theo thang Bloom.',
    extraLesson: 'Prompt mơ hồ dễ khiến AI trả lời hời hợt hoặc hiểu sai thuật ngữ chuyên ngành (như nhầm lẫn "Dual Transparency" sang minh bạch mã nguồn); định rõ ngữ cảnh, vai trò chuyên môn và bước lập luận giúp AI trở thành công cụ phân tích sâu thay vì máy trả lời bề nổi.',
    evidenceCount: 9,
    attachedLinks: SHARED_LINKS,
    sections: [
      {
        heading: 'I. PHÂN TÍCH VÀ LỰA CHỌN TÁC VỤ HỌC TẬP',
        bodyHtml: `
          <p><strong>Tài liệu tham khảo chính:</strong> Corbin, T., Sharpe, S. &amp; Dawson, P. (2026), <em>On AI glasses and wearable AI in assessment</em>, Assessment &amp; Evaluation in Higher Education.</p>
          <p class="mt-2">Để tối ưu hóa quá trình tiếp thu kiến thức và khai thác mô hình ngôn ngữ lớn (LLM), bài báo cáo lựa chọn <strong>3 tác vụ học tập cốt lõi</strong> được áp dụng trực tiếp trên tài liệu học thuật đính kèm:</p>

          <div class="grid grid-cols-1 gap-3 mt-3">
            <div class="p-4 rounded-xl bg-y2kPeach/25 border border-y2kLavender">
              <p class="font-bold text-y2kDeep">1. Tác vụ 1: Tóm tắt một tài liệu học thuật</p>
              <p class="mt-1"><strong>Mục tiêu:</strong> Trích xuất các luận điểm cốt lõi, bối cảnh lý thuyết, phương pháp luận và kết luận của bài báo nghiên cứu mà không làm mất đi tính chính xác học thuật.</p>
              <p class="mt-1"><strong>Thách thức:</strong> Tài liệu học thuật thường chứa nhiều thuật ngữ chuyên ngành, lập luận phức tạp và cấu trúc nhiều tầng liên kết. Tóm tắt quá ngắn dễ gây mất mát thông tin (<em>information loss</em>), trong khi tóm tắt quá chi tiết lại không tiết kiệm được thời gian nghiên cứu.</p>
              <p class="mt-1"><strong>Ứng dụng thực tế:</strong> Tổng quan tài liệu (Literature Review), chuẩn bị trước buổi thảo luận học thuật.</p>
            </div>

            <div class="p-4 rounded-xl bg-y2kLavender/20 border border-y2kLavender">
              <p class="font-bold text-y2kDeep">2. Tác vụ 2: Giải thích một khái niệm phức tạp ("Dual Transparency" - Minh bạch kép)</p>
              <p class="mt-1"><strong>Mục tiêu:</strong> Làm sáng tỏ khái niệm cốt lõi "Dual Transparency" (Minh bạch kép) được giới thiệu trong bài báo của Corbin et al. (2026), giúp người học hiểu rõ cả hai chiều kích: <em>Phenomenological Transparency</em> (Minh bạch hiện tượng học) và <em>Observational Transparency</em> (Minh bạch quan sát).</p>
              <p class="mt-1"><strong>Thách thức:</strong> Thuật ngữ mang tính triết học (Hiện tượng học - Phenomenology) kết hợp với công nghệ hiện đại. AI dễ đưa ra câu trả lời quá hàn lâm khó hiểu hoặc giải thích sai lệch sang sự "minh bạch dữ liệu/mã nguồn mở" của AI thông thường.</p>
              <p class="mt-1"><strong>Ứng dụng thực tế:</strong> Xây dựng khung lý thuyết, tiếp thu các khái niệm trừu tượng trong học phần Công nghệ số và Giáo dục.</p>
            </div>

            <div class="p-4 rounded-xl bg-y2kPeach/25 border border-y2kLavender">
              <p class="font-bold text-y2kDeep">3. Tác vụ 3: Tạo bộ câu hỏi ôn tập ("Smart Glasses &amp; Wearable AI in Education")</p>
              <p class="mt-1"><strong>Mục tiêu:</strong> Thiết lập bộ câu hỏi đánh giá đa cấp độ (từ nhận biết đến phân tích, đánh giá theo Thang đo Bloom) xoay quanh chủ đề ứng dụng và thách thức của kính thông minh AI trong kiểm tra đánh giá ở đại học.</p>
              <p class="mt-1"><strong>Thách thức:</strong> Tạo ra các câu hỏi phân hóa được năng lực, tránh các câu hỏi bề nổi (tố cáo/học vẹt) và tập trung vào các tình huống thực tiễn như "Bodily Adjudication" (Định đoạt thể xác) và các khía cạnh công bằng (Equity/Inclusion).</p>
              <p class="mt-1"><strong>Ứng dụng thực tế:</strong> Tự kiểm tra kiến thức (Self-assessment), chuẩn bị cho bài kiểm tra hoặc bài luận chuyên sâu.</p>
            </div>
          </div>
        `
      },
      {
        heading: 'II. XÂY DỰNG VÀ THỬ NGHIỆM CÁC PHIÊN BẢN PROMPT (KÈM ẢNH THỰC NGHIỆM GEMINI)',
        bodyHtml: `
          <div class="space-y-6">
            <!-- Tác vụ 1 -->
            <div class="p-4 sm:p-5 rounded-2xl bg-y2kWhite border border-y2kLavender">
              <h3 class="font-y2k-heading text-lg font-bold text-y2kDeep mb-2">TÁC VỤ 1: TÓM TẮT TÀI LIỆU HỌC THUẬT</h3>
              ${promptBox('p1-1', 'Prompt 1.1 (Cơ bản)', "Tóm tắt bài báo 'On AI glasses and wearable AI in assessment' cho tôi")}
              ${promptBox('p1-2', 'Prompt 1.2 (Cải tiến)', "Hãy tóm tắt bài báo học thuật 'On AI glasses and wearable AI in assessment' của Corbin et al. (2026). Bản tóm tắt cần có các phần: Mục tiêu chính của bài báo, luận điểm trung tâm, các khái niệm then chốt được nhắc đến, và kết luận của nhóm tác giả đối với tương lai của việc kiểm tra đánh giá trong giáo dục đại học. Trình bày dưới dạng các gạch đầu dòng rõ ràng.")}
              ${promptBox('p1-3', 'Prompt 1.3 (Nâng cao - Role Prompting + Chain-of-Thought + Format Constraint)', `Role: Bạn là một Giáo sư Chuyên ngành Công nghệ Giáo dục và Đánh giá Học thuật tại một đại học hàng đầu, có khả năng phân tích phản biện sâu sắc.
Task: Hãy phân tích và tóm tắt tổng quan bài báo nghiên cứu "On AI glasses and wearable AI in assessment" (Corbin, Sharpe & Dawson, 2026).
Context & Steps (Chain-of-Thought):
1. Bối cảnh & Vấn đề: Xác định tại sao sự xuất hiện của kính thông minh AI lại làm suy yếu giải pháp "ngăn cách vật lý" (physical exclusion) mà các trường đại học đang tin tưởng.
2. Khái niệm trung tâm: Trích xuất luận điểm về "Dual Transparency" và phân tích hai khía cạnh của nó.
3. Tác động & Hệ lụy: Phân tích hệ quả khi các trường chuyển từ kiểm soát thiết bị sang "Bodily Adjudication" đối với sinh viên khuyết tật hoặc sinh viên yếu thế.
4. Kết luận: Nêu kết luận của tác giả về sự sụp đổ của giải pháp ngăn cách vật lý.
Output Format:
- Executive Summary (3 câu ngắn gọn)
- Bảng phân tích 4 phần tương ứng 4 bước suy luận trên
- 3 Key Takeaways dành cho nhà quản lý giáo dục.`)}
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                ${fig('assets/evidence/b3_01_obj99.jpg', 'Minh chứng Gemini: Prompt 1.1 (Cơ bản)')}
                ${fig('assets/evidence/b3_02_obj124.jpg', 'Minh chứng Gemini: Prompt 1.2 (Cải tiến)')}
                ${fig('assets/evidence/b3_03_obj149.png', 'Minh chứng Gemini: Prompt 1.3 (Nâng cao)')}
              </div>
            </div>

            <!-- Tác vụ 2 -->
            <div class="p-4 sm:p-5 rounded-2xl bg-y2kWhite border border-y2kLavender">
              <h3 class="font-y2k-heading text-lg font-bold text-y2kDeep mb-2">TÁC VỤ 2: GIẢI THÍCH KHÁI NIỆM PHỨC TẠP ("DUAL TRANSPARENCY")</h3>
              ${promptBox('p2-1', 'Prompt 2.1 (Cơ bản)', 'Dual transparency trong bài báo là gì? Giải thích ngắn gọn.')}
              ${promptBox('p2-2', 'Prompt 2.2 (Cải tiến)', "Giải thích khái niệm 'Dual Transparency' (Minh bạch kép) được nêu trong bài báo học thuật về AI smart glasses. Hãy phân biệt rõ hai thành tố cấu thành nên nó là Phenomenological Transparency (Minh bạch hiện tượng học) và Observational Transparency (Minh bạch quan sát). Cho ví dụ thực tế với kính Ray-Ban Meta.")}
              ${promptBox('p2-3', 'Prompt 2.3 (Nâng cao - Role Prompting + Analogical Reasoning + Few-Shot Examples)', `Role: Bạn là một Chuyên gia Giảng dạy Triết học Công nghệ (Philosophy of Technology) có khả năng biến các khái niệm trừu tượng thành những ví dụ trực quan, dễ hiểu cho sinh viên năm nhất.
Task: Giải thích chuyên sâu khái niệm "Dual Transparency" (Minh bạch kép) trong văn cảnh bài báo học thuật của Corbin et al. (2026).
Technique (Few-Shot Pattern):
Ví dụ mẫu về cách giải thích khái niệm hiện tượng học:
- Khái niệm: "Cây gậy của người mù" (Merleau-Ponty).
- Giải thích: Ban đầu người dùng cảm nhận cây gậy. Khi đã quen, cây gậy trở thành công cụ để cảm nhận mặt đường -> Cây gậy trở nên "vô hình/minh bạch" trong trải nghiệm của người dùng.
Instruction:
Hãy áp dụng mô hình phân tích trên để giải thích:
1. Chiều kích 1: Phenomenological Transparency (Đối với người đeo): Sử dụng lý thuyết Body Schema (Sơ đồ cơ thể) của Merleau-Ponty.
2. Chiều kích 2: Observational Transparency (Đối với người quan sát/Giám thị): Tại sao người ngoài không thể phát hiện tín hiệu hoạt động?
3. Tổ hợp Minh bạch kép: Tại sao sự kết hợp này lại phá vỡ tính "Separability" (Khả năng tách biệt) và "Observability" (Khả năng quan sát) trong thi cử?
Constraint: Trình bày trực quan, sử dụng bảng so sánh giữa screen-based AI (AI trên máy tính) và wearable AI (AI đeo trên người).`)}
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                ${fig('assets/evidence/b3_04_obj150.jpg', 'Minh chứng Gemini: Prompt 2.1 (Cơ bản)')}
                ${fig('assets/evidence/b3_05_obj175.jpg', 'Minh chứng Gemini: Prompt 2.2 (Cải tiến)')}
                ${fig('assets/evidence/b3_06_obj196.png', 'Minh chứng Gemini: Prompt 2.3 (Nâng cao)')}
              </div>
            </div>

            <!-- Tác vụ 3 -->
            <div class="p-4 sm:p-5 rounded-2xl bg-y2kWhite border border-y2kLavender">
              <h3 class="font-y2k-heading text-lg font-bold text-y2kDeep mb-2">TÁC VỤ 3: TẠO BỘ CÂU HỎI ÔN TẬP ("SMART GLASSES IN EDUCATION")</h3>
              ${promptBox('p3-1', 'Prompt 3.1 (Cơ bản)', 'Tạo 5 câu hỏi ôn tập về chủ đề smart glasses trong thi cử từ bài báo.')}
              ${promptBox('p3-2', 'Prompt 3.2 (Cải tiến)', 'Hãy tạo bộ 5 câu hỏi ôn tập tự luận kèm đáp án chi tiết về chủ đề kính thông minh AI và thiết bị AI đeo trên người trong kiểm tra đánh giá ở giáo dục đại học dựa trên bài báo của Corbin et al. (2026). Các câu hỏi cần phân phủ rộng từ lý thuyết khái niệm đến tác động chính sách.')}
              ${promptBox('p3-3', 'Prompt 3.3 (Nâng cao - Role Prompting + Bloom\'s Taxonomy + Case-based Framing)', `Role: Bạn là Trưởng ban Khảo thí & Đảm bảo Chất lượng Giáo dục Đại học (Assessment & Academic Integrity Director).
Task: Thiết kế một bộ câu hỏi ôn tập chuyên sâu và đánh giá năng lực tư duy phản biện cho sinh viên thuộc học phần "Thiết kế Đánh giá Học thuật trong Kỷ nguyên Số".
Guidelines (Thang đo tư duy Bloom):
Hãy tạo 5 câu hỏi được gắn nhãn theo các cấp độ Bloom:
1. Level 1 (Analyze): Phân tích sự sụp đổ của hai tiền đề Separability và Observability.
2. Level 2 (Evaluate): Đánh giá rủi ro của chính sách "Bodily Adjudication" (Xét duyệt/giám sát thể xác) đối với sinh viên khuyết tật hoặc trang phục tôn giáo.
3. Level 3 (Apply/Create): Xây dựng một kịch bản đánh giá thay thế (Alternative Assessment) cho hình thức thi vấn đáp (Interactive Oral) khi kính AI trở nên phổ biến.
Output Format:
Mỗi câu hỏi phải bao gồm:
- Đề bài (kèm tình huống/case study ngắn nếu có)
- Cấp độ tư duy Bloom
- Hướng dẫn trả lời chuẩn (Rubric/Key Answer Points)
- Bẫy tư duy thường gặp (Common Misconceptions).`)}
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                ${fig('assets/evidence/b3_07_obj197.png', 'Minh chứng Gemini: Prompt 3.1 (Cơ bản)')}
                ${fig('assets/evidence/b3_08_obj211.jpg', 'Minh chứng Gemini: Prompt 3.2 (Cải tiến)')}
                ${fig('assets/evidence/b3_09_obj236.jpg', 'Minh chứng Gemini: Prompt 3.3 (Nâng cao)')}
              </div>
            </div>
          </div>
        `
      },
      {
        heading: 'III. THỬ NGHIỆM, SO SÁNH VÀ ĐÁNH GIÁ KẾT QUẢ (3 BẢNG ĐỐI CHIẾU)',
        bodyHtml: `
          <p class="mb-3">Các prompt trên đã được thử nghiệm trực tiếp trên mô hình Google Gemini với tài liệu đầu vào là bài báo <em>On AI glasses and wearable AI in assessment</em> (Corbin et al., 2026).</p>

          <p class="font-bold text-y2kDeep mb-2">1. BẢNG SO SÁNH KẾT QUẢ THỬ NGHIỆM TÁC VỤ 1 (TÓM TẮT BÀI BÁO)</p>
          <div class="overflow-x-auto rounded-xl border border-y2kLavender mb-5">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kDeep text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tiêu chí so sánh</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Prompt 1.1 (Cơ bản)</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Prompt 1.2 (Cải tiến)</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Prompt 1.3 (Nâng cao)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr><td class="p-2.5 font-bold">Độ dài &amp; Cấu trúc</td><td class="p-2.5">~150 từ, văn bản thuần (paragraph) không phân đoạn.</td><td class="p-2.5">~400 từ, chia thành các gạch đầu dòng theo mục yêu cầu.</td><td class="p-2.5">~600 từ, gồm Executive Summary, Bảng phân tích 4 bước và Key Takeaways.</td></tr>
                <tr><td class="p-2.5 font-bold">Độ chính xác nội dung</td><td class="p-2.5">Tóm tắt chung chung về AI trong thi cử, bỏ sót khái niệm cốt lõi.</td><td class="p-2.5">Nêu được lý do kính AI nguy hiểm, đề cập đến "Dual transparency".</td><td class="p-2.5">Trích xuất chính xác 100% luận điểm: phá vỡ Separability/Observability, rủi ro Bodily Adjudication.</td></tr>
                <tr><td class="p-2.5 font-bold">Độ sâu phân tích</td><td class="p-2.5">Bề nổi: "Kính AI giúp sinh viên gian lận dễ hơn trong kỳ thi".</td><td class="p-2.5">Trung bình: Phân biệt được thi viết và thi vấn đáp.</td><td class="p-2.5">Phân tích sâu sắc: Nhấn mạnh kính AI làm suy yếu ngay cả "lớp phòng thủ cuối cùng" (thi vấn đáp/thi tập trung).</td></tr>
                <tr><td class="p-2.5 font-bold">Khả năng ứng dụng</td><td class="p-2.5">Thấp, chỉ để biết sơ qua tiêu đề bài viết.</td><td class="p-2.5">Trung bình, đủ dùng cho ghi chú nhanh.</td><td class="p-2.5">Rất cao, có thể dùng trực tiếp cho Báo cáo quản lý hoặc Tổng quan tài liệu.</td></tr>
              </tbody>
            </table>
          </div>

          <p class="font-bold text-y2kDeep mb-2">2. BẢNG SO SÁNH KẾT QUẢ THỬ NGHIỆM TÁC VỤ 2 (GIẢI THÍCH "DUAL TRANSPARENCY")</p>
          <div class="overflow-x-auto rounded-xl border border-y2kLavender mb-5">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kIris text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kWhite/30">Tiêu chí so sánh</th>
                  <th class="p-2.5 border-b border-y2kWhite/30">Prompt 2.1 (Cơ bản)</th>
                  <th class="p-2.5 border-b border-y2kWhite/30">Prompt 2.2 (Cải tiến)</th>
                  <th class="p-2.5 border-b border-y2kWhite/30">Prompt 2.3 (Nâng cao)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr><td class="p-2.5 font-bold">Độ chính xác thuật ngữ</td><td class="p-2.5">Sai lệch: Giải thích nhầm thành "tính minh bạch dữ liệu của AI" và "sự công khai mã nguồn".</td><td class="p-2.5">Chính xác: Đã phân biệt được đối tượng "người dùng" và "người quan sát".</td><td class="p-2.5">Xuất sắc: Giải thích đúng gốc triết học Hiện tượng học (Merleau-Ponty) và Body Schema.</td></tr>
                <tr><td class="p-2.5 font-bold">Chiều kích 1 (Phenomenological)</td><td class="p-2.5">Chỉ nói: "Người đeo thấy thông tin trên kính".</td><td class="p-2.5">Nói được: "Công nghệ hòa vào tầm nhìn của người đeo".</td><td class="p-2.5">Phân tích sâu: "Công nghệ trở thành phương tiện để nhìn thế giới (seen through), tích hợp vào sơ đồ cơ thể".</td></tr>
                <tr><td class="p-2.5 font-bold">Chiều kích 2 (Observational)</td><td class="p-2.5">Chỉ nói: "Người ngoài khó thấy".</td><td class="p-2.5">Nói được: "Không có tín hiệu bên ngoài như nhìn vào điện thoại".</td><td class="p-2.5">Phân tích sâu: "Xóa bỏ chữ ký hành vi (behavioral signature), mắt không rời khỏi giám thị".</td></tr>
                <tr><td class="p-2.5 font-bold">Tính trực quan (Minh họa)</td><td class="p-2.5">Không có ví dụ.</td><td class="p-2.5">Ví dụ minh họa đơn giản với kính Ray-Ban Meta.</td><td class="p-2.5">Bảng so sánh đối chiếu giữa <em>Screen-based AI</em> và <em>Wearable AI</em> cực kỳ trực quan.</td></tr>
              </tbody>
            </table>
          </div>

          <p class="font-bold text-y2kDeep mb-2">3. BẢNG SO SÁNH KẾT QUẢ THỬ NGHIỆM TÁC VỤ 3 (TẠO BỘ CÂU HỎI ÔN TẬP)</p>
          <div class="overflow-x-auto rounded-xl border border-y2kLavender">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kDeep text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tiêu chí so sánh</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Prompt 3.1 (Cơ bản)</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Prompt 3.2 (Cải tiến)</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Prompt 3.3 (Nâng cao)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr><td class="p-2.5 font-bold">Chất lượng câu hỏi</td><td class="p-2.5">Cực kỳ đơn giản (Ví dụ: Smart glasses là gì? Tại sao thi vấn đáp lại bị ảnh hưởng?).</td><td class="p-2.5">Khá (Ví dụ: Nêu hai điều kiện để việc ngăn cách vật lý hoạt động?).</td><td class="p-2.5">Rất cao, dạng câu hỏi phân tích tình huống phức tạp và đánh giá chính sách.</td></tr>
                <tr><td class="p-2.5 font-bold">Phân hóa trình độ</td><td class="p-2.5">Không phân hóa (100% câu hỏi ở mức Nhận biết - Remember).</td><td class="p-2.5">Phân hóa nhẹ (Nhận biết + Thấu hiểu).</td><td class="p-2.5">Chuẩn Thang Bloom (Phân tích - Đánh giá - Sáng tạo/Áp dụng).</td></tr>
                <tr><td class="p-2.5 font-bold">Hệ thống đáp án</td><td class="p-2.5">Chỉ có câu trả lời ngắn 1-2 dòng.</td><td class="p-2.5">Có đáp án dàn ý chi tiết.</td><td class="p-2.5">Đáp án chuẩn dạng Rubric + Chỉ ra các Bẫy tư duy (Misconceptions) sinh viên hay mắc.</td></tr>
                <tr><td class="p-2.5 font-bold">Giá trị giáo dục</td><td class="p-2.5">Học vẹt, ghi nhớ thông tin bề nổi.</td><td class="p-2.5">Kiểm tra kiến thức diện rộng.</td><td class="p-2.5">Phát triển tư duy phản biện và năng lực giải quyết vấn đề thực tế.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: 'IV. PHÂN TÍCH CHUYÊN SÂU HIỆU QUẢ CỦA PROMPT ENGINEERING',
        bodyHtml: `
          <p class="font-bold text-y2kDeep">1. Tại sao Prompt Nâng cao cho kết quả vượt trội?</p>
          <ul class="list-disc pl-5 mt-1.5 space-y-2">
            <li><strong>a. Kỹ thuật Vai trò (Role Prompting) làm thay đổi không gian ngữ nghĩa (Semantic Space):</strong> Khi gán vai trò: <em>"Giáo sư Chuyên ngành Công nghệ Giáo dục"</em> hoặc <em>"Trưởng ban Khảo thí"</em>, AI không chỉ thay đổi giọng văn (tone of voice) mà còn kích hoạt các vùng tri thức chuyên sâu liên quan đến lý thuyết đánh giá, phương pháp luận nghiên cứu và quản lý giáo dục. Điều này giúp loại bỏ các câu trả lời mang tính thương mại hoặc phổ thông.</li>
            <li><strong>b. Kỹ thuật Chuỗi tư duy (Chain-of-Thought - CoT) giảm thiểu lỗi "Vội vã kết luận":</strong> Trong Tác vụ 1 và 2, việc bắt AI đi qua từng bước suy luận (Bối cảnh -&gt; Khái niệm -&gt; Hệ lụy -&gt; Kết luận) buộc mô hình phải duy trì ngữ cảnh (context retention) trong suốt quá trình tạo văn bản. Điều này ngăn AI bỏ qua các chi tiết tinh tế nhưng quan trọng như <em>Bodily Adjudication</em> hay <em>Structural Inequity</em>.</li>
            <li><strong>c. Kỹ thuật Mẫu vài ví dụ (Few-Shot Prompting) định hướng cấu trúc chính xác:</strong> Đối với khái niệm trừu tượng như "Dual Transparency" (Tác vụ 2), mô hình AI rất dễ bị nhầm lẫn với khái niệm "Transparency in AI Ethics" (Minh bạch trong đạo đức AI). Việc cung cấp ví dụ mẫu về "Cây gậy của người mù" (Merleau-Ponty) đóng vai trò như một "neo ngữ nghĩa" (semantic anchor), giúp AI hiểu chính xác rằng hướng giải thích cần dựa trên Hiện tượng học về sự tích hợp công cụ vào cơ thể.</li>
          </ul>
          <p class="mt-3 font-bold text-y2kDeep">2. Sự thất bại của Prompt Cơ bản</p>
          <p class="mt-1">Prompt cơ bản (Prompt 1.1, Prompt 2.1, Prompt 3.1) thất bại vì:</p>
          <ul class="list-disc pl-5 mt-1 space-y-1">
            <li><strong>Thiếu ranh giới ngữ cảnh (Contextual Boundaries):</strong> AI buộc phải tự suy đoán mục đích của người dùng, dẫn đến câu trả lời mang tính tổng quát, hời hợt.</li>
            <li><strong>Rủi ro Nhầm lẫn Thuật ngữ (Hallucination/Misinterpretation):</strong> Với thuật ngữ mới như "Dual Transparency", nếu không cung cấp ngữ cảnh bài báo của Corbin et al. (2026), AI sẽ tự suy diễn sang nghĩa thông thường (minh bạch mã nguồn + minh bạch dữ liệu).</li>
          </ul>
        `
      },
      {
        heading: 'V. TỔNG HỢP NGUYÊN TẮC VÀ MẸO VIẾT PROMPT HIỆU QUẢ ("KHUNG C-A-R-E-S")',
        bodyHtml: `
          <div class="rounded-2xl overflow-hidden border border-y2kLavender mb-4">
            <div class="bg-y2kDeep text-y2kWhite text-center py-2.5 font-y2k-heading font-bold tracking-wide text-sm sm:text-base">
              KHUNG NGUYÊN TẮC C-A-R-E-S
            </div>
            <div class="divide-y divide-y2kLavender/70 bg-y2kWhite text-xs sm:text-sm">
              <div class="grid grid-cols-1 sm:grid-cols-3 p-3 gap-2"><strong class="text-y2kIris font-y2k-code">C – Context</strong><span class="sm:col-span-2 text-y2kMuted">Bối cảnh học thuật rõ ràng — Luôn gắn tên tác giả, năm xuất bản và trích dẫn trực tiếp nguồn tài liệu (vd: <em>"trong bài báo của Corbin, Sharpe &amp; Dawson (2026) về kính AI trong thi cử"</em>).</span></div>
              <div class="grid grid-cols-1 sm:grid-cols-3 p-3 gap-2"><strong class="text-y2kIris font-y2k-code">A – Action &amp; Role</strong><span class="sm:col-span-2 text-y2kMuted">Vai trò &amp; Hành động cụ thể — Đặt AI vào một vị trí chuyên môn có năng lực tư duy tương ứng với độ khó tác vụ (vd: <em>"Chuyên gia Giảng dạy Triết học Công nghệ..."</em>).</span></div>
              <div class="grid grid-cols-1 sm:grid-cols-3 p-3 gap-2"><strong class="text-y2kIris font-y2k-code">R – Reasoning Steps</strong><span class="sm:col-span-2 text-y2kMuted">Chia nhỏ chuỗi tư duy (Chain of Thought) — Yêu cầu AI "suy nghĩ từng bước" (Think step-by-step) trước khi đưa ra kết luận với khái niệm phức tạp.</span></div>
              <div class="grid grid-cols-1 sm:grid-cols-3 p-3 gap-2"><strong class="text-y2kIris font-y2k-code">E – Exemplars</strong><span class="sm:col-span-2 text-y2kMuted">Cung cấp ví dụ định hướng (Few-Shot) — Đưa 1–2 ví dụ mẫu (như "Cây gậy của người mù") để neo ngữ nghĩa và định dạng tư duy.</span></div>
              <div class="grid grid-cols-1 sm:grid-cols-3 p-3 gap-2"><strong class="text-y2kIris font-y2k-code">S – Structure &amp; Constraints</strong><span class="sm:col-span-2 text-y2kMuted">Ràng buộc định dạng đầu ra — Quy định bảng so sánh, gạch đầu dòng, khung Rubric, giới hạn số từ (vd: <em>"Bảng so sánh đối chiếu giữa Screen-based AI và Wearable AI"</em>).</span></div>
            </div>
          </div>
        `
      },
      {
        heading: 'VI. PHỤ LỤC MINH HỌA: "DUAL TRANSPARENCY" & BỘ CÂU HỎI BLOOM CHI TIẾT',
        bodyHtml: `
          <div class="space-y-6">
            <div>
              <h3 class="font-y2k-heading text-lg font-bold text-y2kDeep mb-2">1. Giải thích Khái niệm "Dual Transparency" (Thu được từ Prompt 2.3)</h3>
              <p class="p-3.5 rounded-xl bg-y2kPeach/30 border border-y2kLavender"><strong>Khái niệm:</strong> Dual Transparency (Minh bạch kép) là điều kiện trong đó công nghệ AI tích hợp trên người (như kính thông minh) vừa hòa nhập hoàn toàn vào trải nghiệm giác quan của người dùng, vừa không tạo ra bất kỳ tín hiệu quan sát nào ra bên ngoài cho những người xung quanh.</p>

              <!-- Native Crisp SVG Diagram for Dual Transparency -->
              <div class="my-4 p-4 rounded-2xl border border-y2kLavender bg-y2kWhite">
                <div class="max-w-2xl mx-auto">
                  <div class="mx-auto w-fit px-6 py-3 rounded-xl bg-y2kDeep text-y2kWhite text-center font-y2k-heading font-bold shadow-sm">
                    DUAL TRANSPARENCY<br/><span class="text-xs font-y2k-code font-normal text-y2kPeach">(Minh bạch kép)</span>
                  </div>
                  <div class="h-6 w-px bg-y2kIris mx-auto"></div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
                    <div class="rounded-xl border-2 border-y2kIris/60 bg-y2kLavender/20 p-4">
                      <div class="font-y2k-heading font-bold text-y2kDeep text-sm text-center pb-2 border-b border-y2kLavender">
                        PHENOMENOLOGICAL TRANSPARENCY<br/><span class="text-xs font-normal text-y2kMuted">(Vô hình với người đeo)</span>
                      </div>
                      <ul class="mt-2.5 text-xs sm:text-sm space-y-1 text-y2kInk list-disc pl-4">
                        <li>Tích hợp vào Sơ đồ cơ thể (Body Schema)</li>
                        <li>Trở thành công cụ để nhìn (seen-through)</li>
                        <li>Nhận phản hồi/dịch thuật thời gian thực</li>
                      </ul>
                    </div>
                    <div class="rounded-xl border-2 border-y2kPeriwinkle bg-y2kPeach/35 p-4">
                      <div class="font-y2k-heading font-bold text-y2kDeep text-sm text-center pb-2 border-b border-y2kLavender">
                        OBSERVATIONAL TRANSPARENCY<br/><span class="text-xs font-normal text-y2kMuted">(Vô hình với người xem)</span>
                      </div>
                      <ul class="mt-2.5 text-xs sm:text-sm space-y-1 text-y2kInk list-disc pl-4">
                        <li>Không phát tín hiệu ra bên ngoài</li>
                        <li>Không có cử chỉ tra cứu (gaze redirection)</li>
                        <li>Không phân biệt được với kính thường</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <p class="font-bold text-y2kDeep mb-2">Bảng so sánh giữa Screen-based AI và Wearable AI (Duy trì tính minh bạch kép)</p>
              <div class="overflow-x-auto rounded-xl border border-y2kLavender">
                <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
                  <thead class="bg-y2kDeep text-y2kWhite">
                    <tr>
                      <th class="p-2.5 border-b border-y2kPeriwinkle/30">Khía cạnh phân tích</th>
                      <th class="p-2.5 border-b border-y2kPeriwinkle/30">Screen-based AI (Laptop, Điện thoại)</th>
                      <th class="p-2.5 border-b border-y2kPeriwinkle/30">Wearable AI (Kính thông minh, Tai nghe AI)</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-y2kLavender/60">
                    <tr><td class="p-2.5 font-bold">Phương thức tương tác</td><td class="p-2.5">Gián đoạn (Episodic): Phải quay sang màn hình, gõ phím, đọc kết quả rồi quay lại bài.</td><td class="p-2.5">Liên tục/Hòa nhập: Thông tin hiển thị ngay trong tầm mắt hoặc tai nghe thời gian thực.</td></tr>
                    <tr><td class="p-2.5 font-bold">Hiện tượng học (Trải nghiệm)</td><td class="p-2.5">AI là một "vật thể bên ngoài" mà người học tham vấn (consult).</td><td class="p-2.5">AI trở thành "thiết bị phụ trợ giác quan" mà người học dùng để nhìn/nghe thế giới.</td></tr>
                    <tr><td class="p-2.5 font-bold">Dấu hiệu quan sát (Behavioral Signature)</td><td class="p-2.5">Rõ ràng: Mắt nhìn xuống bàn, tay thao tác, tư thế thay đổi, xao nhãng.</td><td class="p-2.5">Không có: Mắt vẫn nhìn thẳng vào giám thị, tư thế tự nhiên, giao tiếp bình thường.</td></tr>
                    <tr><td class="p-2.5 font-bold">Tác động đến thi cử</td><td class="p-2.5">Dễ phát hiện và thu giữ thiết bị (Physical exclusion hoạt động hiệu quả).</td><td class="p-2.5">Xóa bỏ tính Observability &amp; Separability: Không thể phát hiện và không thể loại bỏ nếu là kính cận.</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 class="font-y2k-heading text-lg font-bold text-y2kDeep mb-3">2. Bộ câu hỏi ôn tập chuẩn Thang Bloom thu được từ Prompt 3.3 (Tương tác tự kiểm tra)</h3>
              <div class="space-y-3">
                <details class="rounded-xl border border-y2kLavender bg-y2kWhite p-4" open>
                  <summary class="font-bold text-y2kDeep cursor-pointer">Câu 1 [Cấp độ Analyze - Phân tích]: Sự sụp đổ của Separability &amp; Observability</summary>
                  <div class="mt-2.5 text-sm space-y-2 pt-2 border-t border-y2kLavender/60">
                    <p><strong>Đề bài:</strong> Phân tích tại sao sự phát triển của kính thông minh AI lại làm sụp đổ hai tiền đề cốt lõi của giải pháp "Ngăn cách vật lý" (Physical Exclusion) là <em>Separability</em> (Khả năng tách biệt) và <em>Observability</em> (Khả năng quan sát)?</p>
                    <p><strong>Hướng dẫn trả lời chuẩn:</strong> (1) <em>Phá vỡ Separability:</em> AI đeo trên người hòa nhập vào hoạt động tri nhận (Extended Mind / Body Schema), khiến việc dùng AI không còn là hành vi "consult" rời rạc mà là một quá trình nhận thức kết hợp. (2) <em>Phá vỡ Observability:</em> Kính AI có ngoại hình giống hệt kính cận thường, truyền dữ liệu qua công nghệ dẫn truyền xương/màn hình hiển thị nội soi riêng tư, loại bỏ hoàn toàn "chữ ký hành vi" (behavioral signature) gian lận.</p>
                    <p class="text-y2kIris"><strong>Bẫy tư duy thường gặp:</strong> Nhầm tưởng rằng chỉ cần banning (cấm) kính thông minh là giải quyết được vấn đề mà không thấy rằng tính Observability đã sụp đổ khiến việc cấm trở thành "ảo tưởng kiểm soát" (enforcement illusion).</p>
                  </div>
                </details>

                <details class="rounded-xl border border-y2kLavender bg-y2kWhite p-4">
                  <summary class="font-bold text-y2kDeep cursor-pointer">Câu 2 [Cấp độ Evaluate - Đánh giá Phản biện]: Rủi ro của "Bodily Adjudication"</summary>
                  <div class="mt-2.5 text-sm space-y-2 pt-2 border-t border-y2kLavender/60">
                    <p><strong>Đề bài:</strong> Đánh giá các hệ lụy xã hội và bất bình đẳng học thuật khi các trường đại học chuyển từ "kiểm soát thiết bị" sang chính sách "Bodily Adjudication" (Xét duyệt/Giám sát thể xác) để chống gian lận bằng kính AI.</p>
                    <p><strong>Hướng dẫn trả lời chuẩn:</strong> (1) <em>Gia tăng gánh nặng lên nhóm sinh viên yếu thế:</em> Sinh viên khuyết tật thị giác/thính giác, sinh viên có điều kiện sức khỏe cần thiết bị theo dõi, hoặc sinh viên mặc trang phục tôn giáo (khăn che đầu) sẽ liên tục bị nghi ngờ, yêu cầu giải trình và kiểm tra thể xác. (2) <em>Chuyển dịch đối tượng nghi ngờ:</em> Từ việc soi xét "bài làm/văn bản" (artefact) sang soi xét "cơ thể/hành vi" (body/presence) của sinh viên. (3) <em>Hủy hoại niềm tin giáo dục:</em> Biến môi trường thi cử thành không gian an ninh giám sát nghiêm ngặt, gây áp lực tâm lý lớn.</p>
                    <p class="text-y2kIris"><strong>Bẫy tư duy thường gặp:</strong> Cho rằng kiểm tra thể xác nghiêm ngặt là giải pháp công bằng cho tất cả sinh viên.</p>
                  </div>
                </details>

                <details class="rounded-xl border border-y2kLavender bg-y2kWhite p-4">
                  <summary class="font-bold text-y2kDeep cursor-pointer">Câu 3 [Cấp độ Apply/Create - Áp dụng &amp; Sáng tạo]: Thiết kế Đánh giá Thay thế (Interactive Oral)</summary>
                  <div class="mt-2.5 text-sm space-y-2 pt-2 border-t border-y2kLavender/60">
                    <p><strong>Đề bài:</strong> Giả sử bạn là Trưởng khoa CNTT, hãy thiết kế một hình thức đánh giá thay thế (Alternative Assessment) cho hình thức thi vấn đáp (Interactive Oral) nhằm đảm bảo tính xác thực học thuật (Academic Integrity) ngay cả khi sinh viên đeo kính thông minh AI.</p>
                    <p><strong>Hướng dẫn trả lời chuẩn:</strong> (1) <em>Tập trung vào Quá trình &amp; Tư duy thực thi (Process-oriented Assessment):</em> Yêu cầu sinh viên thực hiện thao tác giải quyết vấn đề trực tiếp, lập luận ứng biến không có kịch bản chuẩn bị trước. (2) <em>Đánh giá năng lực tích hợp (Hybrid Competence Assessment):</em> Cho phép sử dụng kính AI công khai nhưng tiêu chí đánh giá chuyển sang mức độ phân tích phản biện, phát hiện lỗi sai của AI và khả năng cá nhân hóa lập luận. (3) <em>Thiết kế câu hỏi cá nhân hóa cao:</em> Đặt câu hỏi gắn liền với trải nghiệm thực tế, dự án cá nhân hoặc quá trình làm việc nhóm của chính sinh viên.</p>
                    <p class="text-y2kIris"><strong>Bẫy tư duy thường gặp:</strong> Cố gắng suy nghĩ ra các công cụ công nghệ mới để "bắt bài" kính AI thay vì thay đổi bản chất triết lý thiết kế bài thi.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        `
      },
      {
        heading: 'VII. KẾT LUẬN',
        bodyHtml: `
          <p>Thực nghiệm viết prompt với 3 tác vụ học thuật trên bài báo của Corbin et al. (2026) đã chứng minh rằng Prompt Engineering không đơn thuần là việc đặt câu hỏi cho máy tính, mà là một quá trình thiết kế tư duy và định hướng tri thức.</p>
          <p class="mt-2">Việc áp dụng các kỹ thuật nâng cao như <em>Role Prompting</em>, <em>Chain-of-Thought</em>, và <em>Few-Shot Learning</em> giúp người học chuyển trạng thái tương tác với AI từ "hỏi - đáp bề nổi" sang "đồng hành phân tích chuyên sâu". Đây là năng lực cốt lõi giúp sinh viên và nhà nghiên cứu làm chủ công nghệ số, nâng cao hiệu quả tự học và phát triển tư duy phản biện trong kỷ nguyên trí tuệ nhân tạo.</p>
        `
      }
    ]
  },

  /* =========================================================
     BÀI 4: 4.4_BT3
     ========================================================= */
  {
    id: 4,
    code: '4.4_BT3',
    title: 'Bài 4: Giao tiếp và hợp tác trong môi trường số',
    subtitle: 'BÁO CÁO CÁ NHÂN VỀ VIỆC SỬ DỤNG CÔNG CỤ HỢP TÁC TRỰC TUYẾN TRONG DỰ ÁN NHÓM',
    tag: 'Teamwork · Sheets, Docs, Drive, Zalo',
    pipelineShort: 'Quy tắc phối hợp, kiểm soát phiên bản & xuất nộp tệp',
    pipelineValue: 'Tăng hiệu suất và tính minh bạch khi làm nhóm',
    extraGoal: 'Phối hợp đồng bộ bốn công cụ quản lý tiến độ, soạn thảo chung, lưu trữ đám mây và trao đổi nhóm để duy trì nhịp làm việc cá nhân và chất lượng đầu ra của nhóm.',
    extraLesson: 'Công cụ số chỉ phát huy hiệu quả khi đi kèm quy tắc phối hợp rõ ràng (tách phần sửa trực tiếp với Suggesting/Comment, ghim liên kết quan trọng, chốt lịch sớm để xuất file .docx/.pdf tránh lỗi định dạng khi nộp qua Microsoft Teams).',
    evidenceCount: 8,
    attachedLinks: SHARED_LINKS,
    sections: [
      {
        heading: 'I. GIỚI THIỆU',
        bodyHtml: `
          <p class="font-bold text-y2kDeep">1. Bối cảnh và mục tiêu cá nhân</p>
          <p class="mt-1">Bài tập thực hành này giúp sinh viên làm quen, thành thạo các công cụ hợp tác trực tuyến và rèn luyện năng lực quản lý, điều phối cá nhân trong môi trường làm việc nhóm số. Mục tiêu cá nhân của tôi trong dự án là thiết lập không gian làm việc chung khoa học, chủ động quản lý danh sách nhiệm vụ được giao, đóng góp trực tiếp vào sản phẩm chung và duy trì tương tác hiệu quả với các thành viên trong suốt quá trình thực hiện.</p>

          <p class="mt-3 font-bold text-y2kDeep">2. Lựa chọn công cụ cộng tác</p>
          <p class="mt-1 mb-2">Để đảm bảo tính đồng bộ, dễ sử dụng và phù hợp với thói quen của tất cả thành viên, tôi và nhóm đã lựa chọn phối hợp <strong>04 công cụ hợp tác trực tuyến</strong> thuộc 4 nhóm chức năng chính:</p>
          <div class="overflow-x-auto rounded-xl border border-y2kLavender">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kDeep text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Loại công cụ</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Công cụ sử dụng</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Vai trò &amp; Nhiệm vụ cá nhân thực hiện</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr><td class="p-2.5"><strong>1. Công cụ quản lý dự án</strong></td><td class="p-2.5 font-bold">Google Sheets</td><td class="p-2.5">Thiết lập bảng theo dõi tiến độ chung; tự cập nhật trạng thái hoàn thành các đầu việc cá nhân theo từng ngày.</td></tr>
                <tr><td class="p-2.5"><strong>2. Công cụ soạn thảo tài liệu cộng tác</strong></td><td class="p-2.5 font-bold">Google Docs</td><td class="p-2.5">Trực tiếp biên soạn phần nội dung phụ trách, sử dụng tính năng nhận xét (Comment) và đề xuất chỉnh sửa (Suggesting) để hoàn thiện bài viết chung.</td></tr>
                <tr><td class="p-2.5"><strong>3. Công cụ lưu trữ và chia sẻ tệp</strong></td><td class="p-2.5 font-bold">Google Drive</td><td class="p-2.5">Xây dựng cấu trúc cây thư mục dự án, phân quyền truy cập và sắp xếp khoa học các tệp tài liệu cá nhân phụ trách.</td></tr>
                <tr><td class="p-2.5"><strong>4. Công cụ giao tiếp nhóm</strong></td><td class="p-2.5 font-bold">Zalo</td><td class="p-2.5">Tạo nhóm trao đổi công việc, ghim tài liệu quan trọng, thảo luận xử lý vướng mắc và nhắc nhở tiến độ hằng ngày.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: 'II. QUÁ TRÌNH SỬ DỤNG CÔNG CỤ VÀ NHẬT KÝ MINH CHỨNG CÁ NHÂN',
        bodyHtml: `
          <div class="space-y-5">
            <div>
              <p><strong>1. Quản lý và thực hiện nhiệm vụ trên Google Sheets:</strong> Thay vì sử dụng các nền tảng quản lý phức tạp, tôi lựa chọn <strong>Google Sheets</strong> để xây dựng bảng điều phối công việc trực quan cho cả nhóm và theo dõi sát sao tiến độ của bản thân.</p>
              ${fig('assets/evidence/b4_01_obj46.png', 'Minh chứng Google Sheets: GROUP 2 FLF1018-14 DETAILED PLAN (Deadline, Backup, Check tiến độ)')}
            </div>

            <div>
              <p><strong>2. Soạn thảo tài liệu cộng tác trên Google Docs:</strong> Trong quá trình triển khai dự án, <strong>Google Docs</strong> được sử dụng làm không gian làm việc trung tâm để xây dựng và hoàn thiện nội dung báo cáo/kịch bản chung.</p>
              ${fig('assets/evidence/b4_02_obj50.png', 'Minh chứng Google Docs: Nghiên cứu & Chốt khung Nội dung với Comments và Suggesting mode')}
            </div>

            <div>
              <p><strong>3. Tổ chức và lưu trữ tệp tin trên Google Drive:</strong> Để đảm bảo mọi tài liệu nguồn và sản phẩm trung gian được lưu trữ tập trung, dễ tìm kiếm, tôi đã thiết lập hệ thống lưu trữ trên Google Drive.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${fig('assets/evidence/b4_03_obj51.png', 'Minh chứng Google Drive 1: Thư mục ENGLISH FOR CONTEMPORARY THEMES 1')}
                ${fig('assets/evidence/b4_04_obj55.png', 'Minh chứng Google Drive 2: Thư mục SKILLS FOR UNIVERSITY SKILLS')}
              </div>
            </div>

            <div>
              <p><strong>4. Tương tác, thảo luận và điều phối nhóm trên Zalo:</strong> <strong>Zalo</strong> đóng vai trò là kênh giao tiếp chính giúp kết nối nhanh chóng giữa các thành viên (ghim link làm việc chung, nhắc nhở xuất file <code>.docx</code>/<code>.pdf</code> thay vì <code>.pages</code>, cập nhật lịch trình).</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${fig('assets/evidence/b4_05_obj56.png', 'Minh chứng Zalo 1: Ghim link bảng tiến độ & gắn thẻ @Tên nhắc hạn')}
                ${fig('assets/evidence/b4_06_obj60.png', 'Minh chứng Zalo 2: Phân công poster & script kịp tiến độ')}
                ${fig('assets/evidence/b4_07_obj61.png', 'Minh chứng Zalo 3: Quy ước xuất file .docx/.pdf thay cho .pages')}
                ${fig('assets/evidence/b4_08_obj73.png', 'Minh chứng Zalo 4: Điều phối lịch trình tuần & tổng hợp dữ liệu survey')}
              </div>
            </div>
          </div>
        `
      },
      {
        heading: 'III. PHÂN TÍCH HIỆU QUẢ CỦA CÔNG CỤ ĐỐI VỚI CÔNG VIỆC CÁ NHÂN',
        bodyHtml: `
          <p class="mb-2">Việc kết hợp đồng bộ 4 công cụ trên đã mang lại tác động tích cực rõ rệt đến hiệu suất làm việc cá nhân của tôi trong dự án:</p>
          <ol class="list-decimal pl-5 space-y-2">
            <li><strong>Tối ưu hóa khả năng tự quản lý thời gian và đầu việc:</strong> Bảng theo dõi trên <strong>Google Sheets</strong> giúp tôi nhìn thấy bức tranh toàn cảnh về khối lượng công việc của bản thân đặt trong tiến độ chung của nhóm. Nhờ phân chia rõ các mốc thời hạn, tôi tránh được tình trạng dồn việc vào sát ngày nộp.</li>
            <li><strong>Nâng cao chất lượng soạn thảo và tính minh bạch:</strong> <strong>Google Docs</strong> loại bỏ hoàn toàn việc phải gửi qua lại nhiều phiên bản tệp Word rời rạc. Tính năng <em>Suggesting</em> và <em>Comment</em> giúp tôi tiếp thu góp ý từ đồng đội ngay tại từng câu chữ, đồng thời <em>Version History</em> ghi nhận rõ ràng nỗ lực đóng góp của cá nhân tôi.</li>
            <li><strong>Tiết kiệm thời gian tìm kiếm và đồng bộ dữ liệu:</strong> Nhờ tổ chức cây thư mục khoa học trên <strong>Google Drive</strong>, tôi có thể truy xuất tài liệu tham khảo và cập nhật bài làm mọi lúc, mọi nơi trên cả máy tính lẫn điện thoại mà không lo thất lạc dữ liệu.</li>
            <li><strong>Rút ngắn độ trễ trong giao tiếp:</strong> <strong>Zalo</strong> giúp các vấn đề phát sinh được giải quyết gần như tức thì, bổ trợ hoàn hảo cho tính chất làm việc không đồng bộ trên Google Docs và Google Drive.</li>
          </ol>
        `
      },
      {
        heading: 'IV. THÁCH THỨC VÀ GIẢI PHÁP TRONG QUÁ TRÌNH TƯƠNG TÁC NHÓM',
        bodyHtml: `
          <div class="overflow-x-auto rounded-xl border border-y2kLavender">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kDeep text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Thách thức gặp phải</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Phân tích nguyên nhân</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Giải pháp cá nhân đã thực hiện</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr>
                  <td class="p-2.5"><strong>1. Xung đột và ghi đè nội dung khi làm việc chung trên Google Docs</strong></td>
                  <td class="p-2.5">Khi nhiều thành viên cùng truy cập và chỉnh sửa trực tiếp cùng lúc, một số đoạn văn bản của tôi bị thay đổi định dạng hoặc vô tình bị xóa mất ý.</td>
                  <td class="p-2.5">- Thống nhất quy tắc trên nhóm Zalo: chỉ sửa trực tiếp ở mục cá nhân phụ trách; khi góp ý phần người khác bắt buộc dùng chế độ <em>Suggesting</em> hoặc <em>Comment</em>.<br/>- Sử dụng <em>Version History</em> trên Google Docs để khôi phục lại nội dung gốc bị mất.</td>
                </tr>
                <tr>
                  <td class="p-2.5"><strong>2. Trôi thông tin và đường link tài liệu trên nhóm chat Zalo</strong></td>
                  <td class="p-2.5">Tần suất nhắn tin thảo luận trên Zalo khá dày đặc khiến đường link Google Drive, Google Sheets và các thông báo deadline dễ bị đẩy lên trên.</td>
                  <td class="p-2.5">- Tổng hợp toàn bộ link làm việc chung và mốc thời gian quan trọng vào một tin nhắn chuẩn rồi sử dụng tính năng Ghim (Pin) lên đầu nhóm chat.<br/>- Sử dụng tính năng gắn thẻ @Tên khi cần xác nhận công việc trực tiếp với từng thành viên.</td>
                </tr>
                <tr>
                  <td class="p-2.5"><strong>3. Nguy cơ lỗi định dạng khi chuyển đổi tệp để nộp lên Microsoft Teams</strong></td>
                  <td class="p-2.5">Nhóm soạn thảo trên Google Docs nhưng cổng nộp bài chính thức lại nằm trên Microsoft Teams, dễ phát sinh lỗi lệch bảng biểu hoặc font chữ khi tải tệp về.</td>
                  <td class="p-2.5">- Chủ động hoàn thành phần việc cá nhân sớm hơn hạn chót 6 tiếng để có thời gian rà soát tổng thể.<br/>- Xuất thử tệp từ Google Docs sang định dạng <code>.docx</code> và <code>.pdf</code>, kiểm tra kỹ bố cục trước khi tải lên Microsoft Teams.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: 'V. KẾT LUẬN',
        bodyHtml: `
          <p>Việc ứng dụng phối hợp bộ công cụ Google Sheets, Google Docs, Google Drive và Zalo đã giúp tôi hoàn thành tốt vai trò cá nhân, đảm bảo tiến độ và chất lượng sản phẩm chung.</p>
          <p class="mt-2">Trải nghiệm thực tế này không chỉ giúp tôi thành thạo các thao tác kỹ thuật trên nền tảng đám mây (phân quyền truy cập, quản lý phiên bản, chuẩn hóa lưu trữ) mà còn rèn luyện tư duy tổ chức công việc khoa học, kỹ năng giao tiếp minh bạch và tinh thần trách nhiệm cao khi hợp tác trong môi trường số. Đây là những kỹ năng nền tảng quan trọng giúp tôi tự tin hơn trong các dự án học thuật cũng như môi trường làm việc chuyên nghiệp sau này.</p>
        `
      }
    ]
  },

  /* =========================================================
     BÀI 5: 5.4_BT2
     ========================================================= */
  {
    id: 5,
    code: '5.4_BT2',
    title: 'Bài 5: Sáng tạo nội dung số',
    subtitle: 'BÁO CÁO DỰ ÁN SÁNG TẠO NỘI DUNG SỐ VỚI SỰ HỖ TRỢ CỦA AI TẠO SINH — Dự án: Ấn phẩm Phân tích Báo chí "The Hidden Threat of Forever Chemicals (PFAS)" (Editorial Blog Post – PDF 3 trang)',
    tag: 'GenAI Media · Gemini, DaVinci, Canva',
    pipelineShort: 'Phối hợp đa công cụ, bảo toàn số liệu & gắn nhãn minh bạch',
    pipelineValue: 'Cân bằng sáng tạo đa phương tiện và độ chuẩn xác',
    extraGoal: 'Chuyển hóa bài phân tích báo chí về hóa chất vĩnh cửu PFAS thành ấn phẩm blog trực quan kết hợp văn bản, hình ảnh minh họa (DaVinci AI / GPT Image 2) và thiết kế mở rộng/chuyển đổi định dạng (Canva AI).',
    extraLesson: 'AI hỗ trợ đắc lực ở khâu sắp xếp dàn ý, tạo ảnh ý niệm và mở rộng khung hình, nhưng dễ làm giảm sắc thái chuyên sâu hoặc mất bảng biểu khi chuyển đổi định dạng; người làm nội dung vẫn phải giữ vai trò biên tập chính, bảo toàn số liệu gốc và ghi chú nguồn ảnh AI minh bạch.',
    evidenceCount: 6,
    attachedLinks: SHARED_LINKS,
    sections: [
      {
        heading: '1. MỤC TIÊU VÀ Ý TƯỞNG DỰ ÁN',
        bodyHtml: `
          <p><strong>Mục tiêu:</strong> Chuyển hóa bài phân tích báo chí học phần <em>English for Contemporary Themes 1</em> về chủ đề ô nhiễm "hóa chất vĩnh cửu" PFAS (từ hai nguồn BBC News và PBS NewsHour) từ văn bản thô trên Google Docs thành một Ấn phẩm Blog Báo chí Trực quan kết hợp giữa thẩm định học thuật và trải nghiệm thị giác.</p>
          <p class="mt-2"><strong>Công cụ AI sử dụng:</strong> Google Gemini (Tạo văn bản), DaVinci AI / GPT Image 2 (Tạo hình ảnh), Canva AI (Mở rộng ảnh &amp; thiết kế).</p>
          <p class="mt-2"><strong>Tỷ trọng sáng tạo:</strong> Cá nhân trực tiếp thực hiện khâu tìm nguồn, đọc hiểu, thẩm định 9 tiêu chí báo chí (<em>Evaluation Checklist</em>), viết tóm tắt (<em>Summary</em>), kiểm chứng số liệu và biên tập cuối cùng (<strong>~70%</strong>); các công cụ AI hỗ trợ sắp xếp dàn ý, gợi ý hướng phản biện, tạo ảnh minh họa và chuyển đổi khung định dạng (<strong>~30%</strong>).</p>
        `
      },
      {
        heading: '2. QUÁ TRÌNH SÁNG TẠO, TINH CHỈNH VÀ TÍCH HỢP ĐẦU RA CỦA AI',
        bodyHtml: `
          <div class="space-y-6">
            <div class="p-4 sm:p-5 rounded-2xl bg-y2kWhite border border-y2kLavender">
              <p class="font-bold text-y2kDeep">Giai đoạn 1: Tối ưu dàn ý (Outline) và phát triển góc nhìn phản biện (Reflection) (Công cụ: Google Gemini)</p>
              <p class="mt-1 text-xs font-y2k-code text-y2kMuted">(Toàn bộ phần chọn nguồn BBC/PBS, bảng đánh giá 9 tiêu chí và Summary đều do cá nhân tự nghiên cứu và biên soạn trước đó).</p>
              <ul class="list-disc pl-5 mt-2 space-y-1">
                <li><strong>Tái cấu trúc dàn ý (Outline):</strong> Đưa tệp <code>NEWS REPORT#1_ ENVIRONMENT.docx</code> vào Google Gemini để hệ thống hóa dàn ý hai bản tin theo cấu trúc báo chí chuẩn (mô hình tháp ngược và luồng hỏi đáp Q&amp;A từ vĩ mô đến vi mô).</li>
                <li><strong>Gợi mở góc nhìn phản biện (Reflection):</strong> Yêu cầu Gemini đề xuất 3 hướng phân tích phản biện về lỗ hổng chính sách môi trường dựa trên nghịch lý: <em>từng hợp chất PFAS riêng lẻ đạt chuẩn an toàn nhưng độc tính cộng hưởng lại vượt ngưỡng cho phép</em>.</li>
                <li><strong>Chỉnh sửa &amp; Tích hợp cá nhân:</strong> Chắt lọc ý tưởng từ AI để tự viết lại đoạn <em>Reflection</em> bằng tiếng Anh học thuật cô đọng về rủi ro tích lũy sinh học (<em>bioaccumulation</em>), đồng thời trực tiếp bảo toàn độ chính xác của toàn bộ số liệu gốc từ hai bài báo.</li>
              </ul>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                ${fig('assets/evidence/b5_01_obj38.png', 'Minh chứng Giai đoạn 1a: Hệ thống hóa dàn ý BBC/PBS trên Google Gemini')}
                ${fig('assets/evidence/b5_02_obj39.png', 'Minh chứng Giai đoạn 1b: Cấu trúc Inverted Pyramid & luồng Q&A')}
              </div>
            </div>

            <div class="p-4 sm:p-5 rounded-2xl bg-y2kWhite border border-y2kLavender">
              <p class="font-bold text-y2kDeep">Giai đoạn 2: Tạo hình ảnh minh họa báo chí (Công cụ: DaVinci AI – Mô hình GPT Image 2)</p>
              ${promptBox('p5-img', 'Prompt tạo ảnh trên DaVinci AI (GPT Image 2)', 'Editorial magazine illustration style, split-screen concept: top half shows coastal waters of the Solent with a harbour porpoise swimming, bottom half reveals microscopic glowing synthetic chemical chains (PFAS) subtly infiltrating marine food web and drinking water glass, muted teal, navy blue and warm amber palette, high journalistic aesthetic, no text.')}
              <p class="mt-1"><strong>Chỉnh sửa &amp; Tích hợp cá nhân:</strong> Kiểm duyệt chất lượng giải phẫu sinh vật biển trên ảnh đầu ra tỷ lệ 1:1 (độ phân giải 1K), đảm bảo không dính chữ giả (<em>no text</em>) và tải về làm nguyên liệu thiết kế.</p>
              ${fig('assets/evidence/b5_03_obj65.png', 'Minh chứng Giai đoạn 2: Tạo ảnh minh họa cá heo cảng Solent & chuỗi phân tử PFAS trên DaVinci AI')}
            </div>

            <div class="p-4 sm:p-5 rounded-2xl bg-y2kWhite border border-y2kLavender">
              <p class="font-bold text-y2kDeep">Giai đoạn 3: Mở rộng ảnh, chuyển đổi định dạng và hoàn thiện thiết kế (Công cụ: Canva AI)</p>
              <ul class="list-disc pl-5 mt-1.5 space-y-1">
                <li><strong>Thao tác với AI:</strong> Sử dụng <strong>Canva AI Image Expand</strong> để mở rộng bức ảnh vuông 1:1 thành banner toàn cảnh ngang (2000 x 600 px), sau đó dùng <strong>Magic Switch</strong> chuyển đổi văn bản từ Google Docs sang định dạng <strong>Blog Post</strong> (tạo ra bản nháp trung gian với tiêu đề <em>"The Hidden Threat of Forever Chemicals"</em> nhưng bị đơn điệu và mất bảng biểu gốc).</li>
                <li><strong>Biên tập thủ công &amp; Hoàn thiện:</strong> Thiết kế khối nền tiêu đề màu xanh navy đậm (<code>#0A2533</code>), đặt banner toàn cảnh bên dưới kèm chú thích minh bạch <em>"(Illustration generated via DaVinci AI)"</em>, và dán khôi phục toàn bộ Bảng Evaluation Checklist 9 tiêu chí vào giữa bài để giữ vững chiều sâu học thuật.</li>
              </ul>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                ${fig('assets/evidence/b5_04_obj69.png', 'Minh chứng 3a: Canva AI Image Expand mở rộng banner 2000×600px')}
                ${fig('assets/evidence/b5_05_obj70.png', 'Minh chứng 3b: Bản nháp Magic Switch ban đầu')}
                ${fig('assets/evidence/b5_06_obj71.png', 'Minh chứng 3c: Ấn phẩm hoàn chỉnh với tiêu đề #0A2533, chú thích AI & bảng Checklist')}
              </div>
            </div>
          </div>
        `
      },
      {
        heading: '3. BẢNG SO SÁNH VÀ PHÂN TÍCH HIỆU QUẢ 3 CÔNG CỤ AI',
        bodyHtml: `
          <div class="overflow-x-auto rounded-xl border border-y2kLavender">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kDeep text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Tiêu chí đánh giá</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Google Gemini (Phân tích &amp; Cấu trúc văn bản)</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">DaVinci AI / GPT Image 2 (Tạo hình ảnh minh họa)</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Canva AI / Magic Switch &amp; Expand (Thiết kế ấn phẩm)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr>
                  <td class="p-2.5 font-bold">Điểm mạnh nổi bật</td>
                  <td class="p-2.5">Khả năng đọc hiểu tài liệu dài và cấu trúc hóa dàn ý (<em>Inverted Pyramid</em>, <em>Q&amp;A</em>) cực kỳ logic; gợi mở được các góc nhìn phản biện đa chiều kèm thuật ngữ học thuật chính xác.</td>
                  <td class="p-2.5">Hiểu sâu mô tả đa lớp (<em>split-screen concept</em>); kết hợp mượt mà giữa cảnh quan tự nhiên và cấu trúc phân tử hóa học vi mô; tuân thủ tuyệt đối lệnh không chèn chữ (<em>no text</em>).</td>
                  <td class="p-2.5">Tính năng <em>AI Expand</em> mở rộng bối cảnh đại dương từ ảnh vuông sang banner ngang rất tự nhiên; <em>Magic Switch</em> chuyển đổi nhanh văn bản thô thành cấu trúc bài Blog có đề mục rõ ràng.</td>
                </tr>
                <tr>
                  <td class="p-2.5 font-bold">Hạn chế &amp; Lỗi gặp phải</td>
                  <td class="p-2.5">Văn phong gợi ý ở phần <em>Reflection</em> còn hơi dài dòng, mang tính giải thích; chỉ đóng vai trò gợi ý chứ không tự thẩm định được độ tin cậy của nguồn báo chí gốc.</td>
                  <td class="p-2.5">Mặc định xuất ảnh tỷ lệ vuông 1:1, chưa tối ưu trực tiếp cho khung hình banner ngang của bài báo điện tử.</td>
                  <td class="p-2.5">Tính năng <em>Magic Switch</em> có xu hướng giản lược quá mức các thuật ngữ báo chí chuyên sâu và làm mất hoàn toàn cấu trúc bảng biểu (<em>Evaluation Checklist</em>) có sẵn.</td>
                </tr>
                <tr>
                  <td class="p-2.5 font-bold">Mức độ can thiệp của con người</td>
                  <td class="p-2.5"><strong>~80%</strong> (Toàn bộ nội dung): Cá nhân tự thẩm định 9 tiêu chí và viết <em>Summary</em>; chỉ tham khảo ý tưởng của AI ở <em>Outline/Reflection</em> rồi tự biên tập lại.</td>
                  <td class="p-2.5"><strong>~40%:</strong> Cá nhân trực tiếp xây dựng câu lệnh mô tả bám sát dữ liệu khoa học của bài báo BBC/PBS và kiểm duyệt chất lượng thị giác.</td>
                  <td class="p-2.5"><strong>~65%:</strong> Kết hợp 2 tính năng AI để tạo banner và khung bài, sau đó tự thiết kế hộp tiêu đề màu navy, thêm chú thích nguồn ảnh và khôi phục bảng biểu học thuật.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-3"><strong>Nhận định tổng hợp:</strong> Việc phối hợp chuỗi 3 công cụ AI tạo nên một quy trình sản xuất đa phương tiện liền mạch: Gemini giải quyết bài toán <em>tư duy cấu trúc và phản biện</em>, DaVinci AI giải quyết <em>nguyên liệu thị giác cốt lõi</em>, và Canva AI đóng vai trò <em>không gian tích hợp và chuyển đổi định dạng</em>. Tuy nhiên, ở mọi khâu, AI đều bộc lộ tính chất "trợ lý tạo nguyên liệu thô", đòi hỏi người làm nội dung phải đóng vai trò biên tập viên trưởng để giữ vững tính chính xác học thuật.</p>
        `
      },
      {
        heading: '4. PHÂN TÍCH PHẢN BIỆN VỀ VAI TRÒ CỦA AI TRONG QUÁ TRÌNH SÁNG TẠO',
        bodyHtml: `
          <p><strong>Những phần AI làm tốt và những giới hạn cốt lõi:</strong> Qua thực tế ứng dụng AI vào phân tích báo chí và sáng tạo nội dung số, sức mạnh lớn nhất của AI tạo sinh nằm ở khả năng tái cấu trúc thông tin và hiện thực hóa ý tưởng thị giác. Chỉ trong thời gian ngắn, AI giúp chuyển hóa một tài liệu phân tích văn bản thuần túy thành một ấn phẩm Blog có hình ảnh minh họa ý niệm sắc nét và bố cục mạch lạc. Tuy nhiên, giới hạn cốt lõi của AI nằm ở năng lực thẩm định sự thật và bảo toàn chiều sâu học thuật. AI không có khả năng tự kiểm chứng xem số liệu từ BBC (15.000 hóa chất PFAS) hay PBS (12.000 hóa chất) có mâu thuẫn hay không, đồng thời khi chuyển sang định dạng phổ thông (<em>Blog Post</em>), thuật toán có xu hướng cắt bỏ các bảng biểu phân tích phức tạp để ưu tiên sự đơn giản hóa.</p>

          <p class="mt-3"><strong>Cách AI thay đổi quy trình sáng tạo cá nhân:</strong> Trước khi ứng dụng AI, quy trình làm bài phân tích báo chí của cá nhân dừng lại ở mức tuyến tính và đơn phương tiện: <em>Đọc báo → Lập bảng đánh giá → Viết tóm tắt trong Word/Docs</em>. Với sự hỗ trợ của hệ sinh thái AI tạo sinh, quy trình chuyển dịch sang mô hình sáng tạo đa phương thức (<em>Multimodal Iterative Workflow</em>): <em>Tự nghiên cứu &amp; thẩm định gốc → Dùng AI tối ưu cấu trúc &amp; góc nhìn phản biện → Tạo &amp; mở rộng hình ảnh minh họa → Chuyển đổi định dạng &amp; biên tập thủ công</em>. Người sáng tạo không còn bị giới hạn trong khuôn khổ văn bản chữ thuần túy mà có thể tự chủ xuất bản các ấn phẩm truyền thông hoàn chỉnh.</p>

          <p class="mt-3 font-bold text-y2kDeep">Các vấn đề đạo đức cần cân nhắc:</p>
          <ol class="list-decimal pl-5 mt-1 space-y-1.5">
            <li>Trong lĩnh vực báo chí và học thuật, việc giữ nguyên tính toàn vẹn của số liệu và trích dẫn gốc là nguyên tắc tối thượng. Người sử dụng không được phép để AI tự ý viết lại hoặc làm biến dạng các dữ kiện khoa học đã được kiểm chứng.</li>
            <li>Việc dùng AI để tham khảo cách sắp xếp dàn ý (<em>Outline</em>) và gợi ý hướng tiếp cận (<em>Reflection</em>) là hợp lý, nhưng sinh viên phải tự thực hiện khâu đọc hiểu, đánh giá nguồn tin và tự viết lại bằng tư duy độc lập của mình thay vì sao chép nguyên văn đầu ra của máy.</li>
            <li>Khi sử dụng hình ảnh do AI tạo ra và mở rộng (DaVinci AI kết hợp Canva AI) để minh họa cho một bài viết mang tính báo chí khoa học, người xuất bản bắt buộc phải gắn nhãn chú thích rõ ràng (<code>"Illustration generated via DaVinci AI"</code>) ngay dưới bức ảnh nhằm tránh gây hiểu lầm cho độc giả rằng đây là ảnh chụp thực tế tại hiện trường.</li>
          </ol>
        `
      }
    ]
  },

  /* =========================================================
     BÀI 6: 6.4_BT4
     ========================================================= */
  {
    id: 6,
    code: '6.4_BT4',
    title: 'Bài 6: An toàn và liêm chính học thuật trong môi trường số',
    subtitle: 'SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC TẬP VÀ NGHIÊN CỨU — Chính sách, Forum 3 ("Hustle or Hush – Which way to success?") & Bộ nguyên tắc cá nhân',
    tag: 'AI Ethics · Academic Integrity',
    pipelineShort: 'Đối chiếu chính sách, ranh giới đạo đức & nguyên tắc cá nhân',
    pipelineValue: 'Khung tự điều chỉnh hành vi học thuật bền vững',
    extraGoal: 'Đối chiếu định hướng chính sách tại ULIS và Khoa CNTT – NEU, vận dụng AI tạo prompt phục vụ chuẩn bị thuyết trình Forum 3 ("Hustle or Hush"), phân tích các khía cạnh đạo đức và thiết lập bộ nguyên tắc cá nhân.',
    extraLesson: 'Ranh giới giữa hỗ trợ hợp lý và gian lận nằm ở mức độ tự chủ tư duy, tính xác thực của số liệu/hình ảnh và sự minh bạch; dùng AI đúng cách là dùng sau khi đã tự làm bước nền tảng để không làm thui chột tư duy phản biện và kỹ năng cá nhân.',
    evidenceCount: 1,
    attachedLinks: SHARED_LINKS,
    sections: [
      {
        heading: '1. NGHIÊN CỨU CHÍNH SÁCH SỬ DỤNG AI CỦA TRƯỜNG',
        bodyHtml: `
          <p class="font-bold text-y2kDeep">1.1. Tổng quan &amp; định hướng chính</p>
          <p class="mt-1">AI tạo sinh hỗ trợ mạnh mẽ các tác vụ như tóm tắt, dịch thuật, gợi ý prompt, thiết kế web/slide và tính toán thống kê trong thời gian ngắn, nhưng mức độ giữ vững tính nguyên bản do con người tạo ra phụ thuộc hoàn toàn vào cách người dùng vận dụng. Tại Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội (ULIS), nhà trường kiểm soát tính trùng lặp/đạo văn qua Turnitin đối với khóa luận tốt nghiệp cùng quy định xét duyệt, thực hiện nhiệm vụ khoa học công nghệ, đổi mới sáng tạo theo hướng ứng dụng, trong khi hướng dẫn cụ thể cho từng tình huống dùng AI hằng ngày vẫn mang tính bao quát hoặc đang tiếp tục hoàn thiện theo định hướng của Bộ Giáo dục và Đào tạo.</p>
          <p class="mt-2"><strong>Các định hướng cốt lõi cần bám sát:</strong></p>
          <ul class="list-disc pl-5 mt-1 space-y-1">
            <li>AI là công cụ hỗ trợ học tập, nghiên cứu và tổ chức công việc, không thay thế tư duy độc lập của người học.</li>
            <li>Người học chịu trách nhiệm hoàn toàn về tính chính xác, tính nguyên bản và liêm chính của bài nộp.</li>
            <li>Không gian lận, làm giả số liệu hoặc sao chép trái quy định; luôn kiểm chứng thông tin và tôn trọng sở hữu trí tuệ.</li>
            <li>Khai báo minh bạch phần sử dụng AI, rèn luyện kỹ năng/tư duy phản biện và tuân thủ quy chế từng đơn vị, học phần.</li>
          </ul>

          <p class="mt-3 font-bold text-y2kDeep">1.2. So sánh chính sách sử dụng AI trong học tập ở các trường đại học ở Việt Nam &amp; nhận định cá nhân</p>
          <p class="mt-1">Khác với cách tiếp cận tập trung kiểm soát đầu ra sản phẩm nghiên cứu/khóa luận như tại <strong>ULIS</strong>, <strong>Khoa Công nghệ Thông tin – Trường Đại học Kinh tế Quốc dân (NEU)</strong> đã ban hành quy định phân mức sử dụng AI theo từng hoạt động học tập và đánh giá (cấm, có điều kiện, khuyến khích) kèm nguyên tắc khai báo và kiểm chứng rõ ràng.</p>
          <p class="mt-1.5">Theo nhận định của tôi, việc kết hợp quy chế liêm chính chặt chẽ với hướng dẫn phân tầng theo từng dạng bài là hướng đi thiết thực hơn cấm đoán tuyệt đối, giúp sinh viên tận dụng công cụ số mà vẫn giữ vững năng lực thật.</p>
        `
      },
      {
        heading: '2. THỰC HIỆN NHIỆM VỤ HỌC TẬP VỚI AI (FORUM 3)',
        bodyHtml: `
          <p class="font-bold text-y2kDeep">2.1. Nhiệm vụ &amp; nhật ký prompt</p>
          <p class="mt-1">Tôi chọn nhiệm vụ chuẩn bị nội dung và cấu trúc bài thuyết trình cho <strong>Forum 3</strong> chủ đề <em>"Hustle or Hush – Which way to success?"</em> (<em>Hustle Culture</em>, môn Tiếng Anh đương đại). Trên thực tế, tôi đã tự xây dựng ý tưởng, lập luận, dữ liệu và thiết kế bản trình bày gốc (<code>forum 3.pdf</code>) trước đó; trong bài này, AI được dùng để tạo prompt giúp suy đoán trình tự slide và cấu trúc bài trình bày sát mẫu.</p>

          <div class="overflow-x-auto rounded-xl border border-y2kLavender my-3">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kDeep text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Prompt</th>
                  <th class="p-2.5 border-b border-y2kPeriwinkle/30">Mục đích</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr>
                  <td class="p-2.5 font-y2k-code text-xs">"Analyze the structure, slide sequence, and flow of a 30-slide deck on 'Hustle or Hush – Which way to success?' and generate prompts to recreate a matching presentation outline."</td>
                  <td class="p-2.5">Tạo prompt suy đoán trình tự và cấu trúc</td>
                </tr>
                <tr>
                  <td class="p-2.5 font-y2k-code text-xs">"Write a prompt to generate concise slide points and speaker notes for Forum 3 on 'Hustle Culture' for live presentation and printed handout review without inventing statistics."</td>
                  <td class="p-2.5">Tạo prompt sinh nội dung và lời dẫn</td>
                </tr>
                <tr>
                  <td class="p-2.5 font-y2k-code text-xs">"Create a prompt for stakeholder perspectives and Q&amp;A aligned with the two discussion sessions in the sample deck."</td>
                  <td class="p-2.5">Tạo prompt cho phần thảo luận và Q&amp;A</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="font-bold text-y2kDeep">2.2. Đầu ra, đánh giá, chỉnh sửa &amp; minh bạch nguồn</p>
          <p class="mt-1"><strong>Đầu ra đầu tiên:</strong> <em>"To recreate the presentation flow of Forum 3 ('Hustle or Hush – Which way to success?'), structure the prompt around four core stages: (1) Introduction and Table of Contents, (2) Overview of hustle culture including definition, historical timeline, key signs, workplace/creative/academia contexts, and regional survey data, (3) two structured Discussion sessions with clear rules, stakeholder viewpoints, Q&amp;A, and summaries, and (4) Conclusion with core messages and a reference list."</em></p>
          <p class="mt-2">AI đã chuyển hóa cấu trúc của bản thuyết trình mẫu thành các gợi ý prompt rõ ràng, bám sát trình tự các phần và cách tổ chức phiên thảo luận của bài Forum 3.</p>
          <p class="mt-2"><strong>Đánh giá:</strong> Tôi không áp dụng nguyên văn gợi ý của AI mà đối chiếu với bản thuyết trình thực tế mình đã tự thực hiện, sau đó đánh giá và chỉnh sửa theo các bước:</p>

          <p class="mt-2 font-bold text-y2kDeep">Bảng 2. Quy trình xử lý đầu ra AI</p>
          <div class="overflow-x-auto rounded-xl border border-y2kLavender mt-1.5">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse bg-y2kWhite y2k-table">
              <thead class="bg-y2kIris text-y2kWhite">
                <tr>
                  <th class="p-2.5 border-b border-y2kWhite/30">Bước</th>
                  <th class="p-2.5 border-b border-y2kWhite/30">Hoạt động</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-y2kLavender/60">
                <tr><td class="p-2.5 font-bold">1</td><td class="p-2.5">Đọc kỹ toàn bộ prompt và cấu trúc đầu ra do AI đề xuất</td></tr>
                <tr><td class="p-2.5 font-bold">2</td><td class="p-2.5">Đối chiếu với trình tự slide và nội dung thực tế đã làm ở bản mẫu</td></tr>
                <tr><td class="p-2.5 font-bold">3</td><td class="p-2.5">Điều chỉnh prompt để giữ đúng nhịp chuyển tiếp giữa hai phiên thảo luận và phần quy tắc</td></tr>
                <tr><td class="p-2.5 font-bold">4</td><td class="p-2.5">Loại bỏ các gợi ý dễ khiến AI suy đoán thừa hoặc thêm ý không khớp bản gốc</td></tr>
                <tr><td class="p-2.5 font-bold">5</td><td class="p-2.5">Bổ sung yêu cầu giữ văn phong ngắn gọn, phù hợp vừa trình chiếu vừa in bản cứng cho giảng viên theo dõi</td></tr>
                <tr><td class="p-2.5 font-bold">6</td><td class="p-2.5">Hoàn thiện bộ prompt và đối chiếu lại với sản phẩm thuyết trình thực tế</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '3. PHÂN TÍCH CÁC VẤN ĐỀ ĐẠO ĐỨC TRONG SỬ DỤNG AI',
        bodyHtml: `
          <div class="space-y-3">
            <div>
              <p class="font-bold text-y2kDeep">3.1. Ranh giới hỗ trợ hợp lý và gian lận học thuật</p>
              <p class="mt-1">Hỗ trợ hợp lý là khi AI làm trợ lý quản lý đầu mục công việc, theo dõi tiến triển qua việc tự giải thích khái niệm, định hình cấu trúc, tự viết nháp rồi rà soát lỗi lập luận/diễn đạt, hoặc tự sàng lọc nghiên cứu rồi hỏi AI điểm chung và hướng tìm nguồn phù hợp. Gian lận học thuật xảy ra khi làm giả số liệu thống kê, nộp bài tiểu luận quét Turnitin trên 20% do AI tạo ra, hoặc đưa hình vẽ/bản đồ lỗi rõ rệt của AI (như thừa tay chân hay hai tòa nhà trùng ký hiệu).</p>
            </div>
            <div>
              <p class="font-bold text-y2kDeep">3.2. Quyền sở hữu trí tuệ và trích dẫn</p>
              <p class="mt-1">Sản phẩm do AI tạo sinh không phải thành quả tư duy nguyên bản của con người và dễ phát sinh số liệu bịa đặt, hình ảnh sai lệch hay ký hiệu nhầm lẫn. Người học không thể coi đầu ra AI là bản quyền cá nhân hay nguồn dữ liệu mặc định mà bỏ qua đối chiếu tài liệu gốc; trách nhiệm kiểm chứng, trích dẫn đúng và chịu trách nhiệm cuối cùng thuộc về người học.</p>
            </div>
            <div>
              <p class="font-bold text-y2kDeep">3.3. Tác động đến học tập và phát triển kỹ năng</p>
              <p class="mt-1">AI mang lại lợi ích rõ rệt ở mức hỗ trợ quy trình, tổ chức cấu trúc, quản lý tiến độ và rà soát lập luận, diễn đạt sau khi tự làm bước nền tảng. Tuy nhiên, nếu phụ thuộc quá mức và bỏ qua khâu tự tư duy, tự sàng lọc thông tin hay tự viết nháp, tư duy phản biện và kỹ năng học thuật độc lập sẽ dễ bị thui chột. Ba khía cạnh này liên kết chặt chẽ với nhau: bỏ qua rèn luyện kỹ năng và lạm dụng AI dễ dẫn tới gian lận, thiếu kiểm chứng và sai lệch nguồn gốc.</p>
            </div>
          </div>
        `
      },
      {
        heading: '4. BỘ NGUYÊN TẮC CÁ NHÂN VỀ SỬ DỤNG AI CÓ TRÁCH NHIỆM',
        bodyHtml: `
          <ol class="list-decimal pl-5 space-y-1.5">
            <li><strong>Tự làm bước nền tảng</strong> (ý tưởng, lập luận, dữ liệu, viết nháp, sàng lọc nguồn), dùng AI làm trợ lý tổ chức và rà soát.</li>
            <li><strong>Không gian lận:</strong> không làm giả số liệu, không nộp bài vượt ngưỡng AI/trùng lặp trái quy định và không dùng hình vẽ/bản đồ lỗi của AI.</li>
            <li><strong>Không coi đầu ra AI là bản quyền hay sự thật mặc định;</strong> luôn tự kiểm chứng trước khi tích hợp.</li>
            <li><strong>Minh bạch khai báo khi dùng AI,</strong> tôn trọng sở hữu trí tuệ và trích dẫn chính xác nguồn gốc thực tế.</li>
            <li><strong>Giữ nhịp tự giải thích, tự lập luận và tự sửa lỗi</strong> để không làm thui chột tư duy phản biện và kỹ năng cá nhân.</li>
            <li><strong>Tuân thủ quy chế nhà trường,</strong> quy định kiểm soát liêm chính/nghiên cứu và hướng dẫn từng môn học.</li>
          </ol>
        `
      },
      {
        heading: '5. INFOGRAPHIC MINH HỌA: SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC THUẬT',
        bodyHtml: `
          <p class="mb-3">Trực quan hóa khung sử dụng AI có trách nhiệm trong học tập &amp; nghiên cứu, gắn kết vai trò của AI, trách nhiệm người học, ranh giới hỗ trợ hợp lý vs gian lận, kiểm chứng mọi thứ và khai báo minh bạch:</p>
          <div class="max-w-xl mx-auto">
            ${fig('assets/evidence/b6_01_obj43.png', 'Infographic: Sử dụng AI có trách nhiệm trong học thuật (nhấp để phóng to)', true)}
          </div>
        `
      }
    ]
  }
];
