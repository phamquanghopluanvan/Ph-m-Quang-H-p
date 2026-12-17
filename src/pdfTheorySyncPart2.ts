import { LessonPdfEnrichment } from './pdfTheorySyncPart1';

export const PDF_THEORY_SYNC_PART2: Record<string, LessonPdfEnrichment> = {
  // ==========================================
  // CHƯƠNG V: THỐNG KÊ (PDF Trang 24–26)
  // ==========================================
  'bai-12': {
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 5.1 – 5.2',
        title: 'Số gần đúng, Sai số tuyệt đối & Sai số tương đối',
        content:
          '• Nếu $\\bar{a}$ là số đúng và $a$ là số gần đúng thì $\\Delta_a = |\\bar{a} - a|$ là **sai số tuyệt đối**.\n• Nếu $|\\bar{a} - a| \\le d$ thì $d$ gọi là **độ chính xác** của số gần đúng $a$ (viết $\\bar{a} = a \\pm d$).\n• **Sai số tương đối:** $\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|}$ (dùng để đánh giá chất lượng phép đo).',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Quy tắc làm tròn số khi biết độ chính xác $d$',
        content:
          '1. Tìm hàng của chữ số khác $0$ đầu tiên bên trái của $d$ (hàng sai số).\n2. Làm tròn số gần đúng $a$ đến **hàng liền kề bên trái** của hàng vừa tìm được.\n• Ví dụ: $d = 0{,}002$ (chữ số khác $0$ đầu tiên ở hàng phần nghìn) $\\rightarrow$ làm tròn $a$ đến **hàng phần trăm**.',
      },
    ],
  },

  'bai-13': {
    extraKeyFormulas: [
      {
        name: 'Tứ phân vị $Q_1, Q_2, Q_3$ (Mẫu không ghép nhóm)',
        formula: 'Q_2 = M_e; \\quad Q_1 = \\text{trung vị nửa trái}; \\quad Q_3 = \\text{trung vị nửa phải}',
        note: 'Sắp xếp mẫu số liệu theo thứ tự không giảm trước khi tìm $Q_2, Q_1, Q_3$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 5.3 – 5.5',
        title: 'Số trung bình, Trung vị, Tứ phân vị và Mốt',
        content:
          '• **Số trung bình cộng:** $\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}$ (nhạy cảm với giá trị bất thường).\n• **Trung vị ($M_e$):** Sắp xếp mẫu tăng dần; nếu $n$ lẻ thì $M_e$ là số chính giữa, nếu $n$ chẵn thì $M_e$ là trung bình cộng hai số chính giữa.\n• **Tứ phân vị:** Chia mẫu đã sắp xếp thành 4 phần bằng nhau bởi $Q_1, Q_2 = M_e, Q_3$.\n• **Mốt ($M_o$):** Giá trị có tần số xuất hiện lớn nhất trong mẫu.',
      },
      {
        variant: 'note',
        badge: 'Tham khảo mở rộng (Mẫu ghép nhóm)',
        title: 'Công thức các số đặc trưng cho mẫu số liệu ghép nhóm (Tài liệu PQH)',
        content:
          'Khi số liệu được chia thành các nhóm $[u_m; u_{m+1})$ có tần số $n_m$ và giá trị đại diện $c_m = \\frac{u_m + u_{m+1}}{2}$:',
        formula: '\\bar{x} = \\frac{\\sum n_i c_i}{n}; \\qquad Q_k = u_m + \\frac{\\frac{kn}{4} - C}{n_m}(u_{m+1} - u_m) \\; (k=1,2,3)',
        bulletPoints: [
          'Nhóm chứa $Q_k$ là nhóm đầu tiên có tần số tích lũy $\\ge \\frac{kn}{4}$ ($C$ là tần số tích lũy của các nhóm đứng trước nó).',
          'Mốt ghép nhóm: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}(u_{m+1} - u_m)$ với $[u_m; u_{m+1})$ là nhóm có tần số lớn nhất.',
        ],
      },
    ],
  },

  'bai-14': {
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 5.6 – 5.8',
        title: 'Khoảng biến thiên, Khoảng tứ phân vị, Phương sai & Độ lệch chuẩn',
        content:
          '• **Khoảng biến thiên:** $R = x_{\\max} - x_{\\min}$.\n• **Khoảng tứ phân vị:** $\\Delta_Q = Q_3 - Q_1$ (đo độ phân tán của $50\\%$ số liệu ở giữa, không bị ảnh hưởng bởi giá trị ngoại lệ).\n• **Phương sai ($s^2$)** và **Độ lệch chuẩn ($s = \\sqrt{s^2}$)**: đo mức độ phân tán quanh số trung bình; $s$ càng nhỏ thì số liệu càng đồng đều, ổn định.',
        formula: 's^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n}x_i^2 - \\bar{x}^2',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Quy tắc phát hiện giá trị bất thường (Ngoại lệ)',
        content:
          'Một giá trị $x$ trong mẫu bị coi là **giá trị bất thường** (ngoại lệ) nếu nằm ngoài đoạn $[Q_1 - 1{,}5\\Delta_Q;\\; Q_3 + 1{,}5\\Delta_Q]$:',
        formula: 'x < Q_1 - 1{,}5\\Delta_Q \\quad \\text{hoặc} \\quad x > Q_3 + 1{,}5\\Delta_Q',
      },
      {
        variant: 'casio',
        badge: 'Casio fx-580VN X',
        title: 'Bấm máy tính tìm $\\bar{x}, s^2, s, Q_1, M_e, Q_3$ cực nhanh',
        content: 'Sử dụng chế độ Thống kê 1 biến (`1-Variable`):',
        steps: [
          { keys: 'MENU 6 1', description: 'Vào chế độ Thống kê 1 biến (nếu cần bảng tần số, bật `Frequency ON` trong `SHIFT MENU` $\\rightarrow$ `Statistics`).' },
          { keys: 'x1 = ...', description: 'Nhập các giá trị của mẫu số liệu vào cột `x` (và tần số vào cột `Freq` nếu có).' },
          { keys: 'OPTN 2', description: 'Chọn `1-Variable Calc`: xem $\\bar{x}$ (trung bình), $\\sigma^2_x$ (phương sai $s^2$), $\\sigma_x$ (độ lệch chuẩn $s$), $\\min X, Q_1, \\text{Med}, Q_3, \\max X$.' },
        ],
      },
    ],
  },

  'bai-cuoi-chuong-5': {
    referenceTables: [
      {
        id: 'bang-tom-tat-thong-ke',
        title: 'Bảng tổng hợp các số đặc trưng thống kê Toán 10',
        headers: ['Nhóm số đặc trưng', 'Tên gọi & Kí hiệu', 'Công thức / Ý nghĩa'],
        rows: [
          ['Xu thế trung tâm', 'Số trung bình $\\bar{x}$', '$\\bar{x} = \\frac{1}{n}\\sum x_i$ (nhạy cảm với giá trị bất thường)'],
          ['Xu thế trung tâm', 'Trung vị $M_e$ & Tứ phân vị $Q_1, Q_2, Q_3$', '$Q_2 = M_e$; chia mẫu tăng dần thành 4 phần đều nhau'],
          ['Xu thế trung tâm', 'Mốt $M_o$', 'Giá trị có tần số xuất hiện lớn nhất'],
          ['Độ phân tán', 'Khoảng biến thiên $R$ & $\\Delta_Q$', '$R = x_{\\max} - x_{\\min}$; $\\Delta_Q = Q_3 - Q_1$'],
          ['Độ phân tán', 'Phương sai $s^2$ & Độ lệch chuẩn $s$', '$s^2 = \\frac{1}{n}\\sum (x_i - \\bar{x})^2$, $s = \\sqrt{s^2}$'],
          ['Ngoại lệ', 'Giá trị bất thường', '$x < Q_1 - 1{,}5\\Delta_Q$ hoặc $x > Q_3 + 1{,}5\\Delta_Q$'],
        ],
      },
    ],
  },

  // ==========================================
  // CHƯƠNG VI: HÀM SỐ, ĐỒ THỊ VÀ ỨNG DỤNG (PDF Trang 27–31)
  // ==========================================
  'bai-15': {
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 6.1 – 6.2',
        title: 'Hàm số, Tập xác định và Tập giá trị',
        content:
          '• Cho tập hợp khác rỗng $D \\subset \\mathbb{R}$. Quy tắc $f$ cho tương ứng mỗi $x \\in D$ với **duy nhất** một số thực $y \\in \\mathbb{R}$ gọi là một hàm số xác định trên $D$.\n• $D$ là **tập xác định (TXĐ)**, tập các giá trị $y = f(x)$ khi $x \\in D$ là **tập giá trị (TGT)**.',
      },
      {
        variant: 'definition',
        badge: 'Định nghĩa 6.3',
        title: 'Sự biến thiên (Đồng biến / Nghịch biến) trên khoảng $K$',
        content:
          'Với mọi $x_1, x_2 \\in K$ mà $x_1 < x_2$:\n• Hàm số **đồng biến** trên $K$ nếu $f(x_1) < f(x_2)$ (tức tỉ số $\\frac{f(x_2)-f(x_1)}{x_2-x_1} > 0$, đồ thị đi lên từ trái sang phải).\n• Hàm số **nghịch biến** trên $K$ nếu $f(x_1) > f(x_2)$ (tức tỉ số $\\frac{f(x_2)-f(x_1)}{x_2-x_1} < 0$, đồ thị đi xuống từ trái sang phải).',
      },
    ],
    referenceTables: [
      {
        id: 'bang-dieu-kien-txd',
        title: 'Bảng điều kiện tìm Tập xác định của hàm số thường gặp',
        headers: ['Dạng biểu thức', 'Điều kiện xác định', 'Ví dụ minh họa'],
        rows: [
          ['Phân thức $\\frac{P(x)}{Q(x)}$', '$Q(x) \\ne 0$', '$y = \\frac{1}{x - 2} \\Rightarrow x \\ne 2 \\Rightarrow D = \\mathbb{R}\\setminus\\{2\\}$'],
          ['Căn bậc hai $\\sqrt{P(x)}$', '$P(x) \\ge 0$', '$y = \\sqrt{3 - x} \\Rightarrow 3 - x \\ge 0 \\Rightarrow D = (-\\infty; 3]$'],
          ['Căn ở mẫu $\\frac{P(x)}{\\sqrt{Q(x)}}$', '$Q(x) > 0$', '$y = \\frac{x}{\\sqrt{x + 1}} \\Rightarrow x + 1 > 0 \\Rightarrow D = (-1; +\\infty)$'],
        ],
      },
    ],
  },

  'bai-16': {
    extraKeyFormulas: [
      {
        name: 'Hệ số Parabol $y = ax^2 + bx + c$ đi qua điểm & có đỉnh $I$',
        formula: '\\text{Đỉnh } I\\left(-\\frac{b}{2a};\\; -\\frac{\\Delta}{4a}\\right); \\quad x_{\\text{trục đối xứng}} = -\\frac{b}{2a}',
        note: 'Thay tọa độ $I(x_I; y_I)$ vừa thuộc đồ thị $ax_I^2 + bx_I + c = y_I$, vừa cho phương trình hoành độ đỉnh $-\\frac{b}{2a} = x_I$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 6.4',
        title: 'Hàm số bậc hai và Đồ thị Parabol',
        content:
          'Hàm số bậc hai cho bởi công thức $y = ax^2 + bx + c$ ($a \\ne 0$). Đồ thị là một đường **Parabol $(P)$** có:\n• **Đỉnh:** $I\\left(-\\frac{b}{2a};\\; -\\frac{\\Delta}{4a}\\right)$ với $\\Delta = b^2 - 4ac$ (hoặc $y_I = f\\left(-\\frac{b}{2a}\\right)$).\n• **Trục đối xứng:** Đường thẳng $x = -\\frac{b}{2a}$.\n• **Bề lõm:** Quay **lên trên** khi $a > 0$; quay **xuống dưới** khi $a < 0$.',
      },
      {
        variant: 'casio',
        badge: 'Casio fx-580VN X',
        title: 'Bấm máy tính tìm nhanh Đỉnh & Cực trị Parabol $y = ax^2 + bx + c$',
        content:
          'Không cần tính tay $-\\frac{b}{2a}$ và $-\\frac{\\Delta}{4a}$ — máy tính giải phương trình bậc hai tự động hiển thị luôn tọa độ đỉnh (GTLN / GTNN)!',
        steps: [
          { keys: 'MENU 9 2 2', description: 'Mở chế độ Giải phương trình đa thức bậc 2 (`Equation` $\\rightarrow$ `Polynomial` $\\rightarrow$ `Degree 2`). *(Trên fx-570VN Plus: bấm `MODE 5 3`)*.' },
          { keys: 'a = b = c =', description: 'Nhập các hệ số $a, b, c$ rồi bấm `=` liên tiếp qua các nghiệm $x_1, x_2$.' },
          { keys: '=', description: 'Bấm `=` thêm 2 lần nữa: màn hình hiển thị **Minimum / Maximum of $y = ax^2+bx+c$** cho chính xác $x = -\\frac{b}{2a}$ và $y = -\\frac{\\Delta}{4a}$!' },
        ],
      },
    ],
    referenceTables: [
      {
        id: 'bang-bien-thien-parabol',
        title: 'Bảng biến thiên & Tập giá trị của hàm số bậc hai $y = ax^2 + bx + c$',
        headers: ['Trường hợp', 'Chiều biến thiên', 'Cực trị & Tập giá trị'],
        rows: [
          [
            '$a > 0$ (Bề lõm quay lên)',
            '• Nghịch biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$\n• Đồng biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$',
            '• GTNN $y_{\\min} = -\\frac{\\Delta}{4a}$ tại $x = -\\frac{b}{2a}$\n• Tập giá trị: $\\left[-\\frac{\\Delta}{4a}; +\\infty\\right)$',
          ],
          [
            '$a < 0$ (Bề lõm quay xuống)',
            '• Đồng biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$\n• Nghịch biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$',
            '• GTLN $y_{\\max} = -\\frac{\\Delta}{4a}$ tại $x = -\\frac{b}{2a}$\n• Tập giá trị: $\\left(-\\infty; -\\frac{\\Delta}{4a}\\right]$',
          ],
        ],
      },
    ],
  },

  'bai-17': {
    extraKeyFormulas: [
      {
        name: 'Tam thức bậc hai luôn âm / dương với mọi $x \\in \\mathbb{R}$',
        formula: 'ax^2+bx+c > 0\\;\\forall x\\in\\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}; \\quad ax^2+bx+c \\ge 0\\;\\forall x\\in\\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta \\le 0 \\end{cases}',
        note: 'Khi hệ số $a$ chứa tham số $m$, nhớ xét riêng trường hợp $a = 0$ trước khi áp dụng định lí dấu!',
      },
    ],
    calloutBlocks: [
      {
        variant: 'theorem',
        badge: 'Định lí về dấu Tam thức bậc hai',
        title: 'Xét dấu tam thức $f(x) = ax^2 + bx + c$ ($a \\ne 0$, $\\Delta = b^2 - 4ac$)',
        content:
          '• **$\\Delta < 0$:** $f(x)$ luôn **cùng dấu với $a$** với mọi $x \\in \\mathbb{R}$.\n• **$\\Delta = 0$:** $f(x)$ cùng dấu với $a$ với mọi $x \\ne -\\frac{b}{2a}$, và $f\\left(-\\frac{b}{2a}\\right) = 0$.\n• **$\\Delta > 0$** (có 2 nghiệm $x_1 < x_2$): Quy tắc **"Trong trái – Ngoài cùng"** ($f(x)$ trái dấu $a$ trong $(x_1; x_2)$; cùng dấu $a$ ngoài đoạn $[x_1; x_2]$).',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Bốn điều kiện dấu tam thức bậc hai đúng với mọi $x \\in \\mathbb{R}$',
        content: 'Áp dụng giải nhanh các bài toán tìm tham số $m$ (luôn kiểm tra riêng $a = 0$ nếu $a$ chứa $m$):',
        bulletPoints: [
          '$ax^2 + bx + c > 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}$',
          '$ax^2 + bx + c \\ge 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta \\le 0 \\end{cases}$',
          '$ax^2 + bx + c < 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a < 0 \\\\ \\Delta < 0 \\end{cases}$',
          '$ax^2 + bx + c \\le 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a < 0 \\\\ \\Delta \\le 0 \\end{cases}$',
        ],
      },
      {
        variant: 'casio',
        badge: 'Casio fx-580VN X',
        title: 'Bấm máy tính giải Bất phương trình bậc hai',
        content: 'Giải nhanh $ax^2 + bx + c > 0$ (hoặc $<, \\ge, \\le$) trên máy tính bỏ túi:',
        steps: [
          { keys: 'MENU A 2', description: 'Mở chế độ Bất phương trình (`Inequality` $\\rightarrow$ `Degree 2`). *(Trên fx-570VN Plus: bấm `MODE ↓ 1 1`)*.' },
          { keys: '1 / 2 / 3 / 4', description: 'Chọn dạng dấu tương ứng của vế phải: `1`: $> 0$, `2`: $< 0$, `3`: $\\ge 0$, `4`: $\\le 0$.' },
          { keys: 'a = b = c =', description: 'Nhập hệ số $a, b, c$ rồi bấm `=`: màn hình trả ngay tập nghiệm dạng khoảng, đoạn hoặc thông báo `All Real Numbers` / `No Solution`.' },
        ],
      },
    ],
  },

  'bai-18': {
    calloutBlocks: [
      {
        variant: 'theorem',
        badge: 'Hai dạng cơ bản',
        title: 'Biến đổi tương đương Phương trình quy về bậc hai',
        content: '• **Dạng 1:** $\\sqrt{f(x)} = \\sqrt{g(x)}$ &nbsp;&nbsp;• **Dạng 2:** $\\sqrt{f(x)} = g(x)$',
        formula: '\\sqrt{f(x)} = \\sqrt{g(x)} \\Leftrightarrow \\begin{cases} f(x) \\ge 0 \\text{ (hoặc } g(x) \\ge 0\\text{)} \\\\ f(x) = g(x) \\end{cases} \\qquad \\sqrt{f(x)} = g(x) \\Leftrightarrow \\begin{cases} g(x) \\ge 0 \\\\ f(x) = [g(x)]^2 \\end{cases}',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Mẹo giải nhanh bằng phép bình phương và thử lại',
        content:
          '• Khi dùng phép **bình phương hai vế** ($\\Rightarrow$), đó là phép biến đổi hệ quả nên **bắt buộc phải thử lại nghiệm** vào phương trình ban đầu để loại nghiệm ngoại lai.\n• Ở Dạng 2 ($\\sqrt{f(x)} = g(x)$): chỉ cần đặt điều kiện **$g(x) \\ge 0$**, KHÔNG cần giải điều kiện $f(x) \\ge 0$ vì khi $f(x) = [g(x)]^2 \\ge 0$ đã tự động thỏa mãn!',
      },
    ],
  },

  'bai-cuoi-chuong-6': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương VI',
        title: 'Trọn bộ phím tắt Casio Chương VI',
        content:
          '• Tìm đỉnh Parabol $I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)$: `MENU 9 2 2` (nhập $a, b, c$, bấm `=` qua $x_1, x_2$ để đọc Minimum/Maximum).\n• Giải BPT bậc hai: `MENU A 2` (chọn dấu $>, <, \\ge, \\le$, nhập $a, b, c$).',
      },
    ],
  },

  // ==========================================
  // CHƯƠNG VII: PHƯƠNG PHÁP TỌA ĐỘ TRONG MẶT PHẲNG (PDF Trang 32–44)
  // ==========================================
  'bai-19': {
    extraKeyFormulas: [
      {
        name: 'Phương trình đoạn chắn của đường thẳng',
        formula: '\\frac{x}{a} + \\frac{y}{b} = 1 \\quad (a, b \\ne 0)',
        note: 'Đường thẳng cắt trục $Ox$ tại $A(a; 0)$ và cắt trục $Oy$ tại $B(0; b)$.',
      },
      {
        name: 'Chuyển đổi nhanh VTPT $\\leftrightarrow$ VTCP',
        formula: '\\vec{n} = (a; b) \\iff \\vec{u} = (b; -a) \\text{ hoặc } (-b; a)',
        note: 'Hệ số góc $k = \\frac{u_2}{u_1} = -\\frac{a}{b}$ (khi $b \\ne 0, u_1 \\ne 0$).',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 7.1 – 7.5',
        title: 'VTPT, VTCP, Phương trình tổng quát & Phương trình tham số',
        content:
          '• **VTPT $\\vec{n} = (a; b) \\ne \\vec{0}$:** vuông góc với đường thẳng $d$. Đường thẳng qua $M(x_0; y_0)$ nhận $\\vec{n}=(a; b)$ có PTTQ:\n  $a(x - x_0) + b(y - y_0) = 0 \\iff ax + by + c = 0$.\n• **VTCP $\\vec{u} = (u_1; u_2) \\ne \\vec{0}$:** song song hoặc trùng với $d$. PTTS qua $M(x_0; y_0)$:',
        formula: '\\begin{cases} x = x_0 + u_1 t \\\\ y = y_0 + u_2 t \\end{cases} \\quad (t \\in \\mathbb{R})',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Điểm $M(x_0; y_0)$ trên đường thẳng & Hai đường thẳng đặc biệt',
        content:
          '• Mọi điểm $M$ thuộc đường thẳng tham số $d$ đều có dạng $M(x_0 + u_1 t;\\; y_0 + u_2 t)$ theo $1$ ẩn $t$.\n• **Trục $Ox$:** $y = 0$ &nbsp;|&nbsp; **Trục $Oy$:** $x = 0$ &nbsp;|&nbsp; **Đường song song $Ox$:** $y = y_0$ &nbsp;|&nbsp; **Đường song song $Oy$:** $x = x_0$.',
      },
    ],
    methodChecklists: [
      {
        title: '15 dạng Phương trình đường thẳng thường gặp',
        subtitle: 'Tổng hợp chuẩn mực từ Phần 7 (Trang 35–38) – Tóm tắt lý thuyết Toán 10',
        items: [
          {
            number: 1,
            title: 'Viết PT đường thẳng đi qua 2 điểm phân biệt $A(x_A; y_A)$ và $B(x_B; y_B)$',
            formula: '\\vec{u} = \\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A) \\implies \\vec{n} = (-(y_B - y_A);\\; x_B - x_A)',
            steps: [
              'Tính VTCP $\\vec{u} = \\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$ rồi suy ra VTPT $\\vec{n} \\perp \\vec{u}$.',
              'Dùng điểm đi qua $A$ (hoặc $B$) viết PTTQ hoặc PTTS.',
              'Đặc biệt nếu $A(a; 0), B(0; b)$ ($a, b \\ne 0$) dùng ngay PT đoạn chắn: $\\frac{x}{a} + \\frac{y}{b} = 1$.',
            ],
          },
          {
            number: 2,
            title: 'Viết PT đường thẳng $d$ đi qua $M(x_0; y_0)$ và song song với $\\Delta: ax + by + c = 0$',
            formula: 'd: ax + by + c\' = 0 \\quad (c\' \\ne c)',
            steps: [
              'Vì $d \\parallel \\Delta$ nên $d$ nhận luôn $\\vec{n}_{\\Delta} = (a; b)$ làm VTPT.',
              'Thay tọa độ $M(x_0; y_0)$ vào $ax + by + c\' = 0$ để tìm $c\'$ (kiểm tra $c\' \\ne c$ để không bị trùng).',
            ],
          },
          {
            number: 3,
            title: 'Viết PT đường thẳng $d$ đi qua $M(x_0; y_0)$ và vuông góc với $\\Delta: ax + by + c = 0$',
            formula: 'd: bx - ay + c\' = 0',
            steps: [
              'Vì $d \\perp \\Delta$ nên $d$ nhận VTCP của $\\Delta$ là $\\vec{n}_d = (b; -a)$ làm VTPT.',
              'Thay tọa độ $M(x_0; y_0)$ vào $b(x - x_0) - a(y - y_0) = 0$ để thu gọn.',
            ],
          },
          {
            number: 4,
            title: 'Đổi Phương trình tổng quát $ax + by + c = 0$ sang Phương trình tham số',
            steps: [
              'Cho một giá trị đẹp cho $x$ (hoặc $y$), tính tọa độ còn lại để tìm 1 điểm $M_0(x_0; y_0) \\in d$.',
              'Từ VTPT $\\vec{n} = (a; b)$ suy ra VTCP $\\vec{u} = (-b; a)$ rồi viết PTTS.',
            ],
          },
          {
            number: 5,
            title: 'Đổi Phương trình tham số $\\begin{cases}x = x_0 + u_1 t\\\\ y = y_0 + u_2 t\\end{cases}$ sang PTTQ',
            steps: [
              'Lấy điểm $M_0(x_0; y_0) \\in d$ và từ VTCP $\\vec{u} = (u_1; u_2)$ suy ra VTPT $\\vec{n} = (u_2; -u_1)$.',
              'Hoặc rút $t$ từ hai phương trình rồi khử tham số $t$: $u_2(x - x_0) - u_1(y - y_0) = 0$.',
            ],
          },
          {
            number: 6,
            title: 'Viết PT các đường đặc biệt trong tam giác $ABC$ (Trung tuyến, Đường cao, Trung trực)',
            steps: [
              '**Đường trung tuyến $AM$:** Tìm trung điểm $M$ của $BC$, viết PT đường thẳng đi qua 2 điểm $A$ và $M$. (Giao 2 trung tuyến là trọng tâm $G$).',
              '**Đường cao $AH$:** Đi qua $A$ và nhận $\\overrightarrow{BC}$ làm VTPT (vì $AH \\perp BC$). (Giao 2 đường cao là trực tâm $H$).',
              '**Đường trung trực của $BC$:** Đi qua trung điểm $M$ của $BC$ và nhận $\\overrightarrow{BC}$ làm VTPT. (Giao 2 đường trung trực là tâm ngoại tiếp $I$).',
            ],
          },
          {
            number: 7,
            title: 'Tìm hình chiếu vuông góc $H$ của điểm $M$ lên đường thẳng $\\Delta$',
            steps: [
              '**Cách 1:** Viết PT đường thẳng $d$ đi qua $M$ và vuông góc $\\Delta$, sau đó giải hệ PT của $d$ và $\\Delta$ để tìm giao điểm $H$.',
              '**Cách 2 (Tham số hóa nhanh):** Chuyển $\\Delta$ về PTTS, đặt $H(x_0 + u_1 t; y_0 + u_2 t) \\in \\Delta$ rồi giải phương trình $\\overrightarrow{MH} \\cdot \\vec{u}_{\\Delta} = 0$ tìm $t$.',
            ],
          },
          {
            number: 8,
            title: 'Tìm điểm đối xứng $M\'$ của điểm $M$ qua đường thẳng $\\Delta$',
            formula: '\\begin{cases} x_{M\'} = 2x_H - x_M \\\\ y_{M\'} = 2y_H - y_M \\end{cases}',
            steps: [
              'Bước 1: Tìm hình chiếu vuông góc $H$ của $M$ lên $\\Delta$ (theo Dạng 7).',
              'Bước 2: Vì $H$ là trung điểm của $MM\'$ nên dùng công thức trung điểm suy ra $M\' = 2H - M$.',
            ],
          },
          {
            number: 9,
            title: 'Viết PT đường thẳng $d\'$ đối xứng với đường thẳng $d$ qua đường thẳng $\\Delta$',
            steps: [
              '**TH1 ($d \\parallel \\Delta$):** $d\'$ cùng VTPT với $d$. Lấy 1 điểm $M \\in d$, tìm điểm đối xứng $M\'$ của $M$ qua $\\Delta$ rồi viết PT $d\'$ qua $M\'$ song song $\\Delta$.',
              '**TH2 ($d$ cắt $\\Delta$):** Tìm giao điểm $I = d \\cap \\Delta$; chọn $M \\in d$ ($M \\ne I$), tìm đối xứng $M\'$ của $M$ qua $\\Delta$; đường thẳng $d\'$ chính là đường thẳng qua $I$ và $M\'$.',
            ],
          },
          {
            number: 10,
            title: 'Viết PT đường thẳng $d\'$ đối xứng với $d: ax + by + c = 0$ qua điểm $I(x_I; y_I)$',
            steps: [
              'Nếu $I \\in d$ thì $d\' \\equiv d$. Nếu $I \\notin d$ thì $d\' \\parallel d$ nên $d\': ax + by + c\' = 0$.',
              'Lấy điểm $M \\in d$, tìm đối xứng $M\' = 2I - M$, rồi thay $M\'$ vào PT $d\'$ để tìm $c\'$ (hoặc dùng điều kiện $d(I, d\') = d(I, d)$ với $c\' \\ne c$).',
            ],
          },
          {
            number: 11,
            title: 'Viết PT đường thẳng $d$ đi qua $A(x_A; y_A)$ và cách $B(x_B; y_B)$ một khoảng $k$',
            steps: [
              'Gọi VTPT của $d$ là $\\vec{n} = (a; b)$ ($a^2 + b^2 > 0$). PT đường thẳng $d$: $a(x - x_A) + b(y - y_A) = 0$.',
              'Dùng công thức khoảng cách $d(B, d) = k \\Leftrightarrow \\frac{|a(x_B - x_A) + b(y_B - y_A)|}{\\sqrt{a^2 + b^2}} = k$.',
              'Bình phương hai vế đưa về phương trình đẳng cấp bậc hai theo $a, b$; chọn cặp $(a; b)$ thích hợp (xét riêng $b=0$ hoặc đặt $b=1$).',
            ],
          },
          {
            number: 12,
            title: 'Viết PT đường thẳng $d$ song song $\\Delta: ax + by + c = 0$ và cách $A$ một khoảng $k$',
            formula: 'd(A, d) = \\frac{|ax_A + by_A + c\'|}{\\sqrt{a^2 + b^2}} = k \\quad (c\' \\ne c)',
            steps: [
              'Vì $d \\parallel \\Delta$ nên $d$ có dạng $ax + by + c\' = 0$ ($c\' \\ne c$).',
              'Giải phương trình trị tuyệt đối theo ẩn $c\'$ (thường cho tối đa 2 đường thẳng thỏa mãn).',
            ],
          },
          {
            number: 13,
            title: 'Viết PT đường thẳng $d$ đi qua $M$ và cách đều hai điểm $P, Q$',
            steps: [
              '**Trường hợp 1:** $d$ đi qua $M$ và song song (hoặc trùng) với $PQ$ ($\\vec{u}_d = \\overrightarrow{PQ}$).',
              '**Trường hợp 2:** $d$ đi qua $M$ và đi qua trung điểm $I$ của đoạn $PQ$ (khi $M, P, Q$ không thẳng hàng hoặc $M$ không là trung điểm thì đây là 2 đường phân biệt).',
            ],
          },
          {
            number: 14,
            title: 'Viết PT hai đường phân giác của góc tạo bởi hai đường thẳng cắt nhau $d_1, d_2$',
            formula: '\\frac{|a_1x + b_1y + c_1|}{\\sqrt{a_1^2 + b_1^2}} = \\frac{|a_2x + b_2y + c_2|}{\\sqrt{a_2^2 + b_2^2}}',
            steps: [
              'Bỏ trị tuyệt đối thu được 2 đường thẳng phân giác vuông góc nhau ứng với dấu $+$ và dấu $-$.',
              'Nếu cần phân biệt **phân giác trong** của $\\triangle ABC$: chọn đường mà hai đỉnh còn lại nằm khác phía ($f(B)\\cdot f(C) < 0$).',
            ],
          },
          {
            number: 15,
            title: 'Viết PT đường thẳng $d$ qua $A$ và tạo với đường thẳng $\\Delta$ một góc $\\alpha$ cho trước',
            formula: '\\cos\\alpha = \\frac{|a\\cdot a_{\\Delta} + b\\cdot b_{\\Delta}|}{\\sqrt{a^2 + b^2}\\sqrt{a_{\\Delta}^2 + b_{\\Delta}^2}}',
            steps: [
              'Gọi VTPT của $d$ là $\\vec{n} = (a; b)$ ($a^2 + b^2 > 0$).',
              'Thay vào công thức góc, bình phương hai vế thu được phương trình đẳng cấp bậc hai theo $a, b$ để tìm tỉ lệ $a:b$ (thường có 2 nghiệm đường thẳng).',
            ],
          },
        ],
      },
    ],
  },

  'bai-20': {
    calloutBlocks: [
      {
        variant: 'theorem',
        badge: 'Góc & Khoảng cách',
        title: 'Công thức Góc giữa hai đường thẳng và Khoảng cách từ điểm đến đường thẳng',
        content:
          'Cho $\\Delta_1: a_1x+b_1y+c_1=0$ (VTPT $\\vec{n}_1$), $\\Delta_2: a_2x+b_2y+c_2=0$ (VTPT $\\vec{n}_2$) và điểm $M(x_0; y_0)$:',
        formula: '\\cos(\\Delta_1, \\Delta_2) = \\frac{|a_1a_2 + b_1b_2|}{\\sqrt{a_1^2+b_1^2}\\sqrt{a_2^2+b_2^2}}; \\qquad d(M, \\Delta_1) = \\frac{|a_1x_0 + b_1y_0 + c_1|}{\\sqrt{a_1^2+b_1^2}}',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Góc giữa hai đường thẳng luôn không tù & Khoảng cách 2 đường song song',
        content:
          '• Góc giữa hai đường thẳng luôn thỏa $0^\\circ \\le (\\Delta_1, \\Delta_2) \\le 90^\\circ$ nên tử số của $\\cos(\\Delta_1, \\Delta_2)$ luôn có **dấu giá trị tuyệt đối** $|\\vec{n}_1\\cdot\\vec{n}_2|$.\n• Khoảng cách giữa hai đường thẳng song song $ax+by+c_1=0$ và $ax+by+c_2=0$: $d(\\Delta_1, \\Delta_2) = \\frac{|c_1 - c_2|}{\\sqrt{a^2+b^2}}$.',
      },
    ],
    referenceTables: [
      {
        id: 'bang-vttd-hai-duong-thang',
        title: 'Bảng xét Vị trí tương đối của hai đường thẳng $\\Delta_1: a_1x+b_1y+c_1=0$ và $\\Delta_2: a_2x+b_2y+c_2=0$',
        headers: ['Vị trí tương đối', 'Số điểm chung', 'Điều kiện tỉ số ($a_2, b_2, c_2 \\ne 0$)', 'Điều kiện vectơ / định thức'],
        rows: [
          ['Trùng nhau ($\\Delta_1 \\equiv \\Delta_2$)', 'Vô số', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$', '$a_1b_2 - a_2b_1 = 0$ và hệ có vô số nghiệm'],
          ['Song song ($\\Delta_1 \\parallel \\Delta_2$)', '$0$', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$', '$a_1b_2 - a_2b_1 = 0$ và hệ vô nghiệm'],
          ['Cắt nhau ($\\Delta_1$ cắt $\\Delta_2$)', '$1$ (duy nhất)', '$\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$', '$a_1b_2 - a_2b_1 \\ne 0$'],
          ['Vuông góc ($\\Delta_1 \\perp \\Delta_2$)', '$1$ (góc $90^\\circ$)', '$a_1a_2 + b_1b_2 = 0$', '$\\vec{n}_1 \\cdot \\vec{n}_2 = 0 \\iff \\vec{u}_1 \\cdot \\vec{u}_2 = 0$'],
        ],
      },
    ],
  },

  'bai-21': {
    extraKeyFormulas: [
      {
        name: 'Độ dài dây cung khi đường thẳng cắt đường tròn',
        formula: 'AB = 2\\sqrt{R^2 - [d(I, \\Delta)]^2}',
        note: 'Khi $d(I, \\Delta) < R$, gọi $H$ là hình chiếu của $I$ lên $\\Delta$ thì $H$ là trung điểm $AB$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 7.6 – Định lí 7.7',
        title: 'Hai dạng Phương trình đường tròn tâm $I(a; b)$, bán kính $R$',
        content:
          '• **Dạng 1 (Chính tắc):** $(x - a)^2 + (y - b)^2 = R^2$.\n• **Dạng 2 (Khai triển):** $x^2 + y^2 - 2ax - 2by + c = 0$ là đường tròn khi và chỉ khi **$a^2 + b^2 - c > 0$**. Khi đó tâm $I(a; b)$ và $R = \\sqrt{a^2 + b^2 - c}$.',
      },
      {
        variant: 'theorem',
        badge: 'Định nghĩa 7.8 – Tiếp tuyến tại điểm',
        title: 'Phương trình tiếp tuyến tại điểm $M_0(x_0; y_0)$ thuộc $(C)$',
        content:
          'Tiếp tuyến $\\Delta$ tại điểm $M_0(x_0; y_0) \\in (C)$ đi qua $M_0$ và nhận $\\overrightarrow{IM_0}$ (hoặc $\\overrightarrow{M_0I}$) làm VTPT:',
        formula: '(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0',
      },
    ],
    referenceTables: [
      {
        id: 'bang-vttd-duong-thang-va-tron',
        title: 'Bảng Vị trí tương đối giữa Đường thẳng $\\Delta$ và Đường tròn $(C)(I; R)$',
        headers: ['Điều kiện khoảng cách', 'Vị trí tương đối', 'Số điểm chung & Hệ thức liên quan'],
        rows: [
          ['$d(I, \\Delta) > R$', 'Không cắt nhau (ngoài nhau)', '$0$ điểm chung'],
          ['$d(I, \\Delta) = R$', '$\\Delta$ tiếp xúc với $(C)$', '$1$ điểm chung (tiếp điểm); $\\Delta$ là tiếp tuyến của $(C)$'],
          ['$d(I, \\Delta) < R$', '$\\Delta$ cắt $(C)$ tại 2 điểm $A, B$', '$2$ điểm chung; độ dài dây cung $AB = 2\\sqrt{R^2 - d^2}$'],
        ],
      },
      {
        id: 'bang-vttd-hai-duong-tron',
        title: 'Bảng Vị trí tương đối của Hai đường tròn $(C_1)(I_1; R_1)$ và $(C_2)(I_2; R_2)$',
        headers: ['Điều kiện $I_1I_2$', 'Vị trí tương đối', 'Số tiếp tuyến chung'],
        rows: [
          ['$I_1I_2 > R_1 + R_2$', 'Ngoài nhau', '$4$ tiếp tuyến chung'],
          ['$I_1I_2 = R_1 + R_2$', 'Tiếp xúc ngoài', '$3$ tiếp tuyến chung'],
          ['$|R_1 - R_2| < I_1I_2 < R_1 + R_2$', 'Cắt nhau tại 2 điểm phân biệt', '$2$ tiếp tuyến chung'],
          ['$I_1I_2 = |R_1 - R_2|$ ($I_1 \\ne I_2$)', 'Tiếp xúc trong', '$1$ tiếp tuyến chung'],
          ['$I_1I_2 < |R_1 - R_2|$', 'Đựng nhau (không điểm chung)', '$0$ tiếp tuyến chung'],
        ],
      },
    ],
    methodChecklists: [
      {
        title: '13 dạng Phương trình đường tròn & tiếp tuyến thường gặp',
        subtitle: 'Tổng hợp chuẩn mực từ Phần 7 (Trang 39–42) – Tóm tắt lý thuyết Toán 10',
        items: [
          {
            number: 1,
            title: 'Biết tâm $I(a; b)$ và bán kính $R$',
            formula: '(x - a)^2 + (y - b)^2 = R^2',
            steps: ['Thay trực tiếp tọa độ tâm $(a; b)$ và bán kính $R$ vào phương trình chính tắc.'],
          },
          {
            number: 2,
            title: 'Biết tâm $I(a; b)$ và đi qua điểm $A(x_A; y_A)$',
            steps: ['Tính bán kính $R = IA = \\sqrt{(x_A - a)^2 + (y_A - b)^2}$, sau đó viết PT như Dạng 1.'],
          },
          {
            number: 3,
            title: 'Nhận đoạn $AB$ làm đường kính',
            steps: [
              'Tâm $I$ là trung điểm của $AB$: $I\\left(\\frac{x_A+x_B}{2}; \\frac{y_A+y_B}{2}\\right)$.',
              'Bán kính $R = \\frac{AB}{2} = IA$. (Hoặc dùng tích vô hướng $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$).',
            ],
          },
          {
            number: 4,
            title: 'Đường tròn ngoại tiếp $\\triangle ABC$ (đi qua 3 điểm $A, B, C$ không thẳng hàng)',
            steps: [
              '**Cách 1:** Đặt PT dạng khai triển $x^2 + y^2 - 2ax - 2by + c = 0$, lần lượt thay tọa độ $A, B, C$ được hệ 3 ẩn tìm $a, b, c$.',
              '**Cách 2:** Tâm $I$ là giao điểm 2 đường trung trực của $AB$ và $BC$; $R = IA$.',
            ],
          },
          {
            number: 5,
            title: 'Đi qua 2 điểm $A, B$ và có tâm $I$ nằm trên đường thẳng $d$ cho trước',
            steps: [
              'Gọi tọa độ tâm $I$ theo PT tham số của $d$ (1 ẩn $t$) hoặc giải hệ gồm PT đường trung trực $AB$ và PT $d$.',
              'Giải phương trình $IA^2 = IB^2$ tìm $t \\implies$ suy ra tâm $I$ và $R = IA$.',
            ],
          },
          {
            number: 6,
            title: 'Có tâm $I(a; b)$ và tiếp xúc với đường thẳng $\\Delta: mx + ny + p = 0$',
            formula: 'R = d(I, \\Delta) = \\frac{|ma + nb + p|}{\\sqrt{m^2 + n^2}}',
            steps: ['Tính đúng $R = d(I, \\Delta)$ rồi viết PT đường tròn tâm $I$, bán kính $R$.'],
          },
          {
            number: 7,
            title: 'Đi qua điểm $A$ và tiếp xúc với đường thẳng $\\Delta$ tại điểm $B \\in \\Delta$',
            steps: [
              'Lập đường thẳng $d$ qua $B$ và vuông góc với $\\Delta$ (tâm $I$ nằm trên $d$).',
              'Lập đường trung trực $\\delta$ của đoạn $AB$, tìm tâm $I = d \\cap \\delta$ và $R = IA$.',
            ],
          },
          {
            number: 8,
            title: 'Đi qua 2 điểm $A, B$ và tiếp xúc với đường thẳng $\\Delta$',
            steps: [
              'Tâm $I$ nằm trên đường trung trực $d$ của $AB$ (tham số hóa $I$ theo 1 ẩn $t$).',
              'Giải phương trình $IA = d(I, \\Delta)$ để tìm tâm $I$ (có thể cho 2 đường tròn).',
            ],
          },
          {
            number: 9,
            title: 'Đi qua điểm $A$ và tiếp xúc với hai đường thẳng $\\Delta_1, \\Delta_2$',
            steps: [
              'Tâm $I$ thuộc đường phân giác $d$ của góc tạo bởi $\\Delta_1, \\Delta_2$ (chọn phần mặt phẳng chứa điểm $A$ nếu $A \\notin \\Delta_1, \\Delta_2$).',
              'Tham số hóa $I \\in d$ rồi giải $IA = d(I, \\Delta_1)$.',
            ],
          },
          {
            number: 10,
            title: 'Có tâm $I$ thuộc đường thẳng $d$ và tiếp xúc với hai đường thẳng $\\Delta_1, \\Delta_2$',
            steps: [
              'Giải hệ điều kiện tâm $I \\in d$ và $d(I, \\Delta_1) = d(I, \\Delta_2)$ để tìm tọa độ tâm $I$, sau đó $R = d(I, \\Delta_1)$.',
            ],
          },
          {
            number: 11,
            title: 'Tiếp tuyến $\\Delta$ tại điểm $M(x_0; y_0)$ nằm trên đường tròn $(C)(I; R)$',
            formula: '(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0',
            steps: ['$\\Delta$ đi qua $M(x_0; y_0)$ và nhận $\\overrightarrow{IM} = (x_0 - a; y_0 - b)$ làm VTPT.'],
          },
          {
            number: 12,
            title: 'Tiếp tuyến $\\Delta$ đi qua điểm $M(x_0; y_0)$ nằm ngoài đường tròn $(C)(I; R)$',
            formula: '\\Delta: a(x - x_0) + b(y - y_0) = 0 \\quad \\text{với } d(I, \\Delta) = R',
            steps: [
              'Gọi VTPT của $\\Delta$ là $\\vec{n} = (a; b)$ ($a^2 + b^2 > 0$), viết $\\Delta: a(x - x_0) + b(y - y_0) = 0$.',
              'Giải phương trình đẳng cấp bậc 2 từ điều kiện $d(I, \\Delta) = R$ (cho 2 tiếp tuyến; nhớ kiểm tra trường hợp $b = 0$).',
            ],
          },
          {
            number: 13,
            title: 'Tiếp tuyến $\\Delta$ song song hoặc vuông góc với đường thẳng $d: mx + ny + p = 0$',
            steps: [
              'Nếu $\\Delta \\parallel d$: $\\Delta: mx + ny + c = 0$ ($c \\ne p$); giải $d(I, \\Delta) = R$ tìm $c$.',
              'Nếu $\\Delta \\perp d$: $\\Delta: nx - my + c = 0$; giải $d(I, \\Delta) = R$ tìm $c$.',
            ],
          },
        ],
      },
    ],
  },

  'bai-22': {
    extraKeyFormulas: [
      {
        name: 'Bán kính qua tiêu của Elip & Hypebol',
        formula: '\\text{Elip: } MF_{1,2} = a \\pm \\frac{c}{a}x; \\qquad \\text{Hypebol: } MF_{1,2} = \\left|a \\pm \\frac{c}{a}x\\right|',
        note: 'Với $M(x; y)$ thuộc conic và $e = \\frac{c}{a}$ là tâm sai.',
      },
      {
        name: 'Tâm sai & Đường chuẩn của Ba đường Conic',
        formula: 'e = \\frac{c}{a} \\; (\\text{Elip } e<1,\\; \\text{Parabol } e=1,\\; \\text{Hypebol } e>1)',
        note: 'Đường chuẩn Elip/Hypebol: $x = \\pm\\frac{a}{e}$; Đường chuẩn Parabol $y^2=2px$: $x = -\\frac{p}{2}$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 7.9 – 7.14',
        title: 'Định nghĩa hình học Ba đường Conic (Elip, Hypebol, Parabol)',
        content:
          '• **Elip $(E)$:** Tập hợp điểm $M$ sao cho $MF_1 + MF_2 = 2a$ (với $F_1F_2 = 2c < 2a$).\n• **Hypebol $(H)$:** Tập hợp điểm $M$ sao cho $|MF_1 - MF_2| = 2a$ (với $F_1F_2 = 2c > 2a$).\n• **Parabol $(P)$:** Tập hợp điểm $M$ cách đều tiêu điểm $F$ và đường chuẩn $\\Delta$ ($MF = d(M, \\Delta)$).',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Phân biệt hệ thức $a, b, c$ giữa Elip và Hypebol',
        content:
          '• Trong **Elip**: $a$ là lớn nhất ($a > b > 0, a > c > 0$) và **$a^2 = b^2 + c^2$**.\n• Trong **Hypebol**: $c$ là lớn nhất ($c > a > 0$) và **$c^2 = a^2 + b^2$**.',
      },
    ],
    referenceTables: [
      {
        id: 'bang-tham-so-ba-duong-conic',
        title: 'Bảng tổng hợp đầy đủ tham số Ba đường Conic (Elip – Hypebol – Parabol)',
        subtitle: 'Đồng bộ hoàn chỉnh theo Phần 7 (Trang 43–44) – Tóm tắt lý thuyết Toán 10',
        headers: ['Đặc trưng / Tham số', 'Elip $(E)$', 'Hypebol $(H)$', 'Parabol $(P)$'],
        rows: [
          ['Phương trình chính tắc', '$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\;(a > b > 0)$', '$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\;(a > 0, b > 0)$', '$y^2 = 2px \\;(p > 0)$'],
          ['Liên hệ $a, b, c$', '$c^2 = a^2 - b^2 \\;(a > c)$', '$c^2 = a^2 + b^2 \\;(c > a)$', 'Tham số tiêu $p > 0$'],
          ['Tiêu điểm', '$F_1(-c; 0),\\; F_2(c; 0)$', '$F_1(-c; 0),\\; F_2(c; 0)$', '$F\\left(\\frac{p}{2}; 0\\right)$'],
          ['Tiêu cự', '$F_1F_2 = 2c$', '$F_1F_2 = 2c$', 'Khoảng cách $d(F, \\Delta) = p$'],
          ['Trục & Tâm đối xứng', 'Trục $Ox, Oy$; Tâm $O(0; 0)$', 'Trục $Ox, Oy$; Tâm $O(0; 0)$', 'Trục $Ox$ (không có tâm đx)'],
          ['Các đỉnh', '$A_1(-a;0), A_2(a;0), B_1(0;-b), B_2(0;b)$', '2 đỉnh thực $A_1(-a; 0),\\; A_2(a; 0)$', 'Đỉnh $O(0; 0)$'],
          ['Độ dài trục & HCN cơ sở', 'Trục lớn $2a$, trục nhỏ $2b$', 'Trục thực $2a$, trục ảo $2b$\n2 tiệm cận: $y = \\pm\\frac{b}{a}x$', 'Bề lõm hướng về chiều dương $Ox$'],
          ['Bán kính qua tiêu $M(x; y)$', '$MF_1 = a + \\frac{c}{a}x$; $MF_2 = a - \\frac{c}{a}x$', '$MF_1 = \\left|a + \\frac{c}{a}x\\right|$; $MF_2 = \\left|a - \\frac{c}{a}x\\right|$', '$MF = x + \\frac{p}{2}$'],
          ['Tâm sai $e$ & Đường chuẩn $\\Delta$', '$e = \\frac{c}{a} < 1$; $\\Delta: x = \\pm\\frac{a}{e}$', '$e = \\frac{c}{a} > 1$; $\\Delta: x = \\pm\\frac{a}{e}$', '$e = 1$; $\\Delta: x = -\\frac{p}{2}$'],
        ],
      },
    ],
  },

  'bai-cuoi-chuong-7': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương VII',
        title: 'Chiến thuật ôn tập 15 dạng Đường thẳng, 13 dạng Đường tròn & 3 Conic',
        content:
          '• Vào **Bài 19** để tra **15 dạng phương trình đường thẳng** và **Bài 21** để tra **13 dạng phương trình đường tròn**.\n• Khi gặp bài thực tế cổng Parabol / vòm Elip / tháp giải nhiệt Hypebol: gắn hệ trục $Oxy$ sao cho tâm đối xứng (hoặc đỉnh Parabol) trùng gốc $O(0;0)$ để dùng ngay phương trình chính tắc!',
      },
    ],
  },

  // ==========================================
  // CHƯƠNG VIII: ĐẠI SỐ TỔ HỢP (PDF Trang 45–47)
  // ==========================================
  'bai-23': {
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Quy tắc cộng & Quy tắc nhân',
        title: 'Phân biệt Quy tắc cộng và Quy tắc nhân',
        content:
          '• **Quy tắc cộng:** Công việc hoàn thành bởi một trong $k$ **phương án độc lập** $A_1, A_2, \\dots, A_k$ có số cách lần lượt là $n_1, n_2, \\dots, n_k$ $\\Rightarrow$ Tổng số cách: $n_1 + n_2 + \\dots + n_k$.\n• **Quy tắc nhân:** Công việc hoàn thành qua $k$ **công đoạn liên tiếp** $B_1, B_2, \\dots, B_k$ có số cách lần lượt là $m_1, m_2, \\dots, m_k$ $\\Rightarrow$ Tổng số cách: $m_1 \\cdot m_2 \\cdots m_k$.',
      },
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Mẹo phân biệt "Phương án" vs "Công đoạn"',
        content:
          '• Nếu thực hiện xong bước đó là **KẾT THÚC LUÔN** công việc $\\rightarrow$ dùng **Quy tắc cộng**.\n• Nếu thực hiện xong bước đó công việc **CHƯA XONG**, phải làm tiếp bước sau $\\rightarrow$ dùng **Quy tắc nhân**.',
      },
    ],
  },

  'bai-24': {
    extraKeyFormulas: [
      {
        name: 'Hai tính chất quan trọng của Tổ hợp & Tam giác Pascal',
        formula: 'C_n^k = C_n^{n-k}; \\qquad C_{n-1}^{k-1} + C_{n-1}^k = C_n^k',
        note: 'Giúp rút gọn biểu thức tổ hợp và giải phương trình chứa $C_n^k$.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Hoán vị – Chỉnh hợp – Tổ hợp',
        title: 'Ba phép đếm cơ bản từ tập hợp $n$ phần tử',
        content:
          '• **Hoán vị ($P_n = n!$):** Sắp xếp tất cả $n$ phần tử theo một thứ tự. ($0! = 1$, $n! = 1\\cdot 2\\cdots n$).\n• **Chỉnh hợp ($A_n^k = \\frac{n!}{(n-k)!}$):** Chọn $k$ phần tử và **có sắp thứ tự** ($1 \\le k \\le n$).\n• **Tổ hợp ($C_n^k = \\frac{n!}{k!(n-k)!}$):** Chọn $k$ phần tử và **không phân biệt thứ tự** ($0 \\le k \\le n$). Liên hệ: $A_n^k = k! \\cdot C_n^k$.',
      },
      {
        variant: 'casio',
        badge: 'Casio fx-580VN X',
        title: 'Bấm máy tính Giai thừa ($n!$), Chỉnh hợp ($A_n^k$) và Tổ hợp ($C_n^k$)',
        content: 'Thao tác tính nhanh và kiểm tra nghiệm $n$ cho phương trình tổ hợp:',
        steps: [
          { keys: 'n SHIFT x⁻¹ =', description: 'Tính **Hoán vị $P_n = n!$**: nhập $n$ rồi bấm `SHIFT` + phím `x⁻¹` (kí hiệu `$x!$` màu vàng phía trên). Ví dụ: `5 SHIFT x⁻¹ =` cho $120$.' },
          { keys: 'n SHIFT × k =', description: 'Tính **Chỉnh hợp $A_n^k$ (`nPr`)**: nhập $n$, bấm `SHIFT ×`, nhập $k$, bấm `=`. Ví dụ: `7 SHIFT × 4 =` tính $A_7^4$.' },
          { keys: 'n SHIFT ÷ k =', description: 'Tính **Tổ hợp $C_n^k$ (`nCr`)**: nhập $n$, bấm `SHIFT ÷`, nhập $k$, bấm `=`. Ví dụ: `7 SHIFT ÷ 4 =` tính $C_7^4$.' },
        ],
      },
    ],
    referenceTables: [
      {
        id: 'bang-phan-biet-pn-ank-cnk',
        title: 'Bảng phân biệt nhanh Hoán vị ($P_n$) – Chỉnh hợp ($A_n^k$) – Tổ hợp ($C_n^k$)',
        headers: ['Tiêu chí', 'Hoán vị $P_n$', 'Chỉnh hợp $A_n^k$', 'Tổ hợp $C_n^k$'],
        rows: [
          ['Số phần tử chọn', 'Chọn hết $n$ phần tử', 'Chọn $k$ trong $n$ phần tử', 'Chọn $k$ trong $n$ phần tử'],
          ['Có sắp thứ tự?', '**Có** thứ tự', '**Có** thứ tự', '**Không** có thứ tự'],
          ['Công thức', '$n!$', '$\\frac{n!}{(n-k)!}$', '$\\frac{n!}{k!(n-k)!}$'],
          ['Từ khóa nhận dạng', 'Xếp hàng, lập số $n$ chữ số đôi một khác nhau', 'Phân công chức vụ (lớp trưởng-phó), lập số $k$ chữ số khác nhau', 'Chọn nhóm/đội, chọn bi cùng lúc, số đoạn thẳng/tam giác'],
        ],
      },
    ],
  },

  'bai-25': {
    extraKeyFormulas: [
      {
        name: 'Công thức số hạng tổng quát thứ $k+1$ của $(a+b)^n$',
        formula: 'T_{k+1} = C_n^k a^{n-k} b^k \\quad (0 \\le k \\le n)',
        note: 'Dùng tìm số hạng chứa $x^m$ hoặc số hạng không chứa $x$ trong khai triển.',
      },
    ],
    calloutBlocks: [
      {
        variant: 'theorem',
        badge: 'Khai triển Nhị thức Newton',
        title: 'Công thức tổng quát và quy ước dấu của $(a \\pm b)^n$',
        content:
          '• Khai triển $(a + b)^n = \\sum_{k=0}^{n} C_n^k a^{n-k} b^k$ có đúng **$n + 1$ số hạng**.\n• Trong mỗi số hạng, tổng số mũ của $a$ và $b$ luôn bằng $n$. Với $(a - b)^n$, dấu của các số hạng **đan xen $+, -, +, -\\dots$** bắt đầu từ dấu $+$.',
      },
    ],
    referenceTables: [
      {
        id: 'bang-4-khai-trien-newton',
        title: '4 khai triển Nhị thức Newton chuẩn Toán 10 cần thuộc lòng ($n = 4, 5$)',
        subtitle: 'Đồng bộ theo Chương VIII (Trang 46–47) – Tóm tắt lý thuyết Toán 10',
        headers: ['Nhị thức', 'Khai triển tường minh'],
        rows: [
          ['$(a + b)^4$', '$a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$'],
          ['$(a - b)^4$', '$a^4 - 4a^3b + 6a^2b^2 - 4ab^3 + b^4$'],
          ['$(a + b)^5$', '$a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5$'],
          ['$(a - b)^5$', '$a^5 - 5a^4b + 10a^3b^2 - 10a^2b^3 + 5ab^4 - b^5$'],
        ],
      },
    ],
  },

  'bai-cuoi-chuong-8': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương VIII',
        title: 'Mẹo tránh sai sót bài toán Đếm & Nhị thức Newton',
        content:
          '• Khi lập số tự nhiên có chữ số $0$: luôn chọn chữ số hàng cao nhất **khác $0$** trước, hoặc xét số có chữ số tận cùng $0$ riêng nếu có điều kiện chẵn/chia hết cho $5$.\n• Nhớ dùng `MENU 8` (`Table`) trên Casio fx-580VN X với bước nhảy $1$ để dò nhanh nghiệm $n \\in \\mathbb{N}$ cho phương trình chứa $C_n^k, A_n^k$.',
      },
    ],
  },

  // ==========================================
  // CHƯƠNG IX: TÍNH XÁC SUẤT CỔ ĐIỂN (PDF Trang 47–48)
  // ==========================================
  'bai-26': {
    calloutBlocks: [
      {
        variant: 'definition',
        badge: 'Định nghĩa 8.1',
        title: 'Phép thử, Không gian mẫu, Biến cố & Định nghĩa cổ điển của Xác suất',
        content:
          '• **Phép thử ngẫu nhiên ($T$):** phép thử không đoán trước kết quả dù biết tập hợp các kết quả có thể xảy ra.\n• **Không gian mẫu ($\\Omega$):** tập hợp tất cả các kết quả có thể xảy ra của $T$.\n• **Biến cố ($E \\subset \\Omega$):** mỗi phần tử của $E$ là một kết quả thuận lợi.\n• **Định nghĩa cổ điển:** Nếu các kết quả của $\\Omega$ **đồng khả năng**:',
        formula: 'P(E) = \\frac{n(E)}{n(\\Omega)}',
      },
      {
        variant: 'property',
        badge: 'Tính chất xác suất',
        title: 'Tính chất cơ bản & Công thức Biến cố đối',
        content:
          '• $0 \\le P(A) \\le 1$ với mọi biến cố $A$.\n• $P(\\emptyset) = 0$ (biến cố không thể); $P(\\Omega) = 1$ (biến cố chắc chắn).\n• **Biến cố đối ($\\overline{A} = \\Omega \\setminus A$):** $P(\\overline{A}) = 1 - P(A)$.',
      },
    ],
  },

  'bai-27': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Chú ý !',
        title: 'Chiến thuật 3 bước tính xác suất kết hợp Tổ hợp & Biến cố đối',
        content:
          '1. Tính số phần tử không gian mẫu $n(\\Omega)$ (thường bằng $C_N^k$, $A_N^k$ hoặc quy tắc nhân).\n2. Đọc kĩ từ khóa **"ít nhất 1"**, **"có tối thiểu"**, **"không cùng..."** $\\rightarrow$ ưu tiên tính theo **biến cố đối $\\overline{A}$** để tránh chia quá nhiều trường hợp.\n3. Áp dụng $P(A) = \\frac{n(A)}{n(\\Omega)}$ hoặc $P(A) = 1 - \\frac{n(\\overline{A})}{n(\\Omega)}$ và rút gọn phân số tối giản.',
      },
    ],
  },

  'bai-cuoi-chuong-9': {
    calloutBlocks: [
      {
        variant: 'note',
        badge: 'Tổng kết Chương IX',
        title: 'Tổng ôn Xác suất cổ điển Toán 10',
        content:
          '• **Tung $n$ đồng xu:** $n(\\Omega) = 2^n$.\n• **Gieo $n$ xúc xắc:** $n(\\Omega) = 6^n$.\n• **Bốc $k$ bi từ hộp $N$ bi cùng lúc:** dùng tổ hợp $n(\\Omega) = C_N^k$.\n• **Bốc lần lượt có sắp thứ tự / xếp hàng:** dùng chỉnh hợp $A_N^k$ hoặc hoán vị $P_N$.',
      },
    ],
  },
};
