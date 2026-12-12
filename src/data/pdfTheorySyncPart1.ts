import {
  TheoryCalloutBlock,
  TheoryMethodChecklist,
  TheoryReferenceTable,
} from '../types/math';

export interface LessonPdfEnrichment {
  extraKeyFormulas?: { name: string; formula: string; note: string }[];
  calloutBlocks?: TheoryCalloutBlock[];
  referenceTables?: TheoryReferenceTable[];
  methodChecklists?: TheoryMethodChecklist[];
}

export const PDF_THEORY_SYNC_PART1: Record<string, LessonPdfEnrichment> = {
  // ==========================================
  // CHƯƠNG I: MỆNH ĐỀ VÀ TẬP HỢP (PDF Trang 4–10)
  // ==========================================
  'bai-1': {
    extraKeyFormulas: [
      {
        name: 'Mệnh đề phủ định',
        formula: '\\overline{\\overline{P}} \\Leftrightarrow P',
        note: 'Mệnh đề $P$ đúng thì $\\overline{P}$ sai; $P$ sai thì $\\overline{P}$ đúng.',
      },
      {
        name: 'Mệnh đề kéo theo & Mệnh đề đảo',
        formula: 'P \\Rightarrow Q \\quad (\\text{mệnh đề đảo: } Q \\Rightarrow P)',
        note: '$P \\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai. $P$ là điều kiện đủ để có $Q$; $Q$ là điều kiện cần để có $P$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 1.1 – 1.2',
        title: 'Mệnh đề và Mệnh đề chứa biến',
        content:
          '• **Mệnh đề** là một câu khẳng định Đúng hoặc Sai (không thể vừa đúng vừa sai).\n• **Mệnh đề chứa biến** là một câu khẳng định chứa một hay nhiều biến số, chưa xác định tính đúng sai nhưng khi gán giá trị cụ thể cho biến ta được một mệnh đề.',
      },
      {
        variant: 'definition',
        badge: 'Định nghĩa 1.3',
        title: 'Mệnh đề phủ định',
        content:
          'Mệnh đề phủ định của mệnh đề $P$, kí hiệu $\\overline{P}$, được lập bằng cách thêm (hoặc bớt) từ **"không"** hoặc **"không phải"** vào trước vị ngữ của $P$.',
        bulletPoints: [
          'Nếu $P$ đúng thì $\\overline{P}$ sai; nếu $P$ sai thì $\\overline{P}$ đúng.',
          'Phủ định của "với mọi" ($\\forall x \\in X, P(x)$) là "tồn tại" ($\\exists x \\in X, \\overline{P(x)}$) và ngược lại.',
        ],
      },
      {
        variant: 'definition',
        badge: 'Định nghĩa 1.4 – 1.5',
        title: 'Mệnh đề kéo theo, Mệnh đề đảo & Mệnh đề tương đương',
        content:
          'Cho hai mệnh đề $P, Q$. Mệnh đề **"Nếu $P$ thì $Q$"** là mệnh đề kéo theo ($P \\Rightarrow Q$). Mệnh đề $Q \\Rightarrow P$ là **mệnh đề đảo** của $P \\Rightarrow Q$. Nếu cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ cùng đúng thì ta nói $P$ và $Q$ là hai mệnh đề **tương đương** ($P \\Leftrightarrow Q$).',
        bulletPoints: [
          '$P \\Rightarrow Q$: $P$ là giả thiết (điều kiện đủ để có $Q$); $Q$ là kết luận (điều kiện cần để có $P$).',
          '$P \\Leftrightarrow Q$: "$P$ khi và chỉ khi $Q$", hay "$P$ là điều kiện cần và đủ để có $Q$".',
        ],
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Quy tắc xét đúng sai của mệnh đề $\\forall$ và $\\exists$',
        content:
          '• Để chứng minh $\\forall x \\in X, P(x)$ **SAI**: chỉ cần chỉ ra **một phản ví dụ** $x_0 \\in X$ sao cho $P(x_0)$ sai.\n• Để chứng minh $\\exists x \\in X, P(x)$ **ĐÚNG**: chỉ cần chỉ ra **một giá trị cụ thể** $x_0 \\in X$ thỏa mãn $P(x_0)$ đúng.',
      },
    ],
    referenceTables: [
      {
        id: 'bang-phu-dinh-menh-de',
        title: 'Bảng quy tắc phủ định các quan hệ & lượng từ thường gặp',
        subtitle: 'Đồng bộ theo Chương I – Tóm tắt lý thuyết Toán 10',
        headers: ['Mệnh đề $P$', 'Mệnh đề phủ định $\\overline{P}$', 'Ví dụ minh họa'],
        rows: [
          ['$=$ (bằng)', '$\\ne$ (khác)', '$x = 2 \\longrightarrow x \\ne 2$'],
          ['$>$ (lớn hơn)', '$\\le$ (nhỏ hơn hoặc bằng)', '$x^2 > 0 \\longrightarrow x^2 \\le 0$'],
          ['$<$ (nhỏ hơn)', '$\\ge$ (lớn hơn hoặc bằng)', '$x < 3 \\longrightarrow x \\ge 3$'],
          ['"và"', '"hoặc"', '$a = 0$ và $b = 0 \\longrightarrow a \\ne 0$ hoặc $b \\ne 0$'],
          ['"hữu hạn"', '"vô hạn"', 'Số phần tử hữu hạn $\\longrightarrow$ vô hạn'],
          ['$\\forall x \\in X, P(x)$', '$\\exists x \\in X, \\overline{P(x)}$', '$\\forall x \\in \\mathbb{R}, x^2 \\ge 0 \\longrightarrow \\exists x \\in \\mathbb{R}, x^2 < 0$'],
          ['$\\exists x \\in X, P(x)$', '$\\forall x \\in X, \\overline{P(x)}$', '$\\exists n \\in \\mathbb{N}, n^2 = n \\longrightarrow \\forall n \\in \\mathbb{N}, n^2 \\ne n$'],
        ],
      },
    ],
  },

  'bai-2': {
    extraKeyFormulas: [
      {
        name: 'Số tập hợp con của tập $n$ phần tử',
        formula: 'N_{\\text{con}} = 2^n, \\quad N_{\\text{con } k \\text{ phần tử}} = C_n^k',
        note: 'Mọi tập $A$ đều có ít nhất hai tập con là $\\emptyset$ và chính nó (khi $A \\ne \\emptyset$).',
      },
      {
        name: 'Công thức cộng số phần tử (Biểu đồ Ven 3 tập)',
        formula: 'n(A\\cup B\\cup C) = n(A)+n(B)+n(C) - n(A\\cap B) - n(B\\cap C) - n(C\\cap A) + n(A\\cap B\\cap C)',
        note: 'Áp dụng giải các bài toán thực tế đếm phần tử thuộc ít nhất một trong ba nhóm.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 1.6 – 1.8',
        title: 'Tập hợp, Tập rỗng và Tập con',
        content:
          '• Tập hợp cho bằng **2 cách**: Liệt kê phần tử hoặc Chỉ ra tính chất đặc trưng.\n• **Tập rỗng ($\\emptyset$)** là tập hợp không chứa phần tử nào.\n• $A$ là **tập con** của $B$ ($A \\subset B$) nếu $\\forall x \\in A \\Rightarrow x \\in B$.',
        bulletPoints: [
          'Tính chất bắc cầu: $A \\subset B$ và $B \\subset C \\Rightarrow A \\subset C$.',
          'Quy ước: $\\emptyset \\subset A$ và $A \\subset A$ với mọi tập hợp $A$.',
        ],
      },
      {
        variant: 'property',
        badge: 'Tính chất 1.9 – Định nghĩa 1.10',
        title: 'Hai tập hợp bằng nhau & Số tập con',
        content:
          '• **Hai tập hợp bằng nhau:** $A = B \\Leftrightarrow (A \\subset B \\text{ và } B \\subset A)$.\n• Nếu tập $A$ có $n$ phần tử thì $A$ có tất cả **$2^n$ tập hợp con** (trong đó có $C_n^k$ tập con gồm $k$ phần tử).',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Các tập hợp số quen thuộc và quy tắc ngoặc trên trục số',
        content:
          'Quan hệ bao hàm chuẩn: $\\mathbb{N}^* \\subset \\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.',
        bulletPoints: [
          'Dùng ngoặc tròn $($ hoặc $)$ khi **không lấy** điểm đầu mút ($<$ hoặc $>$).',
          'Dùng ngoặc vuông $[$ hoặc $]$ khi **lấy cả** điểm đầu mút ($\\le$ hoặc $\\ge$); hai đầu $\\pm\\infty$ luôn dùng ngoặc tròn.',
          'Phân biệt: $a \\in A$ (phần tử thuộc tập) khác hoàn toàn $\\{a\\} \\subset A$ (tập con).',
        ],
      },
    ],
    referenceTables: [
      {
        id: 'bang-tap-con-R',
        title: 'Bảng các tập con thường dùng của tập số thực $\\mathbb{R}$',
        subtitle: 'Biểu diễn kí hiệu, điều kiện đại số và quy ước đầu mút',
        headers: ['Tên gọi', 'Kí hiệu', 'Tập hợp ($x \\in \\mathbb{R}$)', 'Quy ước đầu mút'],
        rows: [
          ['Tập số thực', '$(-\\infty; +\\infty)$', '$\\mathbb{R}$', 'Toàn bộ trục số'],
          ['Đoạn', '$[a; b]$', '$\\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$', 'Lấy cả $a$ và $b$ ($a \\le b$)'],
          ['Khoảng', '$(a; b)$', '$\\{x \\in \\mathbb{R} \\mid a < x < b\\}$', 'Không lấy $a$ và $b$ ($a < b$)'],
          ['Nửa khoảng', '$[a; b)$ / $(a; b]$', '$a \\le x < b$ / $a < x \\le b$', 'Lấy đầu ngoặc vuông, bỏ đầu ngoặc tròn'],
          ['Khoảng vô cực', '$(a; +\\infty)$ / $(-\\infty; b)$', '$x > a$ / $x < b$', 'Không lấy đầu mút $a$ hoặc $b$'],
          ['Nửa khoảng vô cực', '$[a; +\\infty)$ / $(-\\infty; b]$', '$x \\ge a$ / $x \\le b$', 'Lấy cả đầu mút $a$ hoặc $b$'],
        ],
      },
      {
        id: 'bang-phep-toan-tap-hop',
        title: 'Bảng tóm tắt các phép toán trên tập hợp',
        headers: ['Phép toán', 'Kí hiệu', 'Định nghĩa hình thức', 'Cách làm nhanh trên trục số'],
        rows: [
          ['Giao', '$A \\cap B$', '$\\{x \\mid x \\in A \\text{ và } x \\in B\\}$', 'Gạch phần ngoài $A$, gạch phần ngoài $B$ $\\rightarrow$ lấy phần trắng còn lại'],
          ['Hợp', '$A \\cup B$', '$\\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}$', 'Tô cả $A$ và $B$ $\\rightarrow$ lấy toàn bộ phần được tô'],
          ['Hiệu', '$A \\setminus B$', '$\\{x \\mid x \\in A \\text{ và } x \\notin B\\}$', 'Giữ $A$, gạch bỏ phần thuộc $B$ (đảo ngoặc tại mút thuộc $B$)'],
          ['Phần bù', '$C_E A = E \\setminus A$', '$\\{x \\in E \\mid x \\notin A\\}$ ($A \\subset E$)', 'Với $C_{\\mathbb{R}} A = \\mathbb{R} \\setminus A$: gạch bỏ phần $A$ trên trục $\\mathbb{R}$'],
        ],
      },
    ],
  },

  'bai-cuoi-chuong-1': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương I',
        title: 'Sơ đồ ghi nhớ nhanh Mệnh đề & Tập hợp',
        content:
          '• **Phủ định:** Đổi $\\forall \\leftrightarrow \\exists$ và phủ định vị ngữ ($=\\leftrightarrow\\ne$, $>\\leftrightarrow\\le$, $<\\leftrightarrow\\ge$).\n• **Mệnh đề tương đương:** $P \\Leftrightarrow Q$ khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ đúng.\n• **Tập hợp:** Tập $n$ phần tử có $2^n$ tập con; $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
      },
    ],
  },

  // ==========================================
  // CHƯƠNG II: BPT & HỆ BPT BẬC NHẤT HAI ẨN (PDF Trang 11–13)
  // ==========================================
  'bai-3': {
    extraKeyFormulas: [
      {
        name: 'Dạng tổng quát BPT bậc nhất hai ẩn',
        formula: 'ax + by < c \\quad (\\text{hoặc } \\le, >, \\ge)',
        note: 'Trong đó $a, b, c \\in \\mathbb{R}$ và $a, b$ không đồng thời bằng $0$ ($a^2 + b^2 \\ne 0$).',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 2.1 – 2.2',
        title: 'Bất phương trình bậc nhất hai ẩn và Miền nghiệm',
        content:
          'Bất phương trình bậc nhất hai ẩn $x, y$ có dạng tổng quát là $ax + by < c$ (hoặc $>, \\le, \\ge$) với $a, b$ không đồng thời bằng $0$. Cặp số $(x_0; y_0)$ là nghiệm nếu $ax_0 + by_0 < c$ là mệnh đề đúng.',
        bulletPoints: [
          'Mỗi BPT bậc nhất hai ẩn luôn có **vô số nghiệm**.',
          'Trong mặt phẳng tọa độ $Oxy$, miền nghiệm của BPT $ax + by \\le c$ là một **nửa mặt phẳng** bờ là đường thẳng $d: ax + by = c$.',
        ],
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Phân biệt đường bờ nét liền và nét đứt',
        content:
          '• Nếu BPT có dấu **$\\le$ hoặc $\\ge$**: đường thẳng bờ $d: ax + by = c$ vẽ bằng **nét liền** (miền nghiệm **kể cả bờ $d$**).\n• Nếu BPT có dấu **$< $ hoặc $>$**: đường thẳng bờ $d: ax + by = c$ vẽ bằng **nét đứt** (miền nghiệm **không kể bờ $d$**).',
      },
    ],
    referenceTables: [
      {
        id: 'bang-4-buoc-mien-nghiem',
        title: 'Quy trình 4 bước biểu diễn miền nghiệm BPT $ax + by \\le c$',
        headers: ['Bước', 'Thao tác thực hiện', 'Lưu ý thực hành'],
        rows: [
          ['Bước 1', 'Vẽ đường thẳng $d: ax + by = c$ trên $Oxy$', 'Tìm 2 điểm đặc biệt thuộc $d$ (thường cho $x=0$ và $y=0$, hoặc $x=0, x=1$)'],
          ['Bước 2', 'Chọn một điểm thử $M_0(x_0; y_0) \\notin d$', 'Thường ưu tiên chọn gốc tọa độ $O(0; 0)$ nếu $c \\ne 0$'],
          ['Bước 3', 'Tính giá trị $ax_0 + by_0$ và so sánh với $c$', 'Kiểm tra xem $(x_0; y_0)$ có làm cho BPT đúng hay không'],
          ['Bước 4', 'Kết luận nửa mặt phẳng miền nghiệm', 'Nếu đúng $\\rightarrow$ giữ nửa mặt phẳng chứa $M_0$ (gạch phần kia). Nếu sai $\\rightarrow$ gạch nửa mặt phẳng chứa $M_0$.'],
        ],
      },
    ],
  },

  'bai-4': {
    extraKeyFormulas: [
      {
        name: 'Giá trị cực trị biểu thức tuyến tính trên miền đa giác',
        formula: 'F(x; y) = ax + by \\quad \\text{đạt GTLN, GTNN tại các đỉnh } A_1, A_2, \\dots, A_n',
        note: 'Nếu miền nghiệm là đa giác lồi (kể cả biên), GTLN và GTNN của $F(x; y)$ luôn đạt được tại ít nhất một đỉnh của đa giác.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 2.3 – 2.4',
        title: 'Hệ BPT bậc nhất hai ẩn và Miền nghiệm của hệ',
        content:
          'Hệ BPT bậc nhất hai ẩn gồm từ hai BPT bậc nhất hai ẩn trở lên. Cặp số $(x_0; y_0)$ là nghiệm chung của hệ nếu đồng thời thỏa mãn mọi bất phương trình trong hệ.',
      },
      {
        variant: 'theorem',
        badge: 'Nguyên lí tối ưu tuyến tính',
        title: 'Tìm GTLN, GTNN của biểu thức $F(x; y) = ax + by$',
        content:
          'Khi miền nghiệm của hệ BPT là một **miền đa giác** $A_1A_2\\dots A_n$ (giới hạn khép kín), biểu thức bậc nhất $F(x; y) = ax + by$ luôn đạt giá trị lớn nhất và giá trị nhỏ nhất tại một trong các đỉnh $A_i(x_i; y_i)$ của miền đa giác đó.',
      },
    ],
    referenceTables: [
      {
        id: 'bang-toi-uu-he-bpt',
        title: 'Quy trình 3 bước giải bài toán thực tế tối ưu hóa (Quy hoạch tuyến tính)',
        headers: ['Bước', 'Nội dung thực hiện', 'Chi tiết'],
        rows: [
          ['Bước 1: Lập mô hình', 'Gọi $x, y$ là 2 đại lượng cần tìm ($x \\ge 0, y \\ge 0$)', 'Chuyển các ràng buộc (ngân sách, nguyên liệu, thời gian) thành hệ BPT và lập hàm mục tiêu $F(x; y) = ax + by$'],
          ['Bước 2: Tìm miền đa giác', 'Biểu diễn miền nghiệm của từng BPT trên cùng $Oxy$', 'Gạch bỏ phần không thỏa mãn của từng BPT; phần trắng chung là miền đa giác nghiệm $A_1A_2\\dots A_n$'],
          ['Bước 3: Tìm đỉnh & Kết luận', 'Giải hệ giao tuyến tìm tọa độ các đỉnh $A_i(x_i; y_i)$', 'Tính $F(A_1), F(A_2), \\dots, F(A_n)$ rồi so sánh để chọn $\\max F$ hoặc $\\min F$'],
        ],
      },
    ],
  },

  'bai-cuoi-chuong-2': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương II',
        title: 'Mẹo giải nhanh bài toán Hệ BPT bậc nhất hai ẩn',
        content:
          '• Vẽ bờ cẩn thận: nét liền cho $\\le, \\ge$ và nét đứt cho $<, >$.\n• Luôn ưu tiên gạch bỏ phần **không** là nghiệm để phần **trắng còn lại** là miền nghiệm chung.\n• Nhớ kiểm tra điều kiện nguyên $x, y \\in \\mathbb{N}$ nếu đề bài yêu cầu số lượng sản phẩm, xe, người...',
      },
    ],
  },

  // ==========================================
  // CHƯƠNG III: HỆ THỨC LƯỢNG TRONG TAM GIÁC (PDF Trang 14–17)
  // ==========================================
  'bai-5': {
    extraKeyFormulas: [
      {
        name: 'Hệ thức cơ bản lượng giác',
        formula: '\\sin^2\\alpha + \\cos^2\\alpha = 1; \\quad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}; \\quad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}',
        note: 'Đồng nhất thức $\\tan\\alpha \\cdot \\cot\\alpha = 1$ (với $\\alpha \\ne 0^\\circ, 90^\\circ, 180^\\circ$).',
      },
      {
        name: 'Hai góc bù nhau ($\\alpha$ và $180^\\circ - \\alpha$)',
        formula: '\\sin(180^\\circ - \\alpha) = \\sin\\alpha; \\quad \\cos(180^\\circ - \\alpha) = -\\cos\\alpha',
        note: 'Chỉ $\\sin$ giữ dấu dương với góc tù; $\\cos, \\tan, \\cot$ của góc tù ($90^\\circ < \\alpha < 180^\\circ$) đều âm.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 3.1',
        title: 'Giá trị lượng giác của góc $\\alpha$ ($0^\\circ \\le \\alpha \\le 180^\\circ$)',
        content:
          'Với mỗi góc $\\alpha \\in [0^\\circ; 180^\\circ]$, lấy điểm $M(x_0; y_0)$ trên nửa đường tròn đơn vị tâm $O$ bán kính $R = 1$ sao cho $\\widehat{xOM} = \\alpha$. Khi đó:',
        formula: '\\sin\\alpha = y_0; \\quad \\cos\\alpha = x_0; \\quad \\tan\\alpha = \\frac{y_0}{x_0} \\;(\\alpha \\ne 90^\\circ); \\quad \\cot\\alpha = \\frac{x_0}{y_0} \\;(\\alpha \\ne 0^\\circ, 180^\\circ)',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Dấu của giá trị lượng giác & Góc phụ nhau',
        content:
          '• Với mọi $\\alpha \\in [0^\\circ; 180^\\circ]$: luôn có $0 \\le \\sin\\alpha \\le 1$ và $-1 \\le \\cos\\alpha \\le 1$.\n• Khi góc $\\alpha$ tù ($90^\\circ < \\alpha < 180^\\circ$): $\\sin\\alpha > 0$, còn $\\cos\\alpha < 0, \\tan\\alpha < 0, \\cot\\alpha < 0$.\n• Hai góc phụ nhau ($\alpha + \\beta = 90^\\circ$): $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$, $\\tan(90^\\circ - \\alpha) = \\cot\\alpha$.',
      },
    ],
    referenceTables: [
      {
        id: 'bang-gtlg-dac-biet',
        title: 'Bảng giá trị lượng giác của các góc đặc biệt từ $0^\\circ$ đến $180^\\circ$',
        headers: ['Góc $\\alpha$', '$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$180^\\circ$'],
        rows: [
          ['$\\sin\\alpha$', '$0$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$', '$0$'],
          ['$\\cos\\alpha$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$', '$0$', '$-\\frac{1}{2}$', '$-\\frac{\\sqrt{2}}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$-1$'],
          ['$\\tan\\alpha$', '$0$', '$\\frac{\\sqrt{3}}{3}$', '$1$', '$\\sqrt{3}$', '$\\parallel$', '$-\\sqrt{3}$', '$-1$', '$-\\frac{\\sqrt{3}}{3}$', '$0$'],
          ['$\\cot\\alpha$', '$\\parallel$', '$\\sqrt{3}$', '$1$', '$\\frac{\\sqrt{3}}{3}$', '$0$', '$-\\frac{\\sqrt{3}}{3}$', '$-1$', '$-\\sqrt{3}$', '$\\parallel$'],
        ],
      },
    ],
  },

  'bai-6': {
    extraKeyFormulas: [
      {
        name: 'Hệ quả Định lí Cosin (tìm góc)',
        formula: '\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}; \\quad \\cos B = \\frac{a^2 + c^2 - b^2}{2ac}; \\quad \\cos C = \\frac{a^2 + b^2 - c^2}{2ab}',
        note: 'Dùng khi biết độ dài 3 cạnh $a, b, c$ để suy ra số đo 3 góc tam giác.',
      },
      {
        name: '5 công thức tính Diện tích tam giác $ABC$',
        formula: 'S = \\frac{1}{2}a h_a = \\frac{1}{2}bc\\sin A = \\frac{abc}{4R} = p\\cdot r = \\sqrt{p(p-a)(p-b)(p-c)}',
        note: 'Với $p = \\frac{a+b+c}{2}$ là nửa chu vi, $R$ là bán kính ngoại tiếp, $r$ là bán kính nội tiếp.',
      },
      {
        name: 'Công thức độ dài đường trung tuyến (tham khảo nhanh)',
        formula: 'm_a^2 = \\frac{b^2 + c^2}{2} - \\frac{a^2}{4}',
        note: 'Tương tự cho $m_b^2$ và $m_c^2$; rất hữu ích giải nhanh trắc nghiệm trung tuyến.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'theorem',
        badge: 'Định lí Cosin',
        title: 'Định lí Cosin trong tam giác $ABC$',
        content: 'Trong tam giác $ABC$ với $BC = a, AC = b, AB = c$:',
        formula: 'a^2 = b^2 + c^2 - 2bc\\cos A; \\quad b^2 = a^2 + c^2 - 2ac\\cos B; \\quad c^2 = a^2 + b^2 - 2ab\\cos C',
        bulletPoints: [
          'Áp dụng khi biết **2 cạnh và góc xen giữa** (tìm cạnh thứ 3) hoặc biết **3 cạnh** (suy ra góc nhờ hệ quả $\\cos A = \\frac{b^2+c^2-a^2}{2bc}$).',
        ],
      },
      {
        variant: 'theorem',
        badge: 'Định lí Sin',
        title: 'Định lí Sin và bán kính đường tròn ngoại tiếp $R$',
        content: 'Trong mọi tam giác $ABC$ nội tiếp đường tròn bán kính $R$:',
        formula: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
        bulletPoints: [
          'Hệ quả tính cạnh: $a = 2R\\sin A,\\; b = 2R\\sin B,\\; c = 2R\\sin C$.',
        ],
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Chiến thuật chọn công thức giải tam giác nhanh',
        content:
          '• Biết **3 cạnh** $\\rightarrow$ dùng Hệ quả Cosin tìm góc; dùng **Heron** $S = \\sqrt{p(p-a)(p-b)(p-c)}$ tính diện tích.\n• Biết **2 cạnh và góc xen giữa** $\\rightarrow$ dùng Cosin tìm cạnh đối; dùng $S = \\frac{1}{2}ab\\sin C$.\n• Biết **1 cạnh và 2 góc** $\\rightarrow$ tính góc thứ 3 ($180^\\circ - B - C$) rồi dùng Định lí Sin.',
      },
    ],
    referenceTables: [
      {
        id: 'bang-tam-giac-dac-biet',
        title: 'Bảng công thức giải nhanh Tam giác đặc biệt',
        subtitle: 'Đồng bộ theo Chương III (Trang 16) – Tóm tắt lý thuyết Toán 10',
        headers: ['Loại tam giác', 'Đặc điểm hình học', 'Công thức giải nhanh cần nhớ'],
        rows: [
          [
            'Tam giác vuông tại $A$',
            '$\\widehat{A} = 90^\\circ$, đường cao $AH$, trung tuyến $AM$',
            '• Pythagore: $BC^2 = AB^2 + AC^2$\n• Tỉ số lượng giác: $\\sin B = \\frac{AC}{BC}, \\cos B = \\frac{AB}{BC}, \\tan B = \\frac{AC}{AB}$\n• Hệ thức lượng: $AB^2 = BH\\cdot BC$; $AH^2 = BH\\cdot CH$; $AH\\cdot BC = AB\\cdot AC$\n• $\\frac{1}{AH^2} = \\frac{1}{AB^2} + \\frac{1}{AC^2}$; $R = AM = \\frac{BC}{2}$; $S = \\frac{1}{2}AB\\cdot AC$',
          ],
          [
            'Tam giác vuông cân tại $A$',
            '$AB = AC = a$, $\\widehat{B} = \\widehat{C} = 45^\\circ$',
            '• Cạnh huyền: $BC = a\\sqrt{2}$\n• Đường cao & trung tuyến ứng với cạnh huyền: $AH = AM = \\frac{BC}{2} = \\frac{a\\sqrt{2}}{2}$\n• Diện tích: $S = \\frac{1}{2}a^2 = \\frac{BC^2}{4}$',
          ],
          [
            'Tam giác đều cạnh $a$',
            '$AB = BC = CA = a$, tâm $O \\equiv G \\equiv H$',
            '• Đường cao: $h = AH = \\frac{a\\sqrt{3}}{2}$\n• Diện tích: $S = \\frac{a^2\\sqrt{3}}{4}$\n• Bán kính ngoại tiếp: $R = OA = \\frac{2}{3}h = \\frac{a\\sqrt{3}}{3}$\n• Bán kính nội tiếp: $r = OH = \\frac{1}{3}h = \\frac{a\\sqrt{3}}{6}$',
          ],
        ],
      },
      {
        id: 'bang-dien-tich-tu-giac',
        title: 'Bảng diện tích & tính chất các hình Tứ giác đặc biệt',
        subtitle: 'Đồng bộ theo Chương III (Trang 16–17) – Tóm tắt lý thuyết Toán 10',
        headers: ['Hình tứ giác', 'Kí hiệu kích thước', 'Công thức Diện tích & Hệ thức nhanh'],
        rows: [
          [
            'Hình thang ($AB \\parallel CD$)',
            'Đáy nhỏ $a = AB$, đáy lớn $b = CD$, chiều cao $h$',
            '• Diện tích: $S = \\frac{(a + b)\\cdot h}{2}$\n• Đường trung bình: $MN = \\frac{a + b}{2} \\Rightarrow S = MN \\cdot h$',
          ],
          [
            'Hình thang vuông & Hình thang cân',
            'Đáy $AB < CD$, đường cao $AH$',
            '• Hình thang vuông tại $A, D$: $h = AD$\n• Hình thang cân ($AD = BC$): $DH = \\frac{CD - AB}{2}$, chiều cao $AH = \\sqrt{AD^2 - \\left(\\frac{CD - AB}{2}\\right)^2}$',
          ],
          [
            'Hình bình hành $ABCD$',
            'Cạnh đáy $a$, chiều cao $h$; hoặc 2 cạnh $a, b$ kẹp góc $\\alpha$',
            '• $S = a \\cdot h = a\\cdot b\\cdot \\sin\\alpha$\n• $S = 2S_{\\triangle ABD}$',
          ],
          [
            'Hình chữ nhật $ABCD$',
            'Chiều dài $a$, chiều rộng $b$',
            '• $S = a \\cdot b$; Chu vi $C = 2(a + b)$\n• Đường chéo: $AC = BD = \\sqrt{a^2 + b^2}$',
          ],
          [
            'Hình thoi $ABCD$',
            'Hai đường chéo $d_1 = AC, d_2 = BD$; cạnh $a$, góc $\\alpha$',
            '• $S = \\frac{1}{2} d_1 \\cdot d_2 = a^2 \\sin\\alpha = a \\cdot h$\n• Cạnh: $a = \\sqrt{\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2}$',
          ],
          [
            'Hình vuông $ABCD$',
            'Cạnh $a$, đường chéo $d = AC = BD$',
            '• $S = a^2 = \\frac{1}{2} d^2$; Chu vi $C = 4a$\n• Đường chéo: $d = a\\sqrt{2}$',
          ],
        ],
      },
    ],
  },

  'bai-cuoi-chuong-3': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương III',
        title: 'Mẹo bấm máy & Kiểm tra số đo góc trong giải tam giác',
        content:
          '• Luôn kiểm tra máy tính đang ở chế độ **Deg** (chữ $D$ trên màn hình) khi tính với độ ($^\\circ$).\n• Trong thực tế đo đạc chiều cao tháp, khoảng cách sông: chú ý góc nâng / góc hạ và cộng thêm chiều cao giác kế (mắt người quan sát) nếu đề có cho.',
      },
    ],
  },

  // ==========================================
  // CHƯƠNG IV: VECTƠ (PDF Trang 18–23)
  // ==========================================
  'bai-7': {
    extraKeyFormulas: [
      {
        name: 'Số vectơ khác $\\vec{0}$ tạo bởi $n$ điểm phân biệt',
        formula: 'N = A_n^2 = n(n - 1)',
        note: 'Mỗi cặp có thứ tự $(A, B)$ với $A \\ne B$ xác định một vectơ $\\overrightarrow{AB} \\ne \\vec{0}$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 4.1 – 4.3',
        title: 'Vectơ, Phương, Hướng và Hai vectơ bằng nhau',
        content:
          '• **Vectơ** là một đoạn thẳng có hướng (có điểm đầu và điểm cuối). Độ dài $|\\overrightarrow{AB}| = AB$.\n• **Vectơ-không ($\\vec{0}$)**: điểm đầu trùng điểm cuối, có độ dài $0$ và quy ước **cùng phương, cùng hướng với mọi vectơ**.\n• Hai vectơ **cùng phương** nếu giá của chúng song song hoặc trùng nhau (khi đó chỉ có thể cùng hướng hoặc ngược hướng).\n• Hai vectơ **bằng nhau** ($\\vec{a} = \\vec{b}$) khi và chỉ khi cùng hướng và cùng độ dài.',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Điều kiện thẳng hàng & Hình bình hành bằng vectơ',
        content:
          '• Ba điểm phân biệt $A, B, C$ **thẳng hàng** $\\Leftrightarrow \\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương.\n• Tứ giác $ABCD$ là **hình bình hành** $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC}$ (với $A, B, C, D$ không thẳng hàng).',
      },
    ],
  },

  'bai-8': {
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 4.4 – Tính chất 4.5',
        title: 'Tổng của hai vectơ & Quy tắc cộng',
        content:
          '• **Quy tắc 3 điểm:** $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ (với mọi $A, B, C$).\n• **Quy tắc hình bình hành:** Nếu $ABCD$ là hình bình hành thì $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.\n• **Phép cộng có tính chất:** Giao hoán, Kết hợp và Cộng với $\\vec{0}$ ($\\vec{a} + \\vec{0} = \\vec{a}$).',
      },
      {
        variant: 'definition',
        badge: 'Định nghĩa 4.6 – Quy tắc hiệu',
        title: 'Vectơ đối & Hiệu của hai vectơ',
        content:
          '• Vectơ đối của $\\vec{a}$ kí hiệu $-\\vec{a}$ (cùng độ dài, ngược hướng với $\\vec{a}$); $-\\overrightarrow{AB} = \\overrightarrow{BA}$; $\\vec{a} + (-\\vec{a}) = \\vec{0}$.\n• **Quy tắc hiệu:** Với $O, A, B$ bất kì: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$ (hay $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$).',
      },
    ],
  },

  'bai-9': {
    extraKeyFormulas: [
      {
        name: 'Hệ thức trung điểm mở rộng',
        formula: 'I \\text{ là trung điểm } AB \\Leftrightarrow \\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI} \\;(\\forall M)',
        note: 'Đặc biệt khi $M \\equiv I$: $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.',
      },
      {
        name: 'Hệ thức trọng tâm mở rộng',
        formula: 'G \\text{ là trọng tâm } \\triangle ABC \\Leftrightarrow \\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG} \\;(\\forall M)',
        note: 'Đặc biệt khi $M \\equiv G$: $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 4.7 – 4.8',
        title: 'Tích của một số thực với một vectơ',
        content:
          'Cho số $k \\ne 0$ và vectơ $\\vec{a} \\ne \\vec{0}$. Tích $k\\vec{a}$ là một vectơ có độ dài $|k\\vec{a}| = |k|\\cdot|\\vec{a}|$, **cùng hướng** với $\\vec{a}$ nếu $k > 0$ và **ngược hướng** với $\\vec{a}$ nếu $k < 0$. Quy ước $0\\vec{a} = \\vec{0}$ và $k\\vec{0} = \\vec{0}$.',
      },
      {
        variant: 'property',
        badge: 'Tính chất 4.9',
        title: 'Điều kiện cùng phương & Phân tích một vectơ',
        content:
          '• Hai vectơ $\\vec{a}$ và $\\vec{b}$ ($\\vec{b} \\ne \\vec{0}$) cùng phương $\\Leftrightarrow \\exists k \\in \\mathbb{R}: \\vec{a} = k\\vec{b}$.\n• Ba điểm phân biệt $A, B, C$ thẳng hàng $\\Leftrightarrow \\exists k \\ne 0: \\overrightarrow{AB} = k\\overrightarrow{AC}$.\n• **Biểu thị vectơ:** Cho 2 vectơ $\\vec{a}, \\vec{b}$ không cùng phương, mọi vectơ $\\vec{x}$ đều phân tích duy nhất dưới dạng $\\vec{x} = m\\vec{a} + n\\vec{b}$.',
      },
    ],
  },

  'bai-10': {
    extraKeyFormulas: [
      {
        name: 'Điều kiện cùng phương bằng tọa độ',
        formula: '\\vec{a} = (x_1; y_1),\\; \\vec{b} = (x_2; y_2) \\text{ cùng phương } \\Leftrightarrow x_1y_2 - x_2y_1 = 0',
        note: 'Nếu $x_2, y_2 \\ne 0$, điều kiện tương đương $\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 4.13 – 4.14',
        title: 'Hệ trục tọa độ $Oxy$, Tọa độ vectơ và Tọa độ điểm',
        content:
          '• Trên mặt phẳng $Oxy$ với cặp vectơ đơn vị $\\vec{i} = (1; 0),\\; \\vec{j} = (0; 1)$ vuông góc có độ dài $1$:\n• $\\vec{u} = (x; y) \\Leftrightarrow \\vec{u} = x\\vec{i} + y\\vec{j}$.\n• Điểm $M(x; y) \\Leftrightarrow \\overrightarrow{OM} = x\\vec{i} + y\\vec{j} = (x; y)$.',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Tọa độ vectơ $\\overrightarrow{AB}$ và khoảng cách $AB$ trong mặt phẳng $Oxy$',
        content:
          'Cho $A(x_A; y_A)$ và $B(x_B; y_B)$, luôn lấy **tọa độ điểm cuối trừ tọa độ điểm đầu**:',
        formula: '\\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A); \\qquad AB = |\\overrightarrow{AB}| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}',
      },
    ],
    referenceTables: [
      {
        id: 'bang-bieu-thuc-toa-do-2d',
        title: 'Bảng biểu thức tọa độ các phép toán vectơ và điểm trong $Oxy$',
        subtitle: 'Cho $\\vec{u} = (x_1; y_1)$, $\\vec{v} = (x_2; y_2)$ và các điểm $A(x_A; y_A), B(x_B; y_B), C(x_C; y_C)$',
        headers: ['Đối tượng / Phép toán', 'Công thức tọa độ', 'Ghi chú áp dụng nhanh'],
        rows: [
          ['Vectơ bằng nhau', '$\\vec{u} = \\vec{v} \\Leftrightarrow \\begin{cases} x_1 = x_2 \\\\ y_1 = y_2 \\end{cases}$', 'Hoành bằng hoành, tung bằng tung'],
          ['Tổng / Hiệu vectơ', '$\\vec{u} \\pm \\vec{v} = (x_1 \\pm x_2;\\; y_1 \\pm y_2)$', 'Cộng/trừ tương ứng từng tọa độ'],
          ['Nhân với số thực $k$', '$k\\vec{u} = (kx_1;\\; ky_1)$', 'Nhân $k$ vào cả hoành độ và tung độ'],
          ['Độ dài vectơ', '$|\\vec{u}| = \\sqrt{x_1^2 + y_1^2}$', 'Luôn không âm'],
          ['Tích vô hướng', '$\\vec{u} \\cdot \\vec{v} = x_1x_2 + y_1y_2$', '$\\vec{u} \\perp \\vec{v} \\Leftrightarrow x_1x_2 + y_1y_2 = 0$'],
          ['Cosin góc $(\\vec{u}, \\vec{v})$', '$\\cos(\\vec{u}, \\vec{v}) = \\frac{x_1x_2 + y_1y_2}{\\sqrt{x_1^2+y_1^2}\\sqrt{x_2^2+y_2^2}}$', 'Áp dụng với $\\vec{u}, \\vec{v} \\ne \\vec{0}$'],
          ['Trung điểm $I$ của $AB$', '$I\\left(\\frac{x_A+x_B}{2};\\; \\frac{y_A+y_B}{2}\\right)$', 'Điểm đối xứng: $x_{B\'} = 2x_I - x_B$'],
          ['Trọng tâm $G$ của $\\triangle ABC$', '$G\\left(\\frac{x_A+x_B+x_C}{3};\\; \\frac{y_A+y_B+y_C}{3}\\right)$', 'Trung bình cộng tọa độ 3 đỉnh'],
        ],
      },
    ],
  },

  'bai-11': {
    extraKeyFormulas: [
      {
        name: 'Bình phương vô hướng',
        formula: '\\vec{a}^2 = |\\vec{a}|^2',
        note: 'Bình phương vô hướng bằng bình phương độ dài — cầu nối tính độ dài $AB = \\sqrt{\\overrightarrow{AB}^2}$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 4.10 – 4.11',
        title: 'Góc giữa hai vectơ và Tích vô hướng',
        content:
          '• **Góc giữa hai vectơ** $\\vec{a}, \\vec{b}$ (khác $\\vec{0}$): đưa về chung điểm đầu $\\overrightarrow{OA}=\\vec{a}, \\overrightarrow{OB}=\\vec{b}$, khi đó $(\\vec{a}, \\vec{b}) = \\widehat{AOB} \\in [0^\\circ; 180^\\circ]$.\n• **Tích vô hướng** của hai vectơ $\\vec{a}, \\vec{b}$ là một **số thực**:',
        formula: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}| \\cdot |\\vec{b}| \\cdot \\cos(\\vec{a}, \\vec{b})',
        bulletPoints: [
          'Nếu $\\vec{a} = \\vec{0}$ hoặc $\\vec{b} = \\vec{0}$ thì $\\vec{a} \\cdot \\vec{b} = 0$.',
          'Nếu $\\vec{a}, \\vec{b}$ cùng hướng: $(\\vec{a}, \\vec{b}) = 0^\\circ \\Rightarrow \\vec{a}\\cdot\\vec{b} = |\\vec{a}|\\cdot|\\vec{b}|$.',
          'Nếu $\\vec{a}, \\vec{b}$ ngược hướng: $(\\vec{a}, \\vec{b}) = 180^\\circ \\Rightarrow \\vec{a}\\cdot\\vec{b} = -|\\vec{a}|\\cdot|\\vec{b}|$.',
        ],
      },
      {
        variant: 'property',
        badge: 'Tính chất 4.12',
        title: 'Tính chất tích vô hướng & Ứng dụng vật lí (Công cơ học)',
        content:
          '• Giao hoán: $\\vec{a}\\cdot\\vec{b} = \\vec{b}\\cdot\\vec{a}$.\n• Phân phối: $\\vec{a}\\cdot(\\vec{b}+\\vec{c}) = \\vec{a}\\cdot\\vec{b} + \\vec{a}\\cdot\\vec{c}$.\n• Điều kiện vuông góc: $\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a}\\cdot\\vec{b} = 0$ (với $\\vec{a}, \\vec{b} \\ne \\vec{0}$).\n• **Công sinh bởi lực $\\vec{F}$** làm vật dịch chuyển đoạn $\\vec{d}$: $A = \\vec{F}\\cdot\\vec{d} = F\\cdot d\\cdot\\cos\\alpha$.',
      },
    ],
  },

  'bai-cuoi-chuong-4': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương IV',
        title: 'Sơ đồ tư duy Vectơ hình học & Tọa độ',
        content:
          '• Hình học thuần túy: Quy tắc 3 điểm, Hình bình hành, Trung điểm, Trọng tâm, Bình phương vô hướng $\\vec{a}^2 = |\\vec{a}|^2$.\n• Giải tích $Oxy$: Chuyển mọi điểm $A, B, C$ và vectơ $\\vec{u}, \\vec{v}$ về cặp số $(x; y)$ để tính nhanh cộng, trừ, vuông góc $x_1x_2+y_1y_2=0$ và góc.',
      },
    ],
  },
};
