import { LessonTheory } from '../types/math';

/**
 * Full individual lessons for Chapters V, VI, VII, VIII, IX
 * matching the official SGK Toán 10 — Kết nối tri thức với cuộc sống (Bài 12 – Bài 27).
 */

// ============================================================
// CHƯƠNG V: CÁC SỐ ĐẶC TRƯNG CỦA MẪU SỐ LIỆU KHÔNG GHÉP NHÓM
// (Bài 12, Bài 13, Bài 14)
// ============================================================
export const CHUONG_5_LESSONS: LessonTheory[] = [
  {
    id: 'bai-12',
    number: 12,
    title: 'Số gần đúng và sai số',
    summary:
      'Phân biệt số đúng $\\bar{a}$ và số gần đúng $a$; ước lượng sai số tuyệt đối $\\Delta_a = |\\bar{a} - a| \\le d$, sai số tương đối $\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|}$ và quy tắc quy tròn số gần đúng theo độ chính xác $d$.',
    proTips: [
      'Quy tắc làm tròn theo độ chính xác $d$: Xác định hàng lớn nhất của $d$, rồi làm tròn số gần đúng $a$ đến hàng liền kề bên trái (lớn hơn một bậc) so với hàng đó (ví dụ $d = 200$ ở hàng trăm thì làm tròn $a$ đến hàng nghìn; $d = 0{,}01$ ở hàng phần trăm thì làm tròn $a$ đến hàng phần mười).',
      'Khi đánh giá chất lượng hai phép đo ở hai quy mô khác nhau, luôn so sánh sai số tương đối $\\delta_a \\le \\frac{d}{|a|}$: giá trị càng nhỏ thì phép đo càng chính xác.',
      'Trong đo đạc bằng dụng cụ có vạch chia, độ chính xác $d$ thường bằng một nửa độ chia nhỏ nhất của thước/cân đo.',
    ],
    commonMistakes: [
      'Làm tròn số gần đúng đến đúng hàng của độ chính xác $d$ thay vì hàng lớn hơn một bậc.',
      'Nhầm lẫn giữa sai số tuyệt đối $\\Delta_a$ (có cùng đơn vị với đại lượng đo) và sai số tương đối $\\delta_a$ (không có đơn vị, thường viết dưới dạng phần trăm $\\%$ hoặc phần nghìn $\\text{‰}$).',
      'Dùng sai số tuyệt đối để so sánh hai phép đo có độ lớn hoàn toàn khác nhau.',
    ],
    keyFormulas: [
      {
        name: 'Sai số tuyệt đối và độ chính xác',
        formula: '\\Delta_a = |\\bar{a} - a| \\le d \\Leftrightarrow a - d \\le \\bar{a} \\le a + d',
        note: 'Viết gọn là $\\bar{a} = a \\pm d$, trong đó $d$ là độ chính xác của số gần đúng $a$.',
      },
      {
        name: 'Sai số tương đối',
        formula: '\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|}',
        note: 'Đánh giá mức độ chính xác của phép đo, thường biểu diễn theo đơn vị phần trăm ($\\%$).',
      },
      {
        name: 'Ước lượng sai số tuyệt đối từ sai số tương đối',
        formula: '\\Delta_a = |a| \\cdot \\delta_a \\le |a| \\cdot c',
        note: 'Khi biết số gần đúng $a$ và sai số tương đối không vượt quá $c$.',
      },
    ],
    theorySections: [
      {
        title: '1. Số gần đúng và sai số tuyệt đối',
        content:
          'Trong đo đạc và tính toán thực tế, ta thường không biết hoặc khó biết số đúng (kí hiệu $\\bar{a}$) mà chỉ tìm được giá trị xấp xỉ nó gọi là số gần đúng (kí hiệu $a$). Giá trị $\\Delta_a = |a - \\bar{a}|$ phản ánh mức độ sai lệch giữa số đúng và số gần đúng, gọi là sai số tuyệt đối của số gần đúng $a$.',
        bulletPoints: [
          'Nếu $\\Delta_a \\le d$ thì $a - d \\le \\bar{a} \\le a + d$, khi đó ta viết $\\bar{a} = a \\pm d$ và gọi $d$ là độ chính xác của số gần đúng $a$.',
          'Trong các phép đo bằng thước/cân, độ chính xác $d$ bằng một nửa đơn vị chia nhỏ nhất của dụng cụ đo.',
        ],
        sampleExample: {
          problem:
            'Một công ty sử dụng dây chuyền A đóng gạo vào bao với khối lượng ghi trên bao bì là $5 \\pm 0{,}2\\text{ kg}$. Gọi $\\bar{a}$ là khối lượng thực của một bao gạo. Xác định số đúng, số gần đúng, độ chính xác và đoạn chứa $\\bar{a}$.',
          solution:
            '• Số đúng là khối lượng thực $\\bar{a}$ của bao gạo; số gần đúng là $a = 5\\text{ kg}$; độ chính xác là $d = 0{,}2\\text{ kg}$.\n• Giá trị đúng $\\bar{a}$ nằm trong đoạn $[5 - 0{,}2;\\; 5 + 0{,}2] = [4{,}8;\\; 5{,}2]\\text{ (kg)}$.',
        },
      },
      {
        title: '2. Sai số tương đối và quy tròn số gần đúng',
        content:
          'Sai số tương đối của số gần đúng $a$ là tỉ số $\\delta_a = \\frac{\\Delta_a}{|a|}$. Nếu $\\bar{a} = a \\pm d$ thì $\\delta_a \\le \\frac{d}{|a|}$. Khi thay số đúng bởi số quy tròn đến một hàng nào đó thì sai số tuyệt đối của số quy tròn không vượt quá nửa đơn vị của hàng làm tròn.',
        bulletPoints: [
          'Đối với chữ số hàng làm tròn: giữ nguyên nếu chữ số ngay bên phải nhỏ hơn $5$; tăng $1$ đơn vị nếu chữ số ngay bên phải lớn hơn hoặc bằng $5$.',
          'Đối với các chữ số sau hàng làm tròn: bỏ đi nếu ở phần thập phân; thay bởi các chữ số $0$ nếu ở phần số nguyên.',
          'Khi làm tròn số gần đúng $a$ với độ chính xác $d$ (mà không chỉ rõ hàng), ta làm tròn $a$ đến hàng thấp nhất mà $d$ nhỏ hơn $1$ đơn vị của hàng đó.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c5-b12-dang-1',
        title: 'Dạng 1. Ước lượng sai số tương đối khi biết số gần đúng và độ chính xác',
        method: [
          'Xác định rõ số gần đúng $a$ và độ chính xác $d$ từ đề bài (dạng $\\bar{a} = a \\pm d$).',
          'Áp dụng công thức ước lượng sai số tương đối: $\\delta_a = \\dfrac{\\Delta_a}{|a|} \\le \\dfrac{d}{|a|}$.',
          'Đổi kết quả sang đơn vị phần trăm ($\\%$) hoặc phần nghìn ($\\text{‰}$) để so sánh độ chính xác giữa các phép đo.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Trong một cuộc điều tra dân số, người ta viết dân số của một tỉnh là $3\\,574\\,625 \\pm 50\\,000$ (người). Hãy đánh giá sai số tương đối của số gần đúng này.',
            solution:
              'Ta có số gần đúng $a = 3\\,574\\,625$ và độ chính xác $d = 50\\,000$.\nƯớc lượng sai số tương đối:\n$$\\delta_a \\le \\frac{d}{|a|} = \\frac{50\\,000}{3\\,574\\,625} \\approx 0{,}01399 \\approx 1{,}4\\%.$$\nVậy sai số tương đối của phép điều tra dân số không vượt quá $1{,}4\\%$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Độ dài của cầu Bến Thủy II (Nghệ An) đo được là $996\\text{ m} \\pm 0{,}5\\text{ m}$. Sai số tương đối tối đa trong phép đo là bao nhiêu phần trăm?',
            solution:
              'Ta có $a = 996\\text{ m}$ và $d = 0{,}5\\text{ m}$.\nVì $\\Delta_a \\le d = 0{,}5$ nên sai số tương đối thỏa mãn:\n$$\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{0{,}5}{996} \\approx 0{,}000502 \\approx 0{,}05\\%.$$\nVậy sai số tương đối tối đa của phép đo xấp xỉ $0{,}05\\%$.',
          },
        ],
      },
      {
        id: 'c5-b12-dang-2',
        title: 'Dạng 2. Ước lượng sai số tuyệt đối khi biết sai số tương đối hoặc giá trị vô tỉ',
        method: [
          'Nếu biết số gần đúng $a$ và sai số tương đối $\\delta_a \\le c$, ước lượng sai số tuyệt đối bằng công thức $\\Delta_a = |a|\\cdot \\delta_a \\le |a|\\cdot c$.',
          'Với số vô tỉ (như $\\sqrt{8}, \\pi, \\sqrt[3]{2015^4}$), dùng máy tính cầm tay kẹp số đúng $\\bar{a}$ giữa hai số thập phân hữu hạn rồi suy ra $|\\bar{a} - a| \\le d$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Xác định sai số tuyệt đối (hoặc cận trên sai số tuyệt đối) của các số gần đúng sau:\na) $a = 123\\,456$ có sai số tương đối $\\delta_a = 0{,}2\\%$;\nb) $a = 1{,}24358$ có sai số tương đối $\\delta_a = 0{,}5\\%$.',
            solution:
              'Từ công thức $\\delta_a = \\dfrac{\\Delta_a}{|a|} \\Rightarrow \\Delta_a = |a|\\cdot\\delta_a$:\na) $\\Delta_a = 123\\,456 \\cdot 0{,}2\\% = 123\\,456 \\cdot 0{,}002 = 246{,}912$.\nb) $\\Delta_a = 1{,}24358 \\cdot 0{,}5\\% = 1{,}24358 \\cdot 0{,}005 = 0{,}0062179$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Biết $\\sqrt{8} = 2{,}828427\\dots$. Hãy viết giá trị gần đúng của $\\sqrt{8}$ chính xác đến hàng phần trăm và hàng phần nghìn, rồi ước lượng sai số tuyệt đối trong mỗi trường hợp.',
            solution:
              '• Đến hàng phần trăm: giá trị gần đúng là $2{,}83$.\nVì $2{,}8284 < \\sqrt{8} < 2{,}83$ nên $|\\sqrt{8} - 2{,}83| = 2{,}83 - \\sqrt{8} < 2{,}83 - 2{,}8284 = 0{,}0016$.\nSuy ra sai số tuyệt đối không vượt quá $0{,}0016$.\n\n• Đến hàng phần nghìn: giá trị gần đúng là $2{,}828$.\nVì $2{,}828 < \\sqrt{8} < 2{,}8285$ nên $|\\sqrt{8} - 2{,}828| = \\sqrt{8} - 2{,}828 < 2{,}8285 - 2{,}828 = 0{,}0005$.\nSuy ra sai số tuyệt đối không vượt quá $0{,}0005$.',
          },
        ],
      },
      {
        id: 'c5-b12-dang-3',
        title: 'Dạng 3. Quy tròn số gần đúng theo độ chính xác cho trước và ước lượng sai số',
        method: [
          'Xác định hàng của chữ số khác $0$ đầu tiên bên trái trong độ chính xác $d$, sau đó quy tròn số $a$ đến hàng liền kề bên trái hàng đó (hàng thấp nhất mà $d$ nhỏ hơn $1$ đơn vị của hàng đó).',
          'Ví dụ: $0{,}001 < d < 0{,}01 \\Rightarrow$ quy tròn đến hàng phần trăm; $100 < d < 1000 \\Rightarrow$ quy tròn đến hàng nghìn.',
          'Sai số tuyệt đối khi quy tròn một số đúng đến một hàng nào đó không vượt quá nửa đơn vị của hàng quy tròn.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Làm tròn các số gần đúng sau với độ chính xác cho trước:\na) $a = 2{,}235$ với độ chính xác $d = 0{,}002$;\nb) $a = 23\\,748\\,023$ với độ chính xác $d = 101$.',
            solution:
              'a) Vì $0{,}001 < d = 0{,}002 < 0{,}01$ nên hàng thấp nhất mà $d$ nhỏ hơn $1$ đơn vị của hàng đó là **hàng phần trăm**.\nQuy tròn $2{,}235$ đến hàng phần trăm (chữ số sau là $5 \\ge 5$), ta được số quy tròn là $2{,}24$.\n\nb) Vì $100 < d = 101 < 1000$ nên hàng quy tròn là **hàng nghìn**.\nQuy tròn $23\\,748\\,023$ đến hàng nghìn (chữ số hàng trăm là $0 < 5$), ta được số quy tròn là $23\\,748\\,000$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Biết $\\sqrt{2} = 1{,}414213562\\dots$.\na) Quy tròn $\\sqrt{2}$ đến hàng phần trăm.\nb) Ước lượng sai số tuyệt đối và sai số tương đối mắc phải khi chọn số quy tròn đó.',
            solution:
              'a) Quy tròn $\\sqrt{2}$ đến hàng phần trăm (chữ số hàng phần nghìn là $4 < 5$) ta được $a = 1{,}41$.\n\nb) Vì $1{,}41 < \\sqrt{2} < 1{,}415$ nên sai số tuyệt đối thỏa mãn:\n$$\\Delta = |\\sqrt{2} - 1{,}41| < 1{,}415 - 1{,}41 = 0{,}005.$$\n(Hoặc đánh giá thô hơn qua $1{,}41 < \\sqrt{2} < 1{,}42 \\Rightarrow \\Delta < 0{,}01$).\nSuy ra sai số tương đối không vượt quá:\n$$\\delta = \\frac{\\Delta}{1{,}41} < \\frac{0{,}005}{1{,}41} \\approx 0{,}00355 \\approx 0{,}36\\%.$$',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 5.1 SGK',
        question:
          'Trong các số sau, những số nào là số gần đúng?\na) Cân một túi gạo cho kết quả là $10{,}2\\text{ kg}$;\nb) Bán kính Trái Đất là $6371\\text{ km}$;\nc) Trái Đất quay một vòng quanh Mặt Trời mất $365$ ngày.',
        hint: 'Các kết quả thu được từ đo đạc thực nghiệm hoặc làm tròn đại lượng thiên văn đều là số gần đúng.',
        solution:
          'Cả ba số trong các câu a), b), c) đều là **số gần đúng**:\na) $10{,}2\\text{ kg}$ là kết quả thu được từ phép cân đo nên là số gần đúng.\nb) Không thể đo chính xác tuyệt đối bán kính Trái Đất (và Trái Đất không hoàn toàn hình cầu) nên $6371\\text{ km}$ là số gần đúng.\nc) Chu kì thực tế Trái Đất quay quanh Mặt Trời xấp xỉ $365{,}2422$ ngày nên $365$ ngày là số gần đúng.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 5.2 SGK',
        question:
          'Giải thích kết quả "Đo độ cao của một ngọn núi cho kết quả là $1235 \\pm 5\\text{ m}$" và thực hiện làm tròn số gần đúng.',
        hint: 'Viết đoạn chứa độ cao thực $\\bar{h}$, rồi xác định hàng quy tròn tương ứng với độ chính xác $d = 5$.',
        solution:
          '• **Giải thích**: Độ cao thực $\\bar{h}$ của ngọn núi gần với $1235\\text{ m}$ với độ chính xác $d = 5\\text{ m}$, nghĩa là sai số tuyệt đối $|\\bar{h} - 1235| \\le 5$, hay độ cao thực của ngọn núi nằm trong đoạn $[1230;\\; 1240]\\text{ (m)}$.\n• **Làm tròn**: Vì độ chính xác $d = 5$ ở hàng đơn vị ($1 < 5 < 10$) nên ta làm tròn số gần đúng $1235$ đến **hàng chục**. Chữ số hàng đơn vị là $5 \\ge 5$ nên tăng hàng chục thêm $1$, thu được số quy tròn là $1240\\text{ m}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.3 SGK',
        question:
          'Sử dụng máy tính cầm tay tìm số gần đúng cho $\\sqrt[3]{7}$ với độ chính xác $0{,}0005$.',
        hint: 'Bấm máy tính $\\sqrt[3]{7}$, sau đó làm tròn đến hàng phần nghìn (vì nửa đơn vị hàng phần nghìn đúng bằng $0{,}0005$).',
        solution:
          'Dùng máy tính cầm tay ta có $\\sqrt[3]{7} = 1{,}912931183\\dots$.\nVì độ chính xác là $d = 0{,}0005$ (bằng một nửa đơn vị hàng phần nghìn), khi làm tròn số đúng đến **hàng phần nghìn** thì sai số tuyệt đối không vượt quá $0{,}0005$.\nChữ số hàng phần nghìn là $2$, chữ số ngay bên phải là $9 > 5$ nên tăng $2$ lên $3$.\nVậy số gần đúng của $\\sqrt[3]{7}$ với độ chính xác $0{,}0005$ là $1{,}913$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.4 SGK',
        question:
          'Các nhà vật lí sử dụng ba phương pháp đo hằng số Hubble lần lượt cho kết quả như sau:\n• Phương pháp 1: $67{,}31 \\pm 0{,}96$;\n• Phương pháp 2: $67{,}90 \\pm 0{,}55$;\n• Phương pháp 3: $67{,}74 \\pm 0{,}46$.\nPhương pháp nào chính xác nhất tính theo sai số tương đối?',
        hint: 'Tính cận trên sai số tương đối $\\delta \\le \\dfrac{d}{|a|}$ cho từng phương pháp rồi chọn giá trị nhỏ nhất.',
        solution:
          'Ước lượng sai số tương đối của từng phương pháp:\n• Phương pháp 1: $\\delta_1 \\le \\dfrac{0{,}96}{67{,}31} \\approx 0{,}0143 = 1{,}43\\%$.\n• Phương pháp 2: $\\delta_2 \\le \\dfrac{0{,}55}{67{,}90} \\approx 0{,}0081 = 0{,}81\\%$.\n• Phương pháp 3: $\\delta_3 \\le \\dfrac{0{,}46}{67{,}74} \\approx 0{,}0068 = 0{,}68\\%$.\nVì $0{,}68\\% < 0{,}81\\% < 1{,}43\\%$ nên **phương pháp 3** chính xác nhất tính theo sai số tương đối.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.5 SGK',
        question:
          'An và Bình cùng tính chu vi của hình tròn bán kính $2\\text{ cm}$ với hai kết quả như sau:\n• Kết quả của An: $S_1 = 2\\pi R \\approx 2 \\cdot 3{,}14 \\cdot 2 = 12{,}56\\text{ cm}$;\n• Kết quả của Bình: $S_2 = 2\\pi R \\approx 2 \\cdot 3{,}1 \\cdot 2 = 12{,}4\\text{ cm}$.\nHỏi:\na) Hai giá trị tính được có phải là các số gần đúng không?\nb) Giá trị nào chính xác hơn?',
        hint: 'So sánh khoảng cách từ $S_1, S_2$ đến giá trị đúng $4\\pi \\approx 12{,}56637\\dots$.',
        solution:
          'a) Vì $\\pi = 3{,}14159265\\dots$ là số vô tỉ và cả hai bạn đều thay $\\pi$ bằng các giá trị xấp xỉ ($3{,}14$ và $3{,}1$) nên cả $S_1 = 12{,}56\\text{ cm}$ và $S_2 = 12{,}4\\text{ cm}$ đều là **các số gần đúng**.\n\nb) Giá trị đúng của chu vi là $C = 2\\pi R = 4\\pi$.\nTa có $3{,}1 < 3{,}14 < \\pi \\Rightarrow 12{,}4 < 12{,}56 < 4\\pi$.\nDo đó sai số tuyệt đối của An nhỏ hơn của Bình:\n$$|4\\pi - 12{,}56| < |4\\pi - 12{,}4|.$$\nVậy **kết quả của An chính xác hơn**.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.6 SGK',
        question:
          'Làm tròn số $8316{,}4$ đến hàng chục và $9{,}754$ đến hàng phần trăm rồi tính sai số tuyệt đối của số quy tròn.',
        hint: 'Áp dụng quy tắc làm tròn rồi tính $|\\text{số ban đầu} - \\text{số quy tròn}|$.',
        solution:
          '• Làm tròn số $8316{,}4$ đến hàng chục: chữ số hàng chục là $1$, chữ số ngay bên phải là $6 > 5$ nên tăng $1$ lên $2$ và thay chữ số hàng đơn vị bằng $0$, bỏ phần thập phân. Số quy tròn là $8320$.\nSai số tuyệt đối: $|8320 - 8316{,}4| = 3{,}6$.\n\n• Làm tròn số $9{,}754$ đến hàng phần trăm: chữ số hàng phần trăm là $5$, chữ số ngay bên phải là $4 < 5$ nên giữ nguyên $5$ và bỏ chữ số sau đó. Số quy tròn là $9{,}75$.\nSai số tuyệt đối: $|9{,}754 - 9{,}75| = 0{,}004$.',
        difficulty: 'NB',
      },
    ],
  },
  {
    id: 'bai-13',
    number: 13,
    title: 'Các số đặc trưng đo xu thế trung tâm',
    summary:
      'Tính và hiểu ý nghĩa của các số đặc trưng đo xu thế trung tâm: Số trung bình $\\bar{x}$, Trung vị $M_e$, Tứ phân vị $Q_1, Q_2, Q_3$ và Mốt $M_o$ của mẫu số liệu không ghép nhóm.',
    diagramType: 'boxplot',
    proTips: [
      'Bước bắt buộc đầu tiên trước khi tìm trung vị và tứ phân vị: Luôn sắp xếp mẫu số liệu theo thứ tự không giảm!',
      'Khi mẫu số liệu có các giá trị bất thường (quá lớn hoặc quá nhỏ), Trung vị $M_e$ phản ánh xu thế trung tâm tốt hơn Số trung bình $\\bar{x}$.',
      'Với bảng tần số tương đối $f_i$, số trung bình tính trực tiếp bằng $\\bar{x} = f_1 x_1 + f_2 x_2 + \\dots + f_k x_k$.',
    ],
    commonMistakes: [
      'Quên sắp xếp mẫu số liệu theo thứ tự không giảm trước khi xác định $Q_1, Q_2, Q_3$.',
      'Khi cỡ mẫu $n$ lẻ, đưa nhầm phần tử trung vị $Q_2$ vào nửa dữ liệu bên trái hoặc bên phải khi tính $Q_1, Q_3$.',
      'Cho rằng mỗi mẫu số liệu chỉ có duy nhất một mốt (thực tế mẫu có thể có nhiều mốt hoặc không có mốt khi mọi giá trị có tần số bằng nhau).',
    ],
    keyFormulas: [
      {
        name: 'Số trung bình (Mean)',
        formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n} = \\frac{m_1 x_1 + m_2 x_2 + \\dots + m_k x_k}{n}',
        note: 'Với $m_i$ là tần số của $x_i$ và $n = m_1 + m_2 + \\dots + m_k$.',
      },
      {
        name: 'Trung vị (Median)',
        formula: 'M_e = \\begin{cases} x_{\\frac{n+1}{2}} & \\text{nếu } n \\text{ lẻ} \\\\ \\frac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right) & \\text{nếu } n \\text{ chẵn} \\end{cases}',
        note: 'Với dãy đã sắp xếp không giảm $x_1 \\le x_2 \\le \\dots \\le x_n$.',
      },
      {
        name: 'Tứ phân vị (Quartiles)',
        formula: 'Q_2 = M_e; \\quad Q_1 = M_e(\\text{nửa dưới}); \\quad Q_3 = M_e(\\text{nửa trên})',
        note: 'Chia mẫu số liệu đã sắp xếp thành 4 phần, mỗi phần chứa khoảng $25\\%$ số giá trị.',
      },
    ],
    theorySections: [
      {
        title: '1. Số trung bình và Trung vị',
        content:
          'Số trung bình $\\bar{x}$ là trung bình cộng của tất cả các giá trị trong mẫu số liệu. Trung vị $M_e$ là giá trị chia mẫu số liệu đã sắp xếp không giảm thành hai phần có số phần tử bằng nhau.',
        bulletPoints: [
          'Nếu mẫu tương đối đồng đều, không có giá trị đột biến, dùng số trung bình $\\bar{x}$ làm đại diện.',
          'Nếu mẫu có giá trị bất thường (rất lớn hoặc rất bé so với đa số), dùng trung vị $M_e$ vì trung vị không bị ảnh hưởng bởi giá trị bất thường.',
        ],
      },
      {
        title: '2. Tứ phân vị và Mốt',
        content:
          'Ba giá trị tứ phân vị $Q_1, Q_2, Q_3$ chia dãy số liệu đã sắp xếp thành $4$ phần đều nhau, giúp hình dung mật độ phân bố dữ liệu. Mốt ($M_o$) là giá trị xuất hiện với tần số lớn nhất trong mẫu số liệu.',
        bulletPoints: [
          'Nếu $n$ lẻ, bỏ phần tử chính giữa $Q_2$ ra trước khi chia thành nửa bên trái và nửa bên phải để tìm $Q_1, Q_3$.',
          'Mốt có thể không duy nhất, hoặc không tồn tại nếu tất cả giá trị xuất hiện với tần số như nhau; mốt còn dùng được cho dữ liệu định tính.',
        ],
        sampleExample: {
          problem:
            'Hàm lượng Natri (mg) trong $100\\text{ g}$ của $20$ loại ngũ cốc sau khi sắp xếp tăng dần là: $0;\\; 50;\\; 70;\\; 100;\\; 130;\\; 140;\\; 140;\\; 150;\\; 160;\\; 180;\\; 180;\\; 180;\\; 190;\\; 200;\\; 200;\\; 210;\\; 210;\\; 220;\\; 290;\\; 340$. Tìm các tứ phân vị.',
          solution:
            '• Cỡ mẫu $n = 20$ chẵn nên $Q_2 = \\dfrac{x_{10} + x_{11}}{2} = \\dfrac{180 + 180}{2} = 180$.\n• Nửa bên trái gồm $10$ giá trị đầu ($0$ đến $180$) $\\Rightarrow Q_1 = \\dfrac{x_5 + x_6}{2} = \\dfrac{130 + 140}{2} = 135$.\n• Nửa bên phải gồm $10$ giá trị cuối ($180$ đến $340$) $\\Rightarrow Q_3 = \\dfrac{x_{15} + x_{16}}{2} = \\dfrac{200 + 210}{2} = 205$.',
        },
      },
    ],
    exerciseTypes: [
      {
        id: 'c5-b13-dang-1',
        title: 'Dạng 1. Tính số trung bình cộng của mẫu số liệu',
        method: [
          'Mẫu liệt kê $x_1, x_2, \\dots, x_n$: tính $\\bar{x} = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}$.',
          'Bảng tần số $(x_i; m_i)$: tính cỡ mẫu $n = \\sum m_i$ rồi tính $\\bar{x} = \\dfrac{m_1 x_1 + m_2 x_2 + \\dots + m_k x_k}{n}$.',
          'Bảng tần số tương đối $(x_i; f_i)$: tính $\\bar{x} = f_1 x_1 + f_2 x_2 + \\dots + f_k x_k$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Thời gian chạy $100\\text{ m}$ (đơn vị: giây) của học sinh hai nhóm A và B được ghi lại như sau:\n• Nhóm A: $12{,}2;\\; 13{,}5;\\; 12{,}7;\\; 13{,}1;\\; 12{,}5;\\; 12{,}9;\\; 13{,}2;\\; 12{,}8$.\n• Nhóm B: $12{,}1;\\; 13{,}4;\\; 13{,}2;\\; 12{,}9;\\; 13{,}7$.\nNhóm nào có thành tích chạy trung bình tốt hơn?',
            solution:
              '• Thời gian chạy trung bình của nhóm A ($n_A = 8$):\n$$\\bar{x}_A = \\frac{12{,}2 + 13{,}5 + 12{,}7 + 13{,}1 + 12{,}5 + 12{,}9 + 13{,}2 + 12{,}8}{8} = \\frac{102{,}9}{8} = 12{,}8625\\text{ (giây)}.$$\n• Thời gian chạy trung bình của nhóm B ($n_B = 5$):\n$$\\bar{x}_B = \\frac{12{,}1 + 13{,}4 + 13{,}2 + 12{,}9 + 13{,}7}{5} = \\frac{65{,}3}{5} = 13{,}06\\text{ (giây)}.$$\nVì $12{,}8625 < 13{,}06$ (thời gian chạy ngắn hơn) nên **nhóm A** có thành tích chạy trung bình tốt hơn.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Số bàn thắng một đội bóng ghi được ở mỗi trận trong một mùa giải thống kê theo bảng tần số: $0$ bàn ($5$ trận), $1$ bàn ($10$ trận), $2$ bàn ($5$ trận), $3$ bàn ($3$ trận), $4$ bàn ($2$ trận), $6$ bàn ($1$ trận). Tính số bàn thắng trung bình mỗi trận.',
            solution:
              'Tổng số trận đấu: $n = 5 + 10 + 5 + 3 + 2 + 1 = 26$ (trận).\nSố bàn thắng trung bình mỗi trận:\n$$\\bar{x} = \\frac{5\\cdot 0 + 10\\cdot 1 + 5\\cdot 2 + 3\\cdot 3 + 2\\cdot 4 + 1\\cdot 6}{26} = \\frac{43}{26} \\approx 1{,}65\\text{ (bàn/trận)}.$$',
          },
        ],
      },
      {
        id: 'c5-b13-dang-2',
        title: 'Dạng 2. Tìm mốt của mẫu số liệu',
        method: [
          'Lập bảng tần số (hoặc đếm số lần xuất hiện của từng giá trị khác nhau trong mẫu).',
          'Giá trị có tần số lớn nhất là mốt $M_o$. Nếu có nhiều giá trị cùng đạt tần số lớn nhất thì mẫu có nhiều mốt.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Sản lượng chè thu được trong $1$ năm (kg/sào) của $20$ hộ gia đình là:\n$111;\\; 112;\\; 112;\\; 113;\\; 114;\\; 114;\\; 115;\\; 114;\\; 115;\\; 116;\\; 112;\\; 113;\\; 113;\\; 114;\\; 115;\\; 114;\\; 116;\\; 117;\\; 113;\\; 115$.\nTìm mốt của mẫu số liệu trên.',
            solution:
              'Đếm tần số từng giá trị:\n$111$ ($1$), $112$ ($3$), $113$ ($4$), $114$ ($5$), $115$ ($4$), $116$ ($2$), $117$ ($1$). Tổng $N = 20$.\nGiá trị $114$ xuất hiện nhiều nhất ($5$ lần) nên mốt của mẫu số liệu là $M_o = 114$.',
          },
        ],
      },
      {
        id: 'c5-b13-dang-3',
        title: 'Dạng 3. Tìm số trung vị của mẫu số liệu',
        method: [
          'Sắp xếp mẫu số liệu theo thứ tự không giảm $x_1 \\le x_2 \\le \\dots \\le x_n$.',
          'Nếu $n$ lẻ thì $M_e = x_{\\frac{n+1}{2}}$; nếu $n$ chẵn thì $M_e = \\dfrac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)$.',
          'Với bảng tần số, cộng dồn tần số để tìm đúng giá trị nằm ở vị trí chính giữa.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Tìm số trung vị của các mẫu số liệu sau:\na) Điểm thi của $9$ học sinh: $1;\\; 1;\\; 3;\\; 6;\\; 7;\\; 8;\\; 8;\\; 9;\\; 10$.\nb) Điểm thi của $4$ học sinh: $1;\\; 2{,}5;\\; 8;\\; 9{,}5$.',
            solution:
              'a) Dãy đã sắp xếp tăng dần có $n = 9$ (lẻ), nên trung vị là số thứ $\\dfrac{9+1}{2} = 5$: $M_e = 7$.\n\nb) Dãy đã sắp xếp tăng dần có $n = 4$ (chẵn), nên trung vị là trung bình cộng của số thứ $2$ và thứ $3$:\n$$M_e = \\frac{2{,}5 + 8}{2} = 5{,}25.$$',
          },
        ],
      },
      {
        id: 'c5-b13-dang-4',
        title: 'Dạng 4. Tìm tứ phân vị của mẫu số liệu',
        method: [
          'Sắp xếp mẫu theo thứ tự không giảm và tìm trung vị $Q_2$.',
          'Chia mẫu thành nửa bên trái và nửa bên phải (nếu $n$ lẻ thì không tính phần tử $Q_2$).',
          'Tính $Q_1$ là trung vị của nửa bên trái và $Q_3$ là trung vị của nửa bên phải.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Tìm các tứ phân vị và mốt của mỗi mẫu số liệu sau:\na) $23;\\; 41;\\; 71;\\; 29;\\; 48;\\; 45;\\; 72;\\; 41$;\nb) $12;\\; 32;\\; 93;\\; 78;\\; 24;\\; 12;\\; 54;\\; 66;\\; 78$.',
            solution:
              'a) Sắp xếp không giảm ($n = 8$ chẵn): $23;\\; 29;\\; 41;\\; 41;\\; 45;\\; 48;\\; 71;\\; 72$.\n• $Q_2 = \\dfrac{41 + 45}{2} = 43$.\n• Nửa trái $\\{23; 29; 41; 41\\} \\Rightarrow Q_1 = \\dfrac{29 + 41}{2} = 35$.\n• Nửa phải $\\{45; 48; 71; 72\\} \\Rightarrow Q_3 = \\dfrac{48 + 71}{2} = 59{,}5$.\n• Mốt: $M_o = 41$ (xuất hiện $2$ lần).\n\nb) Sắp xếp không giảm ($n = 9$ lẻ): $12;\\; 12;\\; 24;\\; 32;\\; 54;\\; 66;\\; 78;\\; 78;\\; 93$.\n• $Q_2 = 54$ (vị trí thứ $5$).\n• Nửa trái $\\{12; 12; 24; 32\\} \\Rightarrow Q_1 = \\dfrac{12 + 24}{2} = 18$.\n• Nửa phải $\\{66; 78; 78; 93\\} \\Rightarrow Q_3 = \\dfrac{78 + 78}{2} = 78$.\n• Mốt: mẫu có hai mốt là $12$ và $78$ (đều xuất hiện $2$ lần).',
            diagramType: 'boxplot',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'An lấy ngẫu nhiên $3$ quả bóng từ hộp rồi trả lại, lặp lại $100$ lần và đếm số bóng đỏ lấy được: $0$ bóng ($10$ lần), $1$ bóng ($30$ lần), $2$ bóng ($40$ lần), $3$ bóng ($20$ lần). Tìm $\\bar{x}, Q_1, Q_2, Q_3$ và $M_o$.',
            solution:
              'Cỡ mẫu $n = 100$.\n• Số trung bình: $\\bar{x} = \\dfrac{10\\cdot 0 + 30\\cdot 1 + 40\\cdot 2 + 20\\cdot 3}{100} = 1{,}7$.\n• Mốt: $M_o = 2$ (tần số lớn nhất là $40$).\n• Cộng dồn vị trí: giá trị $0$ từ vị trí $1$–$10$; giá trị $1$ từ $11$–$40$; giá trị $2$ từ $41$–$80$; giá trị $3$ từ $81$–$100$.\n  - $Q_2 = \\dfrac{x_{50} + x_{51}}{2} = \\dfrac{2 + 2}{2} = 2$.\n  - $Q_1 = \\dfrac{x_{25} + x_{26}}{2} = \\dfrac{1 + 1}{2} = 1$.\n  - $Q_3 = \\dfrac{x_{75} + x_{76}}{2} = \\dfrac{2 + 2}{2} = 2$.',
          },
        ],
      },
      {
        id: 'c5-b13-dang-5',
        title: 'Dạng 5. Lựa chọn số đặc trưng đo xu thế trung tâm và so sánh hai mẫu số liệu',
        method: [
          'Tính đồng thời số trung bình $\\bar{x}$ và trung vị $M_e$ của các mẫu cần so sánh.',
          'Kiểm tra xem trong mẫu có giá trị bất thường (quá lớn hoặc quá bé so với đa số) hay không: nếu có thì dùng trung vị $M_e$ để so sánh thay cho số trung bình $\\bar{x}$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Trong một cuộc thi nghề, thời gian hoàn thành một sản phẩm (phút) của $12$ thí sinh được ghi lại: $5$ phút ($1$ người), $6$ phút ($3$ người), $7$ phút ($5$ người), $8$ phút ($2$ người), $35$ phút ($1$ người).\na) Tìm số trung bình, tứ phân vị và mốt.\nb) Năm ngoái, thời gian thi có số trung bình và trung vị đều bằng $7$ phút. Hãy so sánh thời gian thi nói chung của hai năm.',
            solution:
              'a) Cỡ mẫu $n = 12$.\n• $\\bar{x} = \\dfrac{5\\cdot 1 + 6\\cdot 3 + 7\\cdot 5 + 8\\cdot 2 + 35\\cdot 1}{12} = \\dfrac{109}{12} \\approx 9{,}08$ (phút).\n• Mốt: $M_o = 7$ (tần số lớn nhất là $5$).\n• Dãy sắp xếp: $5;\\; 6;\\; 6;\\; 6;\\; 7;\\; 7;\\; 7;\\; 7;\\; 7;\\; 8;\\; 8;\\; 35$.\n  Ta có $Q_2 = \\dfrac{7+7}{2} = 7$; $Q_1 = \\dfrac{6+6}{2} = 6$; $Q_3 = \\dfrac{7+8}{2} = 7{,}5$.\n\nb) Trong mẫu năm nay có giá trị bất thường là $35$ phút lớn hơn rất nhiều so với đa số ($5$–$8$ phút), nên dùng **trung vị** để so sánh sẽ phù hợp hơn. Vì trung vị của cả hai năm đều bằng $7$ phút nên thời gian thi nói chung của thí sinh hai năm là **ngang nhau**.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 5.7 SGK',
        question:
          'Tìm số trung bình, trung vị, mốt và tứ phân vị của mỗi mẫu số liệu sau đây:\na) Số điểm mà năm vận động viên bóng rổ ghi được trong một trận đấu: $9;\\; 8;\\; 15;\\; 8;\\; 20$.\nb) Giá của một số loại giày (đơn vị nghìn đồng): $350;\\; 300;\\; 650;\\; 300;\\; 450;\\; 500;\\; 300;\\; 250$.\nc) Số kênh được chiếu của một số hãng truyền hình cáp: $36;\\; 38;\\; 33;\\; 34;\\; 32;\\; 30;\\; 34;\\; 35$.',
        hint: 'Luôn sắp xếp mẫu số liệu theo thứ tự không giảm trước khi tìm trung vị và tứ phân vị.',
        solution:
          'a) Mẫu sắp xếp ($n = 5$ lẻ): $8;\\; 8;\\; 9;\\; 15;\\; 20$.\n• Số trung bình: $\\bar{x} = \\dfrac{9 + 8 + 15 + 8 + 20}{5} = 12$.\n• Trung vị: $Q_2 = 9$. Mốt: $M_o = 8$ (xuất hiện $2$ lần).\n• Tứ phân vị: $Q_1 = \\dfrac{8 + 8}{2} = 8$; $Q_2 = 9$; $Q_3 = \\dfrac{15 + 20}{2} = 17{,}5$.\n\nb) Mẫu sắp xếp ($n = 8$ chẵn): $250;\\; 300;\\; 300;\\; 300;\\; 350;\\; 450;\\; 500;\\; 650$.\n• Số trung bình: $\\bar{x} = \\dfrac{250 + 300\\cdot 3 + 350 + 450 + 500 + 650}{8} = 387{,}5$.\n• Trung vị: $Q_2 = \\dfrac{300 + 350}{2} = 325$. Mốt: $M_o = 300$ (xuất hiện $3$ lần).\n• Tứ phân vị: $Q_1 = \\dfrac{300 + 300}{2} = 300$; $Q_2 = 325$; $Q_3 = \\dfrac{450 + 500}{2} = 475$.\n\nc) Mẫu sắp xếp ($n = 8$ chẵn): $30;\\; 32;\\; 33;\\; 34;\\; 34;\\; 35;\\; 36;\\; 38$.\n• Số trung bình: $\\bar{x} = \\dfrac{30 + 32 + 33 + 34\\cdot 2 + 35 + 36 + 38}{8} = 34$.\n• Trung vị: $Q_2 = \\dfrac{34 + 34}{2} = 34$. Mốt: $M_o = 34$ (xuất hiện $2$ lần).\n• Tứ phân vị: $Q_1 = \\dfrac{32 + 33}{2} = 32{,}5$; $Q_2 = 34$; $Q_3 = \\dfrac{35 + 36}{2} = 35{,}5$.',
        difficulty: 'TH',
        diagramType: 'boxplot',
      },
      {
        number: 'Bài 5.8 SGK',
        question:
          'Hãy chọn số đặc trưng đo xu thế trung tâm của mỗi mẫu số liệu sau. Giải thích và tính giá trị của số đặc trưng đó.\na) Số mặt trăng đã biết của $8$ hành tinh (Thủy tinh, Kim tinh, Trái Đất, Hỏa tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh): $0;\\; 0;\\; 1;\\; 2;\\; 63;\\; 34;\\; 27;\\; 13$.\nb) Số đường chuyền thành công trong một trận đấu của một số cầu thủ bóng đá: $32;\\; 24;\\; 20;\\; 14;\\; 23$.\nc) Chỉ số IQ của một nhóm học sinh: $80;\\; 102;\\; 83;\\; 103;\\; 108;\\; 94;\\; 110;\\; 106;\\; 104;\\; 100$.\nd) Các sai số trong một phép đo: $10;\\; 15;\\; 18;\\; 15;\\; 14;\\; 13;\\; 42;\\; 15;\\; 12;\\; 14;\\; 42$.',
        hint: 'Nếu mẫu có giá trị chênh lệch rất lớn/bất thường thì chọn trung vị (hoặc tứ phân vị); nếu các giá trị tương đối đều nhau thì chọn số trung bình.',
        solution:
          'a) Sắp xếp: $0;\\; 0;\\; 1;\\; 2;\\; 13;\\; 27;\\; 34;\\; 63$. Vì các số liệu chênh lệch nhau quá lớn ($0, 1, 2$ so với $34, 63$) nên chọn **trung vị** (hoặc tứ phân vị): $M_e = \\dfrac{2 + 13}{2} = 7{,}5$ (và $Q_1 = 0{,}5;\\; Q_3 = 30{,}5$).\n\nb) Các số liệu tương đối gần nhau, không có giá trị bất thường nên chọn **số trung bình**:\n$$\\bar{x} = \\frac{32 + 24 + 20 + 14 + 23}{5} = 22{,}6.$$\n\nc) Các chỉ số IQ gần nhau, không có giá trị đột biến nên chọn **số trung bình**:\n$$\\bar{x} = \\frac{80 + 102 + 83 + 103 + 108 + 94 + 110 + 106 + 104 + 100}{10} = 99.$$\n\nd) Sắp xếp: $10;\\; 12;\\; 13;\\; 14;\\; 14;\\; 15;\\; 15;\\; 15;\\; 18;\\; 42;\\; 42$. Vì có hai giá trị $42$ lớn bất thường so với đa số nên chọn **trung vị** $M_e = 15$ (hoặc **mốt** $M_o = 15$ xuất hiện $3$ lần).',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.9 SGK',
        question:
          'Số lượng học sinh giỏi Quốc gia năm học 2018–2019 của $10$ trường THPT được cho như sau: $0;\\; 0;\\; 4;\\; 0;\\; 0;\\; 0;\\; 10;\\; 0;\\; 6;\\; 0$.\na) Tìm số trung bình, mốt và các tứ phân vị của mẫu số liệu trên.\nb) Giải thích tại sao tứ phân vị thứ nhất và trung vị trùng nhau.',
        hint: 'Sắp xếp $10$ số liệu không giảm rồi đếm xem có bao nhiêu số $0$.',
        solution:
          'a) Sắp xếp theo thứ tự không giảm ($n = 10$):\n$0;\\; 0;\\; 0;\\; 0;\\; 0;\\; 0;\\; 0;\\; 4;\\; 6;\\; 10$.\n• Số trung bình: $\\bar{x} = \\dfrac{0\\cdot 7 + 4 + 6 + 10}{10} = 2$.\n• Mốt: $M_o = 0$ (xuất hiện nhiều nhất, $7$ lần).\n• Tứ phân vị:\n  - $Q_2 = \\dfrac{x_5 + x_6}{2} = \\dfrac{0 + 0}{2} = 0$.\n  - Nửa bên trái $\\{0; 0; 0; 0; 0\\} \\Rightarrow Q_1 = 0$.\n  - Nửa bên phải $\\{0; 0; 4; 6; 10\\} \\Rightarrow Q_3 = 4$.\n\nb) Tứ phân vị thứ nhất $Q_1$ và trung vị $Q_2$ trùng nhau (cùng bằng $0$) vì trong $10$ số liệu đã sắp xếp có tới $7$ số liệu đầu tiên đều bằng $0$ (toàn bộ nửa bên trái và hai vị trí chính giữa đều nhận giá trị $0$).',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.10 SGK',
        question:
          'Số chỗ ngồi (gần đúng) của $5$ sân vận động sử dụng trong V-League 2018 là: Cẩm Phả ($20\\,120$), Thiên Trường ($21\\,315$), Hàng Đẫy ($23\\,405$), Thanh Hóa ($20\\,120$), Mỹ Đình ($37\\,546$).\nCác giá trị số trung bình, trung vị, mốt bị ảnh hưởng thế nào nếu bỏ đi số liệu chỗ ngồi của Sân vận động Quốc gia Mỹ Đình?',
        hint: 'Tính $\\bar{x}, M_e, M_o$ cho cả hai trường hợp: đủ $5$ sân và khi bỏ Mỹ Đình (còn $4$ sân).',
        solution:
          '• **Khi có đủ $5$ sân**: Sắp xếp $20\\,120;\\; 20\\,120;\\; 21\\,315;\\; 23\\,405;\\; 37\\,546$.\n  - Số trung bình: $\\bar{x} = \\dfrac{20\\,120\\cdot 2 + 21\\,315 + 23\\,405 + 37\\,546}{5} = 24\\,501{,}2$.\n  - Trung vị: $M_e = 21\\,315$.\n  - Mốt: $M_o = 20\\,120$.\n\n• **Khi bỏ Mỹ Đình (còn $4$ sân)**: $20\\,120;\\; 20\\,120;\\; 21\\,315;\\; 23\\,405$.\n  - Số trung bình: $\\bar{x}\' = \\dfrac{20\\,120\\cdot 2 + 21\\,315 + 23\\,405}{4} = 21\\,240$.\n  - Trung vị: $M_e\' = \\dfrac{20\\,120 + 21\\,315}{2} = 20\\,717{,}5$.\n  - Mốt: $M_o\' = 20\\,120$.\n\n**Kết luận**: Nếu bỏ đi số liệu của SVĐ Mỹ Đình thì **số trung bình giảm mạnh**, **trung vị giảm nhẹ**, còn **mốt không thay đổi**.',
        difficulty: 'TH',
      },
    ],
  },
  {
    id: 'bai-14',
    number: 14,
    title: 'Các số đặc trưng đo độ phân tán',
    summary:
      'Đánh giá mức độ phân tán và độ đồng đều của mẫu số liệu qua Khoảng biến thiên $R$, Khoảng tứ phân vị $\\Delta_Q$, phát hiện giá trị bất thường bằng biểu đồ hộp, Phương sai $s^2$ và Độ lệch chuẩn $s$.',
    diagramType: 'boxplot',
    proTips: [
      'Khi hai mẫu số liệu có cùng (hoặc xấp xỉ) số trung bình, mẫu nào có phương sai $s^2$ và độ lệch chuẩn $s$ nhỏ hơn thì số liệu đồng đều, ổn định hơn.',
      'Tính nhanh phương sai bằng công thức rút gọn: $s^2 = \\left(\\dfrac{1}{n}\\sum_{i=1}^n x_i^2\\right) - \\bar{x}^2$.',
      'Khi cộng mọi giá trị của mẫu với cùng một hằng số $c$, các số đo độ phân tán ($R, \\Delta_Q, s^2, s$) không đổi; khi nhân mọi giá trị với $k > 0$, thì $R, \\Delta_Q, s$ tăng gấp $k$ lần còn $s^2$ tăng gấp $k^2$ lần.',
    ],
    commonMistakes: [
      'Quên chia cho cỡ mẫu $n$ trước khi lấy căn bậc hai khi tính độ lệch chuẩn $s = \\sqrt{\\frac{1}{n}\\sum (x_i - \\bar{x})^2}$.',
      'Nhầm lẫn giữa phương sai $s^2$ (đơn vị bình phương) và độ lệch chuẩn $s$ (cùng đơn vị với số liệu gốc).',
      'Cho rằng khoảng tứ phân vị $\\Delta_Q$ bị ảnh hưởng bởi giá trị lớn nhất và nhỏ nhất của mẫu.',
    ],
    keyFormulas: [
      {
        name: 'Khoảng biến thiên và Khoảng tứ phân vị',
        formula: 'R = x_{\\max} - x_{\\min}; \\quad \\Delta_Q = Q_3 - Q_1',
        note: '$\\Delta_Q$ đo độ phân tán của $50\\%$ số liệu chính giữa, không bị ảnh hưởng bởi giá trị bất thường.',
      },
      {
        name: 'Ngưỡng phát hiện giá trị bất thường (Outlier)',
        formula: 'x < Q_1 - 1{,}5\\Delta_Q \\quad \\text{hoặc} \\quad x > Q_3 + 1{,}5\\Delta_Q',
        note: 'Mọi giá trị nằm ngoài đoạn $[Q_1 - 1{,}5\\Delta_Q;\\; Q_3 + 1{,}5\\Delta_Q]$ đều là giá trị bất thường.',
      },
      {
        name: 'Phương sai và Độ lệch chuẩn',
        formula: 's^2 = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^n x_i^2 - \\bar{x}^2; \\quad s = \\sqrt{s^2}',
        note: 'Độ lệch chuẩn $s$ có cùng đơn vị đo với mẫu số liệu ban đầu.',
      },
    ],
    theorySections: [
      {
        title: '1. Khoảng biến thiên, khoảng tứ phân vị và giá trị bất thường',
        content:
          'Khoảng biến thiên $R = x_{\\max} - x_{\\min}$ đơn giản nhưng chỉ dùng thông tin của hai đầu mút nên rất nhạy cảm với giá trị bất thường. Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ khắc phục nhược điểm này và là cơ sở vẽ biểu đồ hộp để phát hiện giá trị bất thường.',
        bulletPoints: [
          'Ngưỡng dưới: $Q_1 - 1{,}5\\Delta_Q$; Ngưỡng trên: $Q_3 + 1{,}5\\Delta_Q$.',
          'Các giá trị lớn hơn $Q_3 + 1{,}5\\Delta_Q$ hoặc bé hơn $Q_1 - 1{,}5\\Delta_Q$ được xem là giá trị bất thường (ngoại lệ).',
        ],
      },
      {
        title: '2. Phương sai và Độ lệch chuẩn',
        content:
          'Phương sai $s^2$ sử dụng thông tin của tất cả các giá trị trong mẫu số liệu: là trung bình cộng các bình phương độ lệch $(x_i - \\bar{x})^2$. Căn bậc hai số học của phương sai là độ lệch chuẩn $s = \\sqrt{s^2}$.',
        bulletPoints: [
          'Với bảng tần số $(x_i; n_i)$: $s^2 = \\dfrac{1}{n}\\sum_{i=1}^k n_i(x_i - \\bar{x})^2 = \\sum_{i=1}^k f_i(x_i - \\bar{x})^2$.',
          'Mọi số đo độ phân tán đều không âm ($R \\ge 0, \\Delta_Q \\ge 0, s^2 \\ge 0, s \\ge 0$).',
        ],
        sampleExample: {
          problem: 'Sĩ số $5$ lớp khối $10$ tại một trường THPT là $43;\\; 45;\\; 46;\\; 41;\\; 40$. Tìm phương sai và độ lệch chuẩn.',
          solution:
            '• Số trung bình: $\\bar{x} = \\dfrac{43 + 45 + 46 + 41 + 40}{5} = 43$.\n• Phương sai: $s^2 = \\dfrac{0^2 + 2^2 + 3^2 + (-2)^2 + (-3)^2}{5} = \\dfrac{26}{5} = 5{,}2$.\n• Độ lệch chuẩn: $s = \\sqrt{5{,}2} \\approx 2{,}28$.',
        },
      },
    ],
    exerciseTypes: [
      {
        id: 'c5-b14-dang-1',
        title: 'Dạng 1. Tìm khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu',
        method: [
          'Sắp xếp mẫu số liệu theo thứ tự không giảm để xác định $x_{\\min}, x_{\\max}$ và $Q_1, Q_2, Q_3$.',
          'Tính khoảng biến thiên $R = x_{\\max} - x_{\\min}$ và khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Tìm khoảng biến thiên và khoảng tứ phân vị của các mẫu số liệu sau:\na) $10;\\; 13;\\; 15;\\; 2;\\; 10;\\; 19;\\; 2;\\; 5;\\; 7$;\nb) $15;\\; 19;\\; 10;\\; 5;\\; 9;\\; 10;\\; 1;\\; 2;\\; 5;\\; 15$.',
            solution:
              'a) Sắp xếp không giảm ($n = 9$): $2;\\; 2;\\; 5;\\; 7;\\; 10;\\; 10;\\; 13;\\; 15;\\; 19$.\n• Khoảng biến thiên: $R = 19 - 2 = 17$.\n• $Q_2 = 10$; $Q_1 = \\dfrac{2 + 5}{2} = 3{,}5$; $Q_3 = \\dfrac{13 + 15}{2} = 14$.\n• Khoảng tứ phân vị: $\\Delta_Q = 14 - 3{,}5 = 10{,}5$.\n\nb) Sắp xếp không giảm ($n = 10$): $1;\\; 2;\\; 5;\\; 5;\\; 9;\\; 10;\\; 10;\\; 15;\\; 15;\\; 19$.\n• Khoảng biến thiên: $R = 19 - 1 = 18$.\n• $Q_2 = \\dfrac{9 + 10}{2} = 9{,}5$; $Q_1 = 5$; $Q_3 = 15$.\n• Khoảng tứ phân vị: $\\Delta_Q = 15 - 5 = 10$.',
            diagramType: 'boxplot',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Mẫu số liệu sau cho biết số ghế trống tại một rạp chiếu phim trong $9$ ngày: $7;\\; 8;\\; 22;\\; 20;\\; 15;\\; 18;\\; 19;\\; 13;\\; 11$. Tìm khoảng tứ phân vị của mẫu số liệu.',
            solution:
              'Sắp xếp không giảm ($n = 9$): $7;\\; 8;\\; 11;\\; 13;\\; 15;\\; 18;\\; 19;\\; 20;\\; 22$.\n• Trung vị $Q_2 = 15$.\n• Nửa trái $\\{7; 8; 11; 13\\} \\Rightarrow Q_1 = \\dfrac{8 + 11}{2} = 9{,}5$.\n• Nửa phải $\\{18; 19; 20; 22\\} \\Rightarrow Q_3 = \\dfrac{19 + 20}{2} = 19{,}5$.\n• Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 19{,}5 - 9{,}5 = 10$.',
          },
        ],
      },
      {
        id: 'c5-b14-dang-2',
        title: 'Dạng 2. Tính phương sai, độ lệch chuẩn và so sánh mức độ đồng đều',
        method: [
          'Tính số trung bình $\\bar{x}$ của mẫu số liệu.',
          'Tính phương sai $s^2 = \\dfrac{1}{n}\\sum n_i(x_i - \\bar{x})^2$ và độ lệch chuẩn $s = \\sqrt{s^2}$.',
          'So sánh hai mẫu có cùng đơn vị và số trung bình xấp xỉ nhau: mẫu có $s^2$ (và $s$) nhỏ hơn thì phân tán ít hơn, đồng đều và ổn định hơn.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Sản lượng lúa (tạ) của $40$ thửa ruộng thí nghiệm cùng diện tích được cho ở bảng tần số: $20$ tạ ($5$ thửa), $21$ tạ ($8$ thửa), $22$ tạ ($11$ thửa), $23$ tạ ($10$ thửa), $24$ tạ ($6$ thửa). Tìm sản lượng trung bình, phương sai và độ lệch chuẩn.',
            solution:
              '• Sản lượng trung bình:\n$$\\bar{x} = \\frac{5\\cdot 20 + 8\\cdot 21 + 11\\cdot 22 + 10\\cdot 23 + 6\\cdot 24}{40} = \\frac{884}{40} = 22{,}1\\text{ (tạ)}.$$\n• Phương sai:\n$$s^2 = \\frac{5(20-22{,}1)^2 + 8(21-22{,}1)^2 + 11(22-22{,}1)^2 + 10(23-22{,}1)^2 + 6(24-22{,}1)^2}{40} = \\frac{61{,}6}{40} = 1{,}54.$$\n• Độ lệch chuẩn: $s = \\sqrt{1{,}54} \\approx 1{,}24\\text{ (tạ)}$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Điểm kiểm tra học kì môn Toán của hai tổ lớp 10A như sau:\n• Tổ 1: $7;\\; 8;\\; 8;\\; 9;\\; 8;\\; 8;\\; 8$.\n• Tổ 2: $10;\\; 6;\\; 8;\\; 9;\\; 9;\\; 7;\\; 8;\\; 7;\\; 8$.\nSo sánh mức độ học đồng đều của hai tổ dựa theo khoảng biến thiên và độ lệch chuẩn.',
            solution:
              '• Điểm trung bình của cả hai tổ đều bằng $8$.\n• Tổ 1 ($n_1 = 7$): $R_1 = 9 - 7 = 2$; $s_1^2 = \\dfrac{(-1)^2 + 1^2}{7} = \\dfrac{2}{7} \\approx 0{,}29 \\Rightarrow s_1 \\approx 0{,}53$.\n• Tổ 2 ($n_2 = 9$): $R_2 = 10 - 6 = 4$; $s_2^2 = \\dfrac{4 + 4 + 0 + 1 + 1 + 1 + 0 + 1 + 0}{9} = \\dfrac{12}{9} \\approx 1{,}33 \\Rightarrow s_2 \\approx 1{,}15$.\nVì $R_1 < R_2$ và $s_1 < s_2$ nên **Tổ 1 học đồng đều hơn Tổ 2**.',
          },
        ],
      },
      {
        id: 'c5-b14-dang-3',
        title: 'Dạng 3. Phát hiện giá trị bất thường (ngoại lệ) bằng biểu đồ hộp',
        method: [
          'Sắp xếp mẫu số liệu không giảm, tìm $Q_1, Q_3$ và tính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$.',
          'Tính hai ranh giới: ngưỡng dưới $L = Q_1 - 1{,}5\\Delta_Q$ và ngưỡng trên $U = Q_3 + 1{,}5\\Delta_Q$.',
          'Mọi giá trị $x < L$ hoặc $x > U$ đều là giá trị bất thường (ngoại lệ) của mẫu số liệu.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm giá trị ngoại lệ (bất thường) của mẫu số liệu: $37;\\; 12;\\; 3;\\; 9;\\; 10;\\; 9;\\; 12;\\; 3;\\; 10$.',
            solution:
              'Sắp xếp không giảm ($n = 9$): $3;\\; 3;\\; 9;\\; 9;\\; 10;\\; 10;\\; 12;\\; 12;\\; 37$.\n• $Q_2 = 10$; $Q_1 = \\dfrac{3 + 9}{2} = 6$; $Q_3 = \\dfrac{12 + 12}{2} = 12$.\n• Khoảng tứ phân vị: $\\Delta_Q = 12 - 6 = 6$.\n• Ngưỡng dưới: $Q_1 - 1{,}5\\Delta_Q = 6 - 1{,}5\\cdot 6 = -3$.\n• Ngưỡng trên: $Q_3 + 1{,}5\\Delta_Q = 12 + 1{,}5\\cdot 6 = 21$.\nVì $37 > 21$ (và không có giá trị nào nhỏ hơn $-3$) nên mẫu số liệu có một giá trị bất thường là **$37$**.',
            diagramType: 'boxplot',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Hàm lượng Natri (mg) trong $100\\text{ g}$ của $20$ loại ngũ cốc có $Q_1 = 135$, $Q_2 = 180$, $Q_3 = 205$, giá trị nhỏ nhất là $0$ và giá trị lớn nhất là $340$ (các giá trị còn lại thuộc đoạn $[50; 290]$). Hãy xác định các giá trị bất thường.',
            solution:
              '• Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 205 - 135 = 70$.\n• Ngưỡng dưới: $Q_1 - 1{,}5\\Delta_Q = 135 - 1{,}5\\cdot 70 = 30$.\n• Ngưỡng trên: $Q_3 + 1{,}5\\Delta_Q = 205 + 1{,}5\\cdot 70 = 310$.\nVì $0 < 30$ và $340 > 310$ nên mẫu số liệu có hai giá trị bất thường là **$0\\text{ mg}$** và **$340\\text{ mg}$**.',
            diagramType: 'boxplot',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 5.11 SGK',
        question:
          'Mỗi khẳng định sau **đúng** hay **sai**?\n(1) Nếu các giá trị của mẫu số liệu càng tập trung quanh giá trị trung bình thì độ lệch chuẩn càng lớn.\n(2) Khoảng biến thiên chỉ sử dụng thông tin của giá trị lớn nhất và bé nhất, bỏ qua thông tin của các giá trị còn lại.\n(3) Khoảng tứ phân vị có sử dụng thông tin của giá trị lớn nhất, giá trị bé nhất.\n(4) Khoảng tứ phân vị chính là khoảng biến thiên của nửa dưới mẫu số liệu đã sắp xếp.\n(5) Các số đo độ phân tán đều không âm.',
        hint: 'Đối chiếu từng khẳng định với định nghĩa và ý nghĩa của $R, \\Delta_Q, s^2, s$.',
        solution:
          '• **(1) Sai**: Các giá trị càng tập trung quanh $\\bar{x}$ thì các độ lệch $|x_i - \\bar{x}|$ càng nhỏ, suy ra độ lệch chuẩn càng **nhỏ**.\n• **(2) Đúng**: Vì $R = x_{\\max} - x_{\\min}$ chỉ phụ thuộc hai giá trị cực trị.\n• **(3) Sai**: Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ không bị ảnh hưởng bởi giá trị lớn nhất và bé nhất (với $n \\ge 4$).\n• **(4) Sai**: $\\Delta_Q$ là khoảng biến thiên của $50\\%$ số liệu **chính giữa** mẫu đã sắp xếp, không phải nửa dưới.\n• **(5) Đúng**: Vì $R \\ge 0,\\; \\Delta_Q \\ge 0,\\; s^2 \\ge 0,\\; s \\ge 0$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 5.12 SGK',
        question:
          'Cho hai mẫu số liệu A và B gồm $n = 15$ giá trị biểu diễn bằng biểu đồ chấm (đều đối xứng qua giá trị $6$):\n• Mẫu A: giá trị $3, 4, 5, 7, 8, 9$ mỗi giá trị có tần số $2$; giá trị $6$ có tần số $3$.\n• Mẫu B: giá trị $3$ và $9$ mỗi giá trị có tần số $1$; giá trị $5$ và $7$ mỗi giá trị có tần số $4$; giá trị $6$ có tần số $5$.\nKhông tính toán, hãy cho biết:\na) Hai mẫu số liệu này có cùng khoảng biến thiên và số trung bình không?\nb) Mẫu số liệu nào có phương sai lớn hơn?',
        hint: 'Quan sát giá trị lớn nhất, nhỏ nhất, tính đối xứng quanh $6$ và mức độ tập trung quanh $6$ của hai mẫu.',
        solution:
          'a) Cả hai mẫu đều có $x_{\\min} = 3$ và $x_{\\max} = 9$ nên có **cùng khoảng biến thiên** $R = 9 - 3 = 6$.\nCả hai biểu đồ đều đối xứng qua giá trị $6$ nên có **cùng số trung bình** $\\bar{x}_A = \\bar{x}_B = 6$.\n\nb) Mẫu B tập trung dày đặc quanh giá trị trung bình $6$ (có tới $13/15$ giá trị nằm ở $5, 6, 7$), còn mẫu A phân bố dàn trải ra xa $6$ hơn. Do đó **mẫu A có phương sai lớn hơn mẫu B** (kiểm chứng: $s_A^2 = \\frac{56}{15} \\approx 3{,}73 > s_B^2 = \\frac{26}{15} \\approx 1{,}73$).',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.13 SGK',
        question:
          'Cho mẫu số liệu gồm $10$ số dương không hoàn toàn giống nhau. Các số đo độ phân tán (khoảng biến thiên, khoảng tứ phân vị, độ lệch chuẩn) sẽ thay đổi như thế nào nếu:\na) Nhân mỗi giá trị của mẫu số liệu với $2$;\nb) Cộng mỗi giá trị của mẫu số liệu với $2$.',
        hint: 'Xét sự thay đổi của $x_{\\max} - x_{\\min}$, $Q_3 - Q_1$ và $(x_i - \\bar{x})^2$ sau mỗi phép biến đổi.',
        solution:
          'a) **Nhân mỗi giá trị với $2$**:\n• $x_{\\max}, x_{\\min}, Q_1, Q_3, \\bar{x}$ đều tăng gấp $2$ lần.\n• Khoảng biến thiên $R$ tăng gấp **$2$ lần**; khoảng tứ phân vị $\\Delta_Q$ tăng gấp **$2$ lần**.\n• Bình phương độ lệch $(2x_i - 2\\bar{x})^2 = 4(x_i - \\bar{x})^2$ nên phương sai tăng gấp $4$ lần, suy ra độ lệch chuẩn $s$ tăng gấp **$2$ lần**.\n\nb) **Cộng mỗi giá trị với $2$**:\n• $x_{\\max}, x_{\\min}, Q_1, Q_3, \\bar{x}$ đều tăng thêm $2$ đơn vị, nên các hiệu $x_{\\max} - x_{\\min}$, $Q_3 - Q_1$ và $x_i - \\bar{x}$ đều không đổi.\n• Vậy **khoảng biến thiên, khoảng tứ phân vị và độ lệch chuẩn đều không thay đổi**.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 5.14 SGK',
        question:
          'Từ mẫu số liệu về thuế thuốc lá của $51$ thành phố tại một quốc gia, người ta tính được: giá trị nhỏ nhất bằng $2{,}5$; $Q_1 = 36,\\; Q_2 = 60,\\; Q_3 = 100$; giá trị lớn nhất bằng $205$.\na) Tỉ lệ thành phố có thuế thuốc lá lớn hơn $36$ là khoảng bao nhiêu phần trăm?\nb) Chỉ ra hai giá trị sao cho có khoảng $50\\%$ giá trị của mẫu số liệu nằm giữa hai giá trị này.\nc) Tìm khoảng tứ phân vị của mẫu số liệu.',
        hint: 'Các tứ phân vị $Q_1, Q_2, Q_3$ chia mẫu thành $4$ phần, mỗi phần chiếm khoảng $25\\%$ số liệu.',
        solution:
          'a) Vì $Q_1 = 36$ chia $25\\%$ số liệu nhỏ nhất ở bên trái và $75\\%$ số liệu ở bên phải nên tỉ lệ thành phố có thuế thuốc lá lớn hơn $36$ là khoảng **$75\\%$**.\n\nb) Có thể chọn một trong các cặp giá trị sau (chứa $50\\%$ số liệu ở giữa):\n• $2{,}5$ và $60$ (từ $x_{\\min}$ đến $Q_2$);\n• Hoặc $36$ và $100$ (từ $Q_1$ đến $Q_3$);\n• Hoặc $60$ và $205$ (từ $Q_2$ đến $x_{\\max}$).\n\nc) Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 100 - 36 = 64$.',
        difficulty: 'TH',
        diagramType: 'boxplot',
      },
      {
        number: 'Bài 5.15 SGK',
        question:
          'Mẫu số liệu sau đây cho biết cân nặng của $10$ trẻ sơ sinh (đơn vị kg):\n$2{,}977;\\; 3{,}155;\\; 3{,}920;\\; 3{,}412;\\; 4{,}236;\\; 2{,}593;\\; 3{,}270;\\; 3{,}813;\\; 4{,}042;\\; 3{,}387$.\nHãy tính khoảng biến thiên, khoảng tứ phân vị và độ lệch chuẩn cho mẫu số liệu này.',
        hint: 'Sắp xếp $10$ số liệu không giảm để tìm $R, Q_1, Q_3$; sau đó tính $\\bar{x}, s^2, s$.',
        solution:
          'Sắp xếp không giảm ($n = 10$):\n$2{,}593;\\; 2{,}977;\\; 3{,}155;\\; 3{,}270;\\; 3{,}387;\\; 3{,}412;\\; 3{,}813;\\; 3{,}920;\\; 4{,}042;\\; 4{,}236$.\n• **Khoảng biến thiên**: $R = 4{,}236 - 2{,}593 = 1{,}643\\text{ (kg)}$.\n• **Khoảng tứ phân vị**: $Q_1 = x_3 = 3{,}155$; $Q_3 = x_8 = 3{,}920 \\Rightarrow \\Delta_Q = 3{,}920 - 3{,}155 = 0{,}765\\text{ (kg)}$.\n• **Số trung bình**: $\\bar{x} = \\dfrac{34{,}805}{10} = 3{,}4805\\text{ (kg)}$.\n• **Phương sai và độ lệch chuẩn**:\n$$s^2 = \\frac{1}{10}\\sum_{i=1}^{10}(x_i - 3{,}4805)^2 \\approx \\frac{2{,}3946}{10} \\approx 0{,}2395 \\Rightarrow s = \\sqrt{s^2} \\approx 0{,}489\\text{ (kg)}.$$',
        difficulty: 'VD',
        diagramType: 'boxplot',
      },
      {
        number: 'Bài 5.16 SGK',
        question:
          'Tỉ lệ thất nghiệp ở một số quốc gia vào năm 2007 (đơn vị $\\%$) được cho như sau:\n$7{,}8;\\; 3{,}2;\\; 7{,}7;\\; 8{,}7;\\; 8{,}6;\\; 8{,}4;\\; 7{,}2;\\; 3{,}6;\\; 5{,}0;\\; 4{,}4;\\; 6{,}7;\\; 7{,}0;\\; 4{,}5;\\; 6{,}0;\\; 5{,}4$.\nHãy tìm các giá trị bất thường (nếu có) của mẫu số liệu trên.',
        hint: 'Tìm $Q_1, Q_3, \\Delta_Q$ rồi kiểm tra xem có giá trị nào nằm ngoài $[Q_1 - 1{,}5\\Delta_Q;\\; Q_3 + 1{,}5\\Delta_Q]$ không.',
        solution:
          'Sắp xếp không giảm ($n = 15$ lẻ):\n$3{,}2;\\; 3{,}6;\\; 4{,}4;\\; 4{,}5;\\; 5{,}0;\\; 5{,}4;\\; 6{,}0;\\; 6{,}7;\\; 7{,}0;\\; 7{,}2;\\; 7{,}7;\\; 7{,}8;\\; 8{,}4;\\; 8{,}6;\\; 8{,}7$.\n• $Q_2 = x_8 = 6{,}7$; $Q_1 = x_4 = 4{,}5$; $Q_3 = x_{12} = 7{,}8$.\n• Khoảng tứ phân vị: $\\Delta_Q = 7{,}8 - 4{,}5 = 3{,}3$.\n• Ngưỡng dưới: $Q_1 - 1{,}5\\Delta_Q = 4{,}5 - 1{,}5\\cdot 3{,}3 = -0{,}45$.\n• Ngưỡng trên: $Q_3 + 1{,}5\\Delta_Q = 7{,}8 + 1{,}5\\cdot 3{,}3 = 12{,}75$.\nVì mọi giá trị của mẫu đều nằm trong đoạn $[-0{,}45;\\; 12{,}75]$ nên mẫu số liệu **không có giá trị bất thường**.',
        difficulty: 'TH',
        diagramType: 'boxplot',
      },
    ],
  },
];

// ============================================================
// CHƯƠNG VI: HÀM SỐ, ĐỒ THỊ VÀ ỨNG DỤNG
// (Bài 15, Bài 16, Bài 17, Bài 18)
// ============================================================
export const CHUONG_6_LESSONS: LessonTheory[] = [
  {
    id: 'bai-15',
    number: 15,
    title: 'Hàm số',
    summary:
      'Khái niệm hàm số $y = f(x)$, tập xác định $D$, tập giá trị $T$, đồ thị hàm số và sự đồng biến, nghịch biến của hàm số trên khoảng $(a; b)$ cùng ứng dụng mô hình hóa thực tiễn.',
    proTips: [
      'Tìm tập xác định $D$ của hàm số cho bởi công thức: Mẫu thức $B(x) \\ne 0$; biểu thức dưới dấu căn bậc hai $A(x) \\ge 0$; biểu thức dưới dấu căn ở mẫu $A(x) > 0$.',
      'Kiểm tra quy tắc cho tương ứng có phải là hàm số hay không: mỗi giá trị $x \\in D$ chỉ được phép cho DUY NHẤT một giá trị $y$. Trên mặt phẳng $Oxy$, mọi đường thẳng song song trục $Oy$ cắt đồ thị hàm số tại tối đa $1$ điểm.',
      'Đọc chiều biến thiên trực tiếp từ đồ thị: đi lên từ trái sang phải là đồng biến, đi xuống từ trái sang phải là nghịch biến; luôn kết luận khoảng đơn điệu theo biến $x$.',
    ],
    commonMistakes: [
      'Quên loại nghiệm của mẫu thức khi biểu thức chứa đồng thời cả căn bậc hai và mẫu số.',
      'Nhầm lẫn giữa tập xác định (chiếu đồ thị lên trục hoành $Ox$) và tập giá trị (chiếu đồ thị lên trục tung $Oy$).',
      'Dùng kí hiệu hợp ($\\cup$) để ghép hai khoảng đồng biến/nghịch biến rời nhau thay vì dùng từ "và" (ví dụ: hàm $y = \\frac{1}{x}$ nghịch biến trên $(-\\infty; 0)$ và $(0; +\\infty)$, không nghịch biến trên $(-\\infty; 0) \\cup (0; +\\infty)$).',
    ],
    keyFormulas: [
      {
        name: 'Điều kiện xác định cơ bản',
        formula: '\\frac{P(x)}{Q(x)} \\Rightarrow Q(x) \\ne 0; \\quad \\sqrt{A(x)} \\Rightarrow A(x) \\ge 0; \\quad \\frac{1}{\\sqrt{A(x)}} \\Rightarrow A(x) > 0',
        note: 'Tập xác định $D$ là tập hợp tất cả các số thực $x$ làm cho biểu thức $f(x)$ có nghĩa.',
      },
      {
        name: 'Hàm số đồng biến và nghịch biến trên $(a; b)$',
        formula: '\\forall x_1, x_2 \\in (a; b),\\; x_1 < x_2: \\quad f(x_1) < f(x_2) \\text{ (ĐB)}; \\quad f(x_1) > f(x_2) \\text{ (NB)}',
        note: 'Tương đương xét dấu tỉ số biến thiên $T = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$: $T > 0$ (ĐB), $T < 0$ (NB).',
      },
      {
        name: 'Điều kiện điểm thuộc đồ thị',
        formula: 'M(x_0; y_0) \\in (C): y = f(x) \\Leftrightarrow \\begin{cases} x_0 \\in D \\\\ y_0 = f(x_0) \\end{cases}',
        note: 'Với hàm số cho bởi nhiều công thức, chọn đúng nhánh tương ứng với miền chứa $x_0$.',
      },
    ],
    theorySections: [
      {
        title: '1. Khái niệm hàm số, tập xác định, tập giá trị và đồ thị',
        content:
          'Nếu với mỗi giá trị $x$ thuộc tập hợp số thực $D$ có một và chỉ một giá trị tương ứng $y$ thuộc $\\mathbb{R}$ thì ta có một hàm số. Tập $D$ gọi là tập xác định, tập tất cả các giá trị $y = f(x)$ tương ứng gọi là tập giá trị của hàm số.',
        bulletPoints: [
          'Hàm số có thể được cho bằng bảng, bằng biểu đồ hoặc bằng công thức $y = f(x)$ (có thể cho bởi nhiều công thức trên các miền khác nhau).',
          'Đồ thị hàm số $y = f(x)$ xác định trên $D$ là tập hợp tất cả các điểm $M(x; f(x))$ trên mặt phẳng tọa độ $Oxy$ với mọi $x \\in D$.',
          'Một đường thẳng bất kì song song (hoặc trùng) với trục $Oy$ cắt đồ thị của một hàm số tại tối đa $1$ điểm.',
        ],
      },
      {
        title: '2. Sự đồng biến, nghịch biến của hàm số',
        content:
          'Hàm số $y = f(x)$ gọi là đồng biến trên khoảng $(a; b)$ nếu $\\forall x_1, x_2 \\in (a; b),\\; x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)$; gọi là nghịch biến trên $(a; b)$ nếu $\\forall x_1, x_2 \\in (a; b),\\; x_1 < x_2 \\Rightarrow f(x_1) > f(x_2)$.',
        bulletPoints: [
          'Hàm bậc nhất $y = ax + b$: đồng biến trên $\\mathbb{R}$ khi $a > 0$, nghịch biến trên $\\mathbb{R}$ khi $a < 0$.',
          'Hàm $y = ax^2$ ($a > 0$) nghịch biến trên $(-\\infty; 0)$ và đồng biến trên $(0; +\\infty)$; với $a < 0$ thì đồng biến trên $(-\\infty; 0)$ và nghịch biến trên $(0; +\\infty)$.',
        ],
        sampleExample: {
          problem: 'Tìm tập xác định của hàm số $y = \\sqrt{x + 2} + \\dfrac{1}{x - 1}$.',
          solution:
            'Điều kiện xác định: $\\begin{cases} x + 2 \\ge 0 \\\\ x - 1 \\ne 0 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge -2 \\\\ x \\ne 1 \\end{cases}$.\nVậy tập xác định là $D = [-2; +\\infty) \\setminus \\{1\\}$.',
        },
      },
    ],
    exerciseTypes: [
      {
        id: 'c6-b15-dang-1',
        title: 'Dạng 1. Nhận diện hàm số, đọc tập xác định và tập giá trị từ bảng hoặc đồ thị',
        method: [
          'Kiểm tra tính duy nhất: $y$ là hàm số của $x$ khi và chỉ khi mỗi giá trị của $x$ ứng với duy nhất một giá trị của $y$.',
          'Từ đồ thị: chiếu đồ thị lên trục $Ox$ để tìm tập xác định $D$, chiếu đồ thị lên trục $Oy$ để tìm tập giá trị $T$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Trong hai hệ thức $y = x^2 - 1$ và $y^2 = x$, hệ thức nào xác định $y$ là một hàm số của $x$?',
            solution:
              '• Với $y = x^2 - 1$: mỗi số thực $x$ cho duy nhất một giá trị $y = x^2 - 1$, nên đây là một hàm số.\n• Với $y^2 = x$: chọn $x = 4$, ta tìm được hai giá trị $y = 2$ và $y = -2$, nên $y$ không phải là hàm số của $x$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm tập xác định và tập giá trị của hàm số $y = -2x^2 + 3$.',
            solution:
              'Biểu thức $-2x^2 + 3$ xác định với mọi $x \\in \\mathbb{R}$ nên tập xác định $D = \\mathbb{R}$.\nVì $x^2 \\ge 0 \\Rightarrow -2x^2 + 3 \\le 3$ với mọi $x \\in \\mathbb{R}$, và với mọi $y_0 \\le 3$ luôn tồn tại $x = \\sqrt{\\frac{3 - y_0}{2}}$ để $y = y_0$.\nVậy tập giá trị là $T = (-\\infty; 3]$.',
          },
        ],
      },
      {
        id: 'c6-b15-dang-2',
        title: 'Dạng 2. Tính giá trị hàm số tại một điểm và xét điểm thuộc đồ thị',
        method: [
          'Kiểm tra $x_0$ thuộc miền nhánh nào trong hàm số cho bởi nhiều công thức rồi thay vào nhánh tương ứng.',
          'Điểm $M(x_0; y_0)$ thuộc đồ thị hàm số $y = f(x)$ khi $x_0 \\in D$ và $f(x_0) = y_0$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Cho hàm số $f(x) = \\begin{cases} 2x + 1 & \\text{khi } x \\ge 1 \\\\ x^2 - 2 & \\text{khi } x < 1 \\end{cases}$. Tính $f(3)$, $f(1)$ và $f(-2)$.',
            solution:
              '• Vì $3 \\ge 1$ nên $f(3) = 2(3) + 1 = 7$.\n• Vì $1 \\ge 1$ nên $f(1) = 2(1) + 1 = 3$.\n• Vì $-2 < 1$ nên $f(-2) = (-2)^2 - 2 = 2$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm tham số $m$ để điểm $A(2; 5)$ thuộc đồ thị hàm số $y = (m - 1)x + 3$.',
            solution:
              'Điểm $A(2; 5)$ thuộc đồ thị hàm số khi và chỉ khi:\n$$5 = (m - 1) \\cdot 2 + 3 \\Leftrightarrow 2(m - 1) = 2 \\Leftrightarrow m - 1 = 1 \\Leftrightarrow m = 2.$$',
          },
        ],
      },
      {
        id: 'c6-b15-dang-3',
        title: 'Dạng 3. Tìm tập xác định của hàm số (và bài toán chứa tham số $m$)',
        method: [
          'Đặt hệ điều kiện: mẫu thức khác $0$, biểu thức trong căn bậc hai $\\ge 0$, biểu thức trong căn ở mẫu $> 0$.',
          'Bài toán tham số $m$: để hàm số xác định trên tập $K$, tập $K$ phải là tập con của tập xác định $D$ ($K \\subset D$).',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm tập xác định của hàm số $y = \\dfrac{\\sqrt{x + 3}}{x^2 - 4}$.',
            solution:
              'Điều kiện xác định:\n$$\\begin{cases} x + 3 \\ge 0 \\\\ x^2 - 4 \\ne 0 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge -3 \\\\ x \\ne \\pm 2 \\end{cases}.$$\nVậy $D = [-3; +\\infty) \\setminus \\{-2; 2\\}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y = \\sqrt{x - m} + \\sqrt{2m - x + 1}$ xác định trên đoạn $[0; 1]$.',
            solution:
              'Điều kiện xác định: $\\begin{cases} x \\ge m \\\\ x \\le 2m + 1 \\end{cases} \\Rightarrow D = [m;\\; 2m + 1]$ (khi $m \\le 2m + 1 \\Leftrightarrow m \\ge -1$).\nĐể hàm số xác định trên $[0; 1]$ thì $[0; 1] \\subset [m;\\; 2m + 1]$:\n$$\\begin{cases} m \\le 0 \\\\ 2m + 1 \\ge 1 \\end{cases} \\Leftrightarrow \\begin{cases} m \\le 0 \\\\ m \\ge 0 \\end{cases} \\Leftrightarrow m = 0.$$',
          },
        ],
      },
      {
        id: 'c6-b15-dang-4',
        title: 'Dạng 4. Xét tính đồng biến, nghịch biến của hàm số',
        method: [
          'Cách đại số: Lấy $x_1, x_2 \\in (a; b)$ với $x_1 \\ne x_2$, lập tỉ số $T = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$. Nếu $T > 0$ hàm số đồng biến; nếu $T < 0$ hàm số nghịch biến.',
          'Cách đồ thị: Quan sát hướng đi lên/đi xuống của đồ thị từ trái sang phải trên từng khoảng của trục $Ox$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Xét tính đồng biến, nghịch biến của hàm số $y = \\dfrac{2}{x - 3}$ trên khoảng $(3; +\\infty)$.',
            solution:
              'Với mọi $x_1, x_2 \\in (3; +\\infty)$, $x_1 \\ne x_2$, ta có:\n$$T = \\frac{f(x_2) - f(x_1)}{x_2 - x_1} = \\frac{\\frac{2}{x_2 - 3} - \\frac{2}{x_1 - 3}}{x_2 - x_1} = \\frac{-2}{(x_2 - 3)(x_1 - 3)}.$$\nVì $x_1 > 3$ và $x_2 > 3$ nên $(x_2 - 3)(x_1 - 3) > 0 \\Rightarrow T < 0$.\nVậy hàm số nghịch biến trên $(3; +\\infty)$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm tất cả giá trị của tham số $m$ để hàm số $y = (m^2 - 4)x + 5$ đồng biến trên $\\mathbb{R}$.',
            solution:
              'Hàm số bậc nhất $y = ax + b$ đồng biến trên $\\mathbb{R}$ khi và chỉ khi hệ số góc $a > 0$:\n$$m^2 - 4 > 0 \\Leftrightarrow m < -2 \\text{ hoặc } m > 2.$$',
          },
        ],
      },
      {
        id: 'c6-b15-dang-5',
        title: 'Dạng 5. Mô hình hóa thực tiễn bằng hàm số cho bởi nhiều công thức',
        method: [
          'Xác định biến độc lập $x$ (số kWh điện, số km taxi, số ngày thuê xe...) và điều kiện miền giá trị của $x$.',
          'Viết biểu thức hàm số trên từng bậc giá (lưu ý cộng dồn chi phí của các bậc trước đó).',
          'Thay giá trị cụ thể vào đúng nhánh để tính chi phí hoặc giải phương trình tìm $x$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Một hãng taxi tính giá mở cửa cho $1\\text{ km}$ đầu tiên là $15\\,000$ đồng, từ km thứ $2$ trở đi tính $12\\,000$ đồng/km. Viết công thức tính số tiền $T(x)$ (nghìn đồng) theo quãng đường $x > 0$ (km) và tính $T(8)$.',
            solution:
              '• Với $0 < x \\le 1$: $T(x) = 15$.\n• Với $x > 1$: $T(x) = 15 + 12(x - 1) = 12x + 3$.\nVậy $T(x) = \\begin{cases} 15 & \\text{khi } 0 < x \\le 1 \\\\ 12x + 3 & \\text{khi } x > 1 \\end{cases}$.\nKhi $x = 8 > 1$: $T(8) = 12(8) + 3 = 99$ (nghìn đồng).',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Giá nước sinh hoạt bậc 1 ($0 < x \\le 10\\text{ m}^3$) là $6\\,000$ đồng/$\\text{m}^3$, bậc 2 ($10 < x \\le 20\\text{ m}^3$) là $7\\,500$ đồng/$\\text{m}^3$. Hộ gia đình trả $105\\,000$ đồng thì đã dùng bao nhiêu $\\text{m}^3$ nước?',
            solution:
              'Số tiền tối đa ở bậc 1 là $10 \\times 6\\,000 = 60\\,000$ đồng $< 105\\,000$ đồng nên hộ gia đình dùng ở bậc 2 ($10 < x \\le 20$).\nTa có: $60\\,000 + 7\\,500(x - 10) = 105\\,000 \\Leftrightarrow 7\\,500(x - 10) = 45\\,000 \\Leftrightarrow x - 10 = 6 \\Leftrightarrow x = 16\\text{ (m}^3)$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 6.1 SGK',
        question:
          'Trong các hệ thức sau, hệ thức nào xác định $y$ là một hàm số của $x$? Giải thích.\na) $x + y = 1$;\nb) $y = x^2$;\nc) $y^2 = x$;\nd) $x^2 - y^2 = 0$.',
        hint: 'Kiểm tra xem với mỗi giá trị $x$ có tồn tại duy nhất một giá trị $y$ hay không.',
        solution:
          'a) $x + y = 1 \\Leftrightarrow y = 1 - x$. Với mỗi giá trị $x \\in \\mathbb{R}$ có duy nhất một giá trị $y = 1 - x$, nên $y$ LÀ hàm số của $x$.\n\nb) $y = x^2$. Với mỗi giá trị $x \\in \\mathbb{R}$ có duy nhất một giá trị $y = x^2$, nên $y$ LÀ hàm số của $x$.\n\nc) $y^2 = x$. Với $x = 4$, ta có $y^2 = 4 \\Leftrightarrow y = 2$ hoặc $y = -2$ (có hai giá trị $y$ tương ứng với một giá trị $x$). Do đó $y$ KHÔNG phải là hàm số của $x$.\n\nd) $x^2 - y^2 = 0 \\Leftrightarrow y^2 = x^2$. Với $x = 2$, ta có $y = 2$ hoặc $y = -2$. Do đó $y$ KHÔNG phải là hàm số của $x$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 6.2 SGK',
        question:
          'Hãy cho một ví dụ về hàm số được cho bằng bảng, sau đó chỉ ra tập xác định và tập giá trị của hàm số đó.',
        hint: 'Lập bảng gồm hàng giá trị $x$ (phân biệt) và hàng giá trị $y$ tương ứng sao cho mỗi $x$ chỉ có một $y$.',
        solution:
          'Xét hàm số $y = f(x)$ cho bởi bảng sau:\n• $x \\in \\{1;\\; 2;\\; 3;\\; 4;\\; 5\\}$ ứng với các giá trị tương ứng $y$: $f(1) = -1$, $f(2) = -2$, $f(3) = -3$, $f(4) = -4$, $f(5) = -5$.\n- Tập xác định của hàm số: $D = \\{1;\\; 2;\\; 3;\\; 4;\\; 5\\}$.\n- Tập giá trị của hàm số: $T = \\{-1;\\; -2;\\; -3;\\; -4;\\; -5\\}$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 6.3 SGK',
        question:
          'Tìm tập xác định của các hàm số sau:\na) $y = 2x^3 + 3x + 1$;\nb) $y = \\dfrac{x - 1}{x^2 - 3x + 2}$;\nc) $y = \\sqrt{x + 1} + \\sqrt{1 - x}$.',
        hint: 'Đa thức xác định trên $\\mathbb{R}$; phân thức cần mẫu khác $0$; căn bậc hai cần biểu thức dưới dấu căn không âm.',
        solution:
          'a) Hàm số đa thức $y = 2x^3 + 3x + 1$ có nghĩa với mọi $x \\in \\mathbb{R}$. Tập xác định $D = \\mathbb{R}$.\n\nb) Điều kiện xác định: $x^2 - 3x + 2 \\ne 0 \\Leftrightarrow (x - 1)(x - 2) \\ne 0 \\Leftrightarrow x \\ne 1$ và $x \\ne 2$.\nTập xác định: $D = \\mathbb{R} \\setminus \\{1;\\; 2\\}$.\n\nc) Điều kiện xác định:\n$$\\begin{cases} x + 1 \\ge 0 \\\\ 1 - x \\ge 0 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge -1 \\\\ x \\le 1 \\end{cases} \\Leftrightarrow -1 \\le x \\le 1.$$\nTập xác định: $D = [-1;\\; 1]$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 6.4 SGK',
        question:
          'Tìm tập xác định và tập giá trị của mỗi hàm số sau:\na) $y = -2x + 3$;\nb) $y = -\\dfrac{1}{2}x^2$.',
        hint: 'Xét miền biến thiên của $y$ khi $x$ chạy trên toàn bộ tập xác định $D$.',
        solution:
          'a) Hàm số $y = -2x + 3$:\n- Tập xác định: $D = \\mathbb{R}$.\n- Với mọi $y_0 \\in \\mathbb{R}$, luôn tồn tại $x_0 = \\dfrac{3 - y_0}{2} \\in \\mathbb{R}$ sao cho $y(x_0) = y_0$. Do đó tập giá trị là $T = \\mathbb{R}$.\n\nb) Hàm số $y = -\\dfrac{1}{2}x^2$:\n- Tập xác định: $D = \\mathbb{R}$.\n- Vì $x^2 \\ge 0$ với mọi $x \\in \\mathbb{R}$ nên $y = -\\dfrac{1}{2}x^2 \\le 0$. Với mọi $y_0 \\le 0$, chọn $x_0 = \\sqrt{-2y_0}$ ta được $y(x_0) = y_0$. Do đó tập giá trị là $T = (-\\infty;\\; 0]$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 6.5 SGK',
        question:
          'Vẽ đồ thị và chỉ ra các khoảng đồng biến, khoảng nghịch biến của mỗi hàm số sau:\na) $y = -2x + 1$;\nb) $y = -\\dfrac{1}{2}x^2$.',
        hint: 'a) Đường thẳng đi qua hai điểm $(0; 1)$ và $\\left(\\frac{1}{2}; 0\\right)$. b) Parabol đỉnh $O(0; 0)$, bề lõm quay xuống dưới.',
        solution:
          'a) Hàm số $y = -2x + 1$:\n- Đồ thị là đường thẳng đi qua hai điểm $A(0; 1)$ và $B\\left(\\dfrac{1}{2};\\; 0\\right)$.\n- Đồ thị đi xuống từ trái sang phải trên toàn trục số (hệ số góc $a = -2 < 0$), nên hàm số nghịch biến trên $\\mathbb{R}$.\n\nb) Hàm số $y = -\\dfrac{1}{2}x^2$:\n- Đồ thị là parabol có đỉnh $O(0; 0)$, trục đối xứng $Oy$, bề lõm quay xuống dưới, đi qua các điểm $(-2; -2)$, $(-1; -0{,}5)$, $(1; -0{,}5)$, $(2; -2)$.\n- Hàm số đồng biến trên khoảng $(-\\infty;\\; 0)$ và nghịch biến trên khoảng $(0;\\; +\\infty)$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 6.6 SGK',
        question:
          'Giá thuê xe ô tô tự lái là $1{,}2$ triệu đồng một ngày cho hai ngày đầu tiên và $900$ nghìn đồng cho mỗi ngày tiếp theo. Tổng số tiền $T$ (triệu đồng) phải trả là một hàm số của số ngày $x$ mà khách thuê xe.\na) Viết công thức của hàm số $T = T(x)$.\nb) Tính $T(2)$, $T(3)$ và $T(5)$.',
        hint: 'Đổi $900$ nghìn đồng $= 0{,}9$ triệu đồng và tách hai trường hợp $0 < x \\le 2$ và $x > 2$.',
        solution:
          'a) Đổi $900$ nghìn đồng $= 0{,}9$ triệu đồng.\n- Nếu khách thuê từ $1$ đến $2$ ngày ($0 < x \\le 2$): $T(x) = 1{,}2x$ (triệu đồng).\n- Nếu khách thuê nhiều hơn $2$ ngày ($x > 2$): $2$ ngày đầu hết $2 \\cdot 1{,}2 = 2{,}4$ triệu đồng, $(x - 2)$ ngày sau hết $0{,}9(x - 2)$ triệu đồng.\nSuy ra $T(x) = 2{,}4 + 0{,}9(x - 2) = 0{,}9x + 0{,}6$ (triệu đồng).\nVậy:\n$$T(x) = \\begin{cases} 1{,}2x & \\text{khi } 0 < x \\le 2 \\\\ 0{,}9x + 0{,}6 & \\text{khi } x > 2. \\end{cases}$$\n\nb) Tính các giá trị:\n- $T(2) = 1{,}2 \\cdot 2 = 2{,}4$ (triệu đồng).\n- $T(3) = 0{,}9 \\cdot 3 + 0{,}6 = 3{,}3$ (triệu đồng).\n- $T(5) = 0{,}9 \\cdot 5 + 0{,}6 = 5{,}1$ (triệu đồng).',
        difficulty: 'VD',
      },
    ],
  },
  {
    id: 'bai-16',
    number: 16,
    title: 'Hàm số bậc hai',
    summary:
      'Hàm số bậc hai $y = ax^2 + bx + c$ ($a \\ne 0$) có đồ thị là parabol đỉnh $I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)$, trục đối xứng $x = -\\frac{b}{2a}$. Nắm vững bảng biến thiên, nhận diện dấu hệ số từ đồ thị, tương giao parabol – đường thẳng và tối ưu thực tiễn.',
    diagramType: 'parabola',
    proTips: [
      'Tính nhanh tung độ đỉnh bằng cách thay trực tiếp $x_I = -\\dfrac{b}{2a}$ vào biểu thức $y_I = f(x_I)$, ít sai sót hơn dùng $-\\dfrac{\\Delta}{4a}$.',
      'Khi biết đỉnh $I(x_0; y_0)$, viết ngay dạng chính tắc $y = a(x - x_0)^2 + y_0$: chỉ còn $1$ ẩn $a$, giải cực nhanh khi có thêm $1$ điểm đi qua.',
      'Nhận diện dấu $(a, b, c)$ từ đồ thị: bề lõm quyết định dấu $a$; giao điểm trục tung $(0; c)$ quyết định dấu $c$; vị trí trục đối xứng $x_I = -\\dfrac{b}{2a}$ so với $0$ quyết định dấu $b$ (trái $Oy$ thì $a, b$ cùng dấu; phải $Oy$ thì $a, b$ trái dấu).',
    ],
    commonMistakes: [
      'Quên dấu trừ ở công thức hoành độ đỉnh $x_I = -\\dfrac{b}{2a}$.',
      'Nhầm chiều biến thiên khi $a < 0$: hàm số ĐỒNG BIẾN trên $(-\\infty; x_I)$ và NGHỊCH BIẾN trên $(x_I; +\\infty)$.',
      'Quên kiểm tra điều kiện $x_I \\in [\\alpha; \\beta]$ khi tìm GTLN/GTNN của hàm số bậc hai trên một đoạn $[\\alpha; \\beta]$.',
    ],
    keyFormulas: [
      {
        name: 'Tọa độ đỉnh và trục đối xứng',
        formula: 'I\\left(-\\frac{b}{2a};\\; -\\frac{\\Delta}{4a}\\right), \\quad \\text{trục đối xứng } x = -\\frac{b}{2a}',
        note: 'Với $\\Delta = b^2 - 4ac$. Điểm cực tiểu khi $a > 0$, điểm cực đại khi $a < 0$.',
      },
      {
        name: 'Dạng đỉnh của hàm số bậc hai',
        formula: 'y = a(x - x_I)^2 + y_I \\quad (a \\ne 0)',
        note: 'Rất hiệu quả khi tìm parabol biết đỉnh $I(x_I; y_I)$ hoặc mô hình hóa cổng vòm, quỹ đạo.',
      },
      {
        name: 'Vị trí tương đối parabol và trục hoành',
        formula: '\\Delta > 0 \\text{ (cắt tại 2 điểm)}; \\quad \\Delta = 0 \\text{ (tiếp xúc)}; \\quad \\Delta < 0 \\text{ (không cắt)}',
        note: 'Hoành độ giao điểm với đường thẳng $y = mx + n$ là nghiệm của $ax^2 + (b - m)x + (c - n) = 0$.',
      },
    ],
    theorySections: [
      {
        title: '1. Khái niệm, đồ thị và bảng biến thiên',
        content:
          'Hàm số bậc hai được cho bởi công thức $y = ax^2 + bx + c$ ($a \\ne 0$). Tập xác định $D = \\mathbb{R}$. Đồ thị là một parabol có đỉnh $I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)$ và trục đối xứng $x = -\\frac{b}{2a}$.',
        bulletPoints: [
          'Khi $a > 0$: bề lõm quay lên; nghịch biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$, đồng biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$; tập giá trị $\\left[-\\frac{\\Delta}{4a}; +\\infty\\right)$.',
          'Khi $a < 0$: bề lõm quay xuống; đồng biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$, nghịch biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$; tập giá trị $\\left(-\\infty; -\\frac{\\Delta}{4a}\\right]$.',
        ],
      },
      {
        title: '2. Quy trình vẽ parabol và ứng dụng thực tiễn',
        content:
          'Quy trình 4 bước vẽ parabol $y = ax^2 + bx + c$: (1) Tìm tọa độ đỉnh $I$; (2) Vẽ trục đối xứng $x = -\\frac{b}{2a}$; (3) Xác định giao điểm trục tung $(0; c)$, giao điểm trục hoành (nếu có) và lấy các điểm đối xứng qua trục đối xứng; (4) Nối trơn các điểm thành đường cong parabol.',
        bulletPoints: [
          'Ứng dụng rộng rãi để mô hình hóa cổng parabol, cầu dây văng, quỹ đạo ném xiên, tối ưu diện tích đất và bài toán tối đa hóa lợi nhuận kinh doanh.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c6-b16-dang-1',
        title: 'Dạng 1. Khảo sát sự biến thiên, tập giá trị và GTLN – GTNN của hàm số bậc hai',
        method: [
          'Tìm hoành độ đỉnh $x_I = -\\dfrac{b}{2a}$ và tung độ đỉnh $y_I = f(x_I)$.',
          'Dựa vào dấu hệ số $a$ suy ra khoảng đồng biến, nghịch biến và tập giá trị.',
          'Trên đoạn $[\\alpha; \\beta]$: so sánh $f(\\alpha)$, $f(\\beta)$ và $f(x_I)$ (nếu $x_I \\in [\\alpha; \\beta]$) để kết luận GTLN, GTNN.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = x^2 - 4x + 5$ trên đoạn $[0; 3]$.',
            solution:
              'Parabol có $a = 1 > 0$ và hoành độ đỉnh $x_I = 2 \\in [0; 3]$.\nTa tính: $y(0) = 5$, $y(2) = 1$, $y(3) = 2$.\nVậy $\\min_{[0;3]} y = 1$ (tại $x = 2$) và $\\max_{[0;3]} y = 5$ (tại $x = 0$).',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm tham số $m$ để hàm số $y = -x^2 + 2mx - 3$ nghịch biến trên khoảng $(2; +\\infty)$.',
            solution:
              'Vì $a = -1 < 0$ nên hàm số nghịch biến trên $(x_I; +\\infty) = (m; +\\infty)$.\nĐể hàm số nghịch biến trên $(2; +\\infty)$ thì $(2; +\\infty) \\subset (m; +\\infty) \\Leftrightarrow m \\le 2$.',
          },
        ],
      },
      {
        id: 'c6-b16-dang-2',
        title: 'Dạng 2. Xác định phương trình parabol $(P): y = ax^2 + bx + c$',
        method: [
          'Chuyển mỗi giả thiết hình học thành một phương trình theo $a, b, c$: qua $A(x_0; y_0) \\Rightarrow ax_0^2 + bx_0 + c = y_0$; trục đối xứng $x = x_0 \\Rightarrow -\\frac{b}{2a} = x_0$; đỉnh $I(x_0; y_0) \\Rightarrow y = a(x - x_0)^2 + y_0$.',
          'Giải hệ phương trình tìm $a, b, c$ (nhớ kiểm tra điều kiện $a \\ne 0$).',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Xác định parabol $(P): y = ax^2 + bx + 2$ đi qua điểm $A(1; 0)$ và có trục đối xứng $x = \\dfrac{3}{2}$.',
            solution:
              'Ta có hệ: $\\begin{cases} a + b + 2 = 0 \\\\ -\\frac{b}{2a} = \\frac{3}{2} \\end{cases} \\Leftrightarrow \\begin{cases} a + b = -2 \\\\ 3a + b = 0 \\end{cases} \\Leftrightarrow \\begin{cases} a = 1 \\\\ b = -3. \\end{cases}$\nVậy $(P): y = x^2 - 3x + 2$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Xác định parabol $(P)$ biết đỉnh $I(2; -3)$ và $(P)$ cắt trục tung tại điểm có tung độ bằng $5$.',
            solution:
              'Vì đỉnh là $I(2; -3)$ nên $(P)$ có dạng $y = a(x - 2)^2 - 3$ ($a \\ne 0$).\n$(P)$ đi qua $(0; 5) \\Rightarrow a(0 - 2)^2 - 3 = 5 \\Leftrightarrow 4a = 8 \\Leftrightarrow a = 2$.\nVậy $(P): y = 2(x - 2)^2 - 3 = 2x^2 - 8x + 5$.',
          },
        ],
      },
      {
        id: 'c6-b16-dang-3',
        title: 'Dạng 3. Nhận diện đồ thị parabol, dấu của $a, b, c$ và phép biến đổi đồ thị',
        method: [
          'Đọc bề lõm ($a$), giao trục tung ($c$), vị trí đỉnh $x_I = -\\frac{b}{2a}$ (suy ra $b$) và số giao điểm trục hoành (suy ra dấu $\\Delta$).',
          'Đồ thị $y = |f(x)|$: giữ nguyên phần đồ thị phía trên $Ox$, lấy đối xứng phần phía dưới $Ox$ qua trục $Ox$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Parabol $y = ax^2 + bx + c$ có bề lõm quay lên, cắt trục tung tại điểm có tung độ âm và có đỉnh nằm bên phải trục tung. Xác định dấu của $a, b, c$.',
            solution:
              '• Bề lõm quay lên $\\Rightarrow a > 0$.\n• Cắt $Oy$ tại tung độ âm $\\Rightarrow c < 0$.\n• Đỉnh bên phải $Oy \\Rightarrow x_I = -\\dfrac{b}{2a} > 0$, mà $a > 0 \\Rightarrow b < 0$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Dựa vào parabol $(P): y = x^2 - 2x - 3$, tìm tất cả giá trị $m$ để phương trình $|x^2 - 2x - 3| = m$ có đúng $4$ nghiệm phân biệt.',
            solution:
              'Parabol $(P)$ có đỉnh $I(1; -4)$ và cắt $Ox$ tại $x = -1, x = 3$.\nKhi lấy đối xứng phần dưới $Ox$ lên trên để được đồ thị $y = |x^2 - 2x - 3|$, đỉnh mới là $I\'(1; 4)$.\nĐường thẳng $y = m$ cắt đồ thị tại $4$ điểm phân biệt khi và chỉ khi $0 < m < 4$.',
          },
        ],
      },
      {
        id: 'c6-b16-dang-4',
        title: 'Dạng 4. Sự tương giao giữa parabol và đường thẳng',
        method: [
          'Lập phương trình hoành độ giao điểm $ax^2 + bx + c = mx + n \\Leftrightarrow ax^2 + (b - m)x + (c - n) = 0$ (*).',
          'Số giao điểm của $(P)$ và đường thẳng bằng số nghiệm của (*); kết hợp định lí Viète cho các điều kiện về tổng, tích, độ dài đoạn thẳng.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm giao điểm của parabol $(P): y = x^2 - 2x - 3$ và đường thẳng $d: y = x + 1$.',
            solution:
              'Phương trình hoành độ giao điểm:\n$$x^2 - 2x - 3 = x + 1 \\Leftrightarrow x^2 - 3x - 4 = 0 \\Leftrightarrow x = -1 \\text{ hoặc } x = 4.$$\nThay vào $d$: với $x = -1 \\Rightarrow y = 0$; với $x = 4 \\Rightarrow y = 5$.\nVậy hai giao điểm là $A(-1; 0)$ và $B(4; 5)$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm tham số $m$ để đường thẳng $d: y = 2x + m$ tiếp xúc với parabol $(P): y = x^2 - 4x + 5$.',
            solution:
              'Phương trình hoành độ giao điểm: $x^2 - 4x + 5 = 2x + m \\Leftrightarrow x^2 - 6x + 5 - m = 0$.\nĐiều kiện tiếp xúc là $\\Delta\' = 0 \\Leftrightarrow (-3)^2 - (5 - m) = 0 \\Leftrightarrow 4 + m = 0 \\Leftrightarrow m = -4$.',
          },
        ],
      },
      {
        id: 'c6-b16-dang-5',
        title: 'Dạng 5. Ứng dụng hàm số bậc hai vào bài toán thực tiễn và tối ưu',
        method: [
          'Chọn hệ trục tọa độ $Oxy$ thuận tiện (thường chọn gốc tại đỉnh parabol hoặc tại chân vòm/vị trí xuất phát) để lập phương trình $y = ax^2 + bx + c$.',
          'Với bài toán tối ưu doanh thu/lợi nhuận/diện tích: lập hàm mục tiêu bậc hai $f(x) = ax^2 + bx + c$ ($a < 0$) và tìm cực đại tại đỉnh $x = -\\dfrac{b}{2a}$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Một cửa hàng bán áo với giá vốn $100$ nghìn đồng/chiếc. Nếu bán giá $150$ nghìn đồng thì bán được $200$ chiếc/tháng; cứ giảm giá $5$ nghìn đồng thì bán thêm được $40$ chiếc. Hỏi cần bán giá bao nhiêu để lợi nhuận lớn nhất?',
            solution:
              'Gọi số lần giảm $5$ nghìn đồng là $x$ (giá bán là $150 - 5x$, lãi mỗi chiếc là $50 - 5x$, số lượng bán là $200 + 40x$).\nLợi nhuận (nghìn đồng): $L(x) = (50 - 5x)(200 + 40x) = -200x^2 + 1000x + 10000$.\nĐỉnh parabol đạt tại $x = -\\dfrac{1000}{2(-200)} = 2{,}5$.\nKhi đó giá bán tối ưu là $150 - 5(2{,}5) = 137{,}5$ nghìn đồng/chiếc (lợi nhuận cực đại $11{,}25$ triệu đồng).',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Một cầu vòm parabol có chiều rộng chân vòm là $20\\text{ m}$ và chiều cao lớn nhất ở chính giữa là $5\\text{ m}$. Tính chiều cao của vòm tại vị trí cách tâm cầu $4\\text{ m}$.',
            solution:
              'Chọn trục $Oy$ là trục đối xứng đi qua đỉnh $I(0; 5)$, mặt nước là $Ox$. Khi đó hai chân cầu là $(-10; 0)$ và $(10; 0)$.\nParabol có dạng $y = ax^2 + 5$. Thay $(10; 0)$: $100a + 5 = 0 \\Rightarrow a = -\\dfrac{1}{20}$.\nTại $x = 4$: $y(4) = -\\dfrac{1}{20}(4)^2 + 5 = -0{,}8 + 5 = 4{,}2\\text{ (m)}$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 6.7 SGK',
        question:
          'Xác định tọa độ đỉnh, trục đối xứng, khoảng đồng biến, khoảng nghịch biến và lập bảng biến thiên của các hàm số bậc hai sau:\na) $y = x^2 - 3x + 2$;\nb) $y = -2x^2 + 2x + 3$;\nc) $y = x^2 + 2x + 1$;\nd) $y = -x^2 + x - 1$.',
        hint: 'Tính $x_I = -\\dfrac{b}{2a}$, $y_I = f(x_I)$ và xét dấu hệ số $a$.',
        solution:
          'a) $y = x^2 - 3x + 2$ ($a = 1 > 0$):\n- Đỉnh $I\\left(\\dfrac{3}{2};\\; -\\dfrac{1}{4}\\right)$, trục đối xứng $x = \\dfrac{3}{2}$.\n- Nghịch biến trên $\\left(-\\infty;\\; \\dfrac{3}{2}\\right)$, đồng biến trên $\\left(\\dfrac{3}{2};\\; +\\infty\\right)$, tập giá trị $\\left[-\\dfrac{1}{4};\\; +\\infty\\right)$.\n\nb) $y = -2x^2 + 2x + 3$ ($a = -2 < 0$):\n- Đỉnh $I\\left(\\dfrac{1}{2};\\; \\dfrac{7}{2}\\right)$, trục đối xứng $x = \\dfrac{1}{2}$.\n- Đồng biến trên $\\left(-\\infty;\\; \\dfrac{1}{2}\\right)$, nghịch biến trên $\\left(\\dfrac{1}{2};\\; +\\infty\\right)$, tập giá trị $\\left(-\\infty;\\; \\dfrac{7}{2}\\right]$.\n\nc) $y = x^2 + 2x + 1 = (x + 1)^2$ ($a = 1 > 0$):\n- Đỉnh $I(-1;\\; 0)$, trục đối xứng $x = -1$.\n- Nghịch biến trên $(-\\infty;\\; -1)$, đồng biến trên $(-1;\\; +\\infty)$, tập giá trị $[0;\\; +\\infty)$.\n\nd) $y = -x^2 + x - 1$ ($a = -1 < 0$):\n- Đỉnh $I\\left(\\dfrac{1}{2};\\; -\\dfrac{3}{4}\\right)$, trục đối xứng $x = \\dfrac{1}{2}$.\n- Đồng biến trên $\\left(-\\infty;\\; \\dfrac{1}{2}\\right)$, nghịch biến trên $\\left(\\dfrac{1}{2};\\; +\\infty\\right)$, tập giá trị $\\left(-\\infty;\\; -\\dfrac{3}{4}\\right]$.',
        difficulty: 'NB',
        diagramType: 'parabola',
      },
      {
        number: 'Bài 6.8 SGK',
        question:
          'Vẽ đồ thị của các hàm số bậc hai ở Bài 6.7:\na) $y = x^2 - 3x + 2$;\nb) $y = -2x^2 + 2x + 3$;\nc) $y = x^2 + 2x + 1$;\nd) $y = -x^2 + x - 1$.',
        hint: 'Xác định đỉnh, trục đối xứng, giao điểm với các trục tọa độ và các điểm đối xứng để vẽ parabol.',
        solution:
          'a) $y = x^2 - 3x + 2$: bề lõm quay lên, đỉnh $I\\left(\\dfrac{3}{2}; -\\dfrac{1}{4}\\right)$, cắt $Oy$ tại $(0; 2)$ (điểm đối xứng $(3; 2)$), cắt $Ox$ tại $(1; 0)$ và $(2; 0)$.\n\nb) $y = -2x^2 + 2x + 3$: bề lõm quay xuống, đỉnh $I\\left(\\dfrac{1}{2}; \\dfrac{7}{2}\\right)$, cắt $Oy$ tại $(0; 3)$ (điểm đối xứng $(1; 3)$), đi qua $(-1; -1)$ và $(2; -1)$.\n\nc) $y = x^2 + 2x + 1$: bề lõm quay lên, đỉnh $I(-1; 0)$ (tiếp xúc $Ox$), cắt $Oy$ tại $(0; 1)$ (điểm đối xứng $(-2; 1)$), đi qua $(1; 4)$ và $(-3; 4)$.\n\nd) $y = -x^2 + x - 1$: bề lõm quay xuống, đỉnh $I\\left(\\dfrac{1}{2}; -\\dfrac{3}{4}\\right)$ (nằm hoàn toàn dưới $Ox$), cắt $Oy$ tại $(0; -1)$ (điểm đối xứng $(1; -1)$), đi qua $(-1; -3)$ và $(2; -3)$.',
        difficulty: 'TH',
        diagramType: 'parabola',
      },
      {
        number: 'Bài 6.9 SGK',
        question:
          'Xác định hàm số bậc hai $y = ax^2 + bx + 1$ ($a \\ne 0$) biết đồ thị của nó thỏa mãn một trong các điều kiện sau:\na) Đi qua hai điểm $A(1; 0)$ và $B(2; 4)$;\nb) Đi qua điểm $A(1; 0)$ và có trục đối xứng $x = 1$;\nc) Có đỉnh $I(1; 2)$;\nd) Đi qua điểm $A(-1; 6)$ và có tung độ đỉnh bằng $-0{,}25$.',
        hint: 'Thay tọa độ điểm đi qua và công thức trục đối xứng/đỉnh để lập hệ phương trình theo $a$ và $b$.',
        solution:
          'a) Đồ thị đi qua $A(1; 0)$ và $B(2; 4)$:\n$$\\begin{cases} a + b + 1 = 0 \\\\ 4a + 2b + 1 = 4 \\end{cases} \\Leftrightarrow \\begin{cases} a + b = -1 \\\\ 4a + 2b = 3 \\end{cases} \\Leftrightarrow \\begin{cases} a = \\dfrac{5}{2} \\\\ b = -\\dfrac{7}{2}. \\end{cases}$$\nVậy $y = \\dfrac{5}{2}x^2 - \\dfrac{7}{2}x + 1$.\n\nb) Qua $A(1; 0)$ và trục đối xứng $x = 1$:\n$$\\begin{cases} a + b + 1 = 0 \\\\ -\\dfrac{b}{2a} = 1 \\end{cases} \\Leftrightarrow \\begin{cases} a + b = -1 \\\\ b = -2a \\end{cases} \\Leftrightarrow \\begin{cases} a = 1 \\\\ b = -2. \\end{cases}$$\nVậy $y = x^2 - 2x + 1$.\n\nc) Có đỉnh $I(1; 2)$:\n$$\\begin{cases} -\\dfrac{b}{2a} = 1 \\\\ a + b + 1 = 2 \\end{cases} \\Leftrightarrow \\begin{cases} b = -2a \\\\ -a = 1 \\end{cases} \\Leftrightarrow \\begin{cases} a = -1 \\\\ b = 2. \\end{cases}$$\nVậy $y = -x^2 + 2x + 1$.\n\nd) Qua $A(-1; 6)$ và tung độ đỉnh $-0{,}25 = -\\dfrac{1}{4}$:\n- Qua $A(-1; 6) \\Rightarrow a - b + 1 = 6 \\Rightarrow b = a - 5$.\n- Tung độ đỉnh: $-\\dfrac{b^2 - 4a}{4a} = -\\dfrac{1}{4} \\Leftrightarrow b^2 - 4a = a \\Leftrightarrow b^2 = 5a$.\nThay $b = a - 5$: $(a - 5)^2 = 5a \\Leftrightarrow a^2 - 15a + 25 = 0 \\Leftrightarrow a = \\dfrac{15 \\pm 5\\sqrt{5}}{2}$ (cả hai đều dương, thỏa mãn).\nTương ứng $b = a - 5 = \\dfrac{5 \\pm 5\\sqrt{5}}{2}$.\nVậy có $2$ hàm số thỏa mãn: $y = \\dfrac{15 + 5\\sqrt{5}}{2}x^2 + \\dfrac{5 + 5\\sqrt{5}}{2}x + 1$ và $y = \\dfrac{15 - 5\\sqrt{5}}{2}x^2 + \\dfrac{5 - 5\\sqrt{5}}{2}x + 1$.',
        difficulty: 'VD',
        diagramType: 'parabola',
      },
      {
        number: 'Bài 6.10 SGK',
        question:
          'Xác định hàm số bậc hai $y = ax^2 + bx + c$ ($a \\ne 0$) biết đồ thị của nó đi qua điểm $A(8; 0)$ và có đỉnh $I(6; -12)$.',
        hint: 'Viết hàm số theo dạng đỉnh $y = a(x - 6)^2 - 12$ rồi thay tọa độ điểm $A(8; 0)$.',
        solution:
          'Vì đồ thị có đỉnh $I(6; -12)$ nên hàm số có dạng:\n$$y = a(x - 6)^2 - 12 \\quad (a \\ne 0).$$\nĐồ thị đi qua điểm $A(8; 0)$ nên:\n$$a(8 - 6)^2 - 12 = 0 \\Leftrightarrow 4a = 12 \\Leftrightarrow a = 3.$$\nKhai triển: $y = 3(x^2 - 12x + 36) - 12 = 3x^2 - 36x + 96$.\nVậy hàm số bậc hai cần tìm là $y = 3x^2 - 36x + 96$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 6.11 SGK',
        question:
          'Xác định dấu của hệ số $a$ và biệt thức $\\Delta$ của hàm số bậc hai $y = ax^2 + bx + c$ ($a \\ne 0$) trong mỗi trường hợp sau:\na) Đồ thị nằm hoàn toàn phía trên trục hoành;\nb) Đồ thị nằm hoàn toàn phía dưới trục hoành;\nc) Đồ thị cắt trục hoành tại hai điểm phân biệt và đỉnh nằm phía dưới trục hoành;\nd) Đồ thị tiếp xúc với trục hoành và nằm phía trên trục hoành.',
        hint: 'Số giao điểm với trục hoành quyết định dấu của $\\Delta$; hướng bề lõm quyết định dấu của $a$.',
        solution:
          'a) Đồ thị nằm hoàn toàn phía trên $Ox$: không cắt $Ox$ và bề lõm quay lên $\\Rightarrow a > 0$ và $\\Delta < 0$.\n\nb) Đồ thị nằm hoàn toàn phía dưới $Ox$: không cắt $Ox$ và bề lõm quay xuống $\\Rightarrow a < 0$ và $\\Delta < 0$.\n\nc) Đồ thị cắt $Ox$ tại $2$ điểm phân biệt ($\\Delta > 0$) và đỉnh nằm dưới $Ox$ nên bề lõm quay lên $\\Rightarrow a > 0$ và $\\Delta > 0$.\n\nd) Đồ thị tiếp xúc $Ox$ ($\\Delta = 0$) và nằm phía trên $Ox$ nên bề lõm quay lên $\\Rightarrow a > 0$ và $\\Delta = 0$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 6.12 SGK',
        question:
          'Cổng vào hình parabol của Trường Đại học Bách khoa Hà Nội có khoảng cách giữa hai chân cổng trên mặt đất là $8\\text{ m}$. Chọn hệ trục tọa độ $Oxy$ sao cho một chân cổng đặt tại gốc $O(0; 0)$, chân cổng kia tại $B(8; 0)$ và cổng đi qua điểm $M(0{,}5;\\; 2{,}93)$. Bạn An tính được chiều cao của cổng là $12\\text{ m}$. Kết quả của bạn An có chính xác không? Giải thích.',
        hint: 'Parabol đi qua $O(0; 0)$ và $B(8; 0)$ có dạng $y = ax(x - 8)$. Thay $M(0{,}5; 2{,}93)$ để tìm $a$, sau đó tính tung độ đỉnh tại $x = 4$.',
        solution:
          'Parabol đi qua $O(0; 0)$ và $B(8; 0)$ nên có dạng $y = ax(x - 8)$ ($a < 0$).\nVì parabol đi qua $M(0{,}5;\\; 2{,}93)$ nên:\n$$2{,}93 = a \\cdot 0{,}5 \\cdot (0{,}5 - 8) = -\\frac{15}{4}a \\Rightarrow a = -\\frac{2{,}93 \\cdot 4}{15} = -\\frac{293}{375}.$$\nPhương trình parabol là $y = -\\dfrac{293}{375}x^2 + \\dfrac{2344}{375}x$.\nĐỉnh parabol đạt tại $x_I = 4$ với chiều cao:\n$$y_I = -\\frac{293}{375} \\cdot 4 \\cdot (-4) = \\frac{4688}{375} \\approx 12{,}5\\text{ (m)}.$$\nVậy chiều cao của cổng xấp xỉ $12{,}5\\text{ m}$; kết quả $12\\text{ m}$ của bạn An chưa chính xác.',
        difficulty: 'VD',
        diagramType: 'parabola',
      },
      {
        number: 'Bài 6.13 SGK',
        question:
          'Bác Hùng dùng $40\\text{ m}$ lưới thép gai để rào thành một mảnh vườn hình chữ nhật.\na) Viết công thức tính diện tích $S(x)$ của mảnh vườn theo chiều rộng $x$ (m).\nb) Tìm kích thước mảnh vườn để diện tích lớn nhất và tính diện tích lớn nhất đó.',
        hint: 'Nửa chu vi là $20\\text{ m}$, suy ra chiều dài là $20 - x$.',
        solution:
          'a) Chu vi mảnh vườn là $40\\text{ m}$ nên nửa chu vi là $20\\text{ m}$.\nGọi chiều rộng là $x$ ($0 < x < 20$) thì chiều dài là $20 - x$.\nDiện tích mảnh vườn là:\n$$S(x) = x(20 - x) = -x^2 + 20x \\text{ (m}^2).$$\n\nb) Hàm số bậc hai $S(x) = -x^2 + 20x$ có $a = -1 < 0$, đạt giá trị lớn nhất tại đỉnh $x = -\\dfrac{20}{2(-1)} = 10$ (thỏa mãn $0 < x < 20$).\nKhi đó chiều dài là $20 - 10 = 10\\text{ m}$ và $S_{\\max} = S(10) = 100\\text{ m}^2$.\nVậy mảnh vườn có diện tích lớn nhất là $100\\text{ m}^2$ khi là hình vuông cạnh $10\\text{ m}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 6.14 SGK',
        question:
          'Một quả bóng được đá lên từ mặt đất, quỹ đạo bay theo phương trình $y = -\\dfrac{3}{1000}x^2 + x$, trong đó $x$ là khoảng cách theo phương ngang và $y$ là độ cao của bóng so với mặt đất (đơn vị mét).\na) Quả bóng đạt độ cao lớn nhất là bao nhiêu mét (làm tròn đến hàng phần mười)?\nb) Quả bóng rơi xuống mặt đất cách vị trí đá bao xa (làm tròn đến hàng phần mười)?',
        hint: 'a) Tính tung độ đỉnh. b) Giải phương trình $y = 0$ với $x > 0$.',
        solution:
          'a) Hàm số $y = -\\dfrac{3}{1000}x^2 + x$ có $a = -\\dfrac{3}{1000} < 0$, $b = 1$, $c = 0$.\nHoành độ đỉnh: $x_I = -\\dfrac{1}{2 \\cdot \\left(-\\frac{3}{1000}\\right)} = \\dfrac{500}{3}\\text{ (m)}$.\nĐộ cao lớn nhất của quả bóng:\n$$y_{\\max} = -\\frac{3}{1000}\\left(\\frac{500}{3}\\right)^2 + \\frac{500}{3} = \\frac{250}{3} \\approx 83{,}3\\text{ (m)}.$$\n\nb) Quả bóng chạm đất khi $y = 0$ ($x > 0$):\n$$-\\frac{3}{1000}x^2 + x = 0 \\Leftrightarrow x\\left(-\\frac{3}{1000}x + 1\\right) = 0 \\Rightarrow x = \\frac{1000}{3} \\approx 333{,}3\\text{ (m)}.$$\nVậy quả bóng rơi cách vị trí đá khoảng $333{,}3\\text{ m}$.',
        difficulty: 'VD',
        diagramType: 'ball_trajectory',
      },
    ],
  },
  {
    id: 'bai-17',
    number: 17,
    title: 'Dấu của tam thức bậc hai',
    summary:
      'Định lí về dấu của tam thức bậc hai $f(x) = ax^2 + bx + c$ ($a \\ne 0$): "Trong trái, ngoài cùng" khi $\\Delta > 0$; cùng dấu với $a$ với mọi $x \\ne -\\frac{b}{2a}$ khi $\\Delta = 0$; luôn cùng dấu với $a$ khi $\\Delta < 0$. Ứng dụng giải bất phương trình bậc hai, bài toán tham số và mô hình thực tiễn.',
    diagramType: 'sign_chart',
    proTips: [
      'Quy tắc nhớ nhanh: Khi $\\Delta > 0$ ($x_1 < x_2$), trong khoảng $(x_1; x_2)$ tam thức TRÁI dấu với hệ số $a$, ngoài khoảng hai nghiệm CÙNG dấu với $a$.',
      'Điều kiện tam thức không đổi dấu trên $\\mathbb{R}$: $f(x) > 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}$; nếu có dấu $\\ge$ thì $\\Delta \\le 0$.',
      'Khi hệ số $a$ chứa tham số $m$, LUÔN xét riêng trường hợp $a = 0$ trước khi áp dụng định lí dấu tam thức bậc hai.',
    ],
    commonMistakes: [
      'Quên xét trường hợp $a = 0$ khi hệ số của $x^2$ chứa tham số $m$ trong bài toán bất phương trình nghiệm đúng với mọi $x \\in \\mathbb{R}$.',
      'Nhầm ngoặc vuông / ngoặc tròn ở đầu mút nghiệm khi phân biệt dấu $>, <$ với $\\ge, \\le$.',
      'Nhân hoặc chia hai vế bất phương trình với biểu thức chứa ẩn chưa biết dấu (thay vì chuyển vế quy đồng và lập bảng xét dấu).',
    ],
    keyFormulas: [
      {
        name: 'Tam thức luôn dương / luôn không âm trên ℝ',
        formula: 'f(x) > 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}; \\quad f(x) \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta \\le 0 \\end{cases}',
        note: 'Tương tự cho $f(x) < 0$ ($a < 0, \\Delta < 0$) và $f(x) \\le 0$ ($a < 0, \\Delta \\le 0$).',
      },
      {
        name: 'Định lí về dấu tam thức bậc hai',
        formula: '\\Delta > 0 \\Rightarrow \\text{trong } (x_1; x_2) \\text{ trái dấu } a,\\; \\text{ngoài } (x_1; x_2) \\text{ cùng dấu } a',
        note: 'Với $x_1 < x_2$ là hai nghiệm phân biệt của $f(x) = 0$.',
      },
      {
        name: 'Tam thức vô nghiệm hoặc có nghiệm kép',
        formula: '\\Delta < 0 \\Rightarrow a\\cdot f(x) > 0,\\; \\forall x \\in \\mathbb{R}; \\quad \\Delta = 0 \\Rightarrow a\\cdot f(x) \\ge 0,\\; \\forall x \\in \\mathbb{R}',
        note: 'Khi $\\Delta = 0$, dấu bằng xảy ra duy nhất tại $x = -\\dfrac{b}{2a}$.',
      },
    ],
    theorySections: [
      {
        title: '1. Định lí về dấu của tam thức bậc hai',
        content:
          'Tam thức bậc hai đối với $x$ là biểu thức có dạng $f(x) = ax^2 + bx + c$ ($a \\ne 0$). Dấu của $f(x)$ trên $\\mathbb{R}$ phụ thuộc hoàn toàn vào dấu của hệ số $a$ và biệt thức $\\Delta = b^2 - 4ac$ (hoặc $\\Delta\' = b\'^2 - ac$).',
        bulletPoints: [
          'Nếu $\\Delta < 0$: $f(x)$ luôn cùng dấu với hệ số $a$ với mọi $x \\in \\mathbb{R}$.',
          'Nếu $\\Delta = 0$: $f(x)$ cùng dấu với $a$ với mọi $x \\ne -\\frac{b}{2a}$ và $f\\left(-\\frac{b}{2a}\\right) = 0$.',
          'Nếu $\\Delta > 0$: $f(x)$ có hai nghiệm phân biệt $x_1 < x_2$; $f(x)$ trái dấu $a$ trên $(x_1; x_2)$ và cùng dấu $a$ trên $(-\\infty; x_1) \\cup (x_2; +\\infty)$.',
        ],
      },
      {
        title: '2. Giải bất phương trình bậc hai một ẩn',
        content:
          'Bất phương trình bậc hai một ẩn có dạng $ax^2 + bx + c > 0$ (hoặc $< 0, \\ge 0, \\le 0$) với $a \\ne 0$. Để giải, ta tìm nghiệm tam thức vế trái, lập bảng xét dấu theo định lí dấu tam thức bậc hai rồi kết luận tập nghiệm.',
        bulletPoints: [
          'Chú ý các trường hợp đặc biệt khi $\\Delta \\le 0$: tập nghiệm có thể là $\\mathbb{R}$, $\\varnothing$, $\\mathbb{R} \\setminus \\{x_0\\}$ hoặc $\\{x_0\\}$.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c6-b17-dang-1',
        title: 'Dạng 1. Nhận diện và xét dấu tam thức bậc hai',
        method: [
          'Kiểm tra hệ số của $x^2$ khác $0$ để khẳng định là tam thức bậc hai.',
          'Tính $\\Delta$ (hoặc $\\Delta\'$), tìm nghiệm (nếu có) và lập bảng xét dấu theo quy tắc "trong trái, ngoài cùng".',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Xét dấu tam thức bậc hai $f(x) = -2x^2 + 5x - 2$.',
            solution:
              'Tam thức có $a = -2 < 0$ và hai nghiệm phân biệt $x_1 = \\dfrac{1}{2}$, $x_2 = 2$.\nÁp dụng "trong trái, ngoài cùng":\n• $f(x) > 0 \\Leftrightarrow x \\in \\left(\\dfrac{1}{2};\\; 2\\right)$.\n• $f(x) < 0 \\Leftrightarrow x \\in \\left(-\\infty;\\; \\dfrac{1}{2}\\right) \\cup (2;\\; +\\infty)$.\n• $f(x) = 0 \\Leftrightarrow x \\in \\left\\{\\dfrac{1}{2};\\; 2\\right\\}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Xét dấu tam thức bậc hai $g(x) = 4x^2 - 4x + 1$.',
            solution:
              'Ta có $g(x) = (2x - 1)^2$ có $a = 4 > 0$ và $\\Delta\' = 0$ (nghiệm kép $x = \\dfrac{1}{2}$).\nDo đó $g(x) > 0$ với mọi $x \\ne \\dfrac{1}{2}$ và $g\\left(\\dfrac{1}{2}\\right) = 0$.',
          },
        ],
      },
      {
        id: 'c6-b17-dang-2',
        title: 'Dạng 2. Giải bất phương trình bậc hai, bất phương trình tích – thương và tìm tập xác định',
        method: [
          'Đưa bất phương trình về dạng $f(x) > 0$ (hoặc $\\ge 0, < 0, \\le 0$) với vế phải bằng $0$.',
          'Với bất phương trình tích/thương: tìm tất cả nghiệm của tử và mẫu, sắp xếp tăng dần rồi lập bảng xét dấu chung (nhớ gạch đôi $\\|$ tại nghiệm của mẫu).',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm tập xác định của hàm số $y = \\sqrt{-x^2 + 4x - 3} + \\dfrac{1}{\\sqrt{x^2 - 2x}}$.',
            solution:
              'Điều kiện xác định:\n$$\\begin{cases} -x^2 + 4x - 3 \\ge 0 \\\\ x^2 - 2x > 0 \\end{cases} \\Leftrightarrow \\begin{cases} 1 \\le x \\le 3 \\\\ x < 0 \\text{ hoặc } x > 2 \\end{cases} \\Leftrightarrow 2 < x \\le 3.$$\nVậy $D = (2;\\; 3]$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Giải bất phương trình $\\dfrac{x^2 - 3x + 2}{x - 3} \\le 0$.',
            solution:
              'Tử thức $x^2 - 3x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$; mẫu thức $x - 3 = 0 \\Leftrightarrow x = 3$.\nLập bảng xét dấu trên các khoảng $(-\\infty; 1)$, $(1; 2)$, $(2; 3)$, $(3; +\\infty)$:\nBiểu thức mang dấu âm trên $(-\\infty; 1)$ và $(2; 3)$, bằng $0$ tại $x = 1, x = 2$, không xác định tại $x = 3$.\nVậy tập nghiệm là $S = (-\\infty;\\; 1] \\cup [2;\\; 3)$.',
          },
        ],
      },
      {
        id: 'c6-b17-dang-3',
        title: 'Dạng 3. Tìm điều kiện tham số $m$ liên quan đến nghiệm phương trình bậc hai & Viète',
        method: [
          'Phương trình bậc hai $ax^2 + bx + c = 0$ có $2$ nghiệm phân biệt $\\Leftrightarrow a \\ne 0$ và $\\Delta > 0$; vô nghiệm $\\Leftrightarrow \\Delta < 0$ (khi $a \\ne 0$).',
          'Kết hợp hệ thức Viète $S = x_1 + x_2 = -\\dfrac{b}{a}$, $P = x_1 x_2 = \\dfrac{c}{a}$ để xử lí điều kiện $2$ nghiệm cùng dấu ($P > 0$), trái dấu ($P < 0$), cùng dương ($P > 0, S > 0$).',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm tất cả các giá trị $m$ để phương trình $x^2 - 2(m - 1)x + m^2 - 3m = 0$ có hai nghiệm phân biệt dương.',
            solution:
              'Phương trình có hai nghiệm phân biệt dương khi và chỉ khi:\n$$\\begin{cases} \\Delta\' > 0 \\\\ S = x_1 + x_2 > 0 \\\\ P = x_1 x_2 > 0 \\end{cases} \\Leftrightarrow \\begin{cases} (m - 1)^2 - (m^2 - 3m) > 0 \\\\ 2(m - 1) > 0 \\\\ m^2 - 3m > 0 \\end{cases} \\Leftrightarrow \\begin{cases} m + 1 > 0 \\\\ m > 1 \\\\ m < 0 \\text{ hoặc } m > 3 \\end{cases} \\Leftrightarrow m > 3.$$',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm $m$ để phương trình $mx^2 - 2(m + 1)x + m + 3 = 0$ vô nghiệm.',
            solution:
              '• Trường hợp 1: $m = 0 \\Rightarrow -2x + 3 = 0 \\Leftrightarrow x = \\dfrac{3}{2}$ (có nghiệm, loại).\n• Trường hợp 2: $m \\ne 0$, phương trình vô nghiệm khi $\\Delta\' < 0$:\n$$(m + 1)^2 - m(m + 3) < 0 \\Leftrightarrow -m + 1 < 0 \\Leftrightarrow m > 1.$$\nVậy $m > 1$.',
          },
        ],
      },
      {
        id: 'c6-b17-dang-4',
        title: 'Dạng 4. Bất phương trình bậc hai nghiệm đúng với mọi $x \\in \\mathbb{R}$ hoặc vô nghiệm',
        method: [
          'Bước 1: Xét trường hợp $a(m) = 0$ (nếu $a$ chứa tham số $m$) bằng cách thay trực tiếp vào bất phương trình.',
          'Bước 2: Với $a(m) \\ne 0$, áp dụng định lí dấu tam thức: $f(x) > 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}$ (tương tự cho $\\ge, <, \\le$).',
          'Lưu ý: bất phương trình $f(x) < 0$ vô nghiệm tương đương với $f(x) \\ge 0,\\; \\forall x \\in \\mathbb{R}$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm tất cả các giá trị thực của $m$ để $mx^2 - 2mx + m + 2 > 0$ đúng với mọi $x \\in \\mathbb{R}$.',
            solution:
              '• Với $m = 0$: bất phương trình trở thành $2 > 0$ (luôn đúng với mọi $x \\in \\mathbb{R}$) $\\Rightarrow$ nhận $m = 0$.\n• Với $m \\ne 0$: yêu cầu tương đương $\\begin{cases} m > 0 \\\\ \\Delta\' = m^2 - m(m + 2) < 0 \\end{cases} \\Leftrightarrow \\begin{cases} m > 0 \\\\ -2m < 0 \\end{cases} \\Leftrightarrow m > 0$.\nKết hợp hai trường hợp ta được $m \\ge 0$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm tham số $m$ để hàm số $y = \\sqrt{x^2 - 2(m + 1)x + 4m + 5}$ có tập xác định là $\\mathbb{R}$.',
            solution:
              'Hàm số xác định trên $\\mathbb{R} \\Leftrightarrow x^2 - 2(m + 1)x + 4m + 5 \\ge 0,\\; \\forall x \\in \\mathbb{R}$.\nVì $a = 1 > 0$ nên điều kiện là $\\Delta\' \\le 0$:\n$$(m + 1)^2 - (4m + 5) \\le 0 \\Leftrightarrow m^2 - 2m - 4 \\le 0 \\Leftrightarrow 1 - \\sqrt{5} \\le m \\le 1 + \\sqrt{5}.$$',
          },
        ],
      },
      {
        id: 'c6-b17-dang-5',
        title: 'Dạng 5. Ứng dụng bất phương trình bậc hai vào bài toán thực tiễn',
        method: [
          'Đặt ẩn $x$ và ghi rõ điều kiện thực tế của $x$ (như $x > 0$, khoảng thời gian hoặc giới hạn kích thước).',
          'Thiết lập bất phương trình bậc hai biểu diễn điều kiện bài toán (có lãi, vượt độ cao, diện tích an toàn...), giải và giao với điều kiện thực tế.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Một xưởng sản xuất thu được lợi nhuận (triệu đồng) theo công thức $P(x) = -x^2 + 60x - 500$ khi sản xuất $x$ sản phẩm ($x \\in \\mathbb{N}^*$). Hỏi xưởng cần sản xuất trong khoảng bao nhiêu sản phẩm để có lãi?',
            solution:
              'Xưởng có lãi khi $P(x) > 0 \\Leftrightarrow -x^2 + 60x - 500 > 0 \\Leftrightarrow 10 < x < 50$.\nVì $x \\in \\mathbb{N}^*$ nên xưởng cần sản xuất từ $11$ đến $49$ sản phẩm.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Một tấm tôn phẳng hình chữ nhật rộng $20\\text{ cm}$ được gập hai mép bằng nhau $x$ (cm) vuông góc lên trên để tạo thành máng nước mặt cắt hình chữ nhật. Tìm $x$ để diện tích mặt cắt ngang đạt ít nhất $48\\text{ cm}^2$.',
            solution:
              'Đáy máng rộng $20 - 2x$ (cm), chiều cao $x$ (cm) với $0 < x < 10$.\nDiện tích mặt cắt: $S(x) = x(20 - 2x) \\ge 48 \\Leftrightarrow -2x^2 + 20x - 48 \\ge 0 \\Leftrightarrow x^2 - 10x + 24 \\le 0 \\Leftrightarrow 4 \\le x \\le 6$.\nVậy cần gập mép $x \\in [4;\\; 6]\\text{ (cm)}$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 6.15 SGK',
        question:
          'Xét dấu các tam thức bậc hai sau:\na) $f(x) = 3x^2 - 4x + 1$;\nb) $g(x) = x^2 + 2x + 1$;\nc) $h(x) = -x^2 + 3x - 2$;\nd) $k(x) = -x^2 + x - 1$.',
        hint: 'Tính biệt thức $\\Delta$, tìm nghiệm (nếu có) và áp dụng định lí về dấu tam thức bậc hai.',
        solution:
          'a) $f(x) = 3x^2 - 4x + 1$ có $a = 3 > 0$ và hai nghiệm $x_1 = \\dfrac{1}{3}$, $x_2 = 1$.\n- $f(x) > 0 \\Leftrightarrow x \\in \\left(-\\infty;\\; \\dfrac{1}{3}\\right) \\cup (1;\\; +\\infty)$.\n- $f(x) < 0 \\Leftrightarrow x \\in \\left(\\dfrac{1}{3};\\; 1\\right)$.\n- $f(x) = 0 \\Leftrightarrow x \\in \\left\\{\\dfrac{1}{3};\\; 1\\right\\}$.\n\nb) $g(x) = x^2 + 2x + 1 = (x + 1)^2$ có $a = 1 > 0$ và nghiệm kép $x = -1$.\n- $g(x) > 0$ với mọi $x \\ne -1$; $g(-1) = 0$.\n\nc) $h(x) = -x^2 + 3x - 2$ có $a = -1 < 0$ và hai nghiệm $x_1 = 1$, $x_2 = 2$.\n- $h(x) > 0 \\Leftrightarrow x \\in (1;\\; 2)$.\n- $h(x) < 0 \\Leftrightarrow x \\in (-\\infty;\\; 1) \\cup (2;\\; +\\infty)$.\n- $h(x) = 0 \\Leftrightarrow x \\in \\{1;\\; 2\\}$.\n\nd) $k(x) = -x^2 + x - 1$ có $a = -1 < 0$ và $\\Delta = 1^2 - 4(-1)(-1) = -3 < 0$.\n- Do đó $k(x) < 0$ với mọi $x \\in \\mathbb{R}$.',
        difficulty: 'NB',
        diagramType: 'sign_chart',
      },
      {
        number: 'Bài 6.16 SGK',
        question:
          'Giải các bất phương trình bậc hai sau:\na) $x^2 - 1 \\ge 0$;\nb) $x^2 - 2x - 1 < 0$;\nc) $-3x^2 + 12x + 10 \\le 0$;\nd) $5x^2 + x + 1 \\ge 0$.',
        hint: 'Tìm nghiệm của tam thức vế trái rồi áp dụng quy tắc "trong trái, ngoài cùng"; chú ý ngoặc vuông khi có dấu "$=$".',
        solution:
          'a) $x^2 - 1 = 0 \\Leftrightarrow x = \\pm 1$, $a = 1 > 0$.\nSuy ra $x^2 - 1 \\ge 0 \\Leftrightarrow x \\le -1$ hoặc $x \\ge 1$.\nTập nghiệm: $S = (-\\infty;\\; -1] \\cup [1;\\; +\\infty)$.\n\nb) $x^2 - 2x - 1 = 0$ có $\\Delta\' = (-1)^2 - 1(-1) = 2 > 0$, hai nghiệm $x_1 = 1 - \\sqrt{2}$ và $x_2 = 1 + \\sqrt{2}$.\nVì $a = 1 > 0$ nên $x^2 - 2x - 1 < 0 \\Leftrightarrow 1 - \\sqrt{2} < x < 1 + \\sqrt{2}$.\nTập nghiệm: $S = (1 - \\sqrt{2};\\; 1 + \\sqrt{2})$.\n\nc) $-3x^2 + 12x + 10 = 0$ có $\\Delta\' = 6^2 - (-3)(10) = 66 > 0$, hai nghiệm:\n$$x_1 = \\frac{-6 + \\sqrt{66}}{-3} = 2 - \\sqrt{\\frac{22}{3}}, \\quad x_2 = \\frac{-6 - \\sqrt{66}}{-3} = 2 + \\sqrt{\\frac{22}{3}}.$$\nVì $a = -3 < 0$ nên $-3x^2 + 12x + 10 \\le 0$ ở ngoài khoảng hai nghiệm.\nTập nghiệm: $S = \\left(-\\infty;\\; 2 - \\sqrt{\\dfrac{22}{3}}\\right] \\cup \\left[2 + \\sqrt{\\dfrac{22}{3}};\\; +\\infty\\right)$.\n\nd) $5x^2 + x + 1$ có $a = 5 > 0$ và $\\Delta = 1^2 - 4(5)(1) = -19 < 0$.\nDo đó $5x^2 + x + 1 > 0$ với mọi $x \\in \\mathbb{R}$. Tập nghiệm: $S = \\mathbb{R}$.',
        difficulty: 'NB',
        diagramType: 'sign_chart',
      },
      {
        number: 'Bài 6.17 SGK',
        question:
          'Tìm các giá trị của tham số $m$ để tam thức bậc hai $f(x) = x^2 + (m + 1)x + 2m + 3$ luôn dương với mọi $x \\in \\mathbb{R}$.',
        hint: 'Vì hệ số $a = 1 > 0$ nên $f(x) > 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta < 0$.',
        solution:
          'Tam thức $f(x) = x^2 + (m + 1)x + 2m + 3$ có $a = 1 > 0$.\nDo đó $f(x) > 0$ với mọi $x \\in \\mathbb{R}$ khi và chỉ khi $\\Delta < 0$:\n$$\\Delta = (m + 1)^2 - 4(2m + 3) < 0 \\Leftrightarrow m^2 + 2m + 1 - 8m - 12 < 0 \\Leftrightarrow m^2 - 6m - 11 < 0.$$\nPhương trình $m^2 - 6m - 11 = 0$ có $\\Delta\' = 9 + 11 = 20 \\Rightarrow m = 3 \\pm 2\\sqrt{5}$.\nSuy ra $3 - 2\\sqrt{5} < m < 3 + 2\\sqrt{5}$.\nVậy $m \\in (3 - 2\\sqrt{5};\\; 3 + 2\\sqrt{5})$.',
        difficulty: 'VD',
        diagramType: 'sign_chart',
      },
      {
        number: 'Bài 6.18 SGK',
        question:
          'Một vật được ném thẳng đứng xuống dưới từ độ cao $320\\text{ m}$ với vận tốc ban đầu $v_0 = 20\\text{ m/s}$. Quãng đường vật rơi được sau $t$ giây cho bởi công thức $s(t) = v_0 t + \\dfrac{1}{2}gt^2$ (lấy $g = 10\\text{ m/s}^2$). Sau ít nhất bao nhiêu giây thì vật cách mặt đất không quá $100\\text{ m}$ (làm tròn đến hàng phần trăm)?',
        hint: 'Vật cách mặt đất không quá $100\\text{ m}$ khi quãng đường rơi được thỏa mãn $s(t) \\ge 320 - 100 = 220$.',
        solution:
          'Quãng đường rơi sau $t$ giây ($t > 0$) là $s(t) = 20t + 5t^2$ (m).\nVật cách mặt đất không quá $100\\text{ m}$ khi và chỉ khi:\n$$320 - s(t) \\le 100 \\Leftrightarrow 5t^2 + 20t \\ge 220 \\Leftrightarrow t^2 + 4t - 44 \\ge 0.$$\nPhương trình $t^2 + 4t - 44 = 0$ có hai nghiệm $t_1 = -2 - 4\\sqrt{3} < 0$ và $t_2 = -2 + 4\\sqrt{3} \\approx 4{,}93$.\nKết hợp với điều kiện $t > 0$, ta được $t \\ge -2 + 4\\sqrt{3} \\approx 4{,}93$ (giây) (cho đến khi vật chạm đất lúc $5t^2 + 20t = 320 \\Leftrightarrow t = -2 + 2\\sqrt{17} \\approx 6{,}25$ giây).\nVậy sau ít nhất khoảng $4{,}93$ giây thì vật cách mặt đất không quá $100\\text{ m}$.',
        difficulty: 'VD',
      },
      {
        number: 'Bài 6.19 SGK',
        question:
          'Cho hình tròn tâm $O$, đường kính $AB = 4$. Lấy điểm $C$ nằm giữa $A$ và $B$ sao cho $AC = x$ ($0 < x < 4$). Vẽ hai hình tròn nhỏ đường kính $AC$ và $CB$ có diện tích lần lượt là $S_1$ và $S_2$.\na) Biểu thị diện tích phần còn lại $S(x)$ của hình tròn lớn (sau khi bỏ hai hình tròn nhỏ) theo $x$.\nb) Tìm $x$ để $S(x)$ không vượt quá một nửa tổng diện tích hai hình tròn nhỏ $S_1 + S_2$.',
        hint: 'Hình tròn lớn có bán kính $R = 2$ nên diện tích $S = 4\\pi$. Hai hình tròn nhỏ có bán kính lần lượt là $\\dfrac{x}{2}$ và $\\dfrac{4 - x}{2}$.',
        solution:
          'a) Hình tròn lớn đường kính $AB = 4$ có bán kính $R = 2$ nên diện tích là $S = \\pi \\cdot 2^2 = 4\\pi$.\nHai hình tròn nhỏ có bán kính lần lượt là $\\dfrac{x}{2}$ và $\\dfrac{4 - x}{2}$, nên:\n$$S_1 = \\frac{\\pi x^2}{4}, \\quad S_2 = \\frac{\\pi(4 - x)^2}{4}.$$\nTổng diện tích hai hình tròn nhỏ: $S_1 + S_2 = \\dfrac{\\pi}{4}(2x^2 - 8x + 16) = \\dfrac{\\pi}{2}(x^2 - 4x + 8)$.\nDiện tích phần còn lại là:\n$$S(x) = 4\\pi - (S_1 + S_2) = 4\\pi - \\frac{\\pi}{2}(x^2 - 4x + 8) = \\frac{\\pi}{2}(4x - x^2).$$\n\nb) Yêu cầu bài toán: $S(x) \\le \\dfrac{1}{2}(S_1 + S_2)$:\n$$\\frac{\\pi}{2}(4x - x^2) \\le \\frac{\\pi}{4}(x^2 - 4x + 8) \\Leftrightarrow 2(4x - x^2) \\le x^2 - 4x + 8 \\Leftrightarrow 3x^2 - 12x + 8 \\ge 0.$$\nTam thức $3x^2 - 12x + 8$ có hai nghiệm $x = 2 \\pm \\dfrac{2\\sqrt{3}}{3}$.\nKết hợp điều kiện $0 < x < 4$, ta được:\n$$x \\in \\left(0;\\; 2 - \\frac{2\\sqrt{3}}{3}\\right] \\cup \\left[2 + \\frac{2\\sqrt{3}}{3};\\; 4\\right).$$',
        difficulty: 'VDC',
      },
    ],
  },
  {
    id: 'bai-18',
    number: 18,
    title: 'Phương trình quy về phương trình bậc hai',
    summary:
      'Giải hai dạng phương trình chứa căn thức cơ bản quy về phương trình bậc hai: $\\sqrt{ax^2 + bx + c} = \\sqrt{dx^2 + ex + f}$ và $\\sqrt{ax^2 + bx + c} = dx + e$, mở rộng sang phương trình đặt ẩn phụ và các bài toán hình học – thực tiễn.',
    proTips: [
      'Với dạng $\\sqrt{f(x)} = g(x)$, luôn đặt điều kiện $g(x) \\ge 0$ trước khi bình phương để phép biến đổi là tương đương hoàn toàn (khi đó $f(x) = [g(x)]^2 \\ge 0$ tự động thỏa mãn).',
      'Với dạng $\\sqrt{f(x)} = \\sqrt{g(x)}$, có thể bình phương thành phương trình hệ quả $f(x) = g(x)$, giải ra các giá trị $x$ rồi thử trực tiếp vào một trong hai biểu thức dưới căn xem có không âm hay không.',
      'Trong bài toán đặt ẩn phụ $t = \\sqrt{ax^2 + bx + c}$, luôn đặt kèm điều kiện $t \\ge 0$ để loại nghiệm âm ngay trước khi tìm $x$.',
    ],
    commonMistakes: [
      'Bình phương hai vế xong quên đối chiếu điều kiện $g(x) \\ge 0$ hoặc quên thử lại, dẫn đến nhận nhầm nghiệm ngoại lai.',
      'Khai triển sai hằng đẳng thức $(dx + e)^2$ hoặc quên đổi dấu khi chuyển vế.',
      'Nhầm lẫn giữa số nghiệm của phương trình hệ quả và số nghiệm thực sự của phương trình gốc chứa căn.',
    ],
    keyFormulas: [
      {
        name: 'Dạng 1: Hai căn bằng nhau',
        formula: '\\sqrt{ax^2 + bx + c} = \\sqrt{dx^2 + ex + f} \\Leftrightarrow \\begin{cases} ax^2 + bx + c = dx^2 + ex + f \\\\ ax^2 + bx + c \\ge 0 \\text{ (hoặc thử lại)} \\end{cases}',
        note: 'Bình phương hai vế là phép biến đổi hệ quả, bắt buộc kiểm tra điều kiện biểu thức trong căn $\\ge 0$.',
      },
      {
        name: 'Dạng 2: Một căn bằng biểu thức bậc nhất',
        formula: '\\sqrt{ax^2 + bx + c} = dx + e \\Leftrightarrow \\begin{cases} dx + e \\ge 0 \\\\ ax^2 + bx + c = (dx + e)^2 \\end{cases}',
        note: 'Phép biến đổi tương đương hoàn toàn khi kèm điều kiện vế phải $dx + e \\ge 0$.',
      },
    ],
    theorySections: [
      {
        title: '1. Phương trình dạng √(ax² + bx + c) = √(dx² + ex + f)',
        content:
          'Bước 1: Bình phương hai vế phương trình để khử căn, thu được phương trình hệ quả $ax^2 + bx + c = dx^2 + ex + f$.\nBước 2: Giải phương trình bậc hai (hoặc bậc nhất) vừa nhận được.\nBước 3: Thử lại từng nghiệm vào phương trình ban đầu (hoặc kiểm tra $ax^2 + bx + c \\ge 0$) rồi kết luận tập nghiệm.',
        bulletPoints: [
          'Chỉ cần kiểm tra một trong hai biểu thức dưới dấu căn không âm là đủ vì hai biểu thức đã bằng nhau tại nghiệm.',
        ],
      },
      {
        title: '2. Phương trình dạng √(ax² + bx + c) = dx + e',
        content:
          'Vì căn bậc hai số học luôn không âm nên phương trình có nghiệm khi và chỉ khi $dx + e \\ge 0$ và $ax^2 + bx + c = (dx + e)^2$.',
        bulletPoints: [
          'Có thể giải bằng cách biến đổi tương đương kèm điều kiện $dx + e \\ge 0$, hoặc bình phương lấy phương trình hệ quả rồi thay từng nghiệm vào phương trình gốc để thử lại.',
        ],
        sampleExample: {
          problem: 'Giải phương trình $\\sqrt{x^2 + 2x + 4} = x + 2$.',
          solution:
            'Điều kiện $x + 2 \\ge 0 \\Leftrightarrow x \\ge -2$.\nBình phương hai vế: $x^2 + 2x + 4 = x^2 + 4x + 4 \\Leftrightarrow 2x = 0 \\Leftrightarrow x = 0$ (thỏa mãn $x \\ge -2$).\nVậy phương trình có nghiệm duy nhất $x = 0$.',
        },
      },
    ],
    exerciseTypes: [
      {
        id: 'c6-b18-dang-1',
        title: 'Dạng 1. Giải phương trình dạng $\\sqrt{ax^2 + bx + c} = \\sqrt{dx^2 + ex + f}$ và $\\sqrt{ax^2 + bx + c} = dx + e$',
        method: [
          'Đặt điều kiện tương ứng (hoặc bình phương hai vế tạo phương trình hệ quả rồi bắt buộc thử lại).',
          'Thu gọn về phương trình bậc hai/bậc nhất, giải tìm $x$ và đối chiếu điều kiện để loại nghiệm ngoại lai.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Giải phương trình $\\sqrt{2x^2 - 6x + 5} = \\sqrt{x^2 - 2x + 2}$.',
            solution:
              'Bình phương hai vế: $2x^2 - 6x + 5 = x^2 - 2x + 2 \\Leftrightarrow x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\nThử lại vào $x^2 - 2x + 2$:\n• $x = 1$: $1 - 2 + 2 = 1 \\ge 0$ (nhận).\n• $x = 3$: $9 - 6 + 2 = 5 \\ge 0$ (nhận).\nVậy tập nghiệm $S = \\{1;\\; 3\\}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Giải phương trình $\\sqrt{3x^2 - 9x + 1} = x - 2$.',
            solution:
              'Điều kiện: $x - 2 \\ge 0 \\Leftrightarrow x \\ge 2$.\nBình phương hai vế: $3x^2 - 9x + 1 = x^2 - 4x + 4 \\Leftrightarrow 2x^2 - 5x - 3 = 0 \\Leftrightarrow x = 3$ hoặc $x = -\\dfrac{1}{2}$.\nĐối chiếu điều kiện $x \\ge 2$, chỉ nhận $x = 3$. Vậy $S = \\{3\\}$.',
          },
        ],
      },
      {
        id: 'c6-b18-dang-2',
        title: 'Dạng 2. Phương trình tích và đặt ẩn phụ quy về phương trình bậc hai',
        method: [
          'Nhóm nhân tử chung hoặc nhận ra biểu thức bậc hai lặp lại bên ngoài và bên trong dấu căn.',
          'Đặt ẩn phụ $t = \\sqrt{ax^2 + bx + c}$ với điều kiện $t \\ge 0$, giải phương trình bậc hai theo $t$ rồi giải tìm $x$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Giải phương trình $x^2 - 4x + \\sqrt{x^2 - 4x + 5} = 7$.',
            solution:
              'Đặt $t = \\sqrt{x^2 - 4x + 5}$ ($t \\ge 0$), suy ra $x^2 - 4x = t^2 - 5$.\nPhương trình trở thành: $t^2 - 5 + t = 7 \\Leftrightarrow t^2 + t - 12 = 0 \\Leftrightarrow t = 3$ (nhận) hoặc $t = -4$ (loại).\nVới $t = 3$: $\\sqrt{x^2 - 4x + 5} = 3 \\Leftrightarrow x^2 - 4x + 5 = 9 \\Leftrightarrow x^2 - 4x - 4 = 0 \\Leftrightarrow x = 2 \\pm 2\\sqrt{2}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Giải phương trình $(x - 2)\\sqrt{x^2 - 3x} = 0$.',
            solution:
              'Điều kiện xác định: $x^2 - 3x \\ge 0 \\Leftrightarrow x \\le 0$ hoặc $x \\ge 3$.\nPhương trình tương đương $x - 2 = 0$ hoặc $x^2 - 3x = 0 \\Leftrightarrow x = 2$ (loại vì không thỏa ĐK), $x = 0$ (nhận), $x = 3$ (nhận).\nVậy $S = \\{0;\\; 3\\}$.',
          },
        ],
      },
      {
        id: 'c6-b18-dang-3',
        title: 'Dạng 3. Bài toán hình học và thực tiễn quy về phương trình chứa căn',
        method: [
          'Sử dụng định lí Pythagore để biểu diễn độ dài các đoạn xiên dưới dạng căn thức bậc hai của ẩn $x$.',
          'Thiết lập phương trình theo tổng độ dài, hiệu độ dài hoặc tỉ số thời gian, rồi giải phương trình chứa căn và đối chiếu điều kiện thực tế.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Một người đứng tại $A$ cách bờ sông thẳng $HB$ một khoảng $AH = 300\\text{ m}$ muốn đi tới $C$ trên bờ rồi chạy tới $B$ ($HB = 800\\text{ m}$). Tìm vị trí $C$ (đặt $HC = x$) để tổng quãng đường $AC + CB = 1000\\text{ m}$.',
            solution:
              'Điều kiện $0 \\le x \\le 800$. Ta có $AC = \\sqrt{x^2 + 300^2}$, $CB = 800 - x$.\nPhương trình: $\\sqrt{x^2 + 90000} + 800 - x = 1000 \\Leftrightarrow \\sqrt{x^2 + 90000} = x + 200$.\nVì $x + 200 > 0$, bình phương hai vế: $x^2 + 90000 = x^2 + 400x + 40000 \\Leftrightarrow 400x = 50000 \\Leftrightarrow x = 125\\text{ (m)}$ (thỏa mãn).',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Một màn hình tivi hình chữ nhật có tỉ số chiều dài và chiều rộng là $16 : 9$, đường chéo dài $55\\text{ inch}$. Tính chiều rộng của màn hình (làm tròn $1$ chữ số thập phân).',
            solution:
              'Gọi chiều rộng là $9x$, chiều dài là $16x$ ($x > 0$).\nTheo định lí Pythagore: $\\sqrt{(16x)^2 + (9x)^2} = 55 \\Leftrightarrow x\\sqrt{337} = 55 \\Rightarrow x = \\dfrac{55}{\\sqrt{337}}$.\nChiều rộng màn hình: $9x = \\dfrac{495}{\\sqrt{337}} \\approx 27{,}0\\text{ (inch)}$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 6.20 SGK',
        question:
          'Giải các phương trình sau:\na) $\\sqrt{3x^2 - 4x - 1} = \\sqrt{2x^2 - 4x + 3}$;\nb) $\\sqrt{x^2 + 2x - 3} = \\sqrt{x^2 - 4x + 5}$;\nc) $\\sqrt{2x^2 - 3x - 5} = \\sqrt{x^2 - 7}$;\nd) $\\sqrt{2x^2 - 5x + 2} = \\sqrt{x^2 - x - 2}$.',
        hint: 'Bình phương hai vế đưa về phương trình hệ quả, giải tìm $x$ rồi thử lại điều kiện biểu thức dưới dấu căn không âm.',
        solution:
          'a) Bình phương hai vế: $3x^2 - 4x - 1 = 2x^2 - 4x + 3 \\Leftrightarrow x^2 = 4 \\Leftrightarrow x = 2$ hoặc $x = -2$.\nThử lại vào $2x^2 - 4x + 3$: với $x = 2$ được $3 \\ge 0$ (nhận); với $x = -2$ được $19 \\ge 0$ (nhận).\nVậy $S = \\{-2;\\; 2\\}$.\n\nb) Bình phương hai vế: $x^2 + 2x - 3 = x^2 - 4x + 5 \\Leftrightarrow 6x = 8 \\Leftrightarrow x = \\dfrac{4}{3}$.\nThử lại: $\\left(\\dfrac{4}{3}\\right)^2 + 2\\left(\\dfrac{4}{3}\\right) - 3 = \\dfrac{13}{9} > 0$ (nhận). Vậy $S = \\left\\{\\dfrac{4}{3}\\right\\}$.\n\nc) Bình phương hai vế: $2x^2 - 3x - 5 = x^2 - 7 \\Leftrightarrow x^2 - 3x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$.\nThử lại vào $x^2 - 7$: với $x = 1$ được $-6 < 0$ (loại); với $x = 2$ được $-3 < 0$ (loại).\nVậy phương trình vô nghiệm ($S = \\varnothing$).\n\nd) Bình phương hai vế: $2x^2 - 5x + 2 = x^2 - x - 2 \\Leftrightarrow x^2 - 4x + 4 = 0 \\Leftrightarrow x = 2$.\nThử lại: $x^2 - x - 2 = 4 - 2 - 2 = 0 \\ge 0$ (nhận). Vậy $S = \\{2\\}$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 6.21 SGK',
        question:
          'Giải các phương trình sau:\na) $\\sqrt{6x^2 + 13x + 13} = 2x + 4$;\nb) $\\sqrt{2x^2 + 5x + 3} = -x - 3$;\nc) $\\sqrt{3x^2 - 17x + 23} = x - 3$;\nd) $\\sqrt{3x^2 - 9x + 1} = x - 2$.',
        hint: 'Đặt điều kiện vế phải không âm rồi bình phương hai vế và đối chiếu điều kiện.',
        solution:
          'a) Điều kiện: $2x + 4 \\ge 0 \\Leftrightarrow x \\ge -2$.\nBình phương hai vế: $6x^2 + 13x + 13 = 4x^2 + 16x + 16 \\Leftrightarrow 2x^2 - 3x - 3 = 0 \\Leftrightarrow x = \\dfrac{3 \\pm \\sqrt{33}}{4}$.\nVì $\\dfrac{3 - \\sqrt{33}}{4} \\approx -0{,}69 > -2$ và $\\dfrac{3 + \\sqrt{33}}{4} \\approx 2{,}19 > -2$ nên cả hai nghiệm đều thỏa mãn.\nVậy $S = \\left\\{\\dfrac{3 - \\sqrt{33}}{4};\\; \\dfrac{3 + \\sqrt{33}}{4}\\right\\}$.\n\nb) Điều kiện: $-x - 3 \\ge 0 \\Leftrightarrow x \\le -3$.\nBình phương hai vế: $2x^2 + 5x + 3 = x^2 + 6x + 9 \\Leftrightarrow x^2 - x - 6 = 0 \\Leftrightarrow x = 3$ hoặc $x = -2$.\nCả hai giá trị đều không thỏa mãn $x \\le -3$. Vậy phương trình vô nghiệm ($S = \\varnothing$).\n\nc) Điều kiện: $x - 3 \\ge 0 \\Leftrightarrow x \\ge 3$.\nBình phương hai vế: $3x^2 - 17x + 23 = x^2 - 6x + 9 \\Leftrightarrow 2x^2 - 11x + 14 = 0 \\Leftrightarrow x = \\dfrac{7}{2}$ (nhận) hoặc $x = 2$ (loại).\nVậy $S = \\left\\{\\dfrac{7}{2}\\right\\}$.\n\nd) Điều kiện: $x - 2 \\ge 0 \\Leftrightarrow x \\ge 2$.\nBình phương hai vế: $3x^2 - 9x + 1 = x^2 - 4x + 4 \\Leftrightarrow 2x^2 - 5x - 3 = 0 \\Leftrightarrow x = 3$ (nhận) hoặc $x = -\\dfrac{1}{2}$ (loại).\nVậy $S = \\{3\\}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 6.22 SGK',
        question:
          'Cho tứ giác $ABCD$ có các đường thẳng $AB$ và $CD$ kéo dài cắt nhau vuông góc tại điểm $H$ (với $A$ nằm giữa $H$ và $B$, $D$ nằm giữa $H$ và $C$). Biết $AB = 2$, $BC = 13$, $CD = 8$, $DA = 5$. Đặt $AH = x$.\na) Biểu diễn $HD$ và $HC$ theo $x$, từ đó lập phương trình và tìm $x$.\nb) Tính diện tích tứ giác $ABCD$.',
        hint: 'Áp dụng định lí Pythagore trong hai tam giác vuông $\\triangle AHD$ và $\\triangle BHC$, sau đó dùng hệ thức $HC - HD = CD = 8$.',
        solution:
          'a) Điều kiện: $0 < x < 5$. Ta có $BH = x + 2$.\nÁp dụng định lí Pythagore cho hai tam giác vuông tại $H$:\n- Trong $\\triangle AHD$: $HD = \\sqrt{DA^2 - AH^2} = \\sqrt{25 - x^2}$.\n- Trong $\\triangle BHC$: $HC = \\sqrt{BC^2 - BH^2} = \\sqrt{169 - (x + 2)^2} = \\sqrt{165 - 4x - x^2}$.\nVì $HC - HD = CD = 8$ nên ta có phương trình:\n$$\\sqrt{165 - 4x - x^2} = 8 + \\sqrt{25 - x^2}.$$\nBình phương hai vế:\n$$165 - 4x - x^2 = 64 + 16\\sqrt{25 - x^2} + 25 - x^2 \\Leftrightarrow 76 - 4x = 16\\sqrt{25 - x^2} \\Leftrightarrow 19 - x = 4\\sqrt{25 - x^2}.$$\nBình phương lần nữa (với $19 - x > 0$):\n$$361 - 38x + x^2 = 400 - 16x^2 \\Leftrightarrow 17x^2 - 38x - 39 = 0 \\Leftrightarrow (x - 3)(17x + 13) = 0.$$\nVì $0 < x < 5$ nên chỉ nhận $x = 3$ (tức $AH = 3$).\n\nb) Với $x = 3$, ta có $BH = 5$, $HD = 4$, $HC = 12$.\nDiện tích tứ giác $ABCD$ bằng hiệu diện tích hai tam giác vuông $\\triangle BHC$ và $\\triangle AHD$:\n$$S_{ABCD} = S_{\\triangle BHC} - S_{\\triangle AHD} = \\frac{1}{2} \\cdot 5 \\cdot 12 - \\frac{1}{2} \\cdot 3 \\cdot 4 = 30 - 6 = 24.$$',
        difficulty: 'VD',
      },
      {
        number: 'Bài 6.23 SGK',
        question:
          'Bạn Hùng đứng ở điểm $A$ cách một con đường thẳng một khoảng $AH = 50\\text{ m}$ muốn đi bộ ra đường đón bạn Minh đang đạp xe từ vị trí $B$ trên đường tiến về phía $H$, biết khoảng cách $AB = 200\\text{ m}$. Vận tốc đi bộ của Hùng là $5\\text{ km/h}$ và vận tốc đạp xe của Minh là $15\\text{ km/h}$. Hai bạn xuất phát cùng lúc và gặp nhau tại điểm $C$ nằm giữa $H$ và $B$. Tính khoảng cách $CH$ (làm tròn đến hàng phần mười của mét).',
        hint: 'Tính $HB = \\sqrt{AB^2 - AH^2} = 50\\sqrt{15}\\text{ m}$. Vì $v_{\\text{Minh}} = 3v_{\\text{Hùng}}$ nên $BC = 3AC$.',
        solution:
          'Trong tam giác vuông $AHB$ vuông tại $H$, ta có:\n$$HB = \\sqrt{AB^2 - AH^2} = \\sqrt{200^2 - 50^2} = 50\\sqrt{15}\\text{ (m)}.$$\nĐặt $CH = x$ ($0 \\le x \\le 50\\sqrt{15}$). Khi đó $BC = 50\\sqrt{15} - x$ và $AC = \\sqrt{x^2 + 50^2} = \\sqrt{x^2 + 2500}$.\nVì hai bạn đi cùng thời gian và $v_{\\text{Minh}} = 15 = 3 \\cdot 5 = 3v_{\\text{Hùng}}$ nên quãng đường $BC = 3AC$:\n$$50\\sqrt{15} - x = 3\\sqrt{x^2 + 2500}.$$\nVới $0 \\le x \\le 50\\sqrt{15}$, hai vế đều không âm. Bình phương hai vế:\n$$37500 - 100\\sqrt{15}x + x^2 = 9x^2 + 22500 \\Leftrightarrow 8x^2 + 100\\sqrt{15}x - 15000 = 0 \\Leftrightarrow 2x^2 + 25\\sqrt{15}x - 3750 = 0.$$\nTính biệt thức $\\Delta = (25\\sqrt{15})^2 - 4(2)(-3750) = 9375 + 30000 = 39375 = (75\\sqrt{7})^2$.\nVì $x \\ge 0$ nên ta nhận nghiệm dương:\n$$x = \\frac{-25\\sqrt{15} + 75\\sqrt{7}}{4} \\approx 25{,}4\\text{ (m)}.$$\nVậy điểm gặp nhau $C$ cách $H$ khoảng $25{,}4\\text{ m}$.',
        difficulty: 'VDC',
      },
    ],
  },
];

// ============================================================
// CHƯƠNG VII: PHƯƠNG PHÁP TỌA ĐỘ TRONG MẶT PHẲNG
// (Bài 19, Bài 20, Bài 21, Bài 22)
// ============================================================
export const CHUONG_7_LESSONS: LessonTheory[] = [
  {
    id: 'bai-19',
    number: 19,
    title: 'Phương trình đường thẳng',
    summary:
      'Vectơ pháp tuyến $\\vec{n} = (a; b)$, phương trình tổng quát $ax + by + c = 0$; vectơ chỉ phương $\\vec{u} = (u_1; u_2)$, phương trình tham số và cách chuyển đổi giữa hai dạng phương trình đường thẳng.',
    diagramType: 'line_plane',
    proTips: [
      'Chuyển nhanh VTPT và VTCP: Nếu đường thẳng có VTPT $\\vec{n} = (a; b)$ thì có một VTCP là $\\vec{u} = (-b; a)$ hoặc $\\vec{u} = (b; -a)$.',
      'Đường thẳng đi qua hai điểm $A(a; 0)$ và $B(0; b)$ ($ab \\ne 0$) viết cực nhanh theo phương trình đoạn chắn: $\\frac{x}{a} + \\frac{y}{b} = 1$.',
    ],
    commonMistakes: [
      'Nhầm lẫn giữa tọa độ vectơ pháp tuyến $(a; b)$ và vectơ chỉ phương $(u_1; u_2)$ khi đọc từ phương trình tham số hoặc tổng quát.',
      'Quên đổi dấu tọa độ điểm đi qua $M(x_0; y_0)$ trong công thức $a(x - x_0) + b(y - y_0) = 0$.',
    ],
    keyFormulas: [
      {
        name: 'Phương trình tổng quát (PTTQ)',
        formula: 'a(x - x_0) + b(y - y_0) = 0 \\Leftrightarrow ax + by + c = 0 \\quad (a^2 + b^2 > 0)',
        note: 'Đi qua $M(x_0; y_0)$ và nhận $\\vec{n} = (a; b)$ làm vectơ pháp tuyến.',
      },
      {
        name: 'Phương trình tham số (PTTS)',
        formula: '\\begin{cases} x = x_0 + u_1 t \\\\ y = y_0 + u_2 t \\end{cases} \\quad (t \\in \\mathbb{R})',
        note: 'Đi qua $M(x_0; y_0)$ và nhận $\\vec{u} = (u_1; u_2) \\ne \\vec{0}$ làm vectơ chỉ phương.',
      },
      {
        name: 'Phương trình đoạn chắn',
        formula: '\\frac{x}{a} + \\frac{y}{b} = 1 \\quad (a \\ne 0,\\; b \\ne 0)',
        note: 'Đường thẳng cắt trục $Ox$ tại $(a; 0)$ và cắt trục $Oy$ tại $(0; b)$.',
      },
    ],
    theorySections: [
      {
        title: '1. Vectơ pháp tuyến và phương trình tổng quát',
        content:
          'Vectơ $\\vec{n} \\ne \\vec{0}$ có giá vuông góc với đường thẳng $\\Delta$ được gọi là vectơ pháp tuyến (VTPT) của $\\Delta$. Mọi đường thẳng trong mặt phẳng tọa độ đều có phương trình tổng quát dạng $ax + by + c = 0$ ($a^2 + b^2 > 0$).',
        bulletPoints: [
          'Nếu $\\vec{n}$ là VTPT thì $k\\vec{n}$ ($k \\ne 0$) cũng là VTPT của $\\Delta$.',
          'Đường thẳng qua $A, B$ có VTCP $\\overrightarrow{AB} = (u_1; u_2)$, từ đó chọn ngay VTPT $\\vec{n} = (-u_2; u_1)$.',
        ],
      },
      {
        title: '2. Vectơ chỉ phương và phương trình tham số',
        content:
          'Vectơ $\\vec{u} \\ne \\vec{0}$ có giá song song hoặc trùng với đường thẳng $\\Delta$ gọi là vectơ chỉ phương (VTCP) của $\\Delta$. Biết một điểm $M(x_0; y_0)$ và một VTCP $\\vec{u} = (u_1; u_2)$, ta lập được ngay phương trình tham số.',
        bulletPoints: [
          'Liên hệ vuông góc: $\\vec{n} \\cdot \\vec{u} = 0$.',
          'Khử tham số $t$ từ PTTS sẽ thu được PTTQ của đường thẳng.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c7-b19-dang-1',
        title: 'Dạng 1. Viết phương trình tổng quát của đường thẳng',
        method: [
          'Xác định một điểm $M(x_0; y_0)$ thuộc đường thẳng và một vectơ pháp tuyến $\\vec{n} = (a; b) \\ne \\vec{0}$.',
          'Áp dụng công thức: $a(x - x_0) + b(y - y_0) = 0 \\Leftrightarrow ax + by + c = 0$.',
          'Các tình huống hay gặp: đường cao $AH \\perp BC$ nhận $\\overrightarrow{BC}$ làm VTPT; trung trực $AB$ qua trung điểm $M$ nhận $\\overrightarrow{AB}$ làm VTPT; đường cắt $Ox, Oy$ tại $(a;0), (0;b)$ viết dạng $\\frac{x}{a} + \\frac{y}{b} = 1$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Viết phương trình tổng quát của đường trung trực đoạn thẳng $AB$ với $A(1; -2)$ và $B(5; 4)$.',
            solution:
              'Trung điểm của $AB$ là $M(3; 1)$ và $\\overrightarrow{AB} = (4; 6) = 2(2; 3)$.\nĐường trung trực đi qua $M(3; 1)$ và nhận $\\vec{n} = (2; 3)$ làm VTPT:\n$$2(x - 3) + 3(y - 1) = 0 \\Leftrightarrow 2x + 3y - 9 = 0.$$',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Viết phương trình tổng quát đường thẳng $\\Delta$ đi qua $P(2; 3)$ và cắt $Ox, Oy$ tại $A(a; 0), B(0; b)$ sao cho $P$ là trung điểm $AB$.',
            solution:
              'Vì $P(2; 3)$ là trung điểm $AB$ nên $a = 4, b = 6$.\nTheo phương trình đoạn chắn: $\\frac{x}{4} + \\frac{y}{6} = 1 \\Leftrightarrow 3x + 2y - 12 = 0$.',
          },
        ],
      },
      {
        id: 'c7-b19-dang-2',
        title: 'Dạng 2. Viết phương trình tham số và chuyển đổi giữa PTTQ – PTTS',
        method: [
          'Để viết PTTS, xác định điểm $M(x_0; y_0)$ và VTCP $\\vec{u} = (u_1; u_2) \\ne \\vec{0}$, rồi viết $\\begin{cases} x = x_0 + u_1 t \\\\ y = y_0 + u_2 t \\end{cases}$.',
          'Chuyển PTTS sang PTTQ: khử tham số $t$ hoặc đổi $\\vec{u} = (u_1; u_2) \\to \\vec{n} = (-u_2; u_1)$.',
          'Chuyển PTTQ sang PTTS: chọn một điểm $(x_0; y_0)$ thuộc đường thẳng và chọn VTCP $\\vec{u} = (-b; a)$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Chuyển phương trình tham số $d: \\begin{cases} x = 3 - 2t \\\\ y = -1 + 5t \\end{cases}$ sang phương trình tổng quát.',
            solution:
              'Đường thẳng $d$ đi qua $M(3; -1)$ và có VTCP $\\vec{u} = (-2; 5)$, suy ra VTPT $\\vec{n} = (5; 2)$.\nPTTQ của $d$: $5(x - 3) + 2(y + 1) = 0 \\Leftrightarrow 5x + 2y - 13 = 0$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Viết một phương trình tham số của đường thẳng $\\Delta: 3x - 4y + 5 = 0$.',
            solution:
              'Chọn $x = 1 \\Rightarrow y = 2$, nên $A(1; 2) \\in \\Delta$. VTPT $\\vec{n} = (3; -4) \\Rightarrow$ VTCP $\\vec{u} = (4; 3)$.\nPTTS của $\\Delta$: $\\begin{cases} x = 1 + 4t \\\\ y = 2 + 3t \\end{cases}$ ($t \\in \\mathbb{R}$).',
          },
        ],
      },
      {
        id: 'c7-b19-dang-3',
        title: 'Dạng 3. Ứng dụng phương trình đường thẳng trong bài toán thực tế',
        method: [
          'Chọn hệ trục tọa độ $Oxy$ phù hợp với mô hình bài toán (chuyển động thẳng đều, chi phí tuyến tính, sơ đồ vị trí).',
          'Chuyển động thẳng đều xuất phát tại $(x_0; y_0)$ với vận tốc $\\vec{v} = (v_1; v_2)$ có phương trình $\\begin{cases} x = x_0 + v_1 t \\\\ y = y_0 + v_2 t \\end{cases}$.',
          'Giải phương trình theo $t$ hoặc tính tọa độ tại thời điểm yêu cầu rồi đối chiếu ý nghĩa thực tế.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Một tàu thủy xuất phát từ cảng $A(1; 2)$ chuyển động thẳng đều với vận tốc $\\vec{v} = (3; 4)$ (hải lí/giờ). Tìm tọa độ tàu sau $2$ giờ và viết PTTQ quỹ đạo.',
            solution:
              'PT chuyển động: $\\begin{cases} x = 1 + 3t \\\\ y = 2 + 4t \\end{cases}$. Sau $2$ giờ tàu ở $(7; 10)$.\nQuỹ đạo có VTPT $\\vec{n} = (4; -3)$ nên có PTTQ: $4(x - 1) - 3(y - 2) = 0 \\Leftrightarrow 4x - 3y + 2 = 0$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Một xưởng có chi phí cố định $20$ triệu đồng/tháng và chi phí sản xuất $0{,}5$ triệu đồng/sản phẩm. Lập phương trình tổng chi phí $y$ theo số sản phẩm $x$ và tính chi phí khi làm $60$ sản phẩm.',
            solution:
              'Phương trình tổng chi phí: $y = 0{,}5x + 20 \\Leftrightarrow x - 2y + 40 = 0$.\nKhi $x = 60$, tổng chi phí là $y = 0{,}5 \\cdot 60 + 20 = 50$ (triệu đồng).',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 7.1 SGK',
        question:
          'Trong mặt phẳng tọa độ, cho $\\vec{n} = (2; 1)$, $\\vec{v} = (3; 2)$, $A(1; 3)$, $B(-2; 1)$.\na) Lập phương trình tổng quát của đường thẳng $\\Delta_1$ đi qua $A$ và có vectơ pháp tuyến $\\vec{n}$.\nb) Lập phương trình tham số của đường thẳng $\\Delta_2$ đi qua $B$ và có vectơ chỉ phương $\\vec{v}$.\nc) Lập phương trình tham số của đường thẳng $AB$.',
        hint: 'Áp dụng công thức PTTQ, PTTS; với đường thẳng $AB$, tính VTCP $\\overrightarrow{AB}$.',
        solution:
          'a) $\\Delta_1$ qua $A(1; 3)$, VTPT $\\vec{n} = (2; 1)$: $2(x - 1) + 1(y - 3) = 0 \\Leftrightarrow 2x + y - 5 = 0$.\n\nb) $\\Delta_2$ qua $B(-2; 1)$, VTCP $\\vec{v} = (3; 2)$: $\\begin{cases} x = -2 + 3t \\\\ y = 1 + 2t \\end{cases}$ ($t \\in \\mathbb{R}$).\n\nc) $\\overrightarrow{AB} = (-3; -2)$, chọn VTCP $\\vec{u} = (3; 2)$. Đường thẳng $AB$ qua $B(-2; 1)$ có PTTS: $\\begin{cases} x = -2 + 3t \\\\ y = 1 + 2t \\end{cases}$ (trùng $\\Delta_2$).',
        difficulty: 'NB',
        diagramType: 'line_plane',
      },
      {
        number: 'Bài 7.2 SGK',
        question:
          'Lập phương trình tổng quát của các trục tọa độ $Ox$ và $Oy$.',
        hint: 'Trục $Ox$ qua $O(0; 0)$ có VTPT $(0; 1)$; trục $Oy$ qua $O(0; 0)$ có VTPT $(1; 0)$.',
        solution:
          '• Trục $Ox$ đi qua $O(0; 0)$ và có VTPT $\\vec{j} = (0; 1)$ nên có PTTQ: $y = 0$.\n• Trục $Oy$ đi qua $O(0; 0)$ và có VTPT $\\vec{i} = (1; 0)$ nên có PTTQ: $x = 0$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 7.3 SGK',
        question:
          'Cho hai đường thẳng $\\Delta_1: \\begin{cases} x = 1 + 2t \\\\ y = 3 + 5t \\end{cases}$ và $\\Delta_2: 2x + 3y - 5 = 0$.\na) Lập phương trình tổng quát của $\\Delta_1$.\nb) Lập phương trình tham số của $\\Delta_2$.',
        hint: 'Từ VTCP $(2; 5)$ suy ra VTPT $(5; -2)$; từ VTPT $(2; 3)$ suy ra VTCP $(3; -2)$ và chọn điểm $(1; 1) \\in \\Delta_2$.',
        solution:
          'a) $\\Delta_1$ qua $M(1; 3)$, VTCP $(2; 5) \\Rightarrow$ VTPT $(5; -2)$.\nPTTQ của $\\Delta_1$: $5(x - 1) - 2(y - 3) = 0 \\Leftrightarrow 5x - 2y + 1 = 0$.\n\nb) Chọn $N(1; 1) \\in \\Delta_2$, VTCP $\\vec{u}_2 = (3; -2)$.\nPTTS của $\\Delta_2$: $\\begin{cases} x = 1 + 3t \\\\ y = 1 - 2t \\end{cases}$ ($t \\in \\mathbb{R}$).',
        difficulty: 'TH',
      },
      {
        number: 'Bài 7.4 SGK',
        question:
          'Trong mặt phẳng tọa độ, cho tam giác $ABC$ có $A(1; 2)$, $B(3; 0)$ và $C(-2; -1)$.\na) Lập phương trình đường cao kẻ từ $A$.\nb) Lập phương trình đường trung tuyến kẻ từ $B$.',
        hint: 'Đường cao $AH$ nhận $\\overrightarrow{BC}$ làm VTPT. Trung tuyến $BM$ đi qua $B$ và trung điểm $M$ của $AC$.',
        solution:
          'a) $\\overrightarrow{BC} = (-5; -1) \\Rightarrow$ VTPT của $AH$ là $\\vec{n} = (5; 1)$.\nĐường cao $AH$: $5(x - 1) + 1(y - 2) = 0 \\Leftrightarrow 5x + y - 7 = 0$.\n\nb) Trung điểm $M$ của $AC$: $M\\left(-\\frac{1}{2};\\; \\frac{1}{2}\\right)$.\n$\\overrightarrow{BM} = \\left(-\\frac{7}{2};\\; \\frac{1}{2}\\right) \\Rightarrow$ VTCP $(-7; 1)$, VTPT $(1; 7)$.\nPTTS của $BM$: $\\begin{cases} x = 3 - 7t \\\\ y = t \\end{cases}$ (PTTQ: $x + 7y - 3 = 0$).',
        difficulty: 'TH',
        diagramType: 'line_plane',
      },
      {
        number: 'Bài 7.5 SGK',
        question:
          '(Phương trình đoạn chắn) Chứng minh rằng đường thẳng đi qua hai điểm $A(a; 0)$, $B(0; b)$ với $ab \\ne 0$ có phương trình là $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$.',
        hint: 'Tính VTCP $\\overrightarrow{AB} = (-a; b)$, chọn VTPT $(b; a)$ rồi chia cả hai vế cho $ab$.',
        solution:
          'Đường thẳng $AB$ qua $A(a; 0)$, VTCP $\\overrightarrow{AB} = (-a; b) \\Rightarrow$ VTPT $\\vec{n} = (b; a)$.\nPTTQ: $b(x - a) + a(y - 0) = 0 \\Leftrightarrow bx + ay = ab$.\nChia hai vế cho $ab \\ne 0$, ta được $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ (đpcm).',
        difficulty: 'TH',
      },
      {
        number: 'Bài 7.6 SGK',
        question:
          'Theo Google Maps, sân bay Nội Bài có vĩ độ $21{,}2^\\circ$ Bắc, kinh độ $105{,}8^\\circ$ Đông; sân bay Đà Nẵng có vĩ độ $16{,}1^\\circ$ Bắc, kinh độ $108{,}2^\\circ$ Đông. Một máy bay bay thẳng từ Nội Bài đến Đà Nẵng có vị trí tại thời điểm $t$ giờ là $\\begin{cases} x = 21{,}2 - \\dfrac{153}{40}t \\\\ y = 105{,}8 + \\dfrac{9}{5}t \\end{cases}$.\na) Hỏi chuyến bay từ Hà Nội đến Đà Nẵng mất mấy giờ?\nb) Tại thời điểm $1$ giờ kể từ lúc cất cánh, máy bay đã bay qua vĩ tuyến $17$ ($17^\\circ$ Bắc) chưa?',
        hint: 'a) Thay $x = 16{,}1$ tìm $t$. b) Tính $x$ tại $t = 1$ và lưu ý vĩ độ giảm dần từ $21{,}2^\\circ$ xuống $16{,}1^\\circ$.',
        solution:
          'a) Khi đến Đà Nẵng: $21{,}2 - \\frac{153}{40}t = 16{,}1 \\Leftrightarrow \\frac{153}{40}t = 5{,}1 \\Leftrightarrow t = \\frac{4}{3}$ giờ ($1$ giờ $20$ phút $\\approx 1{,}33$ giờ).\nKiểm tra $y = 105{,}8 + \\frac{9}{5} \\cdot \\frac{4}{3} = 108{,}2$ (đúng).\n\nb) Tại $t = 1$: $x = 21{,}2 - \\frac{153}{40} = 17{,}375^\\circ$ Bắc.\nVì máy bay bay từ vĩ độ $21{,}2^\\circ$ Bắc xuống $16{,}1^\\circ$ Bắc và $17{,}375^\\circ > 17^\\circ$ nên tại thời điểm $1$ giờ, máy bay **chưa** bay qua vĩ tuyến $17^\\circ$ Bắc.',
        difficulty: 'VD',
      },
    ],
  },
  {
    id: 'bai-20',
    number: 20,
    title: 'Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách',
    summary:
      'Xét vị trí tương đối giữa hai đường thẳng (cắt nhau, song song, trùng nhau, vuông góc), công thức tính góc giữa hai đường thẳng và khoảng cách từ một điểm đến đường thẳng.',
    diagramType: 'line_plane',
    proTips: [
      'Đường thẳng song song $d: ax + by + c = 0$ có dạng $ax + by + m = 0$ ($m \\ne c$); đường thẳng vuông góc $d$ có dạng $bx - ay + m = 0$.',
      'Khi tính khoảng cách giữa hai đường thẳng song song bằng $\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$, phải đảm bảo hai phương trình có cùng cặp hệ số $(a; b)$.',
    ],
    commonMistakes: [
      'Quên dấu giá trị tuyệt đối ở tử số trong cả công thức góc giữa hai đường thẳng và công thức khoảng cách.',
      'Nhầm góc giữa hai đường thẳng ($0^\\circ \\le \\varphi \\le 90^\\circ$, có $\\cos\\varphi \\ge 0$) với góc giữa hai vectơ ($0^\\circ \\le \\alpha \\le 180^\\circ$).',
    ],
    keyFormulas: [
      {
        name: 'Khoảng cách từ điểm M(x₀; y₀) đến đường thẳng Δ',
        formula: 'd(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}',
        note: 'Với $\\Delta: ax + by + c = 0$.',
      },
      {
        name: 'Góc giữa hai đường thẳng Δ₁ và Δ₂',
        formula: '\\cos(\\Delta_1, \\Delta_2) = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\cdot|\\vec{n}_2|} = \\frac{|a_1 a_2 + b_1 b_2|}{\\sqrt{a_1^2 + b_1^2}\\sqrt{a_2^2 + b_2^2}}',
        note: 'Hai đường thẳng vuông góc khi và chỉ khi $a_1 a_2 + b_1 b_2 = 0$.',
      },
    ],
    theorySections: [
      {
        title: '1. Vị trí tương đối của hai đường thẳng',
        content:
          'Cho $\\Delta_1: a_1 x + b_1 y + c_1 = 0$ và $\\Delta_2: a_2 x + b_2 y + c_2 = 0$. Xét hệ hai phương trình bậc nhất hai ẩn gồm $\\Delta_1$ và $\\Delta_2$ (hoặc so sánh tỉ số hệ số khi $a_2, b_2, c_2 \\ne 0$):',
        bulletPoints: [
          'Cắt nhau $\\Leftrightarrow$ hệ có nghiệm duy nhất ($\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$).',
          'Song song $\\Leftrightarrow$ hệ vô nghiệm ($\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$).',
          'Trùng nhau $\\Leftrightarrow$ hệ có vô số nghiệm ($\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$).',
        ],
      },
      {
        title: '2. Góc và khoảng cách',
        content:
          'Góc giữa hai đường thẳng cắt nhau là góc nhọn (hoặc vuông) tạo bởi chúng; hai đường thẳng song song hoặc trùng nhau có góc bằng $0^\\circ$. Khoảng cách từ điểm $M(x_0; y_0)$ đến đường thẳng $\\Delta$ là độ dài đoạn vuông góc hạ từ $M$ xuống $\\Delta$.',
        bulletPoints: [
          'Diện tích tam giác $ABC$ có thể tính nhanh bằng $S = \\frac{1}{2} BC \\cdot d(A, BC)$.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c7-b20-dang-1',
        title: 'Dạng 1. Xét vị trí tương đối giữa hai đường thẳng và tìm giao điểm (có tham số)',
        method: [
          'Đưa hai đường thẳng về dạng tổng quát $\\Delta_1: a_1 x + b_1 y + c_1 = 0$ và $\\Delta_2: a_2 x + b_2 y + c_2 = 0$.',
          'Kiểm tra điều kiện song song, trùng nhau, cắt nhau, vuông góc ($a_1 a_2 + b_1 b_2 = 0$).',
          'Khi có tham số $m$, xét riêng giá trị làm mẫu bằng $0$ trước khi lập tỉ số.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Tìm $m$ để hai đường thẳng $d_1: mx + y - 1 = 0$ và $d_2: 4x + my - 2 = 0$ song song nhau.',
            solution:
              'Với $m = 0$: $d_1 \\perp d_2$ (loại). Với $m \\ne 0$: $d_1 \\parallel d_2 \\Leftrightarrow \\frac{m}{4} = \\frac{1}{m} \\ne \\frac{-1}{-2}$.\nGiải $m^2 = 4 \\Rightarrow m = \\pm 2$. Loại $m = 2$ (trùng nhau), nhận $m = -2$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Tìm giao điểm của $d_1: \\begin{cases} x = 1 + 2t \\\\ y = -2 + t \\end{cases}$ và $d_2: 3x - y - 10 = 0$.',
            solution:
              'Thay vào $d_2$: $3(1 + 2t) - (-2 + t) - 10 = 0 \\Leftrightarrow 5t = 5 \\Leftrightarrow t = 1$.\nSuy ra giao điểm $I(3; -1)$.',
          },
        ],
      },
      {
        id: 'c7-b20-dang-2',
        title: 'Dạng 2. Tính khoảng cách từ điểm đến đường thẳng và giữa hai đường song song',
        method: [
          'Dùng $d(M, \\Delta) = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
          'Với $\\Delta_1 \\parallel \\Delta_2$, đưa về cùng $(a; b)$ rồi dùng $d(\\Delta_1, \\Delta_2) = \\dfrac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$.',
          'Tính diện tích tam giác: $S_{\\triangle ABC} = \\dfrac{1}{2} BC \\cdot d(A, BC)$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Tính khoảng cách giữa hai đường song song $\\Delta_1: 3x - 4y + 2 = 0$ và $\\Delta_2: 6x - 8y - 16 = 0$.',
            solution:
              'Đưa $\\Delta_2$ về $3x - 4y - 8 = 0$. Khi đó $d(\\Delta_1, \\Delta_2) = \\frac{|2 - (-8)|}{\\sqrt{3^2 + (-4)^2}} = \\frac{10}{5} = 2$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Viết PTTQ đường thẳng $\\Delta \\parallel d: 5x - 12y + 1 = 0$ và cách $M(1; 2)$ một khoảng bằng $3$.',
            solution:
              '$\\Delta: 5x - 12y + c = 0$ ($c \\ne 1$). Ta có $\\frac{|5 - 24 + c|}{13} = 3 \\Leftrightarrow |c - 19| = 39 \\Leftrightarrow c = 58$ hoặc $c = -20$.\nVậy $5x - 12y + 58 = 0$ và $5x - 12y - 20 = 0$.',
          },
        ],
      },
      {
        id: 'c7-b20-dang-3',
        title: 'Dạng 3. Tính góc giữa hai đường thẳng và lập phương trình đường thẳng tạo góc cho trước',
        method: [
          'Tính $\\cos(\\Delta_1, \\Delta_2) = \\dfrac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\cdot |\\vec{n}_2|} = \\dfrac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1|\\cdot |\\vec{u}_2|}$.',
          'Lập $\\Delta$ qua $M$ tạo với $d$ góc $\\alpha$: gọi VTPT $\\vec{n} = (a; b)$, giải phương trình đẳng cấp bậc hai theo $a, b$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tính góc giữa $d_1: x - 2y + 1 = 0$ và $d_2: 3x - y + 5 = 0$.',
            solution:
              '$\\cos(d_1, d_2) = \\frac{|1\\cdot 3 + (-2)(-1)|}{\\sqrt{5}\\sqrt{10}} = \\frac{5}{5\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Rightarrow (d_1, d_2) = 45^\\circ$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Viết phương trình đường thẳng $\\Delta$ qua $A(1; 0)$ tạo với $d: x - y + 2 = 0$ góc $45^\\circ$.',
            solution:
              'Gọi VTPT $\\vec{n} = (a; b)$. Ta có $\\frac{|a - b|}{\\sqrt{a^2 + b^2}\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Leftrightarrow |a - b| = \\sqrt{a^2 + b^2} \\Leftrightarrow ab = 0$.\n• $a = 0 \\Rightarrow y = 0$; • $b = 0 \\Rightarrow x - 1 = 0$.',
          },
        ],
      },
      {
        id: 'c7-b20-dang-4',
        title: 'Dạng 4. Hình chiếu vuông góc, điểm đối xứng và tìm điểm thuộc đường thẳng',
        method: [
          'Tham số hóa điểm $M \\in \\Delta$ bằng 1 ẩn $t$.',
          'Hình chiếu $H$ của $A$ lên $\\Delta$ là giao điểm của $\\Delta$ và đường thẳng qua $A$ vuông góc $\\Delta$.',
          'Điểm đối xứng $A\'$ của $A$ qua $\\Delta$ thỏa $x_{A\'} = 2x_H - x_A$, $y_{A\'} = 2y_H - y_A$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Tìm hình chiếu $H$ và điểm đối xứng $A\'$ của $A(3; 1)$ qua $\\Delta: x + 2y - 10 = 0$.',
            solution:
              'Đường qua $A$ vuông góc $\\Delta$: $2x - y - 5 = 0$.\nGiải hệ với $\\Delta$: $H(4; 3)$. Điểm đối xứng $A\'(2\\cdot 4 - 3;\\; 2\\cdot 3 - 1) = A\'(5; 5)$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Tìm $M \\in \\Delta: x - y + 1 = 0$ sao cho $M$ cách đều $A(1; 0)$ và $B(3; 4)$.',
            solution:
              'Gọi $M(t; t + 1) \\in \\Delta$. Từ $MA^2 = MB^2 \\Leftrightarrow (t - 1)^2 + (t + 1)^2 = (t - 3)^2 + (t - 3)^2 \\Leftrightarrow 12t = 16 \\Leftrightarrow t = \\frac{4}{3}$.\nVậy $M\\left(\\frac{4}{3};\\; \\frac{7}{3}\\right)$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 7.7 SGK',
        question:
          'Xét vị trí tương đối giữa các cặp đường thẳng sau:\na) $\\Delta_1: 3\\sqrt{2}x + \\sqrt{2}y - \\sqrt{3} = 0$ và $\\Delta_2: 6x + 2y - \\sqrt{6} = 0$;\nb) $d_1: x - \\sqrt{3}y + 2 = 0$ và $d_2: \\sqrt{3}x - 3y + 2 = 0$;\nc) $m_1: x - 2y + 1 = 0$ và $m_2: 3x + y - 2 = 0$.',
        hint: 'So sánh tỉ số các hệ số $\\frac{a_1}{a_2}$, $\\frac{b_1}{b_2}$, $\\frac{c_1}{c_2}$.',
        solution:
          'a) $\\frac{3\\sqrt{2}}{6} = \\frac{\\sqrt{2}}{2} = \\frac{-\\sqrt{3}}{-\\sqrt{6}} \\Rightarrow \\Delta_1$ và $\\Delta_2$ **trùng nhau**.\n\nb) $\\frac{1}{\\sqrt{3}} = \\frac{-\\sqrt{3}}{-3} \\ne \\frac{2}{2} \\Rightarrow d_1$ và $d_2$ **song song**.\n\nc) $\\frac{1}{3} \\ne \\frac{-2}{1} \\Rightarrow m_1$ và $m_2$ **cắt nhau** tại $\\left(\\frac{3}{7};\\; \\frac{5}{7}\\right)$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 7.8 SGK',
        question:
          'Tính góc giữa các cặp đường thẳng sau:\na) $\\Delta_1: \\sqrt{3}x + y - 4 = 0$ và $\\Delta_2: x + \\sqrt{3}y + 3 = 0$;\nb) $d_1: \\begin{cases} x = -1 + 2t \\\\ y = 3 + 4t \\end{cases}$ và $d_2: \\begin{cases} x = 3 + s \\\\ y = 1 - 3s \\end{cases}$ ($t, s$ là các tham số).',
        hint: 'Câu a dùng cặp VTPT; câu b dùng cặp VTCP $\\vec{u}_1 = (2; 4), \\vec{u}_2 = (1; -3)$.',
        solution:
          'a) $\\cos(\\Delta_1, \\Delta_2) = \\frac{|\\sqrt{3}\\cdot 1 + 1\\cdot \\sqrt{3}|}{\\sqrt{4}\\sqrt{4}} = \\frac{\\sqrt{3}}{2} \\Rightarrow (\\Delta_1, \\Delta_2) = 30^\\circ$.\n\nb) $\\cos(d_1, d_2) = \\frac{|2\\cdot 1 + 4(-3)|}{\\sqrt{20}\\sqrt{10}} = \\frac{10}{10\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Rightarrow (d_1, d_2) = 45^\\circ$.',
        difficulty: 'TH',
        diagramType: 'line_plane',
      },
      {
        number: 'Bài 7.9 SGK',
        question:
          'Trong mặt phẳng tọa độ $Oxy$, cho điểm $A(-2; 0)$ và đường thẳng $\\Delta: x + y - 4 = 0$.\na) Tính khoảng cách từ điểm $A$ đến đường thẳng $\\Delta$.\nb) Lập phương trình đường thẳng đi qua $M(-1; 0)$ và song song với $\\Delta$.\nc) Lập phương trình đường thẳng đi qua $N(3; 0)$ và vuông góc với $\\Delta$.',
        solution:
          'a) $d(A, \\Delta) = \\frac{|-2 + 0 - 4|}{\\sqrt{1^2 + 1^2}} = \\frac{6}{\\sqrt{2}} = 3\\sqrt{2}$.\n\nb) Đường $d_1 \\parallel \\Delta$ có dạng $x + y + c = 0$. Thay $M(-1; 0)$ được $c = 1 \\Rightarrow d_1: x + y + 1 = 0$.\n\nc) Đường $d_2 \\perp \\Delta$ qua $N(3; 0)$ nhận VTPT $(1; -1)$: $1(x - 3) - 1(y - 0) = 0 \\Leftrightarrow x - y - 3 = 0$ (hoặc $\\begin{cases} x = 3 + t \\\\ y = t \\end{cases}$).',
        difficulty: 'TH',
        diagramType: 'line_plane',
      },
      {
        number: 'Bài 7.10 SGK',
        question:
          'Trong mặt phẳng tọa độ, cho tam giác $ABC$ có $A(1; 0)$, $B(3; 2)$ và $C(-2; 1)$.\na) Tính độ dài đường cao kẻ từ đỉnh $A$ của tam giác $ABC$.\nb) Tính diện tích tam giác $ABC$.',
        hint: 'Viết PTTQ của $BC$, sau đó tính $h_A = d(A, BC)$ và $S = \\frac{1}{2} BC \\cdot h_A$.',
        solution:
          'a) $\\overrightarrow{BC} = (-5; -1) \\Rightarrow$ VTPT của $BC$ là $(1; -5)$. PTTQ của $BC$: $1(x - 3) - 5(y - 2) = 0 \\Leftrightarrow x - 5y + 7 = 0$.\nĐộ dài đường cao kẻ từ $A(1; 0)$:\n$$h_A = d(A, BC) = \\frac{|1 - 5(0) + 7|}{\\sqrt{1^2 + (-5)^2}} = \\frac{8}{\\sqrt{26}} = \\frac{4\\sqrt{26}}{13}.$$\n\nb) Độ dài $BC = \\sqrt{(-5)^2 + (-1)^2} = \\sqrt{26}$.\nDiện tích tam giác $ABC$: $S = \\frac{1}{2} \\cdot \\sqrt{26} \\cdot \\frac{8}{\\sqrt{26}} = 4$.',
        difficulty: 'TH',
        diagramType: 'line_plane',
      },
      {
        number: 'Bài 7.11 SGK',
        question:
          'Chứng minh rằng hai đường thẳng $d: y = ax + b$ ($a \\ne 0$) và $d\': y = a\'x + b\'$ ($a\' \\ne 0$) vuông góc với nhau khi và chỉ khi $aa\' = -1$.',
        solution:
          'Viết lại dạng tổng quát: $d: ax - y + b = 0$ có VTPT $\\vec{n} = (a; -1)$; $d\': a\'x - y + b\' = 0$ có VTPT $\\vec{n}\' = (a\'; -1)$.\nTa có $d \\perp d\' \\Leftrightarrow \\vec{n}\\cdot\\vec{n}\' = 0 \\Leftrightarrow aa\' + (-1)(-1) = 0 \\Leftrightarrow aa\' = -1$ (đpcm).',
        difficulty: 'TH',
      },
      {
        number: 'Bài 7.12 SGK',
        question:
          'Trong mặt phẳng tọa độ, một tín hiệu âm thanh phát đi từ một vị trí và được ba thiết bị đặt tại $O(0; 0)$, $A(1; 0)$, $B(1; 3)$ nhận được cùng một thời điểm. Xác định vị trí phát tín hiệu âm thanh.',
        solution:
          'Gọi $I(x; y)$ là vị trí phát tín hiệu. Do tín hiệu đến $O, A, B$ cùng lúc nên $IO = IA = IB$.\n• $IO^2 = IA^2 \\Leftrightarrow x^2 + y^2 = (x - 1)^2 + y^2 \\Leftrightarrow x = \\frac{1}{2}$.\n• $IA^2 = IB^2 \\Leftrightarrow (x - 1)^2 + y^2 = (x - 1)^2 + (y - 3)^2 \\Leftrightarrow y = \\frac{3}{2}$.\nVậy vị trí phát tín hiệu là $I\\left(\\frac{1}{2};\\; \\frac{3}{2}\\right)$.',
        difficulty: 'VD',
        diagramType: 'line_plane',
      },
    ],
  },
  {
    id: 'bai-21',
    number: 21,
    title: 'Đường tròn trong mặt phẳng tọa độ',
    summary:
      'Phương trình đường tròn tâm $I(a; b)$, bán kính $R$: $(x - a)^2 + (y - b)^2 = R^2$; dạng khai triển $x^2 + y^2 - 2ax - 2by + c = 0$ ($a^2 + b^2 - c > 0$) và phương trình tiếp tuyến tại điểm $M_0$ thuộc đường tròn.',
    diagramType: 'circle_plane',
    proTips: [
      'Muốn tìm tâm $I(a; b)$ từ phương trình khai triển $x^2 + y^2 + Ax + By + C = 0$, chỉ cần chia các hệ số của $x$ và $y$ cho $-2$: $a = -\\frac{A}{2},\\; b = -\\frac{B}{2}$.',
      'Đường tròn tâm $I$ tiếp xúc với đường thẳng $\\Delta$ khi và chỉ khi bán kính $R = d(I, \\Delta)$.',
    ],
    commonMistakes: [
      'Nhầm $R$ với $R^2$ ở vế phải phương trình $(x - a)^2 + (y - b)^2 = R^2$.',
      'Quên kiểm tra điều kiện $a^2 + b^2 - c > 0$ khi xét phương trình dạng khai triển có phải đường tròn hay không.',
    ],
    keyFormulas: [
      {
        name: 'Phương trình chính tắc đường tròn',
        formula: '(x - a)^2 + (y - b)^2 = R^2',
        note: 'Đường tròn có tâm $I(a; b)$ và bán kính $R > 0$.',
      },
      {
        name: 'Phương trình đường tròn dạng khai triển',
        formula: 'x^2 + y^2 - 2ax - 2by + c = 0 \\quad (a^2 + b^2 - c > 0)',
        note: 'Tâm $I(a; b)$ và bán kính $R = \\sqrt{a^2 + b^2 - c}$.',
      },
      {
        name: 'Phương trình tiếp tuyến tại M₀(x₀; y₀) ∈ (C)',
        formula: '(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0',
        note: 'Tiếp tuyến đi qua $M_0$ và nhận $\\overrightarrow{IM_0} = (x_0 - a; y_0 - b)$ làm VTPT.',
      },
    ],
    theorySections: [
      {
        title: '1. Phương trình đường tròn',
        content:
          'Điểm $M(x; y)$ thuộc đường tròn tâm $I(a; b)$, bán kính $R$ khi và chỉ khi $IM = R \\Leftrightarrow (x - a)^2 + (y - b)^2 = R^2$. Khi khai triển ra, ta được $x^2 + y^2 - 2ax - 2by + c = 0$ với $c = a^2 + b^2 - R^2$.',
        bulletPoints: [
          'Đường tròn đường kính $AB$ có tâm là trung điểm $I$ của $AB$ và bán kính $R = \\frac{AB}{2}$.',
          'Đường tròn đi qua ba điểm không thẳng hàng $A, B, C$ xác định duy nhất bằng cách lập hệ 3 phương trình tìm $a, b, c$.',
        ],
      },
      {
        title: '2. Phương trình tiếp tuyến của đường tròn',
        content:
          'Tiếp tuyến của đường tròn $(C)$ tâm $I(a; b)$ tại điểm $M_0(x_0; y_0) \\in (C)$ vuông góc với bán kính $IM_0$, nên nhận $\\overrightarrow{IM_0} = (x_0 - a; y_0 - b)$ làm vectơ pháp tuyến.',
        bulletPoints: [
          'Nếu viết tiếp tuyến đi qua một điểm nằm ngoài đường tròn hoặc song song/vuông góc với đường thẳng cho trước, ta sử dụng điều kiện tiếp xúc $d(I, \\Delta) = R$.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c7-b21-dang-1',
        title: 'Dạng 1. Nhận dạng phương trình đường tròn, tìm tâm và bán kính (có tham số)',
        method: [
          'Điều kiện cần: hệ số $x^2, y^2$ bằng nhau (khác $0$) và không có hạng tử $xy$.',
          'Chia về dạng $x^2 + y^2 - 2ax - 2by + c = 0$, kiểm tra $a^2 + b^2 - c > 0$.',
          'Tâm $I(a; b)$ và bán kính $R = \\sqrt{a^2 + b^2 - c}$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm tâm và bán kính của $(C): 2x^2 + 2y^2 - 8x + 12y - 6 = 0$.',
            solution:
              'Chia cho $2$: $x^2 + y^2 - 4x + 6y - 3 = 0 \\Rightarrow a = 2, b = -3, c = -3$.\n$R = \\sqrt{4 + 9 + 3} = 4$. Vậy $I(2; -3), R = 4$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Tìm $m$ để $x^2 + y^2 - 2mx + 4(m - 1)y + 5m^2 - 6m = 0$ là phương trình đường tròn.',
            solution:
              'Ta có $a = m, b = -2m + 2, c = 5m^2 - 6m$.\nĐiều kiện $a^2 + b^2 - c > 0 \\Leftrightarrow m^2 + (4m^2 - 8m + 4) - (5m^2 - 6m) > 0 \\Leftrightarrow -2m + 4 > 0 \\Leftrightarrow m < 2$.',
          },
        ],
      },
      {
        id: 'c7-b21-dang-2',
        title: 'Dạng 2. Lập phương trình đường tròn',
        method: [
          'Tìm tâm $I(a; b)$ và bán kính $R$: qua điểm $A$ ($R = IA$); đường kính $AB$ ($I$ là trung điểm $AB$, $R = \\frac{AB}{2}$); tiếp xúc $\\Delta$ ($R = d(I, \\Delta)$).',
          'Ngoại tiếp $\\triangle ABC$: dùng dạng $x^2 + y^2 - 2ax - 2by + c = 0$ và giải hệ $3$ ẩn.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Viết PT đường tròn tâm $I(-1; 3)$ tiếp xúc đường thẳng $\\Delta: 3x + 4y - 4 = 0$.',
            solution:
              '$R = d(I, \\Delta) = \\frac{|-3 + 12 - 4|}{5} = 1$. Phương trình: $(x + 1)^2 + (y - 3)^2 = 1$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Viết PT đường tròn có tâm $I$ nằm trên $d: x - y - 1 = 0$ và đi qua $A(1; 2), B(5; 0)$.',
            solution:
              'Gọi $I(t; t - 1) \\in d$. Từ $IA^2 = IB^2 \\Leftrightarrow (t - 1)^2 + (t - 3)^2 = (t - 5)^2 + (t - 1)^2 \\Leftrightarrow (t - 3)^2 = (t - 5)^2 \\Leftrightarrow t = 4$.\nSuy ra $I(4; 3), R = IA = \\sqrt{10} \\Rightarrow (x - 4)^2 + (y - 3)^2 = 10$.',
          },
        ],
      },
      {
        id: 'c7-b21-dang-3',
        title: 'Dạng 3. Viết phương trình tiếp tuyến của đường tròn',
        method: [
          'Tại $M_0(x_0; y_0) \\in (C)$: $(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0$.',
          'Song song/vuông góc với $d$ hoặc qua điểm ngoài $P$: dùng điều kiện tiếp xúc $d(I, \\Delta) = R$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Viết PT tiếp tuyến của $(C): (x - 1)^2 + (y + 2)^2 = 25$ song song $d: 3x - 4y + 1 = 0$.',
            solution:
              'Tiếp tuyến $\\Delta: 3x - 4y + m = 0$ ($m \\ne 1$). Từ $d(I, \\Delta) = 5 \\Leftrightarrow \\frac{|11 + m|}{5} = 5 \\Leftrightarrow m = 14$ hoặc $m = -36$.\nVậy $3x - 4y + 14 = 0$ và $3x - 4y - 36 = 0$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Viết PT các tiếp tuyến kẻ từ $P(4; 3)$ đến đường tròn $(C): x^2 + y^2 = 9$.',
            solution:
              'Gọi $\\Delta: a(x - 4) + b(y - 3) = 0$. Từ $d(O, \\Delta) = 3 \\Leftrightarrow (4a + 3b)^2 = 9(a^2 + b^2) \\Leftrightarrow a(7a + 24b) = 0$.\n• $a = 0 \\Rightarrow y - 3 = 0$. • $a = 24, b = -7 \\Rightarrow 24x - 7y - 75 = 0$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 7.13 SGK',
        question:
          'Tìm tâm và bán kính của đường tròn $(C)$ có phương trình: $(x + 3)^2 + (y - 3)^2 = 36$.',
        solution:
          'Phương trình $(x - (-3))^2 + (y - 3)^2 = 6^2$ cho tâm $I(-3; 3)$ và bán kính $R = 6$.',
        difficulty: 'NB',
        diagramType: 'circle_plane',
      },
      {
        number: 'Bài 7.14 SGK',
        question:
          'Hãy cho biết phương trình nào dưới đây là phương trình của một đường tròn và tìm tâm, bán kính của đường tròn tương ứng:\na) $x^2 + y^2 + xy + 4x - 2 = 0$;\nb) $x^2 + y^2 - 2y - 4x + 5 = 0$;\nc) $x^2 + y^2 + 6x - 8y + 1 = 0$.',
        solution:
          'a) Không phải phương trình đường tròn vì có hạng tử $xy$.\n\nb) Có $a = 2, b = 1, c = 5 \\Rightarrow a^2 + b^2 - c = 4 + 1 - 5 = 0$, nên **không phải** phương trình đường tròn.\n\nc) Có $a = -3, b = 4, c = 1 \\Rightarrow a^2 + b^2 - c = 24 > 0$. Là đường tròn tâm $I(-3; 4)$, bán kính $R = 2\\sqrt{6}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 7.15 SGK',
        question:
          'Lập phương trình đường tròn $(C)$ trong các trường hợp sau:\na) Có tâm $I(-2; 5)$ và bán kính $R = 7$;\nb) Có tâm $I(1; -2)$ và đi qua điểm $A(-2; 2)$;\nc) Có đường kính $AB$, với $A(-1; -3)$, $B(-3; 5)$;\nd) Có tâm $I(1; 3)$ và tiếp xúc với đường thẳng $x + 2y + 3 = 0$.',
        solution:
          'a) $(x + 2)^2 + (y - 5)^2 = 49$.\n\nb) $R = IA = \\sqrt{(-3)^2 + 4^2} = 5 \\Rightarrow (x - 1)^2 + (y + 2)^2 = 25$.\n\nc) Trung điểm $AB$ là $I(-2; 1)$, $R = IA = \\sqrt{1 + 16} = \\sqrt{17} \\Rightarrow (x + 2)^2 + (y - 1)^2 = 17$.\n\nd) $R = d(I, \\Delta) = \\frac{|1 + 6 + 3|}{\\sqrt{5}} = 2\\sqrt{5} \\Rightarrow (x - 1)^2 + (y - 3)^2 = 20$.',
        difficulty: 'TH',
        diagramType: 'circle_plane',
      },
      {
        number: 'Bài 7.16 SGK',
        question:
          'Trong mặt phẳng tọa độ, cho tam giác $ABC$ có $A(6; -2)$, $B(4; 2)$, $C(5; -5)$. Viết phương trình đường tròn ngoại tiếp tam giác đó.',
        solution:
          'Gọi $(C): x^2 + y^2 - 2ax - 2by + c = 0$. Thay $A, B, C$ vào ta có hệ:\n$$\\begin{cases} 12a - 4b - c = 40 \\\\ 8a + 4b - c = 20 \\\\ 10a - 10b - c = 50 \\end{cases} \\Leftrightarrow \\begin{cases} a = 1 \\\\ b = -2 \\\\ c = -20 \\end{cases}.$$\nVậy $(C): x^2 + y^2 - 2x + 4y - 20 = 0$ hay $(x - 1)^2 + (y + 2)^2 = 25$.',
        difficulty: 'VD',
        diagramType: 'circle_plane',
      },
      {
        number: 'Bài 7.17 SGK',
        question:
          'Cho đường tròn $(C)$ có phương trình $x^2 + y^2 + 2x - 4y + 4 = 0$. Viết phương trình tiếp tuyến của $(C)$ tại điểm $M(0; 2)$.',
        solution:
          'Tâm $I(-1; 2)$, điểm $M(0; 2) \\in (C)$ nên VTPT của tiếp tuyến là $\\overrightarrow{IM} = (1; 0)$.\nPhương trình tiếp tuyến: $1(x - 0) + 0(y - 2) = 0 \\Leftrightarrow x = 0$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 7.18 SGK',
        question:
          'Một chuyển động tròn có vị trí tại thời điểm $t$ ($0 \\le t \\le 180$) là $(2 + \\sin t^\\circ;\\; 4 + \\cos t^\\circ)$.\na) Tìm vị trí ban đầu và vị trí kết thúc của chuyển động.\nb) Chứng minh quỹ đạo là một phần đường tròn tâm $I(2; 4)$ bán kính $1$ và chỉ rõ phần đường tròn đó.',
        solution:
          'a) Ban đầu ($t = 0$): $(2; 5)$. Kết thúc ($t = 180$): $(2; 3)$.\n\nb) Ta có $(x - 2)^2 + (y - 4)^2 = \\sin^2 t^\\circ + \\cos^2 t^\\circ = 1$. Với $0 \\le t \\le 180$ thì $\\sin t^\\circ \\ge 0 \\Rightarrow x \\ge 2$.\nVậy quỹ đạo là **nửa bên phải** ($x \\ge 2$) của đường tròn $(x - 2)^2 + (y - 4)^2 = 1$.',
        difficulty: 'VD',
        diagramType: 'circle_plane',
      },
    ],
  },
  {
    id: 'bai-22',
    number: 22,
    title: 'Ba đường conic',
    summary:
      'Định nghĩa hình học, phương trình chính tắc và các yếu tố đặc trưng (đỉnh, tiêu điểm, tiêu cự, đường chuẩn) của ba đường conic: Elip, Hypebol và Parabol.',
    diagramType: 'conics',
    proTips: [
      'Phân biệt ngay liên hệ $a, b, c$: Trong Elip ($a$ lớn nhất) thì $c^2 = a^2 - b^2$; trong Hypebol ($c$ lớn nhất) thì $c^2 = a^2 + b^2$.',
      'Với Parabol $y^2 = 2px$ ($p > 0$): tiêu điểm $F\\left(\\frac{p}{2}; 0\\right)$ và đường chuẩn $\\Delta: x = -\\frac{p}{2}$ luôn đối xứng nhau qua gốc $O$.',
    ],
    commonMistakes: [
      'Nhầm lẫn giữa độ dài trục lớn ($2a$), tiêu cự ($2c$) với bán trục lớn ($a$), nửa tiêu cự ($c$).',
      'Nhầm công thức $c^2 = a^2 - b^2$ của elip sang hypebol (đúng ra hypebol là $c^2 = a^2 + b^2$).',
    ],
    keyFormulas: [
      {
        name: 'Phương trình chính tắc Elip',
        formula: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\quad (a > b > 0,\\; c^2 = a^2 - b^2)',
        note: 'Định nghĩa: $MF_1 + MF_2 = 2a$. Tiêu điểm $F_1(-c; 0), F_2(c; 0)$.',
      },
      {
        name: 'Phương trình chính tắc Hypebol',
        formula: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\quad (a, b > 0,\\; c^2 = a^2 + b^2)',
        note: 'Định nghĩa: $|MF_1 - MF_2| = 2a$. Tiêu điểm $F_1(-c; 0), F_2(c; 0)$.',
      },
      {
        name: 'Phương trình chính tắc Parabol',
        formula: 'y^2 = 2px \\quad (p > 0)',
        note: 'Tiêu điểm $F\\left(\\frac{p}{2}; 0\\right)$, đường chuẩn $\\Delta: x = -\\frac{p}{2}$, tham số tiêu $p$.',
      },
    ],
    theorySections: [
      {
        title: '1. Elip và Hypebol',
        content:
          'Elip là tập hợp các điểm $M$ sao cho tổng khoảng cách $MF_1 + MF_2 = 2a$ ($2a > F_1 F_2 = 2c$). Hypebol là tập hợp các điểm $M$ sao cho trị tuyệt đối hiệu khoảng cách $|MF_1 - MF_2| = 2a$ ($0 < 2a < F_1 F_2 = 2c$).',
        bulletPoints: [
          'Elip có trục lớn $2a$, trục nhỏ $2b$, tiêu cự $2c$ và $4$ đỉnh $(\\pm a; 0), (0; \\pm b)$.',
          'Hypebol có trục thực $2a$, trục ảo $2b$, tiêu cự $2c$ và $2$ đỉnh $(\\pm a; 0)$.',
        ],
      },
      {
        title: '2. Parabol và ý nghĩa thực tiễn',
        content:
          'Parabol là tập hợp các điểm $M$ cách đều một điểm cố định $F$ (tiêu điểm) và một đường thẳng cố định $\\Delta$ không đi qua $F$ (đường chuẩn): $MF = d(M, \\Delta)$.',
        bulletPoints: [
          'Ba đường conic xuất hiện rộng rãi trong quỹ đạo chuyển động của hành tinh, sao chổi (định luật Kepler), thiết kế vòm cầu, chảo ăng-ten và tháp làm mát.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c7-b22-dang-1',
        title: 'Dạng 1. Xác định các yếu tố và lập phương trình chính tắc Elip',
        method: [
          'Từ $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b > 0$): tính $c = \\sqrt{a^2 - b^2}$, tiêu điểm $F_{1,2}(\\pm c; 0)$, tiêu cự $2c$, trục lớn $2a$, trục nhỏ $2b$.',
          'Để lập PT chính tắc, tìm $a^2, b^2$ từ các giả thiết về đỉnh, tiêu điểm, điểm thuộc elip.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Lập PT chính tắc elip $(E)$ có độ dài trục lớn $10$ và tiêu cự $6$.',
            solution:
              '$a = 5, c = 3 \\Rightarrow b^2 = a^2 - c^2 = 16$. Phương trình: $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Lập PT chính tắc elip $(E)$ đi qua $B(0; 3)$ và có một tiêu điểm $F_2(4; 0)$.',
            solution:
              'Ta có $b = 3, c = 4 \\Rightarrow a^2 = b^2 + c^2 = 25$. Phương trình: $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$.',
          },
        ],
      },
      {
        id: 'c7-b22-dang-2',
        title: 'Dạng 2. Xác định các yếu tố và lập phương trình chính tắc Hypebol',
        method: [
          'Từ $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$: tính $c = \\sqrt{a^2 + b^2}$, tiêu điểm $(\\pm c; 0)$, tiêu cự $2c$, $|MF_1 - MF_2| = 2a$.',
          'Tìm $a^2, b^2$ dựa vào $c^2 = a^2 + b^2$ và tọa độ điểm thuộc $(H)$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Lập PT chính tắc hypebol $(H)$ có tiêu điểm $F_2(5; 0)$ và đi qua $A(3; 0)$.',
            solution:
              '$a = 3, c = 5 \\Rightarrow b^2 = c^2 - a^2 = 16$. Phương trình: $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Cho $(H): \\frac{x^2}{9} - \\frac{y^2}{16} = 1$ và $M \\in (H)$ có $MF_1 = 10$. Tính $MF_2$.',
            solution:
              'Ta có $2a = 6 \\Rightarrow |10 - MF_2| = 6 \\Leftrightarrow MF_2 = 4$ hoặc $MF_2 = 16$ (đều thỏa $MF_1 + MF_2 > 2c = 10$).',
          },
        ],
      },
      {
        id: 'c7-b22-dang-3',
        title: 'Dạng 3. Xác định các yếu tố và lập phương trình chính tắc Parabol',
        method: [
          'Từ $y^2 = 2px$ ($p > 0$): tiêu điểm $F\\left(\\frac{p}{2}; 0\\right)$, đường chuẩn $\\Delta: x = -\\frac{p}{2}$, khoảng cách từ $F$ đến $\\Delta$ bằng $p$.',
          'Bán kính qua tiêu của $M(x_0; y_0) \\in (P)$ là $MF = x_0 + \\frac{p}{2}$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Lập PT chính tắc parabol $(P)$ biết khoảng cách từ tiêu điểm đến đường chuẩn bằng $6$.',
            solution: 'Ta có $p = 6 \\Rightarrow 2p = 12$. Vậy $(P): y^2 = 12x$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Cho $(P): y^2 = 4x$. Tìm $M \\in (P)$ sao cho $MF = 5$.',
            solution:
              '$p = 2 \\Rightarrow MF = x_0 + 1 = 5 \\Rightarrow x_0 = 4 \\Rightarrow y_0 = \\pm 4$. Vậy $M(4; 4)$ hoặc $M(4; -4)$.',
          },
        ],
      },
      {
        id: 'c7-b22-dang-4',
        title: 'Dạng 4. Ứng dụng thực tế ba đường conic',
        method: [
          'Đặt hệ trục $Oxy$ sao cho đường conic thực tế (vòm hầm elip, tháp làm nguội hypebol, chảo parabol) có phương trình chính tắc.',
          'Chuyển kích thước thực tế thành tọa độ điểm để tìm $a, b$ hoặc $p$, rồi tính đại lượng yêu cầu.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Một hầm nửa elip rộng đáy $16\\text{ m}$, cao giữa $6\\text{ m}$. Tính chiều cao hầm tại vị trí cách tâm đáy $4\\text{ m}$.',
            solution:
              'PT elip $\\frac{x^2}{64} + \\frac{y^2}{36} = 1$ ($y \\ge 0$). Tại $x = 4$: $y = 6\\sqrt{1 - \\frac{16}{64}} = 3\\sqrt{3} \\approx 5{,}2\\text{ m}$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Chảo parabol rộng miệng $4\\text{ m}$, sâu $0{,}5\\text{ m}$. Tiêu điểm $F$ cách đỉnh chảo bao nhiêu mét?',
            solution:
              '$(P): y^2 = 2px$ qua $(0{,}5; 2) \\Rightarrow 4 = p \\Rightarrow OF = \\frac{p}{2} = 2\\text{ m}$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 7.19 SGK',
        question:
          'Xác định tọa độ các tiêu điểm và tiêu cự của elip $\\dfrac{x^2}{36} + \\dfrac{y^2}{9} = 1$.',
        solution:
          '$a^2 = 36, b^2 = 9 \\Rightarrow c = \\sqrt{27} = 3\\sqrt{3}$.\nTiêu điểm $F_1(-3\\sqrt{3}; 0), F_2(3\\sqrt{3}; 0)$; tiêu cự $2c = 6\\sqrt{3}$.',
        difficulty: 'NB',
        diagramType: 'conics',
      },
      {
        number: 'Bài 7.20 SGK',
        question:
          'Xác định tọa độ các tiêu điểm và tiêu cự của hypebol $\\dfrac{x^2}{7} - \\dfrac{y^2}{9} = 1$.',
        solution:
          '$a^2 = 7, b^2 = 9 \\Rightarrow c = \\sqrt{7 + 9} = 4$.\nTiêu điểm $F_1(-4; 0), F_2(4; 0)$; tiêu cự $2c = 8$.',
        difficulty: 'NB',
        diagramType: 'conics',
      },
      {
        number: 'Bài 7.21 SGK',
        question:
          'Xác định tọa độ tiêu điểm và phương trình đường chuẩn của parabol $y^2 = 8x$.',
        solution:
          '$2p = 8 \\Rightarrow p = 4 \\Rightarrow \\frac{p}{2} = 2$. Tiêu điểm $F(2; 0)$; đường chuẩn $\\Delta: x = -2$.',
        difficulty: 'NB',
        diagramType: 'conics',
      },
      {
        number: 'Bài 7.22 SGK',
        question:
          'Lập phương trình chính tắc của elip đi qua $A(5; 0)$ và có một tiêu điểm $F_2(3; 0)$.',
        solution:
          '$a = 5, c = 3 \\Rightarrow b^2 = 25 - 9 = 16$. Phương trình chính tắc: $\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 7.23 SGK',
        question: 'Lập phương trình chính tắc của parabol đi qua điểm $M(2; 4)$.',
        solution:
          'Thay $M(2; 4)$ vào $y^2 = 2px$: $16 = 4p \\Rightarrow p = 4$. Phương trình chính tắc: $y^2 = 8x$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 7.24 SGK',
        question:
          'Hai trạm phát sóng vô tuyến $A, B$ đặt cách nhau $300\\text{ km}$. Một con tàu nhận được tín hiệu từ $A$ sớm hơn $B$ một khoảng thời gian ứng với hiệu khoảng cách $PB - PA = 146\\text{ km}$. Chọn hệ trục $Oxy$ sao cho $A(-150; 0), B(150; 0)$ (đơn vị $1\\text{ km}$). Viết phương trình hypebol chứa vị trí con tàu.',
        solution:
          'Ta có $2a = 146 \\Rightarrow a = 73 \\Rightarrow a^2 = 5329$; $2c = 300 \\Rightarrow c = 150 \\Rightarrow c^2 = 22\\,500$.\nSuy ra $b^2 = c^2 - a^2 = 17\\,171$.\nVị trí con tàu thuộc nhánh gần $A$ ($x < 0$) của hypebol $\\dfrac{x^2}{5329} - \\dfrac{y^2}{17171} = 1$.',
        difficulty: 'VD',
        diagramType: 'conics',
      },
      {
        number: 'Bài 7.25 SGK',
        question:
          'Một khúc cua có dạng parabol, khoảng cách giữa điểm đầu $A$ và điểm cuối $B$ là $400\\text{ m}$, đỉnh $O$ cách đường thẳng $AB$ $20\\text{ m}$ và cách đều $A, B$.\na) Lập phương trình chính tắc của parabol với $1$ đơn vị ứng với $1\\text{ m}$.\nb) Lập phương trình chính tắc của parabol với $1$ đơn vị ứng với $1\\text{ km}$.',
        solution:
          'a) Đơn vị $1\\text{ m}$: $(P): y^2 = 2px$ qua $A(20; 200) \\Rightarrow 200^2 = 40p \\Rightarrow p = 1000 \\Rightarrow y^2 = 2000x$.\n\nb) Đơn vị $1\\text{ km}$: $(P)$ qua $A(0{,}02;\\; 0{,}2) \\Rightarrow 0{,}04 = 0{,}04p \\Rightarrow p = 1 \\Rightarrow y^2 = 2x$.',
        difficulty: 'VD',
        diagramType: 'conics',
      },
    ],
  },
];

// ============================================================
// CHƯƠNG VIII: ĐẠI SỐ TỔ HỢP
// (Bài 23, Bài 24, Bài 25)
// ============================================================
export const CHUONG_8_LESSONS: LessonTheory[] = [
  {
    id: 'bai-23',
    number: 23,
    title: 'Quy tắc đếm',
    summary:
      'Vận dụng Quy tắc cộng (chia phương án độc lập), Quy tắc nhân (chia công đoạn nối tiếp) và Sơ đồ hình cây để đếm số cách thực hiện một công việc.',
    diagramType: 'tree_diagram',
    proTips: [
      'Từ khóa nhận diện nhanh: "HOẶC" (chọn một trong các phương án, xong việc ngay) $\\Rightarrow$ Quy tắc CỘNG; "VÀ" (làm liên tiếp từng bước/công đoạn mới xong việc) $\\Rightarrow$ Quy tắc NHÂN.',
      'Khi bài toán có ràng buộc (chữ số đầu khác 0, số chẵn, chữ số tận cùng...), luôn chọn vị trí có điều kiện ràng buộc chặt nhất trước!',
    ],
    commonMistakes: [
      'Nhầm lẫn giữa quy tắc cộng và quy tắc nhân khi tách bài toán thành nhiều trường hợp.',
      'Quên loại chữ số $0$ ở vị trí hàng cao nhất khi lập số tự nhiên có nhiều chữ số.',
    ],
    keyFormulas: [
      {
        name: 'Quy tắc cộng',
        formula: 'N = m + n',
        note: 'Công việc hoàn thành bởi phương án A ($m$ cách) HOẶC phương án B ($n$ cách, không trùng A).',
      },
      {
        name: 'Quy tắc nhân',
        formula: 'N = m \\cdot n',
        note: 'Công việc gồm 2 công đoạn liên tiếp: bước 1 có $m$ cách VÀ ứng với mỗi cách đó bước 2 có $n$ cách.',
      },
    ],
    theorySections: [
      {
        title: '1. Quy tắc cộng và Quy tắc nhân',
        content:
          'Quy tắc cộng dùng khi một công việc được phân chia thành các phương án rời nhau (chỉ cần thực hiện đúng một phương án là hoàn thành công việc). Quy tắc nhân dùng khi công việc phải trải qua nhiều công đoạn liên tiếp nhau.',
        bulletPoints: [
          'Cả hai quy tắc đều mở rộng được cho $k$ phương án hoặc $k$ công đoạn.',
          'Trong nhiều bài toán phức tạp, ta kết hợp cả hai: chia thành các trường hợp lớn (quy tắc cộng), trong mỗi trường hợp tính theo từng bước (quy tắc nhân).',
        ],
      },
      {
        title: '2. Sơ đồ hình cây',
        content:
          'Sơ đồ hình cây giúp trực quan hóa toàn bộ các khả năng lựa chọn qua từng bước, đặc biệt hữu ích khi các nhánh ở bước sau phụ thuộc vào lựa chọn ở bước trước.',
        bulletPoints: [
          'Mỗi đường đi từ gốc đến một nút lá biểu diễn đúng một cách thực hiện công việc.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c8-b23-dang-1',
        title: 'Dạng 1. Vận dụng quy tắc cộng',
        method: [
          'Phân tích công việc thành các phương án đôi một rời nhau (chỉ cần thực hiện $1$ phương án là xong việc).',
          'Đếm số cách của từng phương án rồi cộng lại: $N = n_1 + n_2 + \\dots + n_k$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Trên giá có $8$ sách Toán, $6$ sách Vật lí và $5$ sách Hóa học khác nhau. Có bao nhiêu cách chọn $1$ quyển sách?',
            solution: 'Theo quy tắc cộng: $8 + 6 + 5 = 19$ cách chọn.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Một hộp có $7$ quả cầu đỏ đánh số $1..7$ và $9$ quả cầu xanh đánh số $1..9$. Có bao nhiêu cách lấy $1$ quả cầu mang số chẵn?',
            solution:
              'Cầu đỏ chẵn: $\\{2; 4; 6\\}$ ($3$ cách). Cầu xanh chẵn: $\\{2; 4; 6; 8\\}$ ($4$ cách).\nTheo quy tắc cộng có $3 + 4 = 7$ cách.',
          },
        ],
      },
      {
        id: 'c8-b23-dang-2',
        title: 'Dạng 2. Vận dụng quy tắc nhân và sơ đồ hình cây',
        method: [
          'Chia công việc thành các công đoạn nối tiếp nhau rồi nhân số cách của từng công đoạn: $N = m_1 \\cdot m_2 \\cdots m_k$.',
          'Khi các bước phụ thuộc nhau và số trường hợp ít, dùng sơ đồ hình cây để liệt kê đủ không sót.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Từ $A$ đến $B$ có $4$ đường, từ $B$ đến $C$ có $5$ đường, từ $C$ đến $D$ có $3$ đường. Có bao nhiêu cách đi từ $A$ đến $D$ qua $B, C$?',
            solution: 'Theo quy tắc nhân: $4 \\times 5 \\times 3 = 60$ cách đi.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Số $720$ có bao nhiêu ước nguyên dương?',
            solution:
              '$720 = 2^4 \\cdot 3^2 \\cdot 5^1$. Mỗi ước có dạng $2^a 3^b 5^c$ với $a \\in \\{0..4\\}$, $b \\in \\{0..2\\}$, $c \\in \\{0..1\\}$.\nSố ước nguyên dương: $5 \\times 3 \\times 2 = 30$.',
          },
        ],
      },
      {
        id: 'c8-b23-dang-3',
        title: 'Dạng 3. Kết hợp quy tắc cộng và quy tắc nhân',
        method: [
          'Với bài toán lập số tự nhiên có chữ số $0$ và điều kiện chẵn/chia hết cho $5$, luôn tách trường hợp chữ số tận cùng bằng $0$ và khác $0$.',
          'Tính từng trường hợp bằng quy tắc nhân rồi cộng kết quả lại.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Từ các chữ số $0, 1, 2, 3, 4, 5$, lập được bao nhiêu số chẵn có $3$ chữ số đôi một khác nhau?',
            solution:
              '• TH1 ($c = 0$): $1 \\times 5 \\times 4 = 20$ số.\n• TH2 ($c \\in \\{2; 4\\}$): $2 \\times 4 \\times 4 = 32$ số.\nTổng cộng: $20 + 32 = 52$ số.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Tổ có $5$ nam và $4$ nữ. Có bao nhiêu cách chọn $2$ bạn khác giới hoặc $2$ bạn nữ phân công $1$ bạn trực nhật bảng, $1$ bạn kê bàn?',
            solution:
              '• $1$ nam, $1$ nữ: $5 \\times 4 \\times 2 = 40$ cách.\n• $2$ nữ: $4 \\times 3 = 12$ cách.\nTổng: $40 + 12 = 52$ cách.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 8.1 SGK',
        question:
          'Từ các chữ số $1, 2, 3, 4, 5$ có thể lập được bao nhiêu số tự nhiên gồm hai chữ số khác nhau?',
        solution:
          'Chọn chữ số hàng chục có $5$ cách, chọn chữ số hàng đơn vị khác hàng chục có $4$ cách.\nTheo quy tắc nhân có $5 \\times 4 = 20$ số.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 8.2 SGK',
        question:
          'Có bao nhiêu số tự nhiên có ba chữ số mà chữ số hàng trăm là $1$, chữ số hàng chục lớn hơn $5$ và chữ số hàng đơn vị nhỏ hơn $2$?',
        solution:
          '• $a = 1$ ($1$ cách); • $b \\in \\{6; 7; 8; 9\\}$ ($4$ cách); • $c \\in \\{0; 1\\}$ ($2$ cách).\nTheo quy tắc nhân có $1 \\times 4 \\times 2 = 8$ số.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 8.3 SGK',
        question:
          'Ở một loài thực vật, tính trạng màu hoa do một cặp alen $A$ (đỏ) và $a$ (trắng) quy định.\na) Có bao nhiêu kiểu gen quy định màu hoa?\nb) Có bao nhiêu kiểu giao phối khác nhau giữa hai cây bất kì (không phân biệt cây bố, cây mẹ)?',
        solution:
          'a) Có $3$ kiểu gen: $AA$, $Aa$, $aa$.\n\nb) Có $3$ kiểu tự thụ phấn ($AA\\times AA$, $Aa\\times Aa$, $aa\\times aa$) và $3$ kiểu giao phấn khác kiểu gen ($AA\\times Aa$, $AA\\times aa$, $Aa\\times aa$).\nTổng cộng có $3 + 3 = 6$ kiểu giao phối.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 8.4 SGK',
        question:
          'Có bao nhiêu số tự nhiên có $3$ chữ số mà:\na) Ba chữ số đôi một khác nhau;\nb) Ba chữ số đôi một khác nhau và là số lẻ;\nc) Chia hết cho $5$ (các chữ số không nhất thiết khác nhau);\nd) Ba chữ số đôi một khác nhau và chia hết cho $5$?',
        solution:
          'Gọi số có $3$ chữ số là $\\overline{abc}$ ($a \\ne 0$).\na) $a$ có $9$ cách, $b$ có $9$ cách, $c$ có $8$ cách $\\Rightarrow 9 \\times 9 \\times 8 = 648$ số.\n\nb) $c \\in \\{1;3;5;7;9\\}$ ($5$ cách), $a \\ne 0, c$ ($8$ cách), $b \\ne a, c$ ($8$ cách) $\\Rightarrow 5 \\times 8 \\times 8 = 320$ số.\n\nc) $a$ có $9$ cách, $b$ có $10$ cách, $c \\in \\{0; 5\\}$ ($2$ cách) $\\Rightarrow 9 \\times 10 \\times 2 = 180$ số.\n\nd) TH1 ($c = 0$): $1 \\times 9 \\times 8 = 72$ số. TH2 ($c = 5$): $1 \\times 8 \\times 8 = 64$ số.\nTổng cộng: $72 + 64 = 136$ số.',
        difficulty: 'TH',
        diagramType: 'tree_diagram',
      },
      {
        number: 'Bài 8.5 SGK',
        question:
          'Một người thiết kế mã số két sắt gồm $3$ kí tự.\na) Nếu cả $3$ kí tự đều là chữ số từ $0$ đến $9$ (có thể lặp lại) thì lập được bao nhiêu mã số?\nb) Nếu kí tự đầu là $1$ trong $26$ chữ cái in hoa tiếng Anh và $2$ kí tự sau là chữ số từ $0$ đến $9$ thì lập được bao nhiêu mã số? Cách nào nhiều hơn và nhiều hơn bao nhiêu?',
        solution:
          'a) Có $10 \\times 10 \\times 10 = 1000$ mã số.\n\nb) Có $26 \\times 10 \\times 10 = 2600$ mã số.\nCách thiết kế b cho nhiều hơn và nhiều hơn $2600 - 1000 = 1600$ mã số.',
        difficulty: 'NB',
      },
    ],
  },
  {
    id: 'bai-24',
    number: 24,
    title: 'Hoán vị, chỉnh hợp và tổ hợp',
    summary:
      'Định nghĩa, công thức tính và cách phân biệt Hoán vị $P_n = n!$, Chỉnh hợp $A_n^k = \\frac{n!}{(n-k)!}$ (có thứ tự) và Tổ hợp $C_n^k = \\frac{n!}{k!(n-k)!}$ (không phân biệt thứ tự).',
    proTips: [
      'Cách phân biệt nhanh: Dùng hết cả $n$ phần tử để xếp thứ tự $\\Rightarrow P_n$; lấy $k$ phần tử VÀ có xếp thứ tự/phân công chức vụ $\\Rightarrow A_n^k$; chỉ lấy $k$ phần tử lập nhóm không phân biệt thứ tự $\\Rightarrow C_n^k$.',
      'Với bài toán "có ít nhất 1...", hãy dùng phương pháp phần bù: lấy tổng số cách trừ đi số cách không có phần tử nào.',
    ],
    commonMistakes: [
      'Nhầm $A_n^k$ với $C_n^k$ trong bài toán hình học (đoạn thẳng/tam giác không thứ tự dùng $C$, vectơ có hướng/thứ tự dùng $A$).',
      'Đếm trùng lặp khi chia nhóm chọn lần lượt (ví dụ chọn 1 nam trước rồi chọn tùy ý từ số còn lại).',
    ],
    keyFormulas: [
      {
        name: 'Hoán vị của n phần tử',
        formula: 'P_n = n! = 1 \\cdot 2 \\cdot 3 \\cdots n \\quad (0! = 1)',
        note: 'Số cách sắp xếp tất cả $n$ phần tử phân biệt vào $n$ vị trí.',
      },
      {
        name: 'Chỉnh hợp chập k của n',
        formula: 'A_n^k = \\frac{n!}{(n - k)!} = n(n - 1)\\cdots(n - k + 1) \\quad (1 \\le k \\le n)',
        note: 'Chọn $k$ phần tử từ $n$ phần tử và sắp xếp chúng theo thứ tự.',
      },
      {
        name: 'Tổ hợp chập k của n',
        formula: 'C_n^k = \\frac{n!}{k!(n - k)!} = \\frac{A_n^k}{k!} \\quad (0 \\le k \\le n)',
        note: 'Tính chất: $C_n^k = C_n^{n-k}$ và $C_{n-1}^{k-1} + C_{n-1}^k = C_n^k$.',
      },
    ],
    theorySections: [
      {
        title: '1. Hoán vị và Chỉnh hợp',
        content:
          'Mỗi kết quả của sự sắp xếp thứ tự $n$ phần tử khác nhau gọi là một hoán vị của $n$ phần tử đó ($P_n = n!$). Khi chỉ chọn $k$ phần tử từ $n$ phần tử rồi sắp xếp theo thứ tự, ta được một chỉnh hợp chập $k$ của $n$ ($A_n^k$).',
        bulletPoints: [
          'Hoán vị là trường hợp đặc biệt của chỉnh hợp khi $k = n$: $P_n = A_n^n = n!$.',
        ],
      },
      {
        title: '2. Tổ hợp và mối liên hệ với chỉnh hợp',
        content:
          'Mỗi tập con gồm $k$ phần tử lấy từ tập $n$ phần tử (không quan tâm thứ tự) là một tổ hợp chập $k$ của $n$. Vì mỗi tổ hợp $k$ phần tử có $k!$ cách sắp xếp nên $A_n^k = k! \\cdot C_n^k$.',
        bulletPoints: [
          'Ứng dụng hình học: Từ $n$ điểm không có 3 điểm thẳng hàng, có $C_n^2$ đoạn thẳng, $A_n^2$ vectơ khác $\\vec{0}$ và $C_n^3$ tam giác.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c8-b24-dang-1',
        title: 'Dạng 1. Hoán vị và bài toán sắp xếp có điều kiện',
        method: [
          'Xếp $n$ phần tử khác nhau thành hàng: $P_n = n!$.',
          'Đứng cạnh nhau (kỹ thuật buộc): gom $k$ phần tử thành $1$ khối, xếp $(n - k + 1)!$ cách rồi hoán đổi trong khối $k!$ cách.',
          'Không đứng cạnh nhau (kỹ thuật vách ngăn): xếp $m$ phần tử không ràng buộc trước ($m!$ cách), rồi xếp $k$ phần tử kia vào $m + 1$ khe trống ($A_{m+1}^k$ cách).',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Xếp $4$ nam và $3$ nữ thành hàng ngang sao cho $3$ bạn nữ luôn đứng cạnh nhau.',
            solution: 'Buộc $3$ nữ thành $1$ khối: $5! \\cdot 3! = 120 \\times 6 = 720$ cách.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Xếp $4$ nam và $3$ nữ thành hàng ngang sao cho không có $2$ bạn nữ nào đứng cạnh nhau.',
            solution:
              'Xếp $4$ nam có $4! = 24$ cách (tạo $5$ khe trống). Xếp $3$ nữ vào $5$ khe có $A_5^3 = 60$ cách.\nTổng: $24 \\times 60 = 1440$ cách.',
          },
        ],
      },
      {
        id: 'c8-b24-dang-2',
        title: 'Dạng 2. Chỉnh hợp (chọn có thứ tự, phân công chức vụ, lập vectơ)',
        method: [
          'Chọn $k$ từ $n$ phần tử và sắp xếp thứ tự (chức vụ khác nhau, thứ hạng, vectơ khác $\\vec{0}$): dùng $A_n^k = \\dfrac{n!}{(n - k)!}$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Một giải có $12$ đội bóng. Có bao nhiêu khả năng cho bộ ba thứ hạng Nhất, Nhì, Ba?',
            solution: '$A_{12}^3 = 12 \\times 11 \\times 10 = 1320$ khả năng.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Từ $8$ điểm phân biệt tạo được bao nhiêu vectơ khác $\\vec{0}$?',
            solution: '$A_8^2 = 8 \\times 7 = 56$ vectơ.',
          },
        ],
      },
      {
        id: 'c8-b24-dang-3',
        title: 'Dạng 3. Tổ hợp (chọn nhóm không thứ tự và bài toán hình học)',
        method: [
          'Chọn nhóm $k$ phần tử từ $n$ phần tử không phân biệt thứ tự: $C_n^k$.',
          'Đa giác lồi $n$ đỉnh có $C_n^2 - n$ đường chéo và $C_n^3$ tam giác tạo bởi các đỉnh.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Một đa giác lồi $12$ đỉnh có bao nhiêu đường chéo?',
            solution: 'Số đường chéo là $C_{12}^2 - 12 = 66 - 12 = 54$.',
          },
          {
            title: 'Ví dụ 2',
            problem:
              'Trên hai đường thẳng song song $d_1, d_2$ lần lượt lấy $6$ điểm và $5$ điểm phân biệt. Lập được bao nhiêu tam giác có $3$ đỉnh lấy từ $11$ điểm đó?',
            solution:
              'Số tam giác là $C_6^2 C_5^1 + C_6^1 C_5^2 = 75 + 60 = 135$ (hoặc $C_{11}^3 - C_6^3 - C_5^3 = 135$).',
          },
        ],
      },
      {
        id: 'c8-b24-dang-4',
        title: 'Dạng 4. Phương pháp phần bù và phương trình tổ hợp',
        method: [
          'Gặp điều kiện "có ít nhất $1$...", lấy tổng số cách tùy ý trừ số cách của trường hợp phủ định.',
          'Giải phương trình chứa $P_n, A_n^k, C_n^k$: đặt điều kiện $n \\in \\mathbb{N}, n \\ge k$, rút gọn về đa thức rồi giải.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem:
              'Hộp có $6$ bi đỏ, $4$ bi xanh. Có bao nhiêu cách chọn $4$ bi có ít nhất $1$ đỏ và ít nhất $1$ xanh?',
            solution:
              'Tổng tùy ý $C_{10}^4 = 210$. Toàn đỏ $C_6^4 = 15$, toàn xanh $C_4^4 = 1$.\nSố cách thỏa mãn: $210 - (15 + 1) = 194$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tìm số nguyên dương $n$ thỏa mãn $A_n^2 + 2C_n^2 = 40$.',
            solution:
              'Điều kiện $n \\ge 2$. PT $\\Leftrightarrow n(n - 1) + n(n - 1) = 40 \\Leftrightarrow n(n - 1) = 20 \\Leftrightarrow n = 5$ (thỏa mãn).',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 8.6 SGK',
        question:
          'Một họa sĩ cần trưng bày $10$ bức tranh nghệ thuật khác nhau thành một hàng ngang. Hỏi có bao nhiêu cách để họa sĩ sắp xếp các bức tranh?',
        solution: 'Số cách sắp xếp là $P_{10} = 10! = 3\\,628\\,800$ cách.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 8.7 SGK',
        question:
          'Có bao nhiêu cách xếp $5$ bạn học sinh (trong đó có An và Bình) vào $5$ ghế thành một hàng ngang sao cho An và Bình luôn ngồi cạnh nhau?',
        solution:
          'Coi An và Bình là một khối kép ($2!$ cách đổi chỗ), xếp cùng $3$ bạn còn lại có $4!$ cách.\nTheo quy tắc nhân có $4! \\cdot 2! = 24 \\times 2 = 48$ cách.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 8.8 SGK',
        question:
          'Có bao nhiêu tập hợp con gồm $2$ phần tử và bao nhiêu tập hợp con gồm $3$ phần tử của một tập hợp có $99$ phần tử?',
        solution:
          '• Số tập con gồm $2$ phần tử: $C_{99}^2 = 4851$.\n• Số tập con gồm $3$ phần tử: $C_{99}^3 = 156\\,849$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 8.9 SGK',
        question: 'Một đa giác lồi $10$ cạnh có bao nhiêu đường chéo?',
        solution: 'Số đường chéo là $C_{10}^2 - 10 = 45 - 10 = 35$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 8.10 SGK',
        question:
          'Một câu lạc bộ cờ vua có $10$ bạn nam và $7$ bạn nữ. Huấn luyện viên muốn chọn $4$ bạn đi thi đấu.\na) Có bao nhiêu cách chọn $4$ bạn nam?\nb) Có bao nhiêu cách chọn $4$ bạn không phân biệt nam nữ?\nc) Có bao nhiêu cách chọn $4$ bạn trong đó có $2$ bạn nam và $2$ bạn nữ?',
        solution:
          'a) $C_{10}^4 = 210$ cách.\nb) $C_{17}^4 = 2380$ cách.\nc) $C_{10}^2 \\cdot C_7^2 = 45 \\times 21 = 945$ cách.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 8.11 SGK',
        question:
          'Một đội thanh niên tình nguyện gồm $8$ nam và $6$ nữ. Cần chọn ra một nhóm $5$ người sao cho có cả nam và nữ, đồng thời số nam nhiều hơn số nữ. Có bao nhiêu cách chọn?',
        solution:
          'Chia hai trường hợp:\n• $4$ nam, $1$ nữ: $C_8^4 \\cdot C_6^1 = 70 \\times 6 = 420$ cách.\n• $3$ nam, $2$ nữ: $C_8^3 \\cdot C_6^2 = 56 \\times 15 = 840$ cách.\nTổng cộng có $420 + 840 = 1260$ cách.',
        difficulty: 'VD',
      },
    ],
  },
  {
    id: 'bai-25',
    number: 25,
    title: 'Nhị thức Newton',
    summary:
      'Công thức khai triển Nhị thức Newton $(a + b)^4$, $(a + b)^5$ (và công thức tổng quát với $n$ tự nhiên), mối liên hệ với tam giác Pascal, tìm hệ số và số hạng trong khai triển.',
    proTips: [
      'Luôn viết số hạng tổng quát $T_{k+1} = C_n^k a^{n-k} b^k$ rồi gom riêng phần hệ số và phần lũy thừa của $x$ trước khi tìm $k$.',
      'Tính nhanh tổng tất cả các hệ số trong khai triển $P(x)$ bằng cách thay $x = 1$.',
    ],
    commonMistakes: [
      'Quên dấu âm $(-b)^k$ khi khai triển hiệu $(a - b)^n$ (ví dụ $(2x - 1)^4$ có dấu đan xen $+, -, +, -, +$).',
      'Nhầm lẫn giữa "số hạng chứa $x^m$" (gồm cả phần $x^m$) và "hệ số của $x^m$" (chỉ lấy phần số, không ghi $x^m$).',
    ],
    keyFormulas: [
      {
        name: 'Nhị thức Newton bậc 4',
        formula: '(a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4a b^3 + b^4',
        note: 'Các hệ số hàng 4 tam giác Pascal: $1,\\; 4,\\; 6,\\; 4,\\; 1$ (gồm $5$ số hạng).',
      },
      {
        name: 'Nhị thức Newton bậc 5',
        formula: '(a + b)^5 = a^5 + 5a^4 b + 10a^3 b^2 + 10a^2 b^3 + 5a b^4 + b^5',
        note: 'Các hệ số hàng 5 tam giác Pascal: $1,\\; 5,\\; 10,\\; 10,\\; 5,\\; 1$ (gồm $6$ số hạng).',
      },
      {
        name: 'Số hạng tổng quát',
        formula: 'T_{k+1} = C_n^k a^{n-k} b^k \\quad (0 \\le k \\le n)',
        note: 'Tổng các số mũ của $a$ và $b$ trong mỗi số hạng luôn bằng $n$.',
      },
    ],
    theorySections: [
      {
        title: '1. Công thức Nhị thức Newton và Tam giác Pascal',
        content:
          'Khai triển $(a + b)^n$ gồm $n + 1$ số hạng với số mũ của $a$ giảm dần từ $n$ về $0$, số mũ của $b$ tăng dần từ $0$ lên $n$, và các hệ số là các tổ hợp $C_n^0, C_n^1, \\dots, C_n^n$ đối xứng nhau.',
        bulletPoints: [
          'Tổng các hệ số nhị thức: $C_n^0 + C_n^1 + \\dots + C_n^n = 2^n$.',
          'Tổng đan dấu: $C_n^0 - C_n^1 + C_n^2 - \\dots + (-1)^n C_n^n = 0$.',
        ],
      },
      {
        title: '2. Bài toán tìm hệ số trong khai triển',
        content:
          'Để tìm hệ số của $x^m$ trong khai triển $(px + q)^n$, ta viết $T_{k+1} = C_n^k (px)^{n-k} q^k = C_n^k p^{n-k} q^k x^{n-k}$, cho $n - k = m$ để tìm $k$ rồi thay vào phần hệ số.',
        bulletPoints: [
          'Kiểm tra giá trị $k$ tìm được phải là số nguyên thỏa mãn $0 \\le k \\le n$.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c8-b25-dang-1',
        title: 'Dạng 1. Khai triển nhị thức Newton $(a + b)^4, (a + b)^5$ và rút gọn biểu thức',
        method: [
          'Sử dụng hàng 4 ($1, 4, 6, 4, 1$) hoặc hàng 5 ($1, 5, 10, 10, 5, 1$) tam giác Pascal.',
          'Với $(A + B)^n \\pm (A - B)^n$, các số hạng mũ lẻ hoặc mũ chẵn của $B$ tự triệt tiêu.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Khai triển $(2x - 1)^4$.',
            solution:
              '$(2x - 1)^4 = 16x^4 - 32x^3 + 24x^2 - 8x + 1$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Rút gọn $S = (\\sqrt{3} + 1)^5 - (\\sqrt{3} - 1)^5$.',
            solution:
              '$S = 2\\left[C_5^1 (\\sqrt{3})^4 + C_5^3 (\\sqrt{3})^2 + C_5^5\\right] = 2(45 + 30 + 1) = 152$.',
          },
        ],
      },
      {
        id: 'c8-b25-dang-2',
        title: 'Dạng 2. Tìm hệ số, số hạng chứa $x^m$, số hạng không chứa $x$ và tổng hệ số',
        method: [
          'Viết số hạng tổng quát $T_{k+1} = C_n^k A^{n-k} B^k$ ($0 \\le k \\le n$), gom lũy thừa của $x$ để tìm $k$.',
          'Tổng tất cả các hệ số của $P(x)$ bằng $P(1)$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Tìm số hạng không chứa $x$ trong khai triển $\\left(2x - \\dfrac{1}{x}\\right)^4$ ($x \\ne 0$).',
            solution:
              '$T_{k+1} = C_4^k 2^{4-k}(-1)^k x^{4-2k}$. Cho $4 - 2k = 0 \\Rightarrow k = 2$.\nSố hạng không chứa $x$ là $C_4^2 \\cdot 2^2 \\cdot (-1)^2 = 24$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Tính tổng tất cả các hệ số trong khai triển $(3x - 2)^5$.',
            solution: 'Thay $x = 1$: tổng các hệ số bằng $(3\\cdot 1 - 2)^5 = 1$.',
          },
        ],
      },
      {
        id: 'c8-b25-dang-3',
        title: 'Dạng 3. Ứng dụng nhị thức Newton tính gần đúng và toán tăng trưởng',
        method: [
          'Viết số cần tính dạng $(1 + \\varepsilon)^n$ với $|\\varepsilon|$ nhỏ rồi lấy $2$ hoặc $3$ số hạng đầu để ước lượng.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Dùng ba số hạng đầu của $(1 - 0{,}01)^5$ tính gần đúng $0{,}99^5$.',
            solution: '$0{,}99^5 \\approx 1 - 5(0{,}01) + 10(0{,}01)^2 = 0{,}951$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Gửi tiết kiệm $100$ triệu đồng lãi kép $5\\%$/năm. Ước lượng số tiền sau $4$ năm bằng hai số hạng đầu nhị thức Newton.',
            solution: '$T = 100(1 + 0{,}05)^4 \\approx 100(1 + 4 \\cdot 0{,}05) = 120$ triệu đồng.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 8.12 SGK',
        question:
          'Khai triển các đa thức sau:\na) $(x - 3)^4$;\nb) $(3x - 2y)^4$;\nc) $(x + 5)^4 + (x - 5)^4$;\nd) $(x - 2y)^5$.',
        solution:
          'a) $x^4 - 12x^3 + 54x^2 - 108x + 81$.\n\nb) $81x^4 - 216x^3 y + 216x^2 y^2 - 96x y^3 + 16y^4$.\n\nc) $2(x^4 + 6\\cdot 25 x^2 + 625) = 2x^4 + 300x^2 + 1250$.\n\nd) $x^5 - 10x^4 y + 40x^3 y^2 - 80x^2 y^3 + 80x y^4 - 32y^5$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 8.13 SGK',
        question: 'Tìm hệ số của $x^4$ trong khai triển nhị thức Newton của $(3x - 1)^5$.',
        solution:
          'Số hạng tổng quát: $T_{k+1} = C_5^k (3x)^{5-k}(-1)^k$.\nCho $5 - k = 4 \\Leftrightarrow k = 1$. Hệ số của $x^4$ là $C_5^1 \\cdot 3^4 \\cdot (-1)^1 = 5 \\cdot 81 \\cdot (-1) = -405$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 8.14 SGK',
        question:
          'Biểu diễn $(3 + \\sqrt{2})^5 - (3 - \\sqrt{2})^5$ dưới dạng $a + b\\sqrt{2}$ với $a, b \\in \\mathbb{Z}$.',
        solution:
          '$(3 + \\sqrt{2})^5 - (3 - \\sqrt{2})^5 = 2\\left[5\\cdot 81\\sqrt{2} + 10\\cdot 9\\cdot 2\\sqrt{2} + 4\\sqrt{2}\\right] = 2(405 + 180 + 4)\\sqrt{2} = 1178\\sqrt{2}$.\nVậy $a = 0, b = 1178$.',
        difficulty: 'VD',
      },
      {
        number: 'Bài 8.15 SGK',
        question:
          'a) Dùng hai số hạng đầu tiên trong khai triển của $(1 + 0{,}02)^5$ để tính giá trị gần đúng của $1{,}02^5$.\nb) Sử dụng máy tính cầm tay tính giá trị chính xác của $1{,}02^5$ và sai số tuyệt đối của giá trị gần đúng ở câu a.',
        solution:
          'a) $1{,}02^5 = (1 + 0{,}02)^5 \\approx 1 + 5 \\cdot 0{,}02 = 1{,}1$.\n\nb) Giá trị chính xác: $1{,}02^5 = 1{,}1040808032$.\nSai số tuyệt đối: $\\Delta = |1{,}1040808032 - 1{,}1| = 0{,}0040808032 \\approx 0{,}00408$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 8.16 SGK',
        question:
          'Dân số một thành phố hiện nay là $800$ nghìn người, tỉ lệ tăng dân số hằng năm là $r\\%$.\na) Viết công thức tính dân số $P_5$ sau $5$ năm.\nb) Với $r = 1{,}5\\%$, dùng hai số hạng đầu tiên của nhị thức Newton để ước tính dân số thành phố sau $5$ năm.',
        solution:
          'a) $P_5 = 800\\left(1 + \\dfrac{r}{100}\\right)^5$ (nghìn người).\n\nb) Với $r = 1{,}5$: $P_5 \\approx 800(1 + 5 \\cdot 0{,}015) = 800 \\cdot 1{,}075 = 860$ nghìn người.',
        difficulty: 'TH',
      },
    ],
  },
];

// ============================================================
// CHƯƠNG IX: TÍNH XÁC SUẤT THEO ĐỊNH NGHĨA CỔ ĐIỂN
// (Bài 26, Bài 27)
// ============================================================
export const CHUONG_9_LESSONS: LessonTheory[] = [
  {
    id: 'bai-26',
    number: 26,
    title: 'Biến cố và định nghĩa cổ điển của xác suất',
    summary:
      'Phép thử ngẫu nhiên, không gian mẫu $\\Omega$, biến cố $A$, biến cố đối $\\overline{A}$ và định nghĩa cổ điển của xác suất $P(A) = \\dfrac{n(A)}{n(\\Omega)}$ khi các kết quả đồng khả năng.',
    diagramType: 'tree_diagram',
    proTips: [
      'Luôn kiểm tra kết quả cuối cùng: xác suất mọi biến cố đều thỏa $0 \\le P(A) \\le 1$.',
      'Khi gieo 2 xúc xắc hoặc 2 đồng xu, hãy biểu diễn kết quả dưới dạng cặp có thứ tự $(i; j)$ để các phần tử của không gian mẫu $\\Omega$ thực sự đồng khả năng.',
    ],
    commonMistakes: [
      'Coi hai kết quả $(1; 2)$ và $(2; 1)$ khi gieo hai con xúc xắc là một kết quả duy nhất, làm sai tính đồng khả năng.',
      'Nhầm biến cố chắc chắn ($P(\\Omega) = 1$) với biến cố không thể ($P(\\emptyset) = 0$).',
    ],
    keyFormulas: [
      {
        name: 'Định nghĩa cổ điển của xác suất',
        formula: 'P(A) = \\frac{n(A)}{n(\\Omega)}',
        note: '$n(A)$ là số kết quả thuận lợi cho $A$; $n(\\Omega)$ là số phần tử không gian mẫu (các kết quả đồng khả năng).',
      },
      {
        name: 'Tính chất cơ bản của xác suất',
        formula: '0 \\le P(A) \\le 1; \\quad P(\\emptyset) = 0; \\quad P(\\Omega) = 1',
        note: 'Xác suất của biến cố không thể bằng $0$, của biến cố chắc chắn bằng $1$.',
      },
    ],
    theorySections: [
      {
        title: '1. Phép thử ngẫu nhiên, không gian mẫu và biến cố',
        content:
          'Phép thử ngẫu nhiên là phép thử mà ta không đoán trước được kết quả cụ thể, nhưng biết tập hợp tất cả các kết quả có thể xảy ra — gọi là không gian mẫu $\\Omega$. Mỗi tập con $A \\subset \\Omega$ được gọi là một biến cố.',
        bulletPoints: [
          'Biến cố chắc chắn là $\\Omega$; biến cố không thể là $\\emptyset$.',
          'Biến cố đối của $A$, kí hiệu $\\overline{A}$, là biến cố "không xảy ra $A$": $\\overline{A} = \\Omega \\setminus A$.',
        ],
      },
      {
        title: '2. Định nghĩa cổ điển của xác suất',
        content:
          'Cho phép thử có không gian mẫu $\\Omega$ hữu hạn gồm các kết quả có khả năng xảy ra như nhau (đồng khả năng). Xác suất của biến cố $A$ là tỉ số giữa số kết quả thuận lợi $n(A)$ và tổng số kết quả $n(\\Omega)$.',
        bulletPoints: [
          'Bước 1: Xác định phép thử và tính $n(\\Omega)$.',
          'Bước 2: Liệt kê hoặc đếm số kết quả thuận lợi $n(A)$.',
          'Bước 3: Tính $P(A) = \\dfrac{n(A)}{n(\\Omega)}$ và rút gọn phân số.',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c9-b26-dang-1',
        title: 'Dạng 1. Mô tả không gian mẫu $\\Omega$, biến cố và biến cố đối $\\overline{A}$',
        method: [
          'Liệt kê đầy đủ các phần tử của $\\Omega$ sao cho chúng đồng khả năng (dùng bộ có thứ tự khi gieo nhiều vật hoặc thực hiện nhiều bước).',
          'Biến cố đối $\\overline{A} = \\Omega \\setminus A$ gồm mọi phần tử thuộc $\\Omega$ nhưng không thuộc $A$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Gieo một đồng xu cân đối $2$ lần liên tiếp. Mô tả $\\Omega$, biến cố $A$: "Có ít nhất $1$ lần ngửa" và biến cố đối $\\overline{A}$.',
            solution:
              '$\\Omega = \\{NN, NS, SN, SS\\}$ ($n(\\Omega) = 4$).\n$A = \\{NN, NS, SN\\}$; $\\overline{A} = \\{SS\\}$ ("cả $2$ lần đều sấp").',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Rút ngẫu nhiên $1$ thẻ từ hộp có $6$ thẻ đánh số $1..6$. Mô tả biến cố $B$: "Số ghi trên thẻ là hợp số" và $\\overline{B}$.',
            solution:
              '$\\Omega = \\{1; 2; 3; 4; 5; 6\\}$, $B = \\{4; 6\\}$, $\\overline{B} = \\{1; 2; 3; 5\\}$.',
          },
        ],
      },
      {
        id: 'c9-b26-dang-2',
        title: 'Dạng 2. Tính xác suất khi gieo đồng xu, con xúc xắc',
        method: [
          'Gieo $k$ đồng xu: $n(\\Omega) = 2^k$. Gieo $2$ xúc xắc: $n(\\Omega) = 6 \\times 6 = 36$ cặp $(i; j)$.',
          'Liệt kê cẩn thận các cặp thỏa điều kiện (tổng, hiệu, tích, tính chẵn lẻ) để không sót cặp đối xứng $(i; j)$ và $(j; i)$ khi $i \\ne j$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Gieo đồng thời $2$ con xúc xắc cân đối. Tính xác suất để tổng số chấm bằng $7$.',
            solution:
              '$n(\\Omega) = 36$. Các cặp có tổng bằng $7$: $(1;6),(2;5),(3;4),(4;3),(5;2),(6;1)$ ($6$ cặp).\nVậy $P = \\dfrac{6}{36} = \\dfrac{1}{6}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Gieo $1$ đồng xu và $1$ con xúc xắc cân đối. Tính xác suất để đồng xu ra mặt sấp và xúc xắc ra mặt lẻ.',
            solution:
              '$n(\\Omega) = 2 \\times 6 = 12$. Các kết quả thuận lợi: $(S;1), (S;3), (S;5)$ ($3$ kết quả).\nVậy $P = \\dfrac{3}{12} = \\dfrac{1}{4}$.',
          },
        ],
      },
      {
        id: 'c9-b26-dang-3',
        title: 'Dạng 3. Tính xác suất bài toán chọn số, rút thẻ đơn giản',
        method: [
          'Đếm tổng số phần tử có thể chọn làm $n(\\Omega)$ và số phần tử thỏa mãn tính chất số học (chia hết, nguyên tố, chính phương, chẵn/lẻ) làm $n(A)$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Chọn ngẫu nhiên một số nguyên dương từ $1$ đến $15$. Tính xác suất chọn được số chia hết cho $4$.',
            solution:
              '$n(\\Omega) = 15$. Các số chia hết cho $4$: $\\{4; 8; 12\\}$ ($3$ số) $\\Rightarrow P = \\dfrac{3}{15} = \\dfrac{1}{5}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Hộp có $5$ thẻ đỏ và $7$ thẻ xanh. Rút ngẫu nhiên $1$ thẻ. Tính xác suất rút được thẻ màu xanh.',
            solution: '$n(\\Omega) = 12$, $n(A) = 7 \\Rightarrow P(A) = \\dfrac{7}{12}$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 9.1 SGK',
        question:
          'Gieo một đồng xu cân đối và đồng chất $3$ lần liên tiếp.\na) Mô tả không gian mẫu $\\Omega$ và tính $n(\\Omega)$.\nb) Tính xác suất của biến cố $A$: "Xuất hiện đúng $2$ lần mặt ngửa".',
        solution:
          'a) $\\Omega = \\{NNN, NNS, NSN, SNN, NSS, SNS, SSN, SSS\\} \\Rightarrow n(\\Omega) = 8$.\n\nb) $A = \\{NNS, NSN, SNN\\} \\Rightarrow n(A) = 3$.\nVậy $P(A) = \\dfrac{3}{8}$.',
        difficulty: 'TH',
        diagramType: 'tree_diagram',
      },
      {
        number: 'Bài 9.2 SGK',
        question:
          'Gieo một con xúc xắc cân đối và đồng chất $1$ lần. Tính xác suất của các biến cố:\na) $A$: "Mặt xuất hiện có số chấm là số nguyên tố";\nb) $B$: "Mặt xuất hiện có số chấm chia hết cho $3$".',
        solution:
          'Không gian mẫu $\\Omega = \\{1; 2; 3; 4; 5; 6\\}$, $n(\\Omega) = 6$.\na) $A = \\{2; 3; 5\\} \\Rightarrow n(A) = 3 \\Rightarrow P(A) = \\dfrac{3}{6} = \\dfrac{1}{2}$.\nb) $B = \\{3; 6\\} \\Rightarrow n(B) = 2 \\Rightarrow P(B) = \\dfrac{2}{6} = \\dfrac{1}{3}$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 9.3 SGK',
        question:
          'Gieo đồng thời một đồng xu cân đối và một con xúc xắc cân đối đồng chất.\na) Mô tả không gian mẫu $\\Omega$ và tính $n(\\Omega)$.\nb) Tính xác suất của biến cố $E$: "Đồng xu xuất hiện mặt ngửa và xúc xắc xuất hiện mặt có số chấm chẵn".',
        solution:
          'a) $\\Omega = \\{(N;1),(N;2),(N;3),(N;4),(N;5),(N;6),(S;1),(S;2),(S;3),(S;4),(S;5),(S;6)\\}$, suy ra $n(\\Omega) = 2 \\times 6 = 12$.\n\nb) $E = \\{(N;2), (N;4), (N;6)\\} \\Rightarrow n(E) = 3$. Vậy $P(E) = \\dfrac{3}{12} = \\dfrac{1}{4}$.',
        difficulty: 'NB',
        diagramType: 'tree_diagram',
      },
      {
        number: 'Bài 9.4 SGK',
        question:
          'Rút ngẫu nhiên $1$ tấm thẻ từ hộp chứa $12$ tấm thẻ cùng loại được đánh số từ $1$ đến $12$. Tính xác suất để số ghi trên thẻ rút được:\na) Chia hết cho $3$;\nb) Là số nguyên tố.',
        solution:
          'Không gian mẫu $\\Omega = \\{1; 2; \\dots; 12\\}$, $n(\\Omega) = 12$.\na) Các số chia hết cho $3$: $\\{3; 6; 9; 12\\}$ ($4$ số) $\\Rightarrow P = \\dfrac{4}{12} = \\dfrac{1}{3}$.\nb) Các số nguyên tố: $\\{2; 3; 5; 7; 11\\}$ ($5$ số) $\\Rightarrow P = \\dfrac{5}{12}$.',
        difficulty: 'NB',
      },
      {
        number: 'Bài 9.5 SGK',
        question:
          'Gieo một con xúc xắc cân đối và đồng chất hai lần liên tiếp. Tính xác suất của các biến cố:\na) Tổng số chấm xuất hiện trong hai lần gieo bằng $8$;\nb) Hai lần gieo xuất hiện cùng một số chấm;\nc) Tích số chấm xuất hiện trong hai lần gieo nhỏ hơn $6$.',
        solution:
          'Không gian mẫu gồm các cặp $(i; j)$ với $1 \\le i, j \\le 6$, nên $n(\\Omega) = 6 \\times 6 = 36$.\na) Tổng bằng $8$: $(2; 6), (3; 5), (4; 4), (5; 3), (6; 2)$ ($5$ cặp) $\\Rightarrow P = \\dfrac{5}{36}$.\n\nb) Cùng số chấm: $(1;1),(2;2),(3;3),(4;4),(5;5),(6;6)$ ($6$ cặp) $\\Rightarrow P = \\dfrac{6}{36} = \\dfrac{1}{6}$.\n\nc) Tích $i \\cdot j < 6$ gồm $10$ cặp: $(1;1),(1;2),(1;3),(1;4),(1;5),(2;1),(2;2),(3;1),(4;1),(5;1)$. Vậy $P = \\dfrac{10}{36} = \\dfrac{5}{18}$.',
        difficulty: 'TH',
        diagramType: 'tree_diagram',
      },
    ],
  },
  {
    id: 'bai-27',
    number: 27,
    title: 'Thực hành tính xác suất theo định nghĩa cổ điển',
    summary:
      'Vận dụng sơ đồ hình cây, quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp và nguyên lí xác suất của biến cố đối $P(A) = 1 - P(\\overline{A})$ để giải các bài toán xác suất thực tiễn.',
    diagramType: 'tree_diagram',
    proTips: [
      'Gặp cụm từ "có ít nhất một...", hãy chuyển ngay sang biến cố đối $\\overline{A}$ ("không có cái nào") rồi tính $P(A) = 1 - P(\\overline{A})$.',
      'Cách đếm $n(\\Omega)$ và $n(A)$ phải thống nhất một quy ước: nếu mẫu chọn không thứ tự (dùng $C_n^k$) thì tử cũng phải đếm không thứ tự.',
    ],
    commonMistakes: [
      'Mẫu số tính theo tổ hợp $C_n^k$ (không thứ tự) nhưng tử số lại tính theo chỉnh hợp hoặc quy tắc nhân có thứ tự.',
      'Quên cộng đủ các trường hợp rời nhau khi không dùng biến cố đối.',
    ],
    keyFormulas: [
      {
        name: 'Công thức xác suất biến cố đối',
        formula: 'P(\\overline{A}) = 1 - P(A) \\Leftrightarrow P(A) = 1 - P(\\overline{A})',
        note: 'Công cụ mạnh nhất cho các bài toán "có ít nhất $1$...", "có nhiều nhất...".',
      },
      {
        name: 'Tính xác suất bằng tổ hợp',
        formula: 'P(A) = \\frac{C_{n_1}^{k_1} \\cdot C_{n_2}^{k_2}}{C_{n_1 + n_2}^{k_1 + k_2}}',
        note: 'Áp dụng cho bài toán lấy ngẫu nhiên đồng thời $k = k_1 + k_2$ vật từ hai nhóm phân biệt.',
      },
    ],
    theorySections: [
      {
        title: '1. Sử dụng sơ đồ hình cây và phương pháp tổ hợp',
        content:
          'Khi số phần tử không gian mẫu lớn (rút thẻ, chọn học sinh, bốc bi, xếp chỗ...), ta không thể liệt kê thủ công mà dùng quy tắc đếm, $P_n, A_n^k, C_n^k$ để tính $n(\\Omega)$ và $n(A)$.',
        bulletPoints: [
          'Lấy đồng thời $k$ vật từ $n$ vật $\\Rightarrow n(\\Omega) = C_n^k$.',
          'Xếp $n$ người/vật vào $n$ vị trí $\\Rightarrow n(\\Omega) = n!$.',
        ],
      },
      {
        title: '2. Phương pháp biến cố đối',
        content:
          'Nếu biến cố $A$ gồm nhiều trường hợp phức tạp trong khi biến cố đối $\\overline{A}$ chỉ có một hoặc hai trường hợp đơn giản, ta tính $P(\\overline{A})$ trước rồi suy ra $P(A) = 1 - P(\\overline{A})$.',
        bulletPoints: [
          'Ví dụ: Biến cố đối của "có ít nhất $1$ bi đỏ" là "không có bi đỏ nào".',
          'Biến cố đối của "có đủ cả nam và nữ" là "chỉ toàn nam hoặc chỉ toàn nữ".',
        ],
      },
    ],
    exerciseTypes: [
      {
        id: 'c9-b27-dang-1',
        title: 'Dạng 1. Tính xác suất bằng phương pháp tổ hợp (chọn vật, chọn người, xếp hàng)',
        method: [
          'Xác định đúng phép chọn có thứ tự ($A_n^k, n!$) hay không thứ tự ($C_n^k$) để tính $n(\\Omega)$ và $n(A)$ nhất quán.',
          'Với bài toán lấy vật nhiều màu hoặc chọn người nhiều nhóm, dùng quy tắc nhân kết hợp $C_n^k$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Chọn ngẫu nhiên $3$ học sinh từ tổ có $5$ nam và $4$ nữ. Tính xác suất chọn được $2$ nam và $1$ nữ.',
            solution:
              '$n(\\Omega) = C_9^3 = 84$; $n(A) = C_5^2 \\cdot C_4^1 = 10 \\cdot 4 = 40$.\nVậy $P(A) = \\dfrac{40}{84} = \\dfrac{10}{21}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Xếp ngẫu nhiên $5$ bạn (gồm An, Bình và $3$ bạn khác) thành hàng ngang. Tính xác suất An và Bình đứng cạnh nhau.',
            solution:
              '$n(\\Omega) = 5! = 120$. Buộc An và Bình thành $1$ khối ($2!$ cách hoán đổi), xếp $4$ khối có $4!$ cách $\\Rightarrow n(A) = 4! \\cdot 2! = 48$.\nVậy $P(A) = \\dfrac{48}{120} = \\dfrac{2}{5}$.',
          },
        ],
      },
      {
        id: 'c9-b27-dang-2',
        title: 'Dạng 2. Tính xác suất bằng sơ đồ hình cây và bài toán lập số / di truyền',
        method: [
          'Vẽ sơ đồ hình cây phân nhánh theo từng bước thực hiện phép thử để liệt kê trọn vẹn không gian mẫu đồng khả năng.',
          'Trong bài toán lai hai tính trạng độc lập, mỗi bên cho $4$ loại giao tử đồng khả năng tạo $4 \\times 4 = 16$ tổ hợp.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Gieo một đồng xu cân đối $3$ lần. Tính xác suất để hai lần liên tiếp đầu tiên xuất hiện cùng một mặt.',
            solution:
              '$n(\\Omega) = 8$. Các kết quả thuận lợi: $NNN, NNS, SSN, SSS$ ($4$ kết quả) $\\Rightarrow P = \\dfrac{4}{8} = \\dfrac{1}{2}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Từ $\\{1, 2, 3, 4\\}$ lập ngẫu nhiên số có $2$ chữ số khác nhau. Tính xác suất lập được số chia hết cho $3$.',
            solution:
              '$n(\\Omega) = A_4^2 = 12$. Tổng $2$ chữ số chia hết cho $3$: $\\{1,2\\}$ và $\\{2,4\\}$, tạo $4$ số $12, 21, 24, 42$.\nVậy $P = \\dfrac{4}{12} = \\dfrac{1}{3}$.',
          },
        ],
      },
      {
        id: 'c9-b27-dang-3',
        title: 'Dạng 3. Tính xác suất bằng quy tắc biến cố đối',
        method: [
          'Khi đề yêu cầu "có ít nhất $1$...", "có không quá...", "có đủ cả hai loại...", lập biến cố đối $\\overline{A}$ đơn giản hơn, tính $P(\\overline{A})$ rồi suy ra $P(A) = 1 - P(\\overline{A})$.',
        ],
        examples: [
          {
            title: 'Ví dụ 1',
            problem: 'Chọn ngẫu nhiên $2$ học sinh từ tổ gồm $6$ nam và $4$ nữ. Tính xác suất để có ít nhất $1$ học sinh nữ.',
            solution:
              '$n(\\Omega) = C_{10}^2 = 45$. Biến cố đối $\\overline{A}$ ("cả $2$ đều nam"): $n(\\overline{A}) = C_6^2 = 15$.\nVậy $P(A) = 1 - \\dfrac{15}{45} = \\dfrac{2}{3}$.',
          },
          {
            title: 'Ví dụ 2',
            problem: 'Rút ngẫu nhiên $2$ thẻ từ hộp có $10$ thẻ đánh số $1..10$. Tính xác suất tổng hai số trên hai thẻ là số chẵn.',
            solution:
              '$n(\\Omega) = C_{10}^2 = 45$. Tổng chẵn khi cả $2$ cùng chẵn hoặc cùng lẻ: $n(A) = C_5^2 + C_5^2 = 20 \\Rightarrow P(A) = \\dfrac{20}{45} = \\dfrac{4}{9}$.',
          },
        ],
      },
    ],
    sgkExercises: [
      {
        number: 'Bài 9.6 SGK',
        question:
          'Gieo một đồng xu cân đối và đồng chất $3$ lần liên tiếp. Tính xác suất của các biến cố:\na) $A$: "Xuất hiện ít nhất $2$ lần mặt ngửa";\nb) $B$: "Xuất hiện ít nhất $1$ lần mặt sấp".',
        solution:
          'Không gian mẫu có $n(\\Omega) = 2^3 = 8$ phần tử.\na) $A = \\{NNN, NNS, NSN, SNN\\} \\Rightarrow n(A) = 4 \\Rightarrow P(A) = \\dfrac{4}{8} = \\dfrac{1}{2}$.\n\nb) Biến cố đối $\\overline{B}$ ("cả $3$ lần đều ngửa"): $\\overline{B} = \\{NNN\\} \\Rightarrow n(\\overline{B}) = 1$.\nVậy $P(B) = 1 - \\dfrac{1}{8} = \\dfrac{7}{8}$.',
        difficulty: 'NB',
        diagramType: 'tree_diagram',
      },
      {
        number: 'Bài 9.7 SGK',
        question:
          'Một hộp đựng $12$ viên bi cùng kích thước gồm $5$ bi xanh, $4$ bi đỏ và $3$ bi vàng. Lấy ngẫu nhiên đồng thời $3$ viên bi. Tính xác suất để:\na) $3$ viên bi lấy ra cùng màu;\nb) $3$ viên bi lấy ra có đủ cả $3$ màu.',
        solution:
          'Số phần tử không gian mẫu: $n(\\Omega) = C_{12}^3 = 220$.\na) $3$ bi cùng màu (cùng xanh, cùng đỏ hoặc cùng vàng): $n(A) = C_5^3 + C_4^3 + C_3^3 = 10 + 4 + 1 = 15 \\Rightarrow P(A) = \\dfrac{15}{220} = \\dfrac{3}{44}$.\n\nb) $3$ bi đủ $3$ màu: $n(B) = C_5^1 \\cdot C_4^1 \\cdot C_3^1 = 60 \\Rightarrow P(B) = \\dfrac{60}{220} = \\dfrac{3}{11}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 9.8 SGK',
        question:
          'Một tổ gồm $7$ học sinh nam và $5$ học sinh nữ. Chọn ngẫu nhiên đồng thời $4$ học sinh. Tính xác suất để trong $4$ học sinh được chọn có đúng $2$ nam và $2$ nữ.',
        solution:
          'Không gian mẫu: $n(\\Omega) = C_{12}^4 = 495$.\nSố cách chọn $2$ nam và $2$ nữ: $n(A) = C_7^2 \\cdot C_5^2 = 21 \\cdot 10 = 210$.\nVậy $P(A) = \\dfrac{210}{495} = \\dfrac{14}{33}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 9.9 SGK',
        question:
          'Từ các chữ số $1, 2, 3, 4$, lập ngẫu nhiên một số tự nhiên có $2$ chữ số khác nhau. Tính xác suất của các biến cố:\na) $F$: "Số lập được là số chẵn";\nb) $G$: "Số lập được lớn hơn $23$".',
        solution:
          'Không gian mẫu gồm $n(\\Omega) = A_4^2 = 12$ số: $12, 13, 14, 21, 23, 24, 31, 32, 34, 41, 42, 43$.\na) $F = \\{12, 14, 24, 32, 34, 42\\}$ ($6$ số) $\\Rightarrow P(F) = \\dfrac{6}{12} = \\dfrac{1}{2}$.\n\nb) $G = \\{24, 31, 32, 34, 41, 42, 43\\}$ ($7$ số) $\\Rightarrow P(G) = \\dfrac{7}{12}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 9.10 SGK',
        question:
          'Sử dụng sơ đồ hình cây mô tả phép thử tung một đồng xu cân đối và đồng chất $3$ lần liên tiếp. Từ đó tính xác suất để có đúng $2$ lần xuất hiện mặt ngửa.',
        solution:
          'Theo sơ đồ hình cây gồm $3$ tầng (mỗi tầng $2$ nhánh $N, S$), không gian mẫu có $n(\\Omega) = 8$ kết quả đồng khả năng.\nCác nhánh có đúng $2$ lần mặt ngửa là $NNS, NSN, SNN$ ($3$ kết quả).\nVậy $P = \\dfrac{3}{8}$.',
        difficulty: 'NB',
        diagramType: 'tree_diagram',
      },
      {
        number: 'Bài 9.11 SGK',
        question:
          'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Sử dụng biến cố đối, tính xác suất để có ít nhất một con xúc xắc xuất hiện mặt $6$ chấm.',
        hint: 'Xét biến cố đối $\\overline{A}$: "Cả hai con xúc xắc đều không xuất hiện mặt $6$ chấm".',
        solution:
          'Số phần tử không gian mẫu: $n(\\Omega) = 6 \\times 6 = 36$.\nBiến cố đối $\\overline{A}$ ("không có mặt $6$ chấm nào"): mỗi con xúc xắc có $5$ khả năng ($1..5$), nên $n(\\overline{A}) = 5 \\times 5 = 25$.\nVậy $P(A) = 1 - P(\\overline{A}) = 1 - \\dfrac{25}{36} = \\dfrac{11}{36}$.',
        difficulty: 'TH',
      },
      {
        number: 'Bài 9.12 SGK',
        question:
          'Trong thí nghiệm lai hai tính trạng độc lập ở đậu Hà Lan $(Aa, Bb) \\times (Aa, Bb)$ (gen $A$: hạt vàng trội hoàn toàn so với $a$: hạt xanh; gen $B$: vỏ trơn trội hoàn toàn so với $b$: vỏ nhăn; mỗi cây bố mẹ tạo $4$ loại giao tử $AB, Ab, aB, ab$ với khả năng như nhau). Tính xác suất để cây con có kiểu hình hạt vàng, vỏ trơn.',
        solution:
          'Không gian mẫu gồm $n(\\Omega) = 4 \\times 4 = 16$ tổ hợp giao tử đồng khả năng.\nCây con có hạt vàng ($AA, Aa, aA$: $3$ khả năng) và vỏ trơn ($BB, Bb, bB$: $3$ khả năng) nên số tổ hợp thuận lợi là $3 \\times 3 = 9$.\nVậy xác suất cần tìm là $P = \\dfrac{9}{16}$.',
        difficulty: 'VD',
      },
    ],
  },
];
