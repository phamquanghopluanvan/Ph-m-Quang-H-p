import { Chapter } from '../types/math';
import {
  CHUONG_5_LESSONS,
  CHUONG_6_LESSONS,
  CHUONG_7_LESSONS,
  CHUONG_8_LESSONS,
  CHUONG_9_LESSONS,
} from './curriculumLessonsPart2';
import { applyPdfTheorySync } from './pdfTheorySync';

const RAW_TOAN_10_CHAPTERS: Chapter[] = [
  // ==========================================
  // HỌC KỲ I
  // ==========================================
  {
    id: 'chuong-1',
    number: 1,
    title: 'Mệnh đề và tập hợp',
    term: 1,
    termLabel: 'Học kỳ I',
    badgeColor: 'from-blue-600 to-cyan-600',
    description: 'Nền tảng logic toán học, mệnh đề chứa biến, phủ định mệnh đề, các phép toán hợp, giao, hiệu trên tập hợp số thực.',
    lessons: [
      {
        id: 'bai-1',
        number: 1,
        title: 'Mệnh đề toán học',
        summary: 'Khái niệm mệnh đề, mệnh đề chứa biến, mệnh đề phủ định, mệnh đề kéo theo ($P \\Rightarrow Q$), mệnh đề tương đương ($P \\Leftrightarrow Q$), kí hiệu $\\forall$ và $\\exists$.',
        proTips: [
          'Mẹo nhớ phủ định: Phủ định của "với mọi $\\forall$" biến thành "tồn tại $\\exists$", và đồng thời phủ định mệnh đề thành phần.',
          'Mệnh đề kéo theo $P \\Rightarrow Q$ chỉ sai trong trường hợp duy nhất: Giả thiết $P$ Đúng nhưng Kết luận $Q$ Sai.',
          'Phân biệt điều kiện cần và đủ: "Nếu $P$ thì $Q$" tức là $P$ là điều kiện ĐỦ để có $Q$, còn $Q$ là điều kiện CẦN để có $P$.',
        ],
        commonMistakes: [
          'Học sinh hay quên phủ định dấu bất đẳng thức: Phủ định của "$>$" là "$\\le$" (phải có dấu bằng), không phải là "$<$".',
          'Nhầm lẫn giữa mệnh đề và câu cảm thán/nghi vấn: "Số $\\pi$ có đẹp không?" không phải là mệnh đề vì không có tính đúng hoặc sai.',
          'Quên xét điều kiện tập xác định khi phát biểu mệnh đề chứa biến $\\exists x \\in \\mathbb{R}$.',
        ],
        keyFormulas: [
          {
            name: 'Phủ định mệnh đề với với mọi ∀',
            formula: '\\overline{\\forall x \\in X, P(x)} \\Leftrightarrow \\exists x \\in X, \\overline{P(x)}',
            note: 'Phủ định của "mọi phần tử" là "tồn tại ít nhất một phần tử vi phạm".',
          },
          {
            name: 'Phủ định mệnh đề với tồn tại ∃',
            formula: '\\overline{\\exists x \\in X, P(x)} \\Leftrightarrow \\forall x \\in X, \\overline{P(x)}',
            note: 'Phủ định của "tồn tại ít nhất một" là "tất cả mọi phần tử đều không thỏa".',
          },
          {
            name: 'Mệnh đề tương đương (Điều kiện cần và đủ)',
            formula: 'P \\Leftrightarrow Q \\text{ (} P \\text{ khi và chỉ khi } Q \\text{)}',
            note: 'Đúng khi cả hai mệnh đề cùng đúng hoặc cùng sai.',
          },
        ],
        theorySections: [
          {
            title: '1. Khái niệm mệnh đề và mệnh đề phủ định',
            content: 'Mệnh đề toán học là một khẳng định đúng hoặc một khẳng định sai. Một khẳng định không thể vừa đúng vừa sai. Mệnh đề chứa biến là câu khẳng định mà tính đúng hay sai phụ thuộc vào giá trị cụ thể của biến số.',
            bulletPoints: [
              'Kí hiệu mệnh đề phủ định của $P$ là $\\overline{P}$.',
              'Khi $P$ đúng thì $\\overline{P}$ sai; khi $P$ sai thì $\\overline{P}$ đúng.',
              'Ví dụ: Phủ định của "$x > 2$" là "$x \\le 2$".',
            ],
            sampleExample: {
              problem: 'Lập mệnh đề phủ định của mệnh đề $P$: "$\\forall x \\in \\mathbb{R}, x^2 - 2x + 3 > 0$". Xét tính đúng sai của $P$ và $\\overline{P}$.',
              solution: 'Phủ định của $P$ là $\\overline{P}$: "$\\exists x \\in \\mathbb{R}, x^2 - 2x + 3 \\le 0$".\nXét tam thức $x^2 - 2x + 3 = (x-1)^2 + 2 \\ge 2 > 0$ với mọi $x \\in \\mathbb{R}$.\nDo đó mệnh đề $P$ là mệnh đề ĐÚNG, suy ra mệnh đề phủ định $\\overline{P}$ là mệnh đề SAI.',
            },
          },
          {
            title: '2. Mệnh đề kéo theo và mệnh đề đảo',
            content: 'Cho hai mệnh đề $P$ và $Q$. Mệnh đề "Nếu $P$ thì $Q$" gọi là mệnh đề kéo theo, kí hiệu $P \\Rightarrow Q$. Mệnh đề $Q \\Rightarrow P$ gọi là mệnh đề đảo của $P \\Rightarrow Q$. Khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ cùng đúng, ta viết $P \\Leftrightarrow Q$.',
            bulletPoints: [
              '$P$ là giả thiết, $Q$ là kết luận của định lý.',
              '$P$ là điều kiện đủ để có $Q$; $Q$ là điều kiện cần để có $P$.',
              'Định lí tương đương: $P \\Leftrightarrow Q$ phát biểu là "$P$ khi và chỉ khi $Q$" hoặc "$P$ là điều kiện cần và đủ để có $Q$".',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c1-b1-dang-1',
            title: 'Dạng 1. Nhận biết mệnh đề, mệnh đề chứa biến',
            method: [
              'Mệnh đề là một câu khẳng định có tính đúng hoặc sai rõ ràng (không thể vừa đúng vừa sai).',
              'Câu hỏi (nghi vấn), câu cảm thán, câu mệnh lệnh (cầu khiến) hoặc câu dự đoán chưa xác định được tính đúng sai không phải là mệnh đề.',
              'Mệnh đề chứa biến là câu khẳng định có chứa một hay nhiều biến số mà tính đúng/sai phụ thuộc vào giá trị cụ thể gán cho biến.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Trong các câu sau, câu nào là mệnh đề? Nếu là mệnh đề hãy xét tính đúng sai của nó:\n(1) Ở đây đẹp quá!\n(2) Phương trình $x^2 - 3x + 1 = 0$ vô nghiệm.\n(3) $16$ không là số nguyên tố.\n(4) Hai phương trình $x^2 - 4x + 3 = 0$ và $x^2 - \\sqrt{x + 3} + 1 = 0$ có nghiệm chung.\n(5) Số $\\pi$ có lớn hơn $3$ hay không?\n(6) Italia vô địch World Cup 2006.\n(7) Hai tam giác bằng nhau khi và chỉ khi chúng có diện tích bằng nhau.',
                solution: '• (1) Không là mệnh đề (câu cảm thán).\n• (2) Là mệnh đề **SAI** vì $\\Delta = (-3)^2 - 4 \\cdot 1 \\cdot 1 = 5 > 0$ nên phương trình có hai nghiệm phân biệt.\n• (3) Là mệnh đề **ĐÚNG** vì $16$ chia hết cho $1, 2, 4, 8, 16$ (hợp số).\n• (4) Là mệnh đề **ĐÚNG** vì $x = 1$ thỏa mãn cả hai phương trình: $1^2 - 4(1) + 3 = 0$ và $1^2 - \\sqrt{1 + 3} + 1 = 1 - 2 + 1 = 0$.\n• (5) Không là mệnh đề (câu nghi vấn).\n• (6) Là mệnh đề **ĐÚNG** (đội tuyển Italia vô địch World Cup 2006).\n• (7) Là mệnh đề **SAI** vì hai tam giác có diện tích bằng nhau chưa chắc đã bằng nhau.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Trong các phát biểu sau, phát biểu nào là mệnh đề, phát biểu nào là mệnh đề chứa biến?\na) $3 + 2 = 7$;\nb) $4 + x = 3$;\nc) $x + y > 1$;\nd) $2 - \\sqrt{5} < 0$.',
                solution: '• Các phát biểu a) và d) là **mệnh đề** (a là mệnh đề sai vì $3 + 2 = 5 \\ne 7$; d là mệnh đề đúng vì $2 = \\sqrt{4} < \\sqrt{5}$).\n• Các phát biểu b) và c) là **mệnh đề chứa biến** vì tính đúng sai của chúng phụ thuộc vào giá trị cụ thể của $x$ và $y$.',
              },
            ],
          },
          {
            id: 'c1-b1-dang-2',
            title: 'Dạng 2. Xét tính đúng sai của mệnh đề và mệnh đề chứa biến',
            method: [
              'Để chứng minh một mệnh đề đúng, ta sử dụng các định lí, tính chất toán học đã biết hoặc chỉ ra ít nhất một trường hợp thỏa mãn (với mệnh đề tồn tại).',
              'Để chứng minh một mệnh đề sai, chỉ cần chỉ ra một phản ví dụ cụ thể làm cho khẳng định sai.',
              'Với mệnh đề chứa biến $P(x)$, thay từng giá trị cụ thể $x = x_0$ vào biểu thức để kiểm tra tính đúng sai của $P(x_0)$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho mệnh đề chứa biến $P(x)$: "$3x + 5 \\le x^2$" với $x$ là số thực. Trong các mệnh đề $P(3), P(4), P(1), P(5)$, mệnh đề nào đúng, mệnh đề nào sai?',
                solution: 'Thay lần lượt các giá trị của $x$ vào $P(x)$:\n• $P(3)$: "$3 \\cdot 3 + 5 \\le 3^2$" $\\Leftrightarrow 14 \\le 9$ (**SAI**).\n• $P(4)$: "$3 \\cdot 4 + 5 \\le 4^2$" $\\Leftrightarrow 17 \\le 16$ (**SAI**).\n• $P(1)$: "$3 \\cdot 1 + 5 \\le 1^2$" $\\Leftrightarrow 8 \\le 1$ (**SAI**).\n• $P(5)$: "$3 \\cdot 5 + 5 \\le 5^2$" $\\Leftrightarrow 20 \\le 25$ (**ĐÚNG**).\nVậy chỉ có $P(5)$ là mệnh đề đúng.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Tìm giá trị của biến để mỗi mệnh đề chứa biến sau trở thành mệnh đề đúng:\na) $P(x)$: "$2x = 1$" ($x \\in \\mathbb{R}$);\nb) $R(x, y)$: "$2x + y = 3$" ($x, y \\in \\mathbb{R}$);\nc) $T(n)$: "$2n + 1$ là số chẵn" ($n \\in \\mathbb{N}$).',
                solution: 'a) $P(x)$ đúng $\\Leftrightarrow 2x = 1 \\Leftrightarrow x = \\frac{1}{2}$.\nb) $R(x, y)$ đúng với mọi cặp $(x; y)$ thỏa $y = 3 - 2x$, chẳng hạn $x = 1, y = 1$ (hoặc $x = 0, y = 3$).\nc) Với mọi $n \\in \\mathbb{N}$, $2n$ luôn là số chẵn nên $2n + 1$ luôn là số lẻ. Do đó không tồn tại số tự nhiên $n$ nào để $T(n)$ là mệnh đề đúng.',
              },
            ],
          },
          {
            id: 'c1-b1-dang-3',
            title: 'Dạng 3. Phủ định của một mệnh đề',
            method: [
              'Phủ định của mệnh đề $P$ là mệnh đề $\\overline{P}$ (thêm hoặc bớt từ "không" / "không phải" trước vị ngữ của $P$).',
              'Đổi kí hiệu lượng từ: phủ định của $\\forall$ là $\\exists$, phủ định của $\\exists$ là $\\forall$.',
              'Đổi dấu quan hệ: phủ định của "$=$" là "$\\ne$"; "$>$" là "$\\le$"; "$<$" là "$\\ge$"; chia hết "$\\vdots$" là không chia hết "$\\not\\vdots$".',
              'Tính đúng sai của $P$ và $\\overline{P}$ luôn trái ngược nhau.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Lập mệnh đề phủ định và xét tính đúng sai của các mệnh đề phủ định sau:\n• $P$: "$\\pi$ là một số hữu tỉ";\n• $Q$: "Tổng hai cạnh của một tam giác lớn hơn cạnh thứ ba";\n• $K$: "Phương trình $x^4 - 2x^2 + 2 = 0$ có nghiệm";\n• $H$: "$(\\sqrt{3} - \\sqrt{12})^2 = 3$".',
                solution: '• $\\overline{P}$: "$\\pi$ không phải là một số hữu tỉ" (hay $\\pi$ là số vô tỉ) $\\Rightarrow$ $\\overline{P}$ **ĐÚNG**.\n• $\\overline{Q}$: "Tổng hai cạnh của một tam giác không lớn hơn cạnh thứ ba" $\\Rightarrow$ $\\overline{Q}$ **SAI** (theo bất đẳng thức tam giác).\n• $\\overline{K}$: "Phương trình $x^4 - 2x^2 + 2 = 0$ vô nghiệm". Vì $x^4 - 2x^2 + 2 = (x^2 - 1)^2 + 1 \\ge 1 > 0, \\forall x \\in \\mathbb{R}$ nên phương trình vô nghiệm $\\Rightarrow$ $\\overline{K}$ **ĐÚNG**.\n• $\\overline{H}$: "$(\\sqrt{3} - \\sqrt{12})^2 \\ne 3$". Ta có $(\\sqrt{3} - 2\\sqrt{3})^2 = (-\\sqrt{3})^2 = 3$, nên $H$ đúng và $\\overline{H}$ **SAI**.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Xét tính đúng sai và lập mệnh đề phủ định của các mệnh đề sau:\na) $A$: "$\\forall x \\in \\mathbb{R}, x^2 > 0$";\nb) $B$: "$\\exists x \\in \\mathbb{R}, x^2 = x$";\nc) $C$: "$\\exists x \\in \\mathbb{Q}, 4x^2 - 1 = 0$";\nd) $D$: "$\\forall n \\in \\mathbb{N}, n^2 + 1$ không chia hết cho $3$".',
                solution: 'a) $A$ **SAI** (vì với $x = 0$ thì $0^2 = 0$ không lớn hơn $0$). Phủ định: $\\overline{A}$: "$\\exists x \\in \\mathbb{R}, x^2 \\le 0$" (Đúng).\nb) $B$ **ĐÚNG** (vì $x = 0$ hoặc $x = 1$ thỏa $x^2 = x$). Phủ định: $\\overline{B}$: "$\\forall x \\in \\mathbb{R}, x^2 \\ne x$" (Sai).\nc) $C$ **ĐÚNG** (vì $x = \\frac{1}{2} \\in \\mathbb{Q}$ thỏa $4\\cdot\\frac{1}{4} - 1 = 0$). Phủ định: $\\overline{C}$: "$\\forall x \\in \\mathbb{Q}, 4x^2 - 1 \\ne 0$" (Sai).\nd) $D$ **ĐÚNG** vì mọi $n \\in \\mathbb{N}$ có dạng $3k$ hoặc $3k \\pm 1$ nên $n^2$ chia $3$ dư $0$ hoặc $1$, suy ra $n^2 + 1$ chia $3$ dư $1$ hoặc $2$ (không chia hết cho $3$). Phủ định: $\\overline{D}$: "$\\exists n \\in \\mathbb{N}, n^2 + 1$ chia hết cho $3$" (Sai).',
              },
            ],
          },
          {
            id: 'c1-b1-dang-4',
            title: 'Dạng 4. Mệnh đề kéo theo, mệnh đề đảo và mệnh đề tương đương',
            method: [
              'Mệnh đề kéo theo $P \\Rightarrow Q$ phát biểu là "Nếu $P$ thì $Q$" (hoặc "$P$ là điều kiện đủ để có $Q$", "$Q$ là điều kiện cần để có $P$").',
              'Mệnh đề $P \\Rightarrow Q$ chỉ **SAI** khi $P$ ĐÚNG và $Q$ SAI; các trường hợp còn lại đều ĐÚNG.',
              'Mệnh đề đảo của $P \\Rightarrow Q$ là $Q \\Rightarrow P$.',
              'Mệnh đề tương đương $P \\Leftrightarrow Q$ phát biểu là "$P$ khi và chỉ khi $Q$" (hoặc "$P$ nếu và chỉ nếu $Q$"), đúng khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ đều đúng.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho hai mệnh đề $P, Q$. Phát biểu mệnh đề $P \\Rightarrow Q$, mệnh đề đảo $Q \\Rightarrow P$ và xét tính đúng sai của chúng:\na) $P$: "Tứ giác $ABCD$ là hình vuông"; $Q$: "Tứ giác $ABCD$ là hình chữ nhật có hai đường chéo vuông góc".\nb) $P$: "$a > b$"; $Q$: "$a^2 > b^2$" (với $a, b \\in \\mathbb{R}$).',
                solution: 'a)\n• $P \\Rightarrow Q$: "Nếu tứ giác $ABCD$ là hình vuông thì $ABCD$ là hình chữ nhật có hai đường chéo vuông góc" (**ĐÚNG**).\n• $Q \\Rightarrow P$: "Nếu tứ giác $ABCD$ là hình chữ nhật có hai đường chéo vuông góc thì $ABCD$ là hình vuông" (**ĐÚNG**).\n(Vì cả hai chiều đều đúng nên $P \\Leftrightarrow Q$ đúng).\n\nb)\n• $P \\Rightarrow Q$: "Nếu $a > b$ thì $a^2 > b^2$" (**SAI**, phản ví dụ $a = 1 > b = -2$ nhưng $1^2 = 1 < (-2)^2 = 4$).\n• $Q \\Rightarrow P$: "Nếu $a^2 > b^2$ thì $a > b$" (**SAI**, phản ví dụ $a = -3, b = 2$ có $9 > 4$ nhưng $-3 < 2$).',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Dùng thuật ngữ "khi và chỉ khi" hoặc "điều kiện cần và đủ" để phát biểu mệnh đề $P \\Leftrightarrow Q$:\na) $P$: "Tam giác $ABC$ cân tại $A$"; $Q$: "Tam giác $ABC$ có hai góc ở đáy bằng nhau".\nb) $P$: "Số tự nhiên $n$ chia hết cho $6$"; $Q$: "Số tự nhiên $n$ chia hết cho $2$ và $3$".',
                solution: 'a) "Tam giác $ABC$ cân tại $A$ khi và chỉ khi tam giác $ABC$ có hai góc ở đáy bằng nhau" (hoặc "Tam giác $ABC$ cân tại $A$ là điều kiện cần và đủ để tam giác $ABC$ có hai góc ở đáy bằng nhau"). Mệnh đề này **ĐÚNG**.\nb) "Số tự nhiên $n$ chia hết cho $6$ khi và chỉ khi $n$ chia hết cho cả $2$ và $3$". Vì $\\text{ƯCLN}(2, 3) = 1$, mệnh đề này **ĐÚNG**.',
              },
            ],
          },
          {
            id: 'c1-b1-dang-5',
            title: 'Dạng 5. Mệnh đề chứa kí hiệu với mọi (∀) và tồn tại (∃)',
            method: [
              'Đọc $\\forall x \\in X, P(x)$ là: "Với mọi $x$ thuộc $X$, $P(x)$ đúng" (đúng khi mọi giá trị $x \\in X$ đều thỏa mãn; sai khi có ít nhất một phản ví dụ).',
              'Đọc $\\exists x \\in X, P(x)$ là: "Tồn tại ít nhất một $x$ thuộc $X$ sao cho $P(x)$ đúng" (đúng khi chỉ ra được 1 giá trị thỏa mãn; sai khi không có giá trị nào thỏa mãn).',
              'Với bài toán tìm tham số $m$ để mệnh đề $\\forall x \\in \\mathbb{R}, f(x) > 0$ đúng, thường đưa về bất đẳng thức quen thuộc như bình phương không âm $(x - a)^2 \\ge 0$ hoặc biệt thức $\\Delta < 0$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Xét tính đúng sai của các mệnh đề sau:\na) $P$: "$\\forall x \\in \\mathbb{R}, x^2 + 2x + 2 > 0$";\nb) $Q$: "$\\exists x \\in \\mathbb{R}, x^2 + 3x + 4 = 0$";\nc) $R$: "$\\forall x \\in \\mathbb{R}, x^2 + 1 \\le 0$".',
                solution: 'a) Ta có $x^2 + 2x + 2 = (x + 1)^2 + 1 \\ge 1 > 0$ với mọi $x \\in \\mathbb{R}$. Vậy $P$ là mệnh đề **ĐÚNG**.\nb) Phương trình $x^2 + 3x + 4 = 0$ có $\\Delta = 3^2 - 4 \\cdot 1 \\cdot 4 = -7 < 0$ nên vô nghiệm trên $\\mathbb{R}$. Vậy $Q$ là mệnh đề **SAI**.\nc) Với $x = 0 \\in \\mathbb{R}$ ta có $0^2 + 1 = 1 > 0$ (không thỏa $\\le 0$). Vậy $R$ là mệnh đề **SAI**.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Tìm giá trị nhỏ nhất của tham số $a$ để mệnh đề "$\\forall x \\in \\mathbb{R}, x^2 - 2 + a \\ge 0$" là mệnh đề đúng.',
                solution: 'Ta có $x^2 - 2 + a \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow a \\ge 2 - x^2, \\forall x \\in \\mathbb{R}$.\nVì $x^2 \\ge 0 \\Rightarrow 2 - x^2 \\le 2, \\forall x \\in \\mathbb{R}$ (dấu bằng xảy ra khi $x = 0$).\nDo đó điều kiện là $a \\ge 2$. Vậy giá trị nhỏ nhất của $a$ là $2$.',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 1.1 SGK',
            question: 'Trong các câu sau, câu nào là mệnh đề?\na) Trung Quốc là nước đông dân nhất thế giới;\nb) Bạn học trường nào?\nc) Không được làm việc riêng trong giờ học;\nd) Tôi sẽ sút bóng trúng xà ngang.',
            hint: 'Mệnh đề là một câu khẳng định có tính đúng hoặc sai rõ ràng. Câu hỏi, câu cầu khiến hay câu dự đoán tương lai không chắc chắn không phải là mệnh đề.',
            solution: 'a) "Trung Quốc là nước đông dân nhất thế giới" là một câu khẳng định có tính đúng sai xác định, nên đây là một **MỆNH ĐỀ**.\nb) "Bạn học trường nào?" là câu hỏi (câu nghi vấn), do đó **KHÔNG** phải là mệnh đề.\nc) "Không được làm việc riêng trong giờ học" là câu mệnh lệnh (câu cầu khiến), do đó **KHÔNG** phải là mệnh đề.\nd) "Tôi sẽ sút bóng trúng xà ngang" là câu khẳng định sự việc chưa xảy ra trong tương lai, chưa xác định được tính đúng sai thực tế, do đó **KHÔNG** phải là mệnh đề.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 1.2 SGK',
            question: 'Xác định tính đúng sai của mỗi mệnh đề sau:\na) $\\pi > \\frac{10}{3}$;\nb) Phương trình $3x + 7 = 0$ có nghiệm;\nc) Có ít nhất một số cộng với chính nó bằng $0$;\nd) $2022$ là hợp số.',
            hint: 'So sánh $\\pi \\approx 3{,}14159$ với $\\frac{10}{3} \\approx 3{,}3333$; giải phương trình $3x + 7 = 0$; thử số $0$; kiểm tra các ước của $2022$.',
            solution: 'a) Ta có $\\pi \\approx 3{,}14159...$ và $\\frac{10}{3} = 3{,}3333...$ Vì $\\pi < \\frac{10}{3}$ nên mệnh đề $\\pi > \\frac{10}{3}$ là mệnh đề **SAI**.\nb) Phương trình $3x + 7 = 0 \\Leftrightarrow x = -\\frac{7}{3}$. Vì phương trình có nghiệm $x = -\\frac{7}{3}$ nên mệnh đề này **ĐÚNG**.\nc) Số $0$ thỏa mãn $0 + 0 = 0$. Do đó tồn tại ít nhất một số cộng với chính nó bằng $0$. Mệnh đề này **ĐÚNG**.\nd) Ta có $2022 = 2 \\cdot 1011 = 3 \\cdot 674$, nghĩa là $2022$ có các ước khác $1$ và chính nó ($2, 3, 6, \\dots$). Vậy $2022$ là hợp số. Mệnh đề này **ĐÚNG**.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.3 SGK',
            question: 'Cho hai câu sau:\n$P$: "Tam giác $ABC$ là tam giác vuông";\n$Q$: "Tam giác $ABC$ có một góc bằng tổng hai góc còn lại".\nHãy phát biểu mệnh đề tương đương $P \\Leftrightarrow Q$ và xác định tính đúng sai của mệnh đề này.',
            hint: 'Mệnh đề tương đương phát biểu dưới dạng "$P$ khi và chỉ khi $Q$". Tam giác có tổng 3 góc bằng $180^\\circ$.',
            solution: '1. Phát biểu mệnh đề tương đương $P \\Leftrightarrow Q$:\n"Tam giác $ABC$ là tam giác vuông khi và chỉ khi tam giác $ABC$ có một góc bằng tổng hai góc còn lại".\n\n2. Xét tính đúng sai:\n- Nếu tam giác $ABC$ vuông tại $A$ thì $\\widehat{A} = 90^\\circ$ và $\\widehat{B} + \\widehat{C} = 180^\\circ - 90^\\circ = 90^\\circ = \\widehat{A}$. Vậy $P \\Rightarrow Q$ đúng.\n- Ngược lại, nếu $\\widehat{A} = \\widehat{B} + \\widehat{C}$ thì từ $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$ suy ra $2\\widehat{A} = 180^\\circ \\Rightarrow \\widehat{A} = 90^\\circ$, nên tam giác $ABC$ vuông tại $A$. Vậy $Q \\Rightarrow P$ đúng.\nDo cả hai chiều đều đúng nên mệnh đề $P \\Leftrightarrow Q$ là mệnh đề **ĐÚNG**.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.4 SGK',
            question: 'Phát biểu mệnh đề đảo của mỗi mệnh đề sau và xác định tính đúng sai của chúng:\n$P$: "Nếu số tự nhiên $n$ có chữ số tận cùng là $5$ thì $n$ chia hết cho $5$";\n$Q$: "Nếu tứ giác $ABCD$ là hình chữ nhật thì tứ giác $ABCD$ có hai đường chéo bằng nhau".',
            hint: 'Mệnh đề đảo của "Nếu $A$ thì $B$" là "Nếu $B$ thì $A$". Kiểm tra phản ví dụ với $n = 10$ và hình thang cân.',
            solution: '1. Mệnh đề đảo của $P$:\n"Nếu số tự nhiên $n$ chia hết cho $5$ thì $n$ có chữ số tận cùng là $5$".\n- Tính đúng sai: **SAI**. Phản ví dụ: $n = 10$ chia hết cho $5$ nhưng có chữ số tận cùng là $0$.\n\n2. Mệnh đề đảo của $Q$:\n"Nếu tứ giác $ABCD$ có hai đường chéo bằng nhau thì tứ giác $ABCD$ là hình chữ nhật".\n- Tính đúng sai: **SAI**. Phản ví dụ: hình thang cân có hai đường chéo bằng nhau nhưng không phải là hình chữ nhật.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.5 SGK',
            question: 'Với hai số thực $a$ và $b$, xét các mệnh đề $P: "a^2 < b^2"$ và $Q: "0 < a < b"$.\na) Hãy phát biểu mệnh đề $P \\Rightarrow Q$;\nb) Hãy phát biểu mệnh đề đảo của mệnh đề ở câu a;\nc) Xác định tính đúng sai của mỗi mệnh đề ở câu a và câu b.',
            hint: 'Chú ý bình phương của số âm: lấy phản ví dụ $a = -1, b = 2$ (hoặc $a = -2, b = 3$).',
            solution: 'a) Mệnh đề $P \\Rightarrow Q$: "Với hai số thực $a$ và $b$, nếu $a^2 < b^2$ thì $0 < a < b$".\n\nb) Mệnh đề đảo $Q \\Rightarrow P$: "Với hai số thực $a$ và $b$, nếu $0 < a < b$ thì $a^2 < b^2$".\n\nc) Xét tính đúng sai:\n- Mệnh đề $P \\Rightarrow Q$ **SAI**. Phản ví dụ: lấy $a = -1$ và $b = 2$ có $a^2 = 1 < b^2 = 4$ nhưng $a < 0$.\n- Mệnh đề $Q \\Rightarrow P$ **ĐÚNG**: vì $0 < a < b \\Rightarrow a^2 < ab$ và $ab < b^2 \\Rightarrow a^2 < b^2$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.6 SGK',
            question: 'Xác định tính đúng sai của mệnh đề sau và tìm mệnh đề phủ định của nó:\n$Q$: "$\\exists n \\in \\mathbb{N}, n$ chia hết cho $n + 1$".',
            hint: 'Thử $n = 0 \\in \\mathbb{N}$, khi đó $n + 1 = 1$. Số $0$ chia hết cho mọi số nguyên khác $0$.',
            solution: '1. Tính đúng sai của $Q$:\nVới $n = 0 \\in \\mathbb{N}$, ta có $n + 1 = 1$ và $0$ chia hết cho $1$. Do đó tồn tại $n \\in \\mathbb{N}$ thỏa mãn, nên mệnh đề $Q$ **ĐÚNG**.\n\n2. Mệnh đề phủ định:\n$\\overline{Q}$: "$\\forall n \\in \\mathbb{N}, n$ không chia hết cho $n + 1$" (mệnh đề sai).',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.7 SGK',
            question: 'Dùng kí hiệu $\\forall, \\exists$ để viết các mệnh đề sau:\n$P$: "Mọi số tự nhiên đều có bình phương lớn hơn hoặc bằng chính nó";\n$Q$: "Có một số thực cộng với chính nó bằng $0$".',
            hint: '"Mọi" viết là $\\forall$, "Có một" viết là $\\exists$.',
            solution: '• $P$: "$\\forall n \\in \\mathbb{N}, n^2 \\ge n$" (Đúng).\n• $Q$: "$\\exists a \\in \\mathbb{R}, a + a = 0$" (Đúng, với $a = 0$).',
            difficulty: 'NB',
          },
        ],
      },
      {
        id: 'bai-2',
        number: 2,
        title: 'Tập hợp và các phép toán trên tập hợp',
        summary: 'Các cách cho tập hợp, tập hợp con, tập hợp bằng nhau. Các phép toán giao ($\\cap$), hợp ($\\cup$), hiệu ($\\setminus$), phần bù ($C_E A$), các tập con của $\\mathbb{R}$ và ứng dụng biểu đồ Ven.',
        diagramType: 'number_line',
        proTips: [
          'Biểu diễn trục số: Dùng ngoặc tròn $($ cho khoảng (không lấy dấu bằng), ngoặc vuông $[$ cho đoạn (có lấy dấu bằng).',
          'Để tìm $A \\cap B$: Vẽ cả hai tập hợp trên cùng một trục số, gạch bỏ phần không thuộc từng tập; phần trắng còn lại chính là giao.',
          'Số tập con của tập hợp có $n$ phần tử luôn là $2^n$ (kể cả tập rỗng $\\emptyset$ và chính nó).',
          'Với bài toán thực tế biểu đồ Ven: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
        ],
        commonMistakes: [
          'Học sinh hay quên tập rỗng $\\emptyset$: Mọi tập hợp $A \\ne \\emptyset$ đều có ít nhất 2 tập con là $\\emptyset$ và $A$.',
          'Nhầm lẫn giữa phần tử và tập hợp con: $x \\in A$ (phần tử thuộc tập hợp), còn $\\{x\\} \\subset A$ (tập con chứa phần tử $x$).',
          'Sai dấu mút khi lấy hiệu $A \\setminus B$: Nếu điểm mút $x_0 \\in B$ thì $x_0 \\notin A \\setminus B$ (ngoặc vuông đổi thành ngoặc tròn và ngược lại).',
        ],
        keyFormulas: [
          {
            name: 'Giao của hai tập hợp',
            formula: 'A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}',
            note: 'Lấy phần tử chung thuộc cả hai tập hợp đồng thời.',
          },
          {
            name: 'Hợp của hai tập hợp',
            formula: 'A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}',
            note: 'Gộp toàn bộ phần tử thuộc ít nhất một trong hai tập hợp.',
          },
          {
            name: 'Hiệu và phần bù',
            formula: 'A \\setminus B = \\{x \\mid x \\in A, x \\notin B\\}; \\quad C_E A = E \\setminus A \\text{ (khi } A \\subset E\\text{)}',
            note: 'Thuộc tập $A$ nhưng loại bỏ tất cả các phần tử thuộc $B$.',
          },
          {
            name: 'Công thức số phần tử hợp 2 tập',
            formula: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
            note: 'Áp dụng giải nhanh các bài toán thực tế bằng biểu đồ Ven.',
          },
        ],
        theorySections: [
          {
            title: '1. Các tập con quen thuộc của tập số thực ℝ',
            content: 'Các tập số quen thuộc: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$. Các khoảng, đoạn số thực biểu diễn trên trục số:',
            bulletPoints: [
              'Khoảng $(a; b) = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$.',
              'Đoạn $[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$.',
              'Nửa khoảng $[a; b) = \\{x \\in \\mathbb{R} \\mid a \\le x < b\\}$ và $(a; b] = \\{x \\in \\mathbb{R} \\mid a < x \\le b\\}$.',
              'Khoảng vô cực: $(-\\infty; a) = \\{x \\in \\mathbb{R} \\mid x < a\\}$ và $[a; +\\infty) = \\{x \\in \\mathbb{R} \\mid x \\ge a\\}$.',
            ],
            sampleExample: {
              problem: 'Cho $A = [-3; 2)$ và $B = (0; 5]$. Xác định các tập hợp $A \\cap B$, $A \\cup B$, $A \\setminus B$.',
              solution: 'Biểu diễn trên trục số thực:\n• Giao: $A \\cap B = (0; 2)$.\n• Hợp: $A \\cup B = [-3; 5]$.\n• Hiệu: $A \\setminus B = [-3; 0]$ (tại $x = 0$, vì $0 \\notin B$ nên $0 \\in A \\setminus B$, lấy ngoặc vuông tại $0$).',
            },
          },
        ],
        exerciseTypes: [
          {
            id: 'c1-b2-dang-1',
            title: 'Dạng 1. Tập hợp và các phần tử của tập hợp',
            method: [
              'Cách 1 (Liệt kê phần tử): Giải phương trình, bất phương trình hoặc kiểm tra điều kiện chia hết trong tập số quy định ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$) để viết rõ từng phần tử.',
              'Cách 2 (Chỉ ra tính chất đặc trưng): Tìm quy luật chung của các phần tử (bội số, số chính phương, phân số theo $n$, ...) và viết dưới dạng $A = \\{x \\in X \\mid P(x)\\}$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Viết mỗi tập hợp sau bằng cách liệt kê các phần tử:\na) $A = \\{x \\in \\mathbb{R} \\mid (2x^2 - 5x + 3)(x^2 - 4x + 3) = 0\\}$;\nb) $B = \\{x \\in \\mathbb{R} \\mid (x^2 - 10x + 21)(x^3 - x) = 0\\}$;\nc) $C = \\{x \\in \\mathbb{Z} \\mid 2x^2 - 5x + 3 = 0\\}$.',
                solution: 'a) Giải $(2x^2 - 5x + 3)(x^2 - 4x + 3) = 0 \\Leftrightarrow \\left[\\begin{array}{l} 2x^2 - 5x + 3 = 0 \\\\ x^2 - 4x + 3 = 0 \\end{array}\\right. \\Leftrightarrow x \\in \\left\\{1; \\frac{3}{2}; 3\\right\\}$.\nVậy $A = \\left\\{1; \\frac{3}{2}; 3\\right\\}$.\n\nb) Giải $(x^2 - 10x + 21)(x^3 - x) = 0 \\Leftrightarrow x \\in \\{-1; 0; 1; 3; 7\\}$.\nVậy $B = \\{-1; 0; 1; 3; 7\\}$.\n\nc) Giải $2x^2 - 5x + 3 = 0 \\Leftrightarrow x = 1$ (nhận vì $1 \\in \\mathbb{Z}$) hoặc $x = \\frac{3}{2}$ (loại vì $\\frac{3}{2} \\notin \\mathbb{Z}$).\nVậy $C = \\{1\\}$.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho tập hợp $A = \\left\\{x \\in \\mathbb{Z} \\,\\middle|\\, \\frac{x^2 + 2}{x} \\in \\mathbb{Z}\\right\\}$.\na) Hãy xác định tập $A$ bằng phương pháp liệt kê.\nb) Tìm tất cả các tập con của $A$ có số phần tử nhỏ hơn $3$.',
                solution: 'a) Với $x \\in \\mathbb{Z}, x \\ne 0$, ta có $\\frac{x^2 + 2}{x} = x + \\frac{2}{x}$.\nĐể $x + \\frac{2}{x} \\in \\mathbb{Z}$ thì $\\frac{2}{x} \\in \\mathbb{Z}$, tức $x$ là ước nguyên của $2$.\nSuy ra $x \\in \\{-2; -1; 1; 2\\}$. Vậy $A = \\{-2; -1; 1; 2\\}$.\n\nb) Các tập con của $A$ có ít hơn $3$ phần tử gồm:\n• $0$ phần tử: $\\emptyset$ (1 tập).\n• $1$ phần tử: $\\{-2\\}, \\{-1\\}, \\{1\\}, \\{2\\}$ (4 tập).\n• $2$ phần tử: $\\{-2; -1\\}, \\{-2; 1\\}, \\{-2; 2\\}, \\{-1; 1\\}, \\{-1; 2\\}, \\{1; 2\\}$ (6 tập).\nTổng cộng có $1 + 4 + 6 = 11$ tập con thỏa mãn.',
              },
            ],
          },
          {
            id: 'c1-b2-dang-2',
            title: 'Dạng 2. Tập hợp con và hai tập hợp bằng nhau',
            method: [
              'Tập $A$ là tập con của $B$ ($A \\subset B$) khi và chỉ khi mọi phần tử của $A$ đều thuộc $B$.',
              'Hai tập hợp bằng nhau ($A = B$) khi và chỉ khi $A \\subset B$ và $B \\subset A$.',
              'Tập hợp có $n$ phần tử có đúng $2^n$ tập hợp con (gồm các tập con $0, 1, 2, \\dots, n$ phần tử).',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Tìm tất cả các tập con có $2$ phần tử của mỗi tập hợp sau:\na) $A = \\{1; 2\\}$;\nb) $B = \\{1; 2; 3\\}$;\nc) $C = \\{a; b; c\\}$;\nd) $D = \\{x \\in \\mathbb{R} \\mid 2x^2 - 5x + 2 = 0\\}$.',
                solution: 'a) $A$ có đúng $1$ tập con gồm $2$ phần tử là $\\{1; 2\\}$.\nb) Các tập con $2$ phần tử của $B$: $\\{1; 2\\}, \\{1; 3\\}, \\{2; 3\\}$.\nc) Các tập con $2$ phần tử của $C$: $\\{a; b\\}, \\{a; c\\}, \\{b; c\\}$.\nd) Giải $2x^2 - 5x + 2 = 0 \\Leftrightarrow x = 2$ hoặc $x = \\frac{1}{2}$, nên $D = \\left\\{\\frac{1}{2}; 2\\right\\}$.\nDo đó $D$ có đúng $1$ tập con $2$ phần tử là $\\left\\{\\frac{1}{2}; 2\\right\\}$.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho $A = \\{-4; -2; -1; 2; 3; 4\\}$ và $B = \\{x \\in \\mathbb{Z} \\mid |x| \\le 4\\}$.\na) Tìm tất cả các tập hợp $X$ sao cho $A \\subset X \\subset B$.\nb) Tìm tất cả các tập hợp $X$ có đúng $4$ phần tử sao cho $A \\cup X = B$.',
                solution: 'Trước hết ta liệt kê $B = \\{-4; -3; -2; -1; 0; 1; 2; 3; 4\\}$.\nNhận xét $B \\setminus A = \\{-3; 0; 1\\}$.\n\na) Vì $A \\subset X \\subset B$, mọi tập $X$ đều có dạng $X = A \\cup Y$ với $Y \\subset \\{-3; 0; 1\\}$.\nCó $2^3 = 8$ tập $Y$ nên có $8$ tập hợp $X$:\n• $X_1 = A$;\n• $X_2 = A \\cup \\{-3\\}$; $X_3 = A \\cup \\{0\\}$; $X_4 = A \\cup \\{1\\}$;\n• $X_5 = A \\cup \\{-3; 0\\}$; $X_6 = A \\cup \\{-3; 1\\}$; $X_7 = A \\cup \\{0; 1\\}$;\n• $X_8 = B$.\n\nb) Để $A \\cup X = B$ thì $X$ phải chứa trọn $B \\setminus A = \\{-3; 0; 1\\}$ và là tập con của $B$.\nVì $X$ có đúng $4$ phần tử nên $X$ gồm $\\{-3; 0; 1\\}$ và thêm đúng $1$ phần tử bất kì thuộc $A$ (có $6$ cách chọn).\nVậy có $6$ tập $X$ thỏa mãn: $\\{-4; -3; 0; 1\\}, \\{-3; -2; 0; 1\\}, \\{-3; -1; 0; 1\\}, \\{-3; 0; 1; 2\\}, \\{-3; 0; 1; 3\\}, \\{-3; 0; 1; 4\\}$.',
              },
            ],
          },
          {
            id: 'c1-b2-dang-3',
            title: 'Dạng 3. Giao và hợp của hai tập hợp',
            method: [
              'Liệt kê rõ các phần tử của từng tập hợp (nếu đề cho bằng tính chất đặc trưng).',
              'Giao $A \\cap B$: lấy các phần tử vừa thuộc $A$ vừa thuộc $B$.',
              'Hợp $A \\cup B$: gộp toàn bộ phần tử thuộc $A$ hoặc thuộc $B$ (mỗi phần tử chỉ viết một lần).',
              'Để chứng minh hai tập hợp bằng nhau dạng tổng quát ($E = F$), chứng minh hai chiều: $\\forall x \\in E \\Rightarrow x \\in F$ và ngược lại.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho $A = \\{1; 2; 3; 4\\}$, $B = \\{2; 4; 6; 8\\}$ và $C = \\{3; 4; 5; 6\\}$. Tìm $A \\cap B$, $A \\cup B$, $A \\cap C$, $A \\cup C$, $B \\cap C$, $B \\cup C$.',
                solution: '• $A \\cap B = \\{2; 4\\}$; $A \\cup B = \\{1; 2; 3; 4; 6; 8\\}$.\n• $A \\cap C = \\{3; 4\\}$; $A \\cup C = \\{1; 2; 3; 4; 5; 6\\}$.\n• $B \\cap C = \\{4; 6\\}$; $B \\cup C = \\{2; 3; 4; 5; 6; 8\\}$.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho $A = \\{x \\in \\mathbb{R} \\mid (x - 2x^2)(x^2 - 3x + 2) = 0\\}$ và $B = \\{n \\in \\mathbb{N} \\mid 3 < n(n + 1) < 31\\}$. Tìm $A \\cap B$.',
                solution: '• Giải $(x - 2x^2)(x^2 - 3x + 2) = 0 \\Leftrightarrow x(1 - 2x)(x - 1)(x - 2) = 0 \\Leftrightarrow x \\in \\left\\{0; \\frac{1}{2}; 1; 2\\right\\}$.\nVậy $A = \\left\\{0; \\frac{1}{2}; 1; 2\\right\\}$.\n• Kiểm tra $3 < n(n + 1) < 31$ với $n \\in \\mathbb{N}$:\n$n = 1 \\Rightarrow 2$ (loại); $n = 2 \\Rightarrow 6$ (nhận); $n = 3 \\Rightarrow 12$ (nhận); $n = 4 \\Rightarrow 20$ (nhận); $n = 5 \\Rightarrow 30$ (nhận); $n = 6 \\Rightarrow 42$ (loại).\nVậy $B = \\{2; 3; 4; 5\\}$.\n• Suy ra $A \\cap B = \\{2\\}$.',
              },
              {
                title: 'Ví dụ 3',
                problem: 'Chứng minh rằng với ba tập hợp $E, F, G$ bất kì, ta luôn có:\n$$E \\cap (F \\cup G) = (E \\cap F) \\cup (E \\cap G).$$',
                solution: 'Với mọi phần tử $x$ bất kì, ta có các biến đổi tương đương:\n$$x \\in E \\cap (F \\cup G) \\Leftrightarrow \\begin{cases} x \\in E \\\\ x \\in F \\cup G \\end{cases} \\Leftrightarrow \\begin{cases} x \\in E \\\\ x \\in F \\text{ hoặc } x \\in G \\end{cases}$$\n$$\\Leftrightarrow (x \\in E \\text{ và } x \\in F) \\text{ hoặc } (x \\in E \\text{ và } x \\in G)$$\n$$\\Leftrightarrow (x \\in E \\cap F) \\text{ hoặc } (x \\in E \\cap G) \\Leftrightarrow x \\in (E \\cap F) \\cup (E \\cap G).$$\nVậy $E \\cap (F \\cup G) = (E \\cap F) \\cup (E \\cap G)$ (đpcm).',
              },
            ],
          },
          {
            id: 'c1-b2-dang-4',
            title: 'Dạng 4. Hiệu và phần bù của hai tập hợp',
            method: [
              'Hiệu $A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}$ (giữ lại phần tử của $A$ không nằm trong $B$).',
              'Nếu $A \\subset B$ thì phần bù của $A$ trong $B$ là $C_B A = B \\setminus A$.',
              'Chú ý quan hệ ngược chiều: $A \\setminus B$ nói chung khác $B \\setminus A$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho $A = \\{2; 4; 6; 9\\}$ và $B = \\{1; 2; 3; 4\\}$. Tìm $A \\setminus B$, $B \\setminus A$ và $(A \\setminus B) \\cup (B \\setminus A)$.',
                solution: '• $A \\setminus B = \\{6; 9\\}$ (bỏ các phần tử $2, 4$ thuộc $B$).\n• $B \\setminus A = \\{1; 3\\}$ (bỏ các phần tử $2, 4$ thuộc $A$).\n• $(A \\setminus B) \\cup (B \\setminus A) = \\{1; 3; 6; 9\\}$.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho tập $A$ gồm các số tự nhiên chẵn nhỏ hơn hoặc bằng $10$, và $B = \\{n \\in \\mathbb{N} \\mid n \\le 6\\}$. Tìm $A \\cap B$, $A \\cup B$, $A \\setminus B$ và $B \\setminus A$.',
                solution: 'Ta có $A = \\{0; 2; 4; 6; 8; 10\\}$ và $B = \\{0; 1; 2; 3; 4; 5; 6\\}$.\n• $A \\cap B = \\{0; 2; 4; 6\\}$.\n• $A \\cup B = \\{0; 1; 2; 3; 4; 5; 6; 8; 10\\}$.\n• $A \\setminus B = \\{8; 10\\}$.\n• $B \\setminus A = \\{1; 3; 5\\}$.',
              },
            ],
          },
          {
            id: 'c1-b2-dang-5',
            title: 'Dạng 5. Giao và hợp của các khoảng, đoạn, nửa khoảng (có tham số)',
            method: [
              'Bước 1: Biểu diễn các tập con của $\\mathbb{R}$ lên trục số thực (sắp xếp các đầu mút theo thứ tự tăng dần).',
              'Bước 2: Để tìm $A \\cap B$, gạch bỏ phần ngoài $A$ và phần ngoài $B$; phần không bị gạch là $A \\cap B$. Để tìm $A \\cup B$, tô đậm cả $A$ và $B$; phần được tô ít nhất 1 lần là $A \\cup B$.',
              'Bước 3 (Bài toán chứa tham số $m$): Luôn kiểm tra điều kiện đầu mút để các tập hợp có nghĩa (ví dụ $[a; b]$ cần $a \\le b$, $(a; b)$ cần $a < b$), sau đó so sánh đầu mút và xét kỹ dấu "$=$" tại biên.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Xác định các tập hợp sau:\na) $(-7; 3) \\cap (-4; 5)$ và $(-7; 3) \\cup (-4; 5)$;\nb) $(-3; 6) \\cap \\mathbb{Z}$ và $(-3; 6) \\cap \\mathbb{N}$.',
                solution: 'a) Biểu diễn trên trục số:\n• $(-7; 3) \\cap (-4; 5) = (-4; 3)$.\n• $(-7; 3) \\cup (-4; 5) = (-7; 5)$.\n\nb) Khoảng $(-3; 6)$ gồm các số thực $x$ thỏa $-3 < x < 6$ (không lấy $-3$ và $6$):\n• $(-3; 6) \\cap \\mathbb{Z} = \\{-2; -1; 0; 1; 2; 3; 4; 5\\}$.\n• $(-3; 6) \\cap \\mathbb{N} = \\{0; 1; 2; 3; 4; 5\\}$.',
                diagramType: 'number_line',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho số thực $a < 0$. Tìm tất cả các giá trị của $a$ sao cho hai khoảng $(-\\infty; 9a)$ và $\\left(\\frac{4}{a}; +\\infty\\right)$ có giao khác tập rỗng.',
                solution: 'Hai khoảng $(-\\infty; 9a)$ và $\\left(\\frac{4}{a}; +\\infty\\right)$ có giao khác rỗng khi và chỉ khi:\n$$\\frac{4}{a} < 9a.$$\nVì $a < 0$, nhân hai vế với $a$ ta phải **đổi chiều** bất đẳng thức:\n$$4 > 9a^2 \\Leftrightarrow a^2 < \\frac{4}{9} \\Leftrightarrow -\\frac{2}{3} < a < \\frac{2}{3}.$$\nKết hợp với điều kiện đề bài $a < 0$, ta được $-\\frac{2}{3} < a < 0$.',
              },
            ],
          },
          {
            id: 'c1-b2-dang-6',
            title: 'Dạng 6. Hiệu và phần bù của các khoảng, đoạn, nửa khoảng',
            method: [
              'Để tìm $A \\setminus B$: biểu diễn $A$ trên trục số (gạch phần ngoài $A$), sau đó gạch tiếp toàn bộ phần thuộc $B$; phần trắng còn lại là $A \\setminus B$.',
              'Quy tắc đổi dấu ngoặc tại mút bị cắt: nếu đầu mút thuộc $B$ thì bị loại bỏ (đổi thành ngoặc tròn), nếu đầu mút không thuộc $B$ nhưng thuộc $A$ thì được giữ lại (dùng ngoặc vuông).',
              'Phần bù trong $\\mathbb{R}$: $C_{\\mathbb{R}} A = \\mathbb{R} \\setminus A$. Ví dụ $C_{\\mathbb{R}} (-\\infty; a] = (a; +\\infty)$ và $C_{\\mathbb{R}} [a; b) = (-\\infty; a) \\cup [b; +\\infty)$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Xác định các tập hợp sau và biểu diễn trên trục số:\na) $(-\\infty; 3] \\setminus (-2; +\\infty)$;\nb) $(-15; 7) \\setminus (-2; 14)$;\nc) $\\mathbb{R} \\setminus (-\\infty; 3]$;\nd) $C_{\\mathbb{R}} [-1; 5)$.',
                solution: 'a) $(-\\infty; 3] \\setminus (-2; +\\infty) = (-\\infty; -2]$ (vì $-2 \\notin (-2; +\\infty)$ nên $-2$ được giữ lại).\nb) $(-15; 7) \\setminus (-2; 14) = (-15; -2]$.\nc) $\\mathbb{R} \\setminus (-\\infty; 3] = (3; +\\infty)$.\nd) $C_{\\mathbb{R}} [-1; 5) = \\mathbb{R} \\setminus [-1; 5) = (-\\infty; -1) \\cup [5; +\\infty)$.',
                diagramType: 'number_line',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho hai tập hợp $A = (-\\infty; m)$ và $B = [3m - 1; 3m + 3]$. Tìm tất cả các giá trị thực của $m$ để:\na) $A \\cap B = \\emptyset$;\nb) $B \\subset A$;\nc) $A \\subset C_{\\mathbb{R}} B$;\nd) $C_{\\mathbb{R}} A \\cap B \\ne \\emptyset$.',
                solution: 'a) $A \\cap B = \\emptyset \\Leftrightarrow m \\le 3m - 1 \\Leftrightarrow 2m \\ge 1 \\Leftrightarrow m \\ge \\frac{1}{2}$.\n(Kiểm tra tại $m = \\frac{1}{2}$: $A = (-\\infty; \\frac{1}{2})$ và $B = [\\frac{1}{2}; \\frac{9}{2}]$, giao bằng $\\emptyset$ nên dấu bằng thỏa mãn).\n\nb) $B \\subset A \\Leftrightarrow 3m + 3 < m \\Leftrightarrow 2m < -3 \\Leftrightarrow m < -\\frac{3}{2}$.\n(Vì $A$ lấy ngoặc tròn tại $m$ còn $B$ lấy ngoặc vuông tại $3m + 3$, nên không có dấu bằng).\n\nc) Nhận xét $A \\subset C_{\\mathbb{R}} B \\Leftrightarrow A \\cap B = \\emptyset \\Leftrightarrow m \\ge \\frac{1}{2}$.\n\nd) Ta có $C_{\\mathbb{R}} A = [m; +\\infty)$. Khi đó $C_{\\mathbb{R}} A \\cap B \\ne \\emptyset \\Leftrightarrow m \\le 3m + 3 \\Leftrightarrow 2m \\ge -3 \\Leftrightarrow m \\ge -\\frac{3}{2}$.',
              },
            ],
          },
          {
            id: 'c1-b2-dang-7',
            title: 'Dạng 7. Toán thực tế ứng dụng biểu đồ Ven',
            method: [
              'Đặt tên các tập hợp tương ứng với từng nhóm đối tượng (ví dụ: $A$ là tập HS thích Toán, $B$ là tập HS thích Văn, $C$ là tập HS thích Sử).',
              'Áp dụng công thức với 2 tập hợp: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
              'Áp dụng công thức với 3 tập hợp: $n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(B \\cap C) - n(C \\cap A) + n(A \\cap B \\cap C)$.',
              'Khi cần tìm số phần tử chỉ thuộc đúng $1$ tập hợp hoặc đúng $2$ tập hợp, vẽ biểu đồ Ven và đặt ẩn cho từng vùng rời nhau.',
            ],
            examples: [
              {
                title: 'Ví dụ 1 (Bài toán 2 tập hợp)',
                problem: 'Lớp 10B có $40$ học sinh, trong đó có $28$ bạn tham gia câu lạc bộ thể thao, $19$ bạn tham gia câu lạc bộ âm nhạc và $10$ bạn tham gia cả hai câu lạc bộ. Hỏi có bao nhiêu bạn:\na) Tham gia ít nhất một trong hai câu lạc bộ?\nb) Không tham gia câu lạc bộ nào?',
                solution: 'Gọi $A$ là tập học sinh tham gia CLB thể thao ($n(A) = 28$), $B$ là tập học sinh tham gia CLB âm nhạc ($n(B) = 19$). Khi đó $n(A \\cap B) = 10$.\n\na) Số học sinh tham gia ít nhất một CLB là:\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 28 + 19 - 10 = 37 \\text{ (học sinh)}.$$\n\nb) Số học sinh không tham gia CLB nào là:\n$$40 - 37 = 3 \\text{ (học sinh)}.$$',
              },
              {
                title: 'Ví dụ 2 (Bài toán 3 tập hợp)',
                problem: 'Lớp 10C có $45$ học sinh, trong đó có $25$ em thích môn Văn, $20$ em thích môn Toán, $18$ em thích môn Sử, $6$ em không thích môn nào cả và $5$ em thích cả ba môn. Hỏi có bao nhiêu em chỉ thích đúng **một** trong ba môn đó?',
                solution: 'Số học sinh thích ít nhất một trong ba môn là: $45 - 6 = 39$ (em).\nGọi $a, b, c$ lần lượt là số học sinh chỉ thích đúng $1$ môn (Văn, Toán, Sử) và $x, y, z$ là số học sinh chỉ thích đúng $2$ môn (Văn-Toán, Toán-Sử, Sử-Văn).\nTheo biểu đồ Ven ta có:\n• Tổng số học sinh thích ít nhất $1$ môn: $(a + b + c) + (x + y + z) + 5 = 39 \\Rightarrow (a + b + c) + (x + y + z) = 34$ (1).\n• Tổng số lượt thích 3 môn: $(a + b + c) + 2(x + y + z) + 3 \\cdot 5 = 25 + 20 + 18 = 63 \\Rightarrow (a + b + c) + 2(x + y + z) = 48$ (2).\n\nLấy (2) trừ (1) ta được $x + y + z = 14$ (số HS thích đúng 2 môn).\nThay vào (1) suy ra số học sinh chỉ thích đúng $1$ môn là:\n$$a + b + c = 34 - 14 = 20 \\text{ (học sinh)}.$$',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 1.8 SGK',
            question: 'Gọi $X$ là tập hợp các quốc gia tiếp giáp với Việt Nam trên đất liền. Hãy liệt kê các phần tử của tập hợp $X$ và biểu diễn tập $X$ bằng biểu đồ Ven.',
            hint: 'Việt Nam có biên giới trên đất liền giáp với ba quốc gia ở phía Bắc và phía Tây.',
            solution: 'Các quốc gia có chung đường biên giới trên đất liền tiếp giáp với Việt Nam gồm: Trung Quốc, Lào, Campuchia.\nVậy tập hợp $X$ được viết dưới dạng liệt kê các phần tử:\n$$X = \\{\\text{Trung Quốc}; \\text{Lào}; \\text{Campuchia}\\}.$$\nBiểu diễn bằng biểu đồ Ven: Vẽ một đường cong kín bao quanh ba điểm tương ứng với 3 phần tử: Trung Quốc, Lào, Campuchia.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 1.9 SGK',
            question: 'Kí hiệu $E$ là tập hợp các quốc gia tại khu vực Đông Nam Á.\na) Nêu ít nhất hai phần tử thuộc tập hợp $E$;\nb) Nêu ít nhất hai phần tử không thuộc tập hợp $E$;\nc) Liệt kê các phần tử thuộc tập hợp $E$. Tập hợp $E$ có bao nhiêu phần tử?',
            hint: 'Khu vực Đông Nam Á gồm 11 quốc gia.',
            solution: 'a) Hai phần tử thuộc $E$: Việt Nam $\\in E$, Lào $\\in E$ (hoặc Thái Lan, Singapore, ...).\nb) Hai phần tử không thuộc $E$: Nhật Bản $\\notin E$, Pháp $\\notin E$ (hoặc Ấn Độ, Hoa Kỳ, ...).\nc) Liệt kê toàn bộ 11 quốc gia khu vực Đông Nam Á:\n$$E = \\{\\text{Việt Nam}; \\text{Lào}; \\text{Campuchia}; \\text{Thái Lan}; \\text{Myanmar}; \\text{Malaysia}; \\text{Singapore}; \\text{Indonesia}; \\text{Brunei}; \\text{Philippines}; \\text{Đông Timor}\\}.$$\nTập hợp $E$ có $11$ phần tử.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 1.10 SGK',
            question: 'Hãy viết tập hợp sau bằng cách nêu tính chất đặc trưng cho các phần tử của tập hợp:\n$$A = \\{0; 4; 8; 12; 16\\}.$$',
            hint: 'Nhận xét: $0 = 4 \\cdot 0, 4 = 4 \\cdot 1, 8 = 4 \\cdot 2, 12 = 4 \\cdot 3, 16 = 4 \\cdot 4$.',
            solution: 'Các phần tử của $A$ là các bội tự nhiên của $4$ không vượt quá $16$.\nTa có thể viết $A$ dưới dạng chỉ ra tính chất đặc trưng:\n$$A = \\{4k \\mid k \\in \\mathbb{N},\\; k \\le 4\\}$$\nhoặc: $$A = \\{x \\in \\mathbb{N} \\mid x \\vdots 4 \\text{ và } x \\le 16\\}.$$',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.11 SGK',
            question: 'Trong các tập hợp sau, tập nào là tập rỗng?\n$A = \\{x \\in \\mathbb{R} \\mid x^2 - 6 = 0\\}$;\n$B = \\{x \\in \\mathbb{Z} \\mid x^2 - 6 = 0\\}$.',
            hint: 'Giải phương trình $x^2 - 6 = 0 \\Leftrightarrow x = \\pm \\sqrt{6}$. Kiểm tra xem $\\pm \\sqrt{6}$ có phải là số nguyên không.',
            solution: 'Giải phương trình $x^2 - 6 = 0 \\Leftrightarrow x = \\sqrt{6}$ hoặc $x = -\\sqrt{6}$.\n• Vì $\\pm \\sqrt{6} \\in \\mathbb{R}$ nên $A = \\{-\\sqrt{6}; \\sqrt{6}\\} \\ne \\emptyset$.\n• Vì $\\pm \\sqrt{6} \\notin \\mathbb{Z}$ (là số vô tỉ, không phải số nguyên) nên không có số nguyên nào thỏa mãn.\nVậy tập hợp $B = \\emptyset$ là tập rỗng.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.12 SGK',
            question: 'Cho $X = \\{a; b\\}$. Các cách viết sau đúng hay sai? Giải thích kết luận đưa ra:\na) $a \\subset X$;\nb) $\\{a\\} \\subset X$;\nc) $\\emptyset \\in X$.',
            hint: 'Phân biệt quan hệ thuộc ($\\in$) giữa phần tử và tập hợp với quan hệ bao hàm ($\\subset$) giữa tập con và tập hợp.',
            solution: 'a) $a \\subset X$: **SAI**. Vì $a$ là một phần tử của tập $X$, cách viết đúng là $a \\in X$.\nb) $\\{a\\} \\subset X$: **ĐÚNG**. Vì $\\{a\\}$ là tập hợp gồm phần tử $a$, mà $a \\in X$.\nc) $\\emptyset \\in X$: **SAI**. Vì $\\emptyset$ là tập con của $X$ (không phải phần tử của $X$), cách viết đúng là $\\emptyset \\subset X$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.13 SGK',
            question: 'Cho $A = \\{2; 5\\}$, $B = \\{5; x\\}$, $C = \\{2; y\\}$. Tìm $x$ và $y$ để $A = B = C$.',
            hint: 'Hai tập hợp bằng nhau khi có đúng các phần tử giống nhau.',
            solution: '• Để $A = B \\Leftrightarrow \\{2; 5\\} = \\{5; x\\} \\Leftrightarrow x = 2$.\n• Để $A = C \\Leftrightarrow \\{2; 5\\} = \\{2; y\\} \\Leftrightarrow y = 5$.\nVậy $x = 2$ và $y = 5$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.14 SGK',
            question: 'Cho $A = \\{x \\in \\mathbb{Z} \\mid x < 4\\}$ và $B = \\{x \\in \\mathbb{Z} \\mid (5x - 3x^2)(x^2 + 2x - 3) = 0\\}$.\na) Liệt kê các phần tử của tập hợp $B$;\nb) Hãy xác định các tập hợp $A \\cap B$, $A \\cup B$ và $A \\setminus B$.',
            hint: 'Giải phương trình $(5x - 3x^2)(x^2 + 2x - 3) = 0$ rồi lọc các nghiệm nguyên $x \\in \\mathbb{Z}$. Nhận xét quan hệ giữa $B$ và $A$.',
            solution: 'a) Giải phương trình:\n$$(5x - 3x^2)(x^2 + 2x - 3) = 0 \\Leftrightarrow \\left[\\begin{array}{l} x(5 - 3x) = 0 \\\\ x^2 + 2x - 3 = 0 \\end{array}\\right. \\Leftrightarrow x \\in \\left\\{-3;\\; 0;\\; 1;\\; \\frac{5}{3}\\right\\}.$$\nVì $x \\in \\mathbb{Z}$ nên loại $x = \\frac{5}{3}$. Vậy $B = \\{-3; 0; 1\\}$.\n\nb) Vì mọi phần tử của $B$ ($-3, 0, 1$) đều là số nguyên nhỏ hơn $4$ nên $B \\subset A$.\nSuy ra:\n• $A \\cap B = B = \\{-3; 0; 1\\}$.\n• $A \\cup B = A = \\{x \\in \\mathbb{Z} \\mid x < 4\\}$.\n• $A \\setminus B = \\{x \\in \\mathbb{Z} \\mid x < 4 \\text{ và } x \\notin \\{-3; 0; 1\\}\\} = \\{\\dots; -5; -4; -2; -1; 2; 3\\}$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.15 SGK',
            question: 'Xác định các tập hợp sau và biểu diễn chúng trên trục số:\na) $(-4; 1] \\cap [0; 3)$;\nb) $(0; 2] \\cup [-3; 1)$;\nc) $(-2; 1) \\cap (-\\infty; 1]$;\nd) $\\mathbb{R} \\setminus (-\\infty; 3]$.',
            hint: 'Vẽ trục số, đánh dấu rõ ngoặc vuông và ngoặc tròn tại từng đầu mút rồi lấy giao, hợp hoặc hiệu.',
            solution: 'a) $(-4; 1] \\cap [0; 3) = [0; 1]$.\n(Phần chung từ $0$ đến $1$, lấy cả hai đầu mút $0$ và $1$).\n\nb) $(0; 2] \\cup [-3; 1) = [-3; 2]$.\n(Gộp hai nửa khoảng từ $-3$ đến $2$, lấy cả hai đầu mút $-3$ và $2$).\n\nc) $(-2; 1) \\cap (-\\infty; 1] = (-2; 1)$.\n(Vì $(-2; 1) \\subset (-\\infty; 1]$ nên phần giao chính là $(-2; 1)$).\n\nd) $\\mathbb{R} \\setminus (-\\infty; 3] = (3; +\\infty)$.\n(Loại bỏ tất cả các số thực $x \\le 3$, còn lại các số thực $x > 3$).',
            difficulty: 'VD',
            diagramType: 'number_line',
          },
          {
            number: 'Bài 1.16 SGK',
            question: 'Để phục vụ cho một hội nghị quốc tế, ban tổ chức huy động $35$ người phiên dịch tiếng Anh, $30$ người phiên dịch tiếng Pháp, trong đó có $16$ người phiên dịch được cả hai thứ tiếng Anh và Pháp. Hãy trả lời các câu hỏi sau:\na) Ban tổ chức đã huy động bao nhiêu người phiên dịch cho hội nghị đó?\nb) Có bao nhiêu người chỉ phiên dịch được tiếng Anh?\nc) Có bao nhiêu người chỉ phiên dịch được tiếng Pháp?',
            hint: 'Áp dụng công thức số phần tử hợp của 2 tập: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$, hoặc vẽ biểu đồ Ven.',
            solution: 'Gọi $A$ là tập hợp người phiên dịch tiếng Anh ($n(A) = 35$), $B$ là tập hợp người phiên dịch tiếng Pháp ($n(B) = 30$). Khi đó $n(A \\cap B) = 16$.\n\na) Tổng số người phiên dịch ban tổ chức đã huy động là:\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 35 + 30 - 16 = 49 \\text{ (người)}.$$\n\nb) Số người chỉ phiên dịch được tiếng Anh:\n$$n(A \\setminus B) = n(A) - n(A \\cap B) = 35 - 16 = 19 \\text{ (người)}.$$\n\nc) Số người chỉ phiên dịch được tiếng Pháp:\n$$n(B \\setminus A) = n(B) - n(A \\cap B) = 30 - 16 = 14 \\text{ (người)}.$$',
            difficulty: 'VD',
          },
        ],
      },
      {
        id: 'bai-cuoi-chuong-1',
        number: 'Ôn I',
        title: 'Bài tập cuối chương I',
        summary: 'Ôn tập toàn diện chương I: Mệnh đề, phủ định, mệnh đề kéo theo, tương đương, tập con, các phép toán hợp, giao, hiệu, phần bù và các khoảng đoạn trên trục số thực.',
        proTips: [
          'Khi giải các phép toán tập hợp con của $\\mathbb{R}$, luôn vẽ trục số thực, gạch chéo phần không lấy để tránh nhầm lẫn tại các mút ngoặc vuông và ngoặc tròn.',
          'Đối với bài toán thực tế về số phần tử tập hợp, lập biểu đồ Ven hoặc áp dụng công thức $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
        ],
        commonMistakes: [
          'Quên xét điều kiện có nghĩa trước khi xét giao của hai khoảng đoạn có chứa tham số $m$.',
          'Lấy sai mút tại phép toán hiệu $A \\setminus B$: Nếu điểm mút $x_0 \\in B$ thì $x_0 \\notin A \\setminus B$ (phải đổi ngoặc vuông thành ngoặc tròn).',
        ],
        keyFormulas: [
          {
            name: 'Số phần tử hợp của hai tập hữu hạn',
            formula: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
            note: 'Nếu hai tập rời nhau $A \\cap B = \\emptyset$ thì $n(A \\cup B) = n(A) + n(B)$.',
          },
          {
            name: 'Phần bù của tập con',
            formula: 'C_{\\mathbb{R}}A = \\mathbb{R} \\setminus A = \\{x \\in \\mathbb{R} \\mid x \\notin A\\}',
            note: 'Phần bù của khoảng $(-\\infty; a]$ trong $\\mathbb{R}$ là $(a; +\\infty)$.',
          },
        ],
        theorySections: [
          {
            title: 'Sơ đồ tóm tắt kiến thức Chương I',
            content: '1. Mệnh đề: Câu khẳng định có tính đúng hoặc sai rõ ràng.\n2. Mệnh đề kéo theo $P \\Rightarrow Q$ chỉ sai khi $P$ đúng mà $Q$ sai.\n3. Phủ định mệnh đề: $\\overline{\\forall x, P(x)} \\Leftrightarrow \\exists x, \\overline{P(x)}$; $\\overline{\\exists x, P(x)} \\Leftrightarrow \\forall x, \\overline{P(x)}$.\n4. Các phép toán tập hợp: Giao ($A \\cap B$), Hợp ($A \\cup B$), Hiệu ($A \\setminus B$), Phần bù ($C_E A$).',
            bulletPoints: [
              'Khoảng $(a; b) = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$.',
              'Đoạn $[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$.',
              'Nửa khoảng $[a; b) = \\{x \\in \\mathbb{R} \\mid a \\le x < b\\}$ và $(a; b] = \\{x \\in \\mathbb{R} \\mid a < x \\le b\\}$.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 1.17 SGK',
            question: 'Cho hai tập hợp $A = \\{x \\in \\mathbb{R} \\mid |x| \\le 4\\}$ và $B = \\{x \\in \\mathbb{R} \\mid x > -1\\}$.\na) Viết các tập hợp $A, B$ dưới dạng khoảng, đoạn.\nb) Xác định các tập hợp $A \\cap B$, $A \\cup B$, $A \\setminus B$ và $C_{\\mathbb{R}}B$.',
            hint: 'Giải bất phương trình $|x| \\le 4 \\Leftrightarrow -4 \\le x \\le 4$ để viết đoạn $A$. Biểu diễn trên trục số.',
            solution: 'a) Ta có:\n- $|x| \\le 4 \\Leftrightarrow -4 \\le x \\le 4 \\Rightarrow A = [-4; 4]$.\n- $x > -1 \\Rightarrow B = (-1; +\\infty)$.\n\nb) Các phép toán tập hợp:\n- $A \\cap B = (-1; 4]$ (phần giao từ $-1$ đến $4$).\n- $A \\cup B = [-4; +\\infty)$.\n- $A \\setminus B = [-4; -1]$ (các phần tử thuộc $A$ nhưng không thuộc $B$, lấy cả mút $-1$ vì $-1 \\notin B$).\n- $C_{\\mathbb{R}}B = \\mathbb{R} \\setminus (-1; +\\infty) = (-\\infty; -1]$.',
            difficulty: 'TH',
            diagramType: 'number_line',
          },
          {
            number: 'Bài 1.18 SGK',
            question: 'Cho hai tập hợp $A = [-3; 5)$ và $B = (0; 7]$. Hãy xác định tập hợp $(A \\cup B) \\setminus (A \\cap B)$ và biểu diễn kết quả trên trục số.',
            hint: 'Tìm $A \\cup B$ và $A \\cap B$ trước, sau đó lấy hiệu.',
            solution: '1. Ta có:\n- $A \\cup B = [-3; 5) \\cup (0; 7] = [-3; 7]$.\n- $A \\cap B = [-3; 5) \\cap (0; 7] = (0; 5)$.\n\n2. Khi đó:\n$$(A \\cup B) \\setminus (A \\cap B) = [-3; 7] \\setminus (0; 5) = [-3; 0] \\cup [5; 7]$$.\n(Tại mút $0$ và $5$: vì $0, 5 \\notin (0; 5)$ nên chúng thuộc hiệu, do đó mút tại $0$ và $5$ đều lấy ngoặc vuông).\n\n3. Biểu diễn trên trục số: Tô đậm hai đoạn $[-3; 0]$ và $[5; 7]$, gạch bỏ khoảng $(0; 5)$ và các phần ngoài $[-3; 7]$.',
            difficulty: 'VD',
            diagramType: 'number_line',
          },
          {
            number: 'Bài 1.19 SGK',
            question: 'Trong một cuộc khảo sát về phương tiện đi lại của $100$ học sinh khối 10, kết quả cho thấy: có $65$ học sinh đi xe đạp, $45$ học sinh đi xe buýt, và $20$ học sinh sử dụng cả xe đạp và xe buýt. Hỏi có bao nhiêu học sinh không sử dụng xe đạp cũng như xe buýt để đến trường?',
            hint: 'Gọi $A$ là tập hợp học sinh đi xe đạp, $B$ là tập hợp học sinh đi xe buýt. Tính số học sinh sử dụng ít nhất một phương tiện: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
            solution: 'Gọi $A$ là tập hợp học sinh đi xe đạp $\\Rightarrow n(A) = 65$.\nGọi $B$ là tập hợp học sinh đi xe buýt $\\Rightarrow n(B) = 45$.\nTập hợp học sinh đi cả xe đạp và xe buýt là $A \\cap B \\Rightarrow n(A \\cap B) = 20$.\n\n1. Số học sinh sử dụng ít nhất một trong hai phương tiện (xe đạp hoặc xe buýt) là:\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 65 + 45 - 20 = 90 \\text{ (học sinh)}$$.\n\n2. Số học sinh không đi xe đạp cũng không đi xe buýt là:\n$$100 - n(A \\cup B) = 100 - 90 = 10 \\text{ (học sinh)}$$.\nVậy có $10$ học sinh không dùng xe đạp cũng không dùng xe buýt.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 1.20 SGK',
            question: 'Dùng phương pháp phản chứng để chứng minh rằng: "Nếu $a$ và $b$ là hai số nguyên và $a + b$ là một số lẻ thì trong hai số $a, b$ có đúng một số chẵn và một số lẻ".',
            hint: 'Giả sử phản chứng: cả hai số $a, b$ cùng chẵn hoặc cả hai số cùng lẻ. Xét tổng $a + b$ trong từng trường hợp.',
            solution: '1. Giả thiết phản chứng: Giả sử điều cần chứng minh là sai, nghĩa là không phải một số chẵn và một số lẻ.\nKhi đó xảy ra một trong hai trường hợp:\n- Trường hợp 1: Cả hai số $a$ và $b$ đều là số chẵn. Khi đó đặt $a = 2k, b = 2m$ ($k, m \\in \\mathbb{Z}$). Tổng $a + b = 2(k + m)$ là một số chẵn. Mâu thuẫn với giả thiết $a + b$ là số lẻ.\n- Trường hợp 2: Cả hai số $a$ và $b$ đều là số lẻ. Khi đó đặt $a = 2k + 1, b = 2m + 1$ ($k, m \\in \\mathbb{Z}$). Tổng $a + b = (2k + 1) + (2m + 1) = 2(k + m + 1)$ là một số chẵn. Mâu thuẫn với giả thiết $a + b$ là số lẻ.\n\n2. Kết luận: Trong mọi trường hợp, giả thiết phản chứng đều dẫn tới mâu thuẫn. Do đó giả thiết phản chứng là sai. Vậy trong hai số $a, b$ bắt buộc phải có đúng một số chẵn và một số lẻ (đpcm).',
            difficulty: 'VD',
          },
          {
            number: 'Bài 1.21 SGK',
            question: 'Cho tập hợp $A = \\{x \\in \\mathbb{R} \\mid x^2 - 2mx + m^2 - 1 = 0\\}$. Tìm tất cả các giá trị của tham số $m$ để tập hợp $A$ có đúng hai phần tử và cả hai phần tử đều lớn hơn $1$.',
            hint: 'Phương trình bậc hai có 2 nghiệm phân biệt khi $\\Delta\' > 0$. Hai nghiệm lớn hơn 1 khi: $x_1 - 1 > 0$ và $x_2 - 1 > 0$. Dùng hệ thức Viète.',
            solution: 'Phương trình bậc hai: $x^2 - 2mx + m^2 - 1 = 0$ có các hệ số $a = 1, b\' = -m, c = m^2 - 1$.\n1. Biệt thức thu gọn:\n$$\\Delta\' = (-m)^2 - 1(m^2 - 1) = m^2 - m^2 + 1 = 1 > 0, \\quad \\forall m \\in \\mathbb{R}$$.\nVì $\\Delta\' = 1 > 0$ với mọi $m$ nên phương trình luôn có 2 nghiệm phân biệt với mọi $m$, tức là tập hợp $A$ luôn có đúng 2 phần tử.\nHai nghiệm cụ thể là: $$x_1 = \\frac{m - 1}{1} = m - 1; \\quad x_2 = \\frac{m + 1}{1} = m + 1$$.\n\n2. Để cả hai phần tử đều lớn hơn $1$:\n$$\\begin{cases} x_1 > 1 \\\\ x_2 > 1 \\end{cases} \\Leftrightarrow \\begin{cases} m - 1 > 1 \\\\ m + 1 > 1 \\end{cases} \\Leftrightarrow \\begin{cases} m > 2 \\\\ m > 0 \\end{cases} \\Leftrightarrow m > 2$$.\nVậy tất cả các giá trị cần tìm là $m > 2$.',
            difficulty: 'VDC',
          },
        ],
      },
    ],
  },

  {
    id: 'chuong-2',
    number: 2,
    title: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn',
    term: 1,
    termLabel: 'Học kỳ I',
    badgeColor: 'from-amber-600 to-orange-600',
    description: 'Biểu diễn miền nghiệm của BPT và hệ BPT bậc nhất hai ẩn trên mặt phẳng tọa độ Oxy, bài toán tối ưu hóa tuyến tính thực tế.',
    lessons: [
      {
        id: 'bai-3',
        number: 3,
        title: 'Bất phương trình bậc nhất hai ẩn',
        summary: 'Dạng tổng quát $ax + by \\le c$ ($a^2+b^2 \\ne 0$). Cách xác định miền nghiệm: vẽ đường thẳng $d$, thử toạ độ điểm gốc $O(0; 0)$.',
        diagramType: 'inequality_region',
        proTips: [
          'Thử điểm nhanh: Luôn thử điểm gốc tọa độ $O(0; 0)$ nếu đường thẳng $d$ không đi qua $O$. Nếu $c = 0$, chọn điểm $(1; 0)$ hoặc $(0; 1)$.',
          'Nét vẽ đường biên: Dấu "$\\le$" hoặc "$\\ge$" vẽ nét liền (kể cả bờ); dấu "$<$" hoặc "$>$" vẽ nét đứt (không kể bờ).',
        ],
        commonMistakes: [
          'Quên xác định xem đường biên $d$ có thuộc miền nghiệm hay không.',
          'Vẽ sai đường thẳng biên khi tìm giao điểm với hai trục tọa độ $Ox$ (cho $y=0$) và $Oy$ (cho $x=0$).',
        ],
        keyFormulas: [
          {
            name: 'Dạng chuẩn BPT bậc nhất hai ẩn',
            formula: 'ax + by \\le c \\quad (\\text{hoặc } <, \\ \\ge, \\ > \\text{ với } a^2 + b^2 \\ne 0)',
            note: 'Đường thẳng biên $d: ax + by = c$ chia mặt phẳng $Oxy$ thành hai nửa mặt phẳng bờ $d$.',
          },
        ],
        theorySections: [
          {
            title: 'Quy tắc 4 bước biểu diễn miền nghiệm',
            content: 'Bước 1: Vẽ đường thẳng bờ $d: ax + by = c$.\nBước 2: Lấy điểm $M_0(x_0; y_0)$ không nằm trên $d$ (thông thường lấy $O(0; 0)$ nếu $c \\ne 0$).\nBước 3: Tính giá trị $ax_0 + by_0$ và so sánh với $c$.\nBước 4: Kết luận miền nghiệm là nửa mặt phẳng bờ $d$ chứa hay không chứa $M_0$.',
            bulletPoints: [
              'Nếu $ax_0 + by_0 \\le c$ thỏa mãn thì nửa mặt phẳng chứa $M_0$ là miền nghiệm.',
              'Nếu không thỏa thì nửa mặt phẳng không chứa $M_0$ là miền nghiệm.',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c2-b3-dang-1',
            title: 'Dạng 1. Nhận biết bất phương trình bậc nhất hai ẩn và tìm nghiệm',
            method: [
              'Bất phương trình bậc nhất hai ẩn $x, y$ có dạng tổng quát $ax + by < c$ (hoặc $ax + by > c,\\; ax + by \\le c,\\; ax + by \\ge c$), trong đó $a, b, c$ là những số thực đã cho và $a, b$ không đồng thời bằng $0$ ($a^2 + b^2 \\ne 0$).',
              'Cặp số $(x_0; y_0)$ là một **nghiệm** của bất phương trình $ax + by \\le c$ khi và chỉ khi thay $x = x_0, y = y_0$ vào ta được một bất đẳng thức đúng ($ax_0 + by_0 \\le c$).',
              'Để tìm một vài nghiệm cụ thể, chọn trước một giá trị của ẩn này (ví dụ $x = 0$) rồi giải bất phương trình bậc nhất một ẩn đối với ẩn còn lại.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?\na) $x - 5y + 2 \\le 0$;\nb) $9x^2 + 8y - 7 \\ge 0$;\nc) $3x - 2 > 0$;\nd) $3x - \\dfrac{5}{y} > 2$.',
                solution: 'a) $x - 5y + 2 \\le 0 \\Leftrightarrow x - 5y \\le -2$: **Là** bất phương trình bậc nhất hai ẩn ($a = 1, b = -5, c = -2$).\nb) $9x^2 + 8y - 7 \\ge 0$: **Không phải**, vì ẩn $x$ có bậc hai ($x^2$).\nc) $3x - 2 > 0 \\Leftrightarrow 3x + 0y > 2$: **Là** bất phương trình bậc nhất hai ẩn ($a = 3, b = 0, c = 2$, thỏa mãn $a^2 + b^2 = 9 \\ne 0$).\nd) $3x - \\dfrac{5}{y} > 2$: **Không phải**, vì có chứa ẩn $y$ ở mẫu số.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cặp số nào sau đây là nghiệm của bất phương trình $4x - 7y - 28 \\ge 0$?\na) $(9; 1)$;\nb) $(2; 6)$;\nc) $(0; -4)$.',
                solution: 'Thay từng cặp số $(x; y)$ vào vế trái của $4x - 7y - 28 \\ge 0$:\n• Với $(9; 1)$: $4(9) - 7(1) - 28 = 36 - 7 - 28 = 1 \\ge 0$ (đúng) $\\Rightarrow (9; 1)$ **là nghiệm**.\n• Với $(2; 6)$: $4(2) - 7(6) - 28 = 8 - 42 - 28 = -62 < 0$ (sai) $\\Rightarrow (2; 6)$ **không là nghiệm**.\n• Với $(0; -4)$: $4(0) - 7(-4) - 28 = 28 - 28 = 0 \\ge 0$ (đúng) $\\Rightarrow (0; -4)$ **là nghiệm**.',
              },
              {
                title: 'Ví dụ 3',
                problem: 'Cặp số $(5; 6)$ và $(9; 11)$ có phải là nghiệm của bất phương trình $20x + 50y - 700 \\le 0$ hay không? Hãy chỉ ra thêm $2$ cặp nghiệm khác của bất phương trình $3x + 2y \\ge -5$.',
                solution: '1. Kiểm tra bất phương trình $20x + 50y - 700 \\le 0$:\n• Với $(5; 6)$: $20(5) + 50(6) - 700 = 100 + 300 - 700 = -300 \\le 0$ (đúng) $\\Rightarrow (5; 6)$ **là nghiệm**.\n• Với $(9; 11)$: $20(9) + 50(11) - 700 = 180 + 550 - 700 = 30 > 0$ (sai) $\\Rightarrow (9; 11)$ **không là nghiệm**.\n\n2. Tìm nghiệm của $3x + 2y \\ge -5$:\n• Chọn $x = 0 \\Rightarrow 2y \\ge -5 \\Leftrightarrow y \\ge -2{,}5$; lấy $y = 0$ được nghiệm $(0; 0)$.\n• Chọn $x = -1 \\Rightarrow -3 + 2y \\ge -5 \\Leftrightarrow y \\ge -1$; lấy $y = -1$ được nghiệm $(-1; -1)$.',
              },
            ],
          },
          {
            id: 'c2-b3-dang-2',
            title: 'Dạng 2. Biểu diễn miền nghiệm của bất phương trình bậc nhất hai ẩn',
            method: [
              '**Bước 1**: Biến đổi (nếu cần) bất phương trình về dạng chuẩn $ax + by \\le c$ (hoặc $<, \\ge, >$).',
              '**Bước 2**: Trên mặt phẳng tọa độ $Oxy$, vẽ đường thẳng bờ $d: ax + by = c$. Dùng **nét liền** nếu có dấu bằng ($\\le, \\ge$) và **nét đứt** nếu không có dấu bằng ($<, >$).',
              '**Bước 3**: Chọn điểm thử $M_0(x_0; y_0) \\notin d$ (ưu tiên $O(0; 0)$ nếu $c \\ne 0$; nếu $c = 0$ thì chọn $(1; 0)$ hoặc $(0; 1)$).',
              '**Bước 4**: Tính $ax_0 + by_0$ và so sánh với $c$. Nếu thỏa mãn bất phương trình thì nửa mặt phẳng bờ $d$ chứa $M_0$ là miền nghiệm (gạch bỏ nửa mặt phẳng còn lại); ngược lại thì miền nghiệm là nửa mặt phẳng không chứa $M_0$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Biểu diễn miền nghiệm của mỗi bất phương trình sau trên mặt phẳng tọa độ $Oxy$:\na) $2x - y \\ge 0$;\nb) $\\dfrac{x - 2y}{2} > \\dfrac{2x - y + 1}{3}$.',
                solution: 'a) $2x - y \\ge 0$:\n• Vẽ đường thẳng $d_1: 2x - y = 0$ (nét liền) đi qua $O(0; 0)$ và $A(1; 2)$.\n• Chọn điểm $M(1; 0) \\notin d_1$. Thay vào bất phương trình: $2(1) - 0 = 2 \\ge 0$ (đúng).\n• Kết luận: Miền nghiệm là nửa mặt phẳng bờ $d_1$ **chứa điểm $M(1; 0)$**, kể cả bờ $d_1$.\n\nb) Biến đổi bất phương trình (nhân hai vế với $6 > 0$):\n$$3(x - 2y) > 2(2x - y + 1) \\Leftrightarrow 3x - 6y > 4x - 2y + 2 \\Leftrightarrow x + 4y + 2 < 0$$\n• Vẽ đường thẳng $d_2: x + 4y + 2 = 0$ (nét đứt) đi qua $(-2; 0)$ và $(0; -0{,}5)$.\n• Thay gốc tọa độ $O(0; 0) \\notin d_2$: $0 + 4(0) + 2 = 2 < 0$ (sai).\n• Kết luận: Miền nghiệm là nửa mặt phẳng bờ $d_2$ **không chứa gốc $O(0; 0)$**, không kể bờ $d_2$.',
                diagramType: 'inequality_region',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Biểu diễn miền nghiệm của các bất phương trình sau trên mặt phẳng tọa độ:\na) $\\dfrac{x - y}{-2} < x + y + 1$;\nb) $x + 3y \\le 6$.',
                solution: 'a) Nhân hai vế với $-2 < 0$ (đổi chiều bất đẳng thức):\n$$x - y > -2(x + y + 1) \\Leftrightarrow x - y > -2x - 2y - 2 \\Leftrightarrow 3x + y + 2 > 0$$\n• Vẽ đường thẳng $d_1: 3x + y + 2 = 0$ (nét đứt) đi qua $(0; -2)$ và $\\left(-\\frac{2}{3}; 0\\right)$.\n• Thay $O(0; 0)$: $3(0) + 0 + 2 = 2 > 0$ (đúng).\n• Miền nghiệm là nửa mặt phẳng bờ $d_1$ **chứa gốc $O(0; 0)$**, không kể bờ $d_1$.\n\nb) $x + 3y \\le 6$:\n• Vẽ đường thẳng $d_2: x + 3y = 6$ (nét liền) đi qua $(6; 0)$ và $(0; 2)$.\n• Thay $O(0; 0)$: $0 + 3(0) = 0 \\le 6$ (đúng).\n• Miền nghiệm là nửa mặt phẳng bờ $d_2$ **chứa gốc $O(0; 0)$**, kể cả bờ $d_2$.',
                diagramType: 'inequality_region',
              },
            ],
          },
          {
            id: 'c2-b3-dang-3',
            title: 'Dạng 3. Bài toán thực tế dẫn đến bất phương trình bậc nhất hai ẩn',
            method: [
              '**Bước 1**: Gọi $x, y$ là hai đại lượng chưa biết cần mô hình hóa và nêu rõ điều kiện thực tế (thường $x \\ge 0, y \\ge 0$ hoặc $x, y \\in \\mathbb{N}$).',
              '**Bước 2**: Biểu diễn các đại lượng liên quan (tổng tiền, tổng khối lượng, hàm lượng dinh dưỡng, doanh thu...) theo $x$ và $y$.',
              '**Bước 3**: Dựa vào ràng buộc "không vượt quá" ($\\le$), "ít nhất" ($\\ge$), "nhỏ hơn" ($<$), "nhiều hơn" ($>$) để lập bất phương trình bậc nhất hai ẩn và rút gọn.',
              '**Bước 4**: Biểu diễn miền nghiệm hoặc thay giá trị thực tế vào để kiểm tra/kết luận.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Anh An làm nhân viên bán hàng điện máy. Mỗi chiếc máy giặt bán được anh nhận hoa hồng $600$ nghìn đồng, mỗi chiếc tủ lạnh bán được nhận hoa hồng $1{,}3$ triệu đồng. Gọi $x, y$ lần lượt là số máy giặt và số tủ lạnh anh An bán được trong tháng. Lập bất phương trình bậc nhất hai ẩn biểu thị điều kiện để anh An nhận được **ít nhất** $10$ triệu đồng tiền hoa hồng trong tháng.',
                solution: '• Điều kiện: $x, y \\in \\mathbb{N}$.\n• Đổi $600$ nghìn đồng $= 0{,}6$ triệu đồng.\n• Tổng tiền hoa hồng anh An nhận được là $0{,}6x + 1{,}3y$ (triệu đồng).\n• Để nhận được ít nhất $10$ triệu đồng, ta có bất phương trình:\n$$0{,}6x + 1{,}3y \\ge 10 \\Leftrightarrow 6x + 13y \\ge 100.$$',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Một cửa hàng bán hai loại cà phê: loại I giá $140$ nghìn đồng/kg và loại II giá $180$ nghìn đồng/kg. Cửa hàng trộn $x\\text{ kg}$ loại I với $y\\text{ kg}$ loại II để được hỗn hợp có giá bán không quá $170$ nghìn đồng/kg. Viết bất phương trình bậc nhất hai ẩn biểu thị mối liên hệ giữa $x$ và $y$.',
                solution: '• Điều kiện: $x \\ge 0, y \\ge 0$ và $x + y > 0$.\n• Tổng giá trị của $x + y$ kg cà phê trộn là $140x + 180y$ (nghìn đồng).\n• Giá bán trung bình $1\\text{ kg}$ cà phê trộn không vượt quá $170$ nghìn đồng nên:\n$$\\frac{140x + 180y}{x + y} \\le 170 \\Leftrightarrow 140x + 180y \\le 170(x + y) \\Leftrightarrow 10y \\le 30x \\Leftrightarrow 3x - y \\ge 0.$$',
              },
              {
                title: 'Ví dụ 3',
                problem: 'Trong $226\\text{ g}$ thịt bò chứa $59\\text{ g}$ protein; trong $1$ quả trứng gà nặng $46\\text{ g}$ chứa $6\\text{ g}$ protein. Một người cần bổ sung không quá $60\\text{ g}$ protein mỗi ngày từ $x\\text{ g}$ thịt bò và $y\\text{ g}$ trứng gà.\na) Lập bất phương trình bậc nhất hai ẩn biểu thị điều kiện trên.\nb) Khẩu phần gồm $150\\text{ g}$ thịt bò và $2$ quả trứng gà có phù hợp không? Còn $200\\text{ g}$ thịt bò và $2$ quả trứng gà thì sao?',
                solution: 'a) Trong $1\\text{ g}$ thịt bò có $\\dfrac{59}{226}\\text{ g}$ protein; trong $1\\text{ g}$ trứng gà có $\\dfrac{6}{46} = \\dfrac{3}{23}\\text{ g}$ protein.\nĐiều kiện lượng protein không quá $60\\text{ g}$ là:\n$$\\frac{59}{226}x + \\frac{3}{23}y \\le 60 \\quad (x \\ge 0,\\; y \\ge 0).$$\n\nb) Hai quả trứng gà nặng $y = 2 \\cdot 46 = 92\\text{ g}$ (chứa $12\\text{ g}$ protein).\n• Với $x = 150, y = 92$: $\\dfrac{59}{226} \\cdot 150 + \\dfrac{3}{23} \\cdot 92 \\approx 39{,}16 + 12 = 51{,}16 \\le 60$ $\\Rightarrow$ **Phù hợp**.\n• Với $x = 200, y = 92$: $\\dfrac{59}{226} \\cdot 200 + \\dfrac{3}{23} \\cdot 92 \\approx 52{,}21 + 12 = 64{,}21 > 60$ $\\Rightarrow$ **Không phù hợp**.',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 2.1 SGK',
            question: 'Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?\na) $2x + 3y > 6$;\nb) $2^2 x + y \\le 0$;\nc) $2x^2 - y \\ge 1$.',
            hint: 'Bất phương trình bậc nhất hai ẩn $x, y$ có dạng tổng quát $ax + by < c$ (hoặc $\\le, >, \\ge$), trong đó $a$ và $b$ không đồng thời bằng $0$. Chú ý $2^2 = 4$ là hệ số thực.',
            solution: 'a) $2x + 3y > 6$: **Là** bất phương trình bậc nhất hai ẩn (với $a = 2, b = 3, c = 6$).\nb) $2^2 x + y \\le 0 \\Leftrightarrow 4x + y \\le 0$: **Là** bất phương trình bậc nhất hai ẩn (với $a = 4, b = 1, c = 0$).\nc) $2x^2 - y \\ge 1$: **Không phải** bất phương trình bậc nhất hai ẩn vì ẩn $x$ có bậc hai ($x^2$).\nKết luận: Các bất phương trình bậc nhất hai ẩn là a) và b).',
            difficulty: 'NB',
          },
          {
            number: 'Bài 2.2 SGK',
            question: 'Biểu diễn miền nghiệm của mỗi bất phương trình sau trên mặt phẳng toạ độ:\na) $3x + 2y \\ge 300$;\nb) $7x + 20y < 0$.',
            hint: 'Vẽ đường thẳng biên $d$ (nét liền nếu có dấu "$=$", nét đứt nếu là dấu ngặt), sau đó lấy một điểm thử không thuộc $d$ (như $O(0; 0)$ cho câu a, hoặc $A(-1; -1)$ cho câu b do đường thẳng đi qua $O$).',
            solution: 'a) $3x + 2y \\ge 300$:\n1. Vẽ đường thẳng biên $d_1: 3x + 2y = 300$ (nét liền) đi qua hai điểm $(100; 0)$ và $(0; 150)$.\n2. Thay toạ độ gốc $O(0; 0) \\notin d_1$ vào vế trái: $3(0) + 2(0) = 0 < 300$ (không thoả mãn bất phương trình).\n3. Kết luận: Miền nghiệm là nửa mặt phẳng bờ $d_1$ **không chứa gốc toạ độ $O(0; 0)$**, kể cả bờ $d_1$.\n\nb) $7x + 20y < 0$:\n1. Vẽ đường thẳng biên $d_2: 7x + 20y = 0$ (nét đứt) đi qua gốc $O(0; 0)$ và điểm $(20; -7)$.\n2. Chọn điểm thử $A(-1; -1) \\notin d_2$. Thay vào vế trái: $7(-1) + 20(-1) = -27 < 0$ (thoả mãn bất phương trình).\n3. Kết luận: Miền nghiệm là nửa mặt phẳng bờ $d_2$ **chứa điểm $A(-1; -1)$**, không kể bờ $d_2$.',
            difficulty: 'TH',
            diagramType: 'inequality_region',
          },
          {
            number: 'Bài 2.3 SGK',
            question: 'Ông An muốn thuê một chiếc ô tô có lái xe trong một tuần. Giá thuê xe được cho như sau:\n- Từ thứ Hai đến thứ Sáu: Phí cố định $900$ nghìn đồng/ngày, phí tính theo quãng đường di chuyển $8$ nghìn đồng/km.\n- Thứ Bảy và Chủ nhật: Phí cố định $1\\,500$ nghìn đồng/ngày, phí tính theo quãng đường di chuyển $10$ nghìn đồng/km.\nGọi $x$ và $y$ lần lượt là số kilômét ông An đi trong các ngày từ thứ Hai đến thứ Sáu và trong hai ngày cuối tuần.\na) Viết bất phương trình biểu thị mối liên hệ giữa $x$ và $y$ sao cho tổng số tiền ông An phải trả không quá $14$ triệu đồng.\nb) Biểu diễn miền nghiệm của bất phương trình ở câu a trên mặt phẳng toạ độ.',
            hint: 'Tổng chi phí gồm: phí cố định $5$ ngày thường + phí cố định $2$ ngày cuối tuần + phí di chuyển theo km ($8x + 10y$). Đổi $14$ triệu đồng $= 14\\,000$ nghìn đồng.',
            solution: 'a) Điều kiện thực tế: $x \\ge 0,\\; y \\ge 0$.\n1. Phí cố định cho cả tuần gồm $5$ ngày thường và $2$ ngày cuối tuần:\n$$5 \\cdot 900 + 2 \\cdot 1500 = 4500 + 3000 = 7500 \\text{ (nghìn đồng)}.$$\n2. Phí tính theo quãng đường đi được: $8x + 10y$ (nghìn đồng).\n3. Tổng số tiền phải trả không vượt quá $14$ triệu đồng ($14\\,000$ nghìn đồng):\n$$7500 + 8x + 10y \\le 14000 \\Leftrightarrow 8x + 10y \\le 6500 \\Leftrightarrow 4x + 5y \\le 3250.$$\n\nb) Biểu diễn miền nghiệm trên mặt phẳng toạ độ $Oxy$:\n• Vẽ đường thẳng $d: 4x + 5y = 3250$ (nét liền) đi qua $B(812{,}5; 0)$ và $A(0; 650)$.\n• Thay gốc toạ độ $O(0; 0)$: $4(0) + 5(0) = 0 \\le 3250$ (thoả mãn).\n• Vậy miền nghiệm của bất phương trình $4x + 5y \\le 3250$ là nửa mặt phẳng bờ $d$ chứa $O(0; 0)$, kể cả bờ $d$ (kết hợp điều kiện thực tế $x \\ge 0, y \\ge 0$ là miền tam giác $OAB$, kể cả các cạnh).',
            difficulty: 'VD',
            diagramType: 'inequality_region',
          },
        ],
      },
      {
        id: 'bai-4',
        number: 4,
        title: 'Hệ bất phương trình bậc nhất hai ẩn',
        summary: 'Giao của các miền nghiệm thành phần tạo thành miền đa giác lồi. Bài toán tìm giá trị lớn nhất, nhỏ nhất của biểu thức mục tiêu $F(x; y) = ax + by$ tại các đỉnh đa giác.',
        diagramType: 'linear_programming',
        proTips: [
          'Định lí cực trị trên đa giác lồi: Giá trị lớn nhất / nhỏ nhất của $F(x; y) = ax + by$ luôn đạt tại một trong các đỉnh của miền đa giác nghiệm.',
          'Để tìm tọa độ các đỉnh, giải các hệ phương trình bậc nhất hai ẩn tạo bởi hai đường biên tương ứng.',
        ],
        commonMistakes: [
          'Quên các điều kiện thực tế trong bài toán ứng dụng kinh tế: $x \\ge 0, y \\ge 0$ (số lượng hàng hóa không thể âm).',
          'Tính sai tọa độ giao điểm giữa các đường thẳng biên làm sai lệch kết quả $F_{\\max}, F_{\\min}$.',
        ],
        keyFormulas: [
          {
            name: 'Định lý tối ưu trên miền đa giác lồi',
            formula: 'F(x; y) = ax + by \\text{ đạt GTLN, GTNN tại các đỉnh của miền đa giác}',
            note: 'Tính giá trị $F(x; y)$ tại từng đỉnh của miền nghiệm rồi so sánh để tìm GTLN và GTNN.',
          },
        ],
        theorySections: [
          {
            title: 'Ứng dụng tối ưu hóa kinh tế thực tiễn',
            content: 'Bài toán lập kế hoạch sản xuất, khẩu phần ăn, phân bổ nguyên vật liệu... đều chuyển về việc thiết lập hệ BPT bậc nhất hai ẩn và tìm cực trị của hàm chi phí / lợi nhuận $F(x; y) = ax + by$.',
            bulletPoints: [
              'Xác định rõ ẩn số $x, y$ và điều kiện thực tế ($x \\ge 0, y \\ge 0$).',
              'Lập hệ ràng buộc bất phương trình từ đề bài.',
              'Xác định toạ độ các đỉnh của miền đa giác nghiệm.',
              'Thay toạ độ đỉnh vào hàm mục tiêu $F(x; y)$ để kết luận phương án tối ưu.',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c2-b4-dang-1',
            title: 'Dạng 1. Biểu diễn miền nghiệm của hệ BPT và tìm GTLN, GTNN trên miền đa giác',
            method: [
              '**Bước 1**: Biểu diễn miền nghiệm của từng bất phương trình trong hệ trên cùng một mặt phẳng tọa độ $Oxy$, gạch bỏ phần không thuộc miền nghiệm của từng bất phương trình.',
              '**Bước 2**: Phần mặt phẳng không bị gạch bỏ chính là **miền nghiệm của hệ** (thường là một miền đa giác lồi).',
              '**Bước 3**: Xác định tọa độ tất cả các **đỉnh** của miền đa giác nghiệm bằng cách giải hệ phương trình giao điểm của các cặp đường thẳng biên tương ứng.',
              '**Bước 4**: Để tìm GTLN, GTNN của $F(x; y) = ax + by$ trên miền đa giác đóng, tính giá trị $F(x; y)$ tại tất cả các đỉnh rồi so sánh để kết luận.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Biểu diễn miền nghiệm của hệ bất phương trình sau trên mặt phẳng tọa độ $Oxy$ và xác định tọa độ các đỉnh của miền nghiệm:\n$$\\begin{cases} 3x + y \\le 6 \\\\ x + y \\le 4 \\\\ x \\ge 0 \\\\ y \\ge 0 \\end{cases}$$',
                solution: '• Miền nghiệm của $x \\ge 0$ và $y \\ge 0$ là góc phần tư thứ nhất (kể cả hai tia $Ox, Oy$).\n• Vẽ $d_1: 3x + y = 6$ qua $(2; 0)$ và $(0; 6)$. Vì $3(0) + 0 = 0 \\le 6$ nên lấy nửa mặt phẳng bờ $d_1$ chứa $O$.\n• Vẽ $d_2: x + y = 4$ qua $(4; 0)$ và $(0; 4)$. Vì $0 + 0 = 0 \\le 4$ nên lấy nửa mặt phẳng bờ $d_2$ chứa $O$.\n• Phần giao chung là **miền tứ giác $OABC$** (kể cả các cạnh) với tọa độ các đỉnh:\n  - $O(0; 0)$;\n  - $A(2; 0)$ (giao của $d_1$ và trục $Ox$);\n  - $B(1; 3)$ (nghiệm của hệ $\\begin{cases} 3x + y = 6 \\\\ x + y = 4 \\end{cases}$);\n  - $C(0; 4)$ (giao của $d_2$ và trục $Oy$).',
                diagramType: 'linear_programming',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $F(x; y) = 2x + y$ với $(x; y)$ thuộc miền nghiệm của hệ bất phương trình:\n$$\\begin{cases} 2x + y - 9 \\le 0 \\\\ x - y \\ge 0 \\\\ y - 1 \\ge 0 \\end{cases}$$',
                solution: '• Vẽ ba đường thẳng biên (nét liền): $d_1: 2x + y = 9$, $d_2: x - y = 0$, $d_3: y = 1$.\n• Miền nghiệm của hệ là **miền tam giác $ABC$** (kể cả biên) với tọa độ ba đỉnh:\n  - $A(3; 3)$ (giao của $d_1$ và $d_2$: $2x + x = 9 \\Rightarrow x = 3, y = 3$);\n  - $B(4; 1)$ (giao của $d_1$ và $d_3$: $2x + 1 = 9 \\Rightarrow x = 4, y = 1$);\n  - $C(1; 1)$ (giao của $d_2$ và $d_3$: $x = y = 1$).\n• Tính giá trị của $F(x; y) = 2x + y$ tại các đỉnh:\n  - $F(3; 3) = 2(3) + 3 = 9$;\n  - $F(4; 1) = 2(4) + 1 = 9$;\n  - $F(1; 1) = 2(1) + 1 = 3$.\n• Kết luận: $\\max F = 9$ (đạt tại mọi điểm thuộc đoạn $AB$, chẳng hạn $A(3; 3)$ và $B(4; 1)$); $\\min F = 3$ (đạt tại $C(1; 1)$).',
                diagramType: 'linear_programming',
              },
            ],
          },
          {
            id: 'c2-b4-dang-2',
            title: 'Dạng 2. Bài toán tối ưu hóa thực tế (Quy hoạch tuyến tính)',
            method: [
              '**Bước 1**: Gọi $x, y$ là hai đại lượng cần tối ưu (diện tích trồng trọt, số đơn vị sản phẩm, khối lượng nguyên liệu...) và đặt điều kiện $x \\ge 0, y \\ge 0$.',
              '**Bước 2**: Chuyển các ràng buộc thực tế (nguồn vốn, nhân công, nguyên liệu, dinh dưỡng tối thiểu...) thành hệ bất phương trình bậc nhất hai ẩn.',
              '**Bước 3**: Viết hàm mục tiêu $F(x; y) = ax + by$ (tổng lợi nhuận, doanh thu hoặc chi phí).',
              '**Bước 4**: Biểu diễn miền nghiệm đa giác, tìm tọa độ tất cả các đỉnh, tính $F(x; y)$ tại từng đỉnh và kết luận phương án tối ưu.',
            ],
            examples: [
              {
                title: 'Ví dụ 1 (Kế hoạch canh tác)',
                problem: 'Bác Năm dự định trồng ngô và đậu xanh trên một mảnh đất có diện tích $8\\text{ ha}$. Nếu trồng $1\\text{ ha}$ ngô thì cần $20$ ngày công và thu được $40$ triệu đồng. Nếu trồng $1\\text{ ha}$ đậu xanh thì cần $30$ ngày công và thu được $50$ triệu đồng. Biết tổng số ngày công không vượt quá $180$ ngày. Hỏi bác Năm cần trồng bao nhiêu hecta mỗi loại để thu được nhiều tiền nhất?',
                solution: 'Gọi $x, y$ (ha) lần lượt là diện tích trồng ngô và đậu xanh ($x \\ge 0, y \\ge 0$).\n1. Hệ ràng buộc:\n• Tổng diện tích không quá $8\\text{ ha}$: $x + y \\le 8$.\n• Tổng ngày công không quá $180$: $20x + 30y \\le 180 \\Leftrightarrow 2x + 3y \\le 18$.\nTa có hệ: $\\begin{cases} x \\ge 0, \\; y \\ge 0 \\\\ x + y \\le 8 \\\\ 2x + 3y \\le 18 \\end{cases}$.\n\n2. Miền nghiệm là tứ giác $OABC$ với các đỉnh: $O(0; 0)$, $A(0; 6)$, $B(6; 2)$ (giao của $x + y = 8$ và $2x + 3y = 18$), $C(8; 0)$.\n\n3. Hàm thu nhập (triệu đồng): $F(x; y) = 40x + 50y$.\n• $F(0; 0) = 0$;\n• $F(0; 6) = 300$;\n• $F(6; 2) = 40(6) + 50(2) = 340$;\n• $F(8; 0) = 320$.\n\nKết luận: Bác Năm nên trồng **$6\\text{ ha}$ ngô và $2\\text{ ha}$ đậu xanh** để đạt doanh thu lớn nhất là **$340$ triệu đồng**.',
                diagramType: 'linear_programming',
              },
              {
                title: 'Ví dụ 2 (Pha chế đồ uống)',
                problem: 'Trong một đợt hội chợ, một lớp pha chế hai loại nước cam $A$ và $B$ để bán. Để pha $1$ lít loại $A$ cần $30\\text{ g}$ đường, $1$ lít nước và $10\\text{ g}$ hương liệu; để pha $1$ lít loại $B$ cần $10\\text{ g}$ đường, $1$ lít nước và $40\\text{ g}$ hương liệu. Biết lớp chỉ có tối đa $210\\text{ g}$ đường, $9$ lít nước và $240\\text{ g}$ hương liệu. Giá bán $1$ lít loại $A$ là $60$ nghìn đồng, $1$ lít loại $B$ là $80$ nghìn đồng. Cần pha bao nhiêu lít mỗi loại để doanh thu lớn nhất?',
                solution: 'Gọi $x, y$ (lít) lần lượt là số lít nước cam loại $A$ và loại $B$ cần pha ($x \\ge 0, y \\ge 0$).\n1. Hệ ràng buộc nguyên liệu:\n$$\\begin{cases} 30x + 10y \\le 210 \\\\ x + y \\le 9 \\\\ 10x + 40y \\le 240 \\\\ x \\ge 0,\\; y \\ge 0 \\end{cases} \\Leftrightarrow \\begin{cases} 3x + y \\le 21 \\\\ x + y \\le 9 \\\\ x + 4y \\le 24 \\\\ x \\ge 0,\\; y \\ge 0 \\end{cases}$$\n\n2. Miền nghiệm là ngũ giác $OABCD$ với các đỉnh:\n• $O(0; 0)$;\n• $A(0; 6)$ (giao của $x = 0$ và $x + 4y = 24$);\n• $B(4; 5)$ (giao của $x + 4y = 24$ và $x + y = 9$);\n• $C(6; 3)$ (giao của $x + y = 9$ và $3x + y = 21$);\n• $D(7; 0)$ (giao của $3x + y = 21$ và $y = 0$).\n\n3. Hàm doanh thu (nghìn đồng): $F(x; y) = 60x + 80y$.\n• $F(0; 0) = 0$; $F(0; 6) = 480$; $F(4; 5) = 60(4) + 80(5) = 640$; $F(6; 3) = 600$; $F(7; 0) = 420$.\n\nKết luận: Cần pha **$4$ lít loại $A$ và $5$ lít loại $B$** để thu được doanh thu lớn nhất là **$640$ nghìn đồng**.',
                diagramType: 'linear_programming',
              },
              {
                title: 'Ví dụ 3 (Tối thiểu hóa chi phí nguyên liệu)',
                problem: 'Một xưởng hóa chất cần chiết xuất ít nhất $140\\text{ kg}$ chất $A$ và $9\\text{ kg}$ chất $B$ từ hai loại nguyên liệu I và II. Từ $1$ tấn nguyên liệu I (giá $4$ triệu đồng) chiết được $20\\text{ kg}$ chất $A$ và $0{,}6\\text{ kg}$ chất $B$; từ $1$ tấn nguyên liệu II (giá $3$ triệu đồng) chiết được $10\\text{ kg}$ chất $A$ và $1{,}5\\text{ kg}$ chất $B$. Biết cơ sở chỉ cung cấp tối đa $10$ tấn loại I và $9$ tấn loại II. Hỏi cần mua mỗi loại bao nhiêu tấn để chi phí ít nhất?',
                solution: 'Gọi $x, y$ (tấn) lần lượt là khối lượng nguyên liệu loại I và loại II cần mua.\n1. Hệ ràng buộc:\n$$\\begin{cases} 0 \\le x \\le 10 \\\\ 0 \\le y \\le 9 \\\\ 20x + 10y \\ge 140 \\\\ 0{,}6x + 1{,}5y \\ge 9 \\end{cases} \\Leftrightarrow \\begin{cases} 0 \\le x \\le 10 \\\\ 0 \\le y \\le 9 \\\\ 2x + y \\ge 14 \\\\ 2x + 5y \\ge 30 \\end{cases}$$\n\n2. Miền nghiệm là tứ giác $ABCD$ với các đỉnh:\n• $A(5; 4)$ (giao của $2x + y = 14$ và $2x + 5y = 30$);\n• $B(10; 2)$ (giao của $x = 10$ và $2x + 5y = 30$);\n• $C(10; 9)$ (giao của $x = 10$ và $y = 9$);\n• $D(2{,}5; 9)$ (giao của $2x + y = 14$ và $y = 9$).\n\n3. Hàm chi phí (triệu đồng): $T(x; y) = 4x + 3y$.\n• $T(5; 4) = 4(5) + 3(4) = 32$;\n• $T(10; 2) = 46$;\n• $T(10; 9) = 67$;\n• $T(2{,}5; 9) = 37$.\n\nKết luận: Cần mua **$5$ tấn nguyên liệu loại I và $4$ tấn nguyên liệu loại II** để chi phí ít nhất là **$32$ triệu đồng**.',
                diagramType: 'linear_programming',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 2.4 SGK',
            question:
              'Hệ bất phương trình nào sau đây là hệ bất phương trình bậc nhất hai ẩn?\na) $\\begin{cases} x < 0 \\\\ y \\ge 0 \\end{cases}$\nb) $\\begin{cases} x + y^2 < 0 \\\\ y - x > 1 \\end{cases}$\nc) $\\begin{cases} x + y + z < 0 \\\\ y < 0 \\end{cases}$\nd) $\\begin{cases} -2x + y < 3^2 \\\\ 4^2 x + 3y < 1 \\end{cases}$',
            hint: 'Hệ bất phương trình bậc nhất hai ẩn phải gồm các bất phương trình bậc nhất chỉ chứa tối đa hai ẩn số ($x, y$), không chứa bậc hai ($y^2$) và không chứa ẩn thứ ba ($z$).',
            solution: 'a) $\\begin{cases} x < 0 \\\\ y \\ge 0 \\end{cases}$: **Là** hệ bất phương trình bậc nhất hai ẩn $x, y$.\nb) $\\begin{cases} x + y^2 < 0 \\\\ y - x > 1 \\end{cases}$: **Không phải**, vì bất phương trình thứ nhất chứa $y^2$ (bậc hai).\nc) $\\begin{cases} x + y + z < 0 \\\\ y < 0 \\end{cases}$: **Không phải**, vì chứa $3$ ẩn số $x, y, z$.\nd) $\\begin{cases} -2x + y < 3^2 \\\\ 4^2 x + 3y < 1 \\end{cases} \\Leftrightarrow \\begin{cases} -2x + y < 9 \\\\ 16x + 3y < 1 \\end{cases}$: **Là** hệ bất phương trình bậc nhất hai ẩn $x, y$.\nKết luận: Các hệ bất phương trình bậc nhất hai ẩn là a) và d).',
            difficulty: 'NB',
          },
          {
            number: 'Bài 2.5 SGK',
            question:
              'Biểu diễn miền nghiệm của mỗi hệ bất phương trình sau trên mặt phẳng toạ độ:\na) $\\begin{cases} y - x < -1 \\\\ x > 0 \\\\ y < 0 \\end{cases}$\nb) $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ 2x + y \\le 4 \\end{cases}$\nc) $\\begin{cases} x \\ge 0 \\\\ x + y > 5 \\\\ x - y > 0 \\end{cases}$',
            hint: 'Biểu diễn miền nghiệm của từng bất phương trình (chú ý nét liền/nét đứt) rồi lấy phần giao chung không bị gạch bỏ.',
            solution: 'a) $\\begin{cases} y - x < -1 \\\\ x > 0 \\\\ y < 0 \\end{cases} \\Leftrightarrow \\begin{cases} x - y > 1 \\\\ x > 0 \\\\ y < 0 \\end{cases}$:\n• Vẽ $d: x - y = 1$ (nét đứt) đi qua $(1; 0)$ và $(0; -1)$. Thay $O(0; 0)$: $0 > 1$ (sai) $\\Rightarrow$ lấy nửa mặt phẳng không chứa $O$.\n• $x > 0$: nửa mặt phẳng bên phải trục tung (không kể $Oy$).\n• $y < 0$: nửa mặt phẳng bên dưới trục hoành (không kể $Ox$).\nMiền nghiệm là phần góc phần tư thứ tư nằm bên dưới đường thẳng $x - y = 1$ (không kể các đường biên).\n\nb) $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ 2x + y \\le 4 \\end{cases}$:\n• Vẽ đường thẳng $d: 2x + y = 4$ (nét liền) đi qua $A(2; 0)$ và $B(0; 4)$. Thay $O(0; 0)$: $0 \\le 4$ (đúng).\n• Kết hợp $x \\ge 0, y \\ge 0$, miền nghiệm là **miền tam giác $OAB$** với $O(0; 0), A(2; 0), B(0; 4)$, kể cả các cạnh.\n\nc) $\\begin{cases} x \\ge 0 \\\\ x + y > 5 \\\\ x - y > 0 \\end{cases}$:\n• Vẽ $d_1: x + y = 5$ (nét đứt) qua $(5; 0)$ và $(0; 5)$. Thay $O(0; 0)$: $0 > 5$ (sai) $\\Rightarrow$ lấy nửa mặt phẳng phía trên $d_1$ (không chứa $O$).\n• Vẽ $d_2: x - y = 0$ (nét đứt) qua $O(0; 0)$ và $(1; 1)$. Thử điểm $M(1; 0)$: $1 - 0 = 1 > 0$ (đúng) $\\Rightarrow$ lấy nửa mặt phẳng phía dưới $d_2$ chứa $M(1; 0)$.\n• Giao điểm của $d_1$ và $d_2$ là $I(2{,}5; 2{,}5)$. Do mọi điểm thỏa mãn $x + y > 5$ và $x - y > 0$ đều có $2x > 5 \\Rightarrow x > 2{,}5 > 0$ nên điều kiện $x \\ge 0$ tự động thỏa mãn.\n• Miền nghiệm là miền góc không giới hạn đỉnh $I(2{,}5; 2{,}5)$ nằm phía trên $d_1$ và phía dưới $d_2$, không kể hai đường biên $d_1, d_2$.',
            difficulty: 'TH',
            diagramType: 'linear_programming',
          },
          {
            number: 'Bài 2.6 SGK',
            question: 'Một gia đình cần ít nhất $900$ đơn vị protein và $400$ đơn vị lipit trong thức ăn mỗi ngày. Mỗi kilôgam thịt bò chứa $800$ đơn vị protein và $200$ đơn vị lipit. Mỗi kilôgam thịt lợn chứa $600$ đơn vị protein và $400$ đơn vị lipit. Biết rằng gia đình này chỉ mua nhiều nhất $1{,}6\\text{ kg}$ thịt bò và $1{,}1\\text{ kg}$ thịt lợn; giá tiền $1\\text{ kg}$ thịt bò là $250$ nghìn đồng, $1\\text{ kg}$ thịt lợn là $160$ nghìn đồng. Giả sử gia đình đó mua $x\\text{ kg}$ thịt bò và $y\\text{ kg}$ thịt lợn.\na) Viết các bất phương trình biểu thị các điều kiện của bài toán thành một hệ bất phương trình rồi xác định miền nghiệm của hệ đó.\nb) Gọi $F$ (nghìn đồng) là số tiền phải trả. Hãy biểu diễn $F$ theo $x$ và $y$.\nc) Tìm lượng thịt bò và thịt lợn mà gia đình cần mua để chi phí là ít nhất.',
            hint: 'Lập hệ ràng buộc protein ($800x + 600y \\ge 900$) và lipit ($200x + 400y \\ge 400$). Hàm mục tiêu là $F(x; y) = 250x + 160y$. Giá trị nhỏ nhất đạt tại một trong bốn đỉnh của miền tứ giác nghiệm.',
            solution: 'a) Từ giả thiết, các điều kiện ràng buộc gồm:\n• Khối lượng thịt bò và thịt lợn: $0 \\le x \\le 1{,}6$ và $0 \\le y \\le 1{,}1$.\n• Lượng protein tối thiểu: $800x + 600y \\ge 900 \\Leftrightarrow 8x + 6y \\ge 9$.\n• Lượng lipit tối thiểu: $200x + 400y \\ge 400 \\Leftrightarrow x + 2y \\ge 2$.\nTa có hệ bất phương trình:\n$$\\begin{cases} 0 \\le x \\le 1{,}6 \\\\ 0 \\le y \\le 1{,}1 \\\\ 8x + 6y \\ge 9 \\\\ x + 2y \\ge 2 \\end{cases}$$\nMiền nghiệm của hệ là **miền tứ giác $ABCD$** (kể cả các cạnh) với tọa độ $4$ đỉnh:\n• $A(0{,}3; 1{,}1)$ (giao của $8x + 6y = 9$ và $y = 1{,}1$);\n• $B(0{,}6; 0{,}7)$ (giao của $8x + 6y = 9$ và $x + 2y = 2$);\n• $C(1{,}6; 0{,}2)$ (giao của $x + 2y = 2$ và $x = 1{,}6$);\n• $D(1{,}6; 1{,}1)$ (giao của $x = 1{,}6$ và $y = 1{,}1$).\n\nb) Tổng số tiền phải trả (nghìn đồng) là:\n$$F(x; y) = 250x + 160y.$$\n\nc) Tính giá trị của $F(x; y)$ tại $4$ đỉnh của tứ giác $ABCD$:\n• $F(A) = 250(0{,}3) + 160(1{,}1) = 75 + 176 = 251$ (nghìn đồng);\n• $F(B) = 250(0{,}6) + 160(0{,}7) = 150 + 112 = 262$ (nghìn đồng);\n• $F(C) = 250(1{,}6) + 160(0{,}2) = 400 + 32 = 432$ (nghìn đồng);\n• $F(D) = 250(1{,}6) + 160(1{,}1) = 400 + 176 = 576$ (nghìn đồng).\n\nKết luận: Để chi phí ít nhất (**$251$ nghìn đồng**), gia đình cần mua **$0{,}3\\text{ kg}$ thịt bò và $1{,}1\\text{ kg}$ thịt lợn**.',
            difficulty: 'VDC',
            diagramType: 'linear_programming',
          },
        ],
      },
      {
        id: 'bai-cuoi-chuong-2',
        number: 'Ôn II',
        title: 'Bài tập cuối chương II',
        summary: 'Ôn tập hệ thống bất phương trình và hệ bất phương trình bậc nhất hai ẩn, biểu diễn miền nghiệm hình học và phương pháp giải bài toán quy hoạch tuyến tính tối ưu hóa.',
        proTips: [
          'Khi biểu diễn miền nghiệm của hệ BPT, vẽ cẩn thận từng đường thẳng biên $d_i$, chọn một điểm thử thuận tiện (thường là gốc $O(0; 0)$ nếu đường thẳng không đi qua $O$).',
          'Giá trị lớn nhất và nhỏ nhất của biểu thức bậc nhất $F(x; y) = ax + by$ trên một miền đa giác lồi luôn đạt được tại ít nhất một trong các đỉnh của miền đa giác đó.',
        ],
        commonMistakes: [
          'Quên xét dấu bằng: nếu bất phương trình ngặt ($<, >$), đường biên phải vẽ nét đứt và không tính vào miền nghiệm.',
          'Tìm sai tọa độ giao điểm giữa các đường biên dẫn đến tính sai giá trị của hàm mục tiêu $F(x; y)$.',
        ],
        keyFormulas: [
          {
            name: 'Dạng tổng quát BPT bậc nhất hai ẩn',
            formula: 'ax + by \\le c; \\quad ax + by \\ge c; \\quad ax + by < c; \\quad ax + by > c',
            note: '$a$ và $b$ không đồng thời bằng $0$ ($a^2 + b^2 \\ne 0$).',
          },
          {
            name: 'Định lí đỉnh miền đa giác',
            formula: '\\max F(x; y) = \\max_{i} F(A_i); \\quad \\min F(x; y) = \\min_{i} F(A_i)',
            note: '$A_i$ là các đỉnh của miền nghiệm đa giác lồi đóng.',
          },
        ],
        theorySections: [
          {
            title: 'Quy trình giải bài toán quy hoạch tuyến tính',
            content: 'Bước 1: Gọi $x, y$ là các đại lượng cần tìm và đặt điều kiện thích hợp.\nBước 2: Lập hệ bất phương trình biểu diễn các mối quan hệ ràng buộc của đề bài.\nBước 3: Biểu diễn miền nghiệm của hệ bất phương trình trên mặt phẳng toạ độ $Oxy$ (xác định tọa độ các đỉnh của miền đa giác).\nBước 4: Thiết lập biểu thức mục tiêu $F(x; y) = ax + by$. Tính giá trị của $F$ tại tất cả các đỉnh và kết luận.',
            bulletPoints: [
              'Miền nghiệm luôn là một miền đa giác hoặc miền không giới hạn.',
              'Nếu miền nghiệm là đa giác đóng thì hàm luôn đạt cả GTLN và GTNN tại các đỉnh.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 2.7 SGK',
            question: 'Biểu diễn miền nghiệm của bất phương trình $x + 3y \\le 6$ trên mặt phẳng toạ độ. Trong các điểm sau, điểm nào thuộc miền nghiệm của bất phương trình: $O(0; 0), A(3; 1), B(0; 2), C(2; 2)$?',
            hint: 'Vẽ đường thẳng $x + 3y = 6$. Thay toạ độ các điểm vào vế trái $x + 3y$ và so sánh với 6.',
            solution: '1. Biểu diễn miền nghiệm:\n- Vẽ đường thẳng biên $d: x + 3y = 6$ đi qua hai điểm $(6; 0)$ và $(0; 2)$.\n- Thay toạ độ $O(0; 0)$ vào vế trái: $0 + 3(0) = 0 \\le 6$ (thỏa mãn).\nVậy miền nghiệm của bất phương trình là nửa mặt phẳng bờ $d$ chứa gốc toạ độ $O(0; 0)$, kể cả bờ $d$.\n\n2. Kiểm tra các điểm:\n- Điểm $O(0; 0)$: $0 + 3(0) = 0 \\le 6$ (thuộc miền nghiệm).\n- Điểm $A(3; 1)$: $3 + 3(1) = 6 \\le 6$ (thuộc miền nghiệm, nằm trên bờ $d$).\n- Điểm $B(0; 2)$: $0 + 3(2) = 6 \\le 6$ (thuộc miền nghiệm, nằm trên bờ $d$).\n- Điểm $C(2; 2)$: $2 + 3(2) = 8 > 6$ (không thuộc miền nghiệm).\nKết luận: Các điểm thuộc miền nghiệm là $O, A, B$.',
            difficulty: 'TH',
            diagramType: 'inequality_region',
          },
          {
            number: 'Bài 2.8 SGK',
            question: 'Biểu diễn miền nghiệm của hệ bất phương trình sau trên mặt phẳng toạ độ:\n$$\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 6 \\\\ 2x + y \\le 8 \\end{cases}$$',
            hint: 'Vẽ các đường thẳng $x = 0$ (trục tung), $y = 0$ (trục hoành), $d_1: x + y = 6$, $d_2: 2x + y = 8$. Xác định miền tứ giác chung.',
            solution: '1. Vẽ các đường thẳng biên:\n- Trục tung $x = 0$ và trục hoành $y = 0$.\n- Đường thẳng $d_1: x + y = 6$ đi qua $(6; 0)$ và $(0; 6)$.\n- Đường thẳng $d_2: 2x + y = 8$ đi qua $(4; 0)$ và $(0; 8)$.\n\n2. Lấy phần giao nhau của các miền nghiệm thành phần:\n- $x \\ge 0, y \\ge 0$: góc phần tư thứ nhất.\n- $x + y \\le 6$: nửa mặt phẳng bờ $d_1$ chứa gốc $O(0; 0)$.\n- $2x + y \\le 8$: nửa mặt phẳng bờ $d_2$ chứa gốc $O(0; 0)$.\n\n3. Miền nghiệm chung là miền tứ giác $OABC$ (kể cả các cạnh biên) với toạ độ các đỉnh:\n- $O(0; 0)$\n- $A(4; 0)$ (giao của $d_2$ và trục hoành)\n- $B(2; 4)$ (giao điểm của $d_1$ và $d_2$ khi giải hệ $\\begin{cases} x + y = 6 \\\\ 2x + y = 8 \\end{cases}$)\n- $C(0; 6)$ (giao của $d_1$ và trục tung).',
            difficulty: 'TH',
            diagramType: 'linear_programming',
          },
          {
            number: 'Bài 2.9 SGK',
            question: 'Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $F(x; y) = 3x + 2y$ trên miền nghiệm của hệ bất phương trình ở Bài 2.8.',
            hint: 'Tính giá trị của hàm mục tiêu $F(x; y)$ tại 4 đỉnh $O(0; 0), A(4; 0), B(2; 4), C(0; 6)$ của miền tứ giác.',
            solution: 'Miền nghiệm của hệ là miền tứ giác lồi đóng $OABC$ với các đỉnh: $O(0; 0), A(4; 0), B(2; 4), C(0; 6)$.\nTính giá trị của $F(x; y) = 3x + 2y$ tại các đỉnh:\n- Tại $O(0; 0)$: $F(0; 0) = 3(0) + 2(0) = 0$.\n- Tại $A(4; 0)$: $F(4; 0) = 3(4) + 2(0) = 12$.\n- Tại $B(2; 4)$: $F(2; 4) = 3(2) + 2(4) = 6 + 8 = 14$.\n- Tại $C(0; 6)$: $F(0; 6) = 3(0) + 2(6) = 12$.\n\nSo sánh các giá trị tính được:\n- Giá trị lớn nhất của $F$ là $\\max F = 14$ đạt được tại đỉnh $B(2; 4)$.\n- Giá trị nhỏ nhất của $F$ là $\\min F = 0$ đạt được tại đỉnh $O(0; 0)$.',
            difficulty: 'VD',
            diagramType: 'linear_programming',
          },
          {
            number: 'Bài 2.10 SGK',
            question: 'Một công ty dự định chi tối đa $120$ triệu đồng cho quảng cáo trên đài truyền hình và đài phát thanh. Chi phí cho một phút quảng cáo trên đài truyền hình là $6$ triệu đồng và tiếp cận được khoảng $80\\,000$ người xem; chi phí cho một phút quảng cáo trên đài phát thanh là $2$ triệu đồng và tiếp cận được khoảng $40\\,000$ người nghe. Do thời lượng phát sóng có hạn, đài truyền hình chỉ nhận phát tối đa $10$ phút và đài phát thanh phát tối đa $15$ phút. Hãy xác định thời lượng quảng cáo trên mỗi đài để tổng số người tiếp cận là lớn nhất.',
            hint: 'Gọi $x, y$ (phút) là thời lượng quảng cáo trên truyền hình và phát thanh. Lập hệ ràng buộc chi phí và thời lượng. Tối đa hóa hàm tiếp cận $T(x; y) = 80x + 40y$ (nghìn người).',
            solution: 'Gọi $x$ (phút) là thời lượng quảng cáo trên đài truyền hình, $y$ (phút) là thời lượng quảng cáo trên đài phát thanh ($x, y \\ge 0$).\n1. Các điều kiện ràng buộc:\n- Thời lượng tối đa: $0 \\le x \\le 10$ và $0 \\le y \\le 15$.\n- Ngân sách chi không quá $120$ triệu đồng: $6x + 2y \\le 120 \\Leftrightarrow 3x + y \\le 60$.\nTa có hệ bất phương trình:\n$$\\begin{cases} 0 \\le x \\le 10 \\\\ 0 \\le y \\le 15 \\\\ 3x + y \\le 60 \\end{cases}$$\n\n2. Nhận xét về miền nghiệm:\nVới $x \\le 10$ và $y \\le 15$, ta có $3x + y \\le 3(10) + 15 = 45 \\le 60$.\nĐiều này có nghĩa là mọi cặp $(x; y)$ thỏa mãn $0 \\le x \\le 10$ và $0 \\le y \\le 15$ đều tự động thỏa mãn $3x + y \\le 60$ mà không bao giờ vượt ngân sách!\nDo đó miền nghiệm là hình chữ nhật $OABC$ với các đỉnh: $O(0; 0), A(10; 0), B(10; 15), C(0; 15)$.\n\n3. Hàm số người tiếp cận (đơn vị: nghìn người):\n$$T(x; y) = 80x + 40y$$.\nVì $80 > 0$ và $40 > 0$ nên $T(x; y)$ lớn nhất khi cả $x$ và $y$ cùng đạt giá trị lớn nhất:\n$$T_{\\max} = T(10; 15) = 80(10) + 40(15) = 800 + 600 = 1400 \\text{ (nghìn người)} = 1{,}4 \\text{ triệu người}$$.\n\nKết luận: Công ty nên quảng cáo $10$ phút trên đài truyền hình và $15$ phút trên đài phát thanh để tiếp cận nhiều người nhất ($1{,}4$ triệu người). Tổng chi phí thực tế là $6(10) + 2(15) = 90$ triệu đồng (tiết kiệm được 30 triệu đồng so với ngân sách tối đa).',
            difficulty: 'VDC',
            diagramType: 'linear_programming',
          },
        ],
      },
    ],
  },

  {
    id: 'chuong-3',
    number: 3,
    title: 'Hệ thức lượng trong tam giác',
    term: 1,
    termLabel: 'Học kỳ I',
    badgeColor: 'from-emerald-600 to-teal-600',
    description: 'Giá trị lượng giác từ 0° đến 180°, Định lí côsin, Định lí sin, các công thức tính diện tích tam giác và giải tam giác thực tế.',
    lessons: [
      {
        id: 'bai-5',
        number: 5,
        title: 'Giá trị lượng giác của một góc từ 0° đến 180°',
        summary: 'Định nghĩa trên nửa đường tròn đơn vị. Tính chất bù nhau: $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$, $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$. Bảng giá trị lượng giác các góc đặc biệt.',
        diagramType: 'unit_circle',
        proTips: [
          'Thần chú dấu: "Sin bù" — Chỉ có hàm Sin giữ nguyên giá trị khi lấy góc bù $(180^\\circ - \\alpha)$, còn Cos, Tan, Cot đều đổi dấu âm.',
          'Góc tù $\\alpha > 90^\\circ$ thì luôn có $\\cos\\alpha < 0, \\tan\\alpha < 0, \\cot\\alpha < 0$, duy nhất $\\sin\\alpha > 0$.',
        ],
        commonMistakes: [
          'Quên dấu âm khi tính côsin của góc tù: Ví dụ $\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$, không phải $\\frac{1}{2}$.',
          'Dùng công thức $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ mà quên điều kiện $\\alpha \\ne 90^\\circ$.',
        ],
        keyFormulas: [
          {
            name: 'Quan hệ hai góc bù nhau',
            formula: '\\sin(180^\\circ - \\alpha) = \\sin\\alpha; \\quad \\cos(180^\\circ - \\alpha) = -\\cos\\alpha; \\quad \\tan(180^\\circ - \\alpha) = -\\tan\\alpha',
            note: 'Sin bằng nhau, Cos / Tan / Cot đổi dấu đối xứng.',
          },
          {
            name: 'Hằng đẳng thức lượng giác cơ bản',
            formula: '\\sin^2\\alpha + \\cos^2\\alpha = 1; \\quad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha} \\ (\\alpha \\ne 90^\\circ)',
            note: 'Áp dụng để tính các giá trị lượng giác còn lại khi biết một giá trị.',
          },
        ],
        theorySections: [
          {
            title: 'Dấu của các giá trị lượng giác trên nửa đường tròn đơn vị',
            content: 'Góc nhọn $0^\\circ < \\alpha < 90^\\circ$: $\\sin\\alpha > 0, \\cos\\alpha > 0, \\tan\\alpha > 0$.\nGóc tù $90^\\circ < \\alpha < 180^\\circ$: $\\sin\\alpha > 0, \\cos\\alpha < 0, \\tan\\alpha < 0$.',
            bulletPoints: [
              '$\\sin 90^\\circ = 1, \\cos 90^\\circ = 0$.',
              'Khi $\\alpha$ tăng từ $0^\\circ$ đến $180^\\circ$, $\\cos\\alpha$ giảm liên tục từ $1$ về $-1$.',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c3-b5-dang-1',
            title: 'Dạng 1. Xác định giá trị lượng giác của góc đặc biệt và tính giá trị biểu thức',
            method: [
              'Sử dụng bảng giá trị lượng giác của các góc đặc biệt ($0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ, 120^\\circ, 135^\\circ, 150^\\circ, 180^\\circ$).',
              'Vận dụng tính chất hai góc **phụ nhau** ($\\alpha + \\beta = 90^\\circ$): $\\sin\\beta = \\cos\\alpha$, $\\cos\\beta = \\sin\\alpha$, $\\tan\\beta = \\cot\\alpha$.',
              'Vận dụng tính chất hai góc **bù nhau** ($\\alpha + \\beta = 180^\\circ$): $\\sin\\beta = \\sin\\alpha$, $\\cos\\beta = -\\cos\\alpha$, $\\tan\\beta = -\\tan\\alpha$, $\\cot\\beta = -\\cot\\alpha$.',
              'Kết hợp các hệ thức cơ bản $\\sin^2\\alpha + \\cos^2\\alpha = 1$, $\\tan\\alpha \\cdot \\cot\\alpha = 1$, $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$ để ghép cặp rút gọn.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Tính giá trị của các biểu thức sau:\na) $A = \\sin 45^\\circ + 2\\sin 60^\\circ + \\tan 120^\\circ + \\cos 135^\\circ$;\nb) $C = \\cos^2 5^\\circ + \\cos^2 25^\\circ + \\cos^2 45^\\circ + \\cos^2 65^\\circ + \\cos^2 85^\\circ$;\nc) $D = \\dfrac{12}{1 + \\tan^2 73^\\circ} - 4\\tan 75^\\circ \\cdot \\cot 105^\\circ + 12\\sin^2 107^\\circ - 2\\tan 40^\\circ \\cdot \\cos 60^\\circ \\cdot \\tan 50^\\circ$.',
                solution: 'a) Ta có $\\tan 120^\\circ = -\\tan 60^\\circ = -\\sqrt{3}$ và $\\cos 135^\\circ = -\\cos 45^\\circ = -\\dfrac{\\sqrt{2}}{2}$.\n$$A = \\frac{\\sqrt{2}}{2} + 2 \\cdot \\frac{\\sqrt{3}}{2} - \\sqrt{3} - \\frac{\\sqrt{2}}{2} = 0.$$\n\nb) Vì $5^\\circ + 85^\\circ = 90^\\circ$ và $25^\\circ + 65^\\circ = 90^\\circ$ nên $\\cos 5^\\circ = \\sin 85^\\circ$, $\\cos 25^\\circ = \\sin 65^\\circ$.\n$$C = (\\sin^2 85^\\circ + \\cos^2 85^\\circ) + (\\sin^2 65^\\circ + \\cos^2 65^\\circ) + \\cos^2 45^\\circ = 1 + 1 + \\frac{1}{2} = \\frac{5}{2}.$$\n\nc) Sử dụng $73^\\circ + 107^\\circ = 180^\\circ$, $75^\\circ + 105^\\circ = 180^\\circ$, $40^\\circ + 50^\\circ = 90^\\circ$:\n• $\\dfrac{12}{1 + \\tan^2 73^\\circ} + 12\\sin^2 107^\\circ = 12\\cos^2 73^\\circ + 12\\sin^2 73^\\circ = 12$;\n• $\\tan 75^\\circ \\cdot \\cot 105^\\circ = \\tan 75^\\circ \\cdot (-\\cot 75^\\circ) = -1$;\n• $\\tan 40^\\circ \\cdot \\tan 50^\\circ = \\tan 40^\\circ \\cdot \\cot 40^\\circ = 1$.\nSuy ra $D = 12 - 4(-1) - 2 \\cdot 1 \\cdot \\dfrac{1}{2} = 12 + 4 - 1 = 15$.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Tính giá trị các biểu thức tổng và tích góc đặc biệt:\na) $B = \\cos 0^\\circ + \\cos 20^\\circ + \\cos 40^\\circ + \\dots + \\cos 160^\\circ + \\cos 180^\\circ$;\nb) $E = \\tan 5^\\circ \\cdot \\tan 10^\\circ \\cdot \\tan 15^\\circ \\cdots \\tan 80^\\circ \\cdot \\tan 85^\\circ$.',
                solution: 'a) Ghép cặp các góc bù nhau:\n$$B = (\\cos 0^\\circ + \\cos 180^\\circ) + (\\cos 20^\\circ + \\cos 160^\\circ) + \\dots + (\\cos 80^\\circ + \\cos 100^\\circ)$$\nVì $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$ nên mỗi ngoặc đều bằng $0$. Do đó $B = 0$.\n\nb) Ghép cặp các góc phụ nhau:\n$$E = (\\tan 5^\\circ \\cdot \\tan 85^\\circ)(\\tan 10^\\circ \\cdot \\tan 80^\\circ)\\cdots(\\tan 40^\\circ \\cdot \\tan 50^\\circ) \\cdot \\tan 45^\\circ$$\nVì $\\tan(90^\\circ - \\alpha) = \\cot\\alpha$ và $\\tan\\alpha \\cdot \\cot\\alpha = 1$, lại có $\\tan 45^\\circ = 1$, nên $E = 1 \\cdot 1 \\cdots 1 = 1$.',
              },
            ],
          },
          {
            id: 'c3-b5-dang-2',
            title: 'Dạng 2. Chứng minh đẳng thức lượng giác',
            method: [
              'Sử dụng các hằng đẳng thức đại số quen thuộc: $(a + b)^2 = a^2 + b^2 + 2ab$, $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$ kết hợp với $\\sin^2\\alpha + \\cos^2\\alpha = 1$.',
              'Với ba góc $A, B, C$ của tam giác $ABC$, ta luôn có $A + B + C = 180^\\circ \\Rightarrow B + C = 180^\\circ - A$ (hai góc bù nhau).',
              'Biến đổi vế phức tạp về vế đơn giản hơn, hoặc chứng minh cả hai vế cùng bằng một biểu thức trung gian.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho $A, B, C$ là ba góc của tam giác $ABC$. Chứng minh rằng:\na) $\\sin A = \\sin(B + C)$;\nb) $\\cos A + \\cos(B + C) = 0$;\nc) $\\tan A + \\tan(B + C) = 0$ (với $A \\ne 90^\\circ$).',
                solution: 'Trong tam giác $ABC$ ta có $A + B + C = 180^\\circ \\Rightarrow B + C = 180^\\circ - A$. Theo tính chất hai góc bù nhau:\na) $\\sin(B + C) = \\sin(180^\\circ - A) = \\sin A$.\nb) $\\cos(B + C) = \\cos(180^\\circ - A) = -\\cos A \\Rightarrow \\cos A + \\cos(B + C) = 0$.\nc) Với $A \\ne 90^\\circ$, $\\tan(B + C) = \\tan(180^\\circ - A) = -\\tan A \\Rightarrow \\tan A + \\tan(B + C) = 0$.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Chứng minh các đẳng thức sau (với mọi góc $\\alpha$):\na) $\\sin^4\\alpha + \\cos^4\\alpha = 1 - 2\\sin^2\\alpha \\cdot \\cos^2\\alpha$;\nb) $\\sin^6\\alpha + \\cos^6\\alpha = 1 - 3\\sin^2\\alpha \\cdot \\cos^2\\alpha$;\nc) $\\sqrt{\\sin^4\\alpha + 6\\cos^2\\alpha + 3} + \\sqrt{\\cos^4\\alpha + 4\\sin^2\\alpha} = 4$.',
                solution: 'a) $\\sin^4\\alpha + \\cos^4\\alpha = (\\sin^2\\alpha + \\cos^2\\alpha)^2 - 2\\sin^2\\alpha\\cos^2\\alpha = 1 - 2\\sin^2\\alpha\\cos^2\\alpha$.\n\nb) $\\sin^6\\alpha + \\cos^6\\alpha = (\\sin^2\\alpha + \\cos^2\\alpha)^3 - 3\\sin^2\\alpha\\cos^2\\alpha(\\sin^2\\alpha + \\cos^2\\alpha) = 1 - 3\\sin^2\\alpha\\cos^2\\alpha$.\n\nc) Thay $\\sin^2\\alpha = 1 - \\cos^2\\alpha$ ở căn thứ nhất và $\\cos^2\\alpha = 1 - \\sin^2\\alpha$ ở căn thứ hai:\n$$VT = \\sqrt{(1 - \\cos^2\\alpha)^2 + 6\\cos^2\\alpha + 3} + \\sqrt{(1 - \\sin^2\\alpha)^2 + 4\\sin^2\\alpha}$$\n$$= \\sqrt{4 + 4\\cos^2\\alpha + \\cos^4\\alpha} + \\sqrt{1 + 2\\sin^2\\alpha + \\sin^4\\alpha} = \\sqrt{(2 + \\cos^2\\alpha)^2} + \\sqrt{(1 + \\sin^2\\alpha)^2}$$\n$$= (2 + \\cos^2\\alpha) + (1 + \\sin^2\\alpha) = 3 + 1 = 4 \\quad (\\text{đpcm}).$$',
              },
            ],
          },
          {
            id: 'c3-b5-dang-3',
            title: 'Dạng 3. Tính giá trị lượng giác và biểu thức lượng giác có điều kiện',
            method: [
              '**Bước 1**: Xác định dấu của các giá trị lượng giác cần tìm dựa vào khoảng góc: với $0^\\circ < \\alpha < 180^\\circ$ thì luôn có $\\sin\\alpha > 0$; góc nhọn có $\\cos\\alpha, \\tan\\alpha, \\cot\\alpha > 0$; góc tù có $\\cos\\alpha, \\tan\\alpha, \\cot\\alpha < 0$.',
              '**Bước 2**: Dùng các hệ thức cơ bản $\\sin^2\\alpha + \\cos^2\\alpha = 1$, $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$, $1 + \\cot^2\\alpha = \\dfrac{1}{\\sin^2\\alpha}$ để tính các giá trị còn lại.',
              '**Mẹo tính biểu thức đồng bậc**: Nếu biết $\\tan\\alpha$ (hay $\\cot\\alpha$), chia cả tử và mẫu của phân thức đồng bậc theo $\\sin\\alpha, \\cos\\alpha$ cho $\\cos^k\\alpha$ (hay $\\sin^k\\alpha$) để đưa về biểu thức chỉ chứa $\\tan\\alpha$ (hay $\\cot\\alpha$).',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'a) Cho $\\sin\\alpha = \\dfrac{1}{3}$ với $90^\\circ < \\alpha < 180^\\circ$. Tính $\\cos\\alpha$ và $\\tan\\alpha$.\nb) Cho $\\tan\\gamma = -2\\sqrt{2}$ ($0^\\circ < \\gamma < 180^\\circ$). Tính các giá trị lượng giác còn lại của $\\gamma$.',
                solution: 'a) Vì $90^\\circ < \\alpha < 180^\\circ$ nên $\\cos\\alpha < 0$. Ta có:\n$$\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\frac{1}{9}} = -\\frac{2\\sqrt{2}}{3}; \\qquad \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = -\\frac{1}{2\\sqrt{2}} = -\\frac{\\sqrt{2}}{4}.$$\n\nb) Vì $\\tan\\gamma = -2\\sqrt{2} < 0$ nên $\\gamma$ là góc tù, suy ra $\\cos\\gamma < 0$ và $\\sin\\gamma > 0$.\n• $\\cos^2\\gamma = \\dfrac{1}{1 + \\tan^2\\gamma} = \\dfrac{1}{1 + 8} = \\dfrac{1}{9} \\Rightarrow \\cos\\gamma = -\\dfrac{1}{3}$.\n• $\\sin\\gamma = \\tan\\gamma \\cdot \\cos\\gamma = (-2\\sqrt{2})\\left(-\\dfrac{1}{3}\\right) = \\dfrac{2\\sqrt{2}}{3}$.\n• $\\cot\\gamma = \\dfrac{1}{\\tan\\gamma} = -\\dfrac{1}{2\\sqrt{2}} = -\\dfrac{\\sqrt{2}}{4}$.',
              },
              {
                title: 'Ví dụ 2',
                problem: 'a) Cho $\\cos\\alpha = \\dfrac{3}{4}$ ($0^\\circ < \\alpha < 90^\\circ$). Tính $A = \\dfrac{\\tan\\alpha + 3\\cot\\alpha}{\\tan\\alpha + \\cot\\alpha}$.\nb) Cho $\\tan\\alpha = \\sqrt{2}$ ($0^\\circ < \\alpha < 180^\\circ$). Tính $K = \\dfrac{\\sin^3\\alpha + \\sin\\alpha\\cos^2\\alpha + 2\\sin^2\\alpha\\cos\\alpha - 4\\cos^3\\alpha}{\\sin\\alpha - \\cos\\alpha}$.',
                solution: 'a) Thay $\\cot\\alpha = \\dfrac{1}{\\tan\\alpha}$:\n$$A = \\frac{\\tan^2\\alpha + 3}{\\tan^2\\alpha + 1} = \\frac{(\\tan^2\\alpha + 1) + 2}{\\tan^2\\alpha + 1} = 1 + \\frac{2}{1/\\cos^2\\alpha} = 1 + 2\\cos^2\\alpha = 1 + 2 \\cdot \\frac{9}{16} = \\frac{17}{8}.$$\n\nb) Vì $\\tan\\alpha = \\sqrt{2} \\Rightarrow \\cos\\alpha \\ne 0$. Chia cả tử và mẫu của $K$ cho $\\cos^3\\alpha$ (lưu ý $\\dfrac{1}{\\cos^2\\alpha} = 1 + \\tan^2\\alpha$):\n$$K = \\frac{\\tan^3\\alpha + \\tan\\alpha + 2\\tan^2\\alpha - 4}{(\\tan\\alpha - 1)(1 + \\tan^2\\alpha)} = \\frac{2\\sqrt{2} + \\sqrt{2} + 4 - 4}{(\\sqrt{2} - 1)(1 + 2)} = \\frac{3\\sqrt{2}}{3(\\sqrt{2} - 1)} = \\sqrt{2}(\\sqrt{2} + 1) = 2 + \\sqrt{2}.$$',
              },
            ],
          },
          {
            id: 'c3-b5-dang-4',
            title: 'Dạng 4. Ứng dụng thực tế của giá trị lượng giác',
            method: [
              'Đọc kỹ công thức vật lí/địa lí/thiên văn mô tả đại lượng cần tính.',
              'Xác định đúng các tham số đầu vào (góc theo đơn vị độ, số thứ tự ngày trong năm, khoảng cách thực tế) và cài đặt máy tính ở chế độ độ (`Deg`) khi tính giá trị gần đúng.',
            ],
            examples: [
              {
                title: 'Ví dụ 1 (Góc nghiêng của Mặt Trời)',
                problem: 'Tại vị trí có vĩ độ $\\phi$ và ngày thứ $N$ trong năm không nhuận, góc nghiêng của Mặt Trời lúc giữa trưa được ước tính bởi:\n$$\\alpha = 90^\\circ - \\phi - \\left|\\cos\\left(\\left(\\frac{2(N + 10)}{365} - m\\right) \\cdot 180^\\circ\\right)\\right| \\cdot 23{,}5^\\circ$$\ntrong đó $m = 0$ nếu $1 \\le N \\le 172$, $m = 1$ nếu $173 \\le N \\le 355$, $m = 2$ nếu $356 \\le N \\le 365$. Tính góc nghiêng Mặt Trời ngày $10/10$ tại vĩ độ $\\phi = 20^\\circ$.',
                solution: '• Trong năm không nhuận (tháng 2 có $28$ ngày), ngày $10/10$ là ngày thứ:\n$$N = 31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30 + 10 = 283.$$\n• Vì $173 \\le 283 \\le 355$ nên $m = 1$.\n• Thay $\\phi = 20^\\circ, N = 283, m = 1$ vào công thức:\n$$\\alpha = 90^\\circ - 20^\\circ - \\left|\\cos\\left(\\left(\\frac{2(283 + 10)}{365} - 1\\right) \\cdot 180^\\circ\\right)\\right| \\cdot 23{,}5^\\circ = 70^\\circ - \\left|\\cos\\left(\\frac{221}{365} \\cdot 180^\\circ\\right)\\right| \\cdot 23{,}5^\\circ \\approx 62{,}35^\\circ.$$',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 3.1 SGK',
            question: 'Không dùng bảng số hay máy tính cầm tay, tính giá trị của các biểu thức sau:\na) $(2\\sin 30^\\circ + \\cos 135^\\circ - 3\\tan 150^\\circ) \\cdot (\\cos 180^\\circ - \\cot 60^\\circ)$;\nb) $\\sin^2 90^\\circ + \\cos^2 120^\\circ + \\cos^2 0^\\circ - \\tan^2 60^\\circ + \\cot^2 135^\\circ$;\nc) $\\cos 60^\\circ \\cdot \\sin 30^\\circ + \\cos^2 30^\\circ$.',
            hint: 'Đưa các góc tù ($120^\\circ, 135^\\circ, 150^\\circ$) về góc nhọn bù với nó rồi thay các giá trị lượng giác đặc biệt.',
            solution: 'a) Ta có $\\cos 135^\\circ = -\\dfrac{\\sqrt{2}}{2}$, $\\tan 150^\\circ = -\\dfrac{\\sqrt{3}}{3}$, $\\cos 180^\\circ = -1$, $\\cot 60^\\circ = \\dfrac{\\sqrt{3}}{3}$.\n$$A = \\left(2 \\cdot \\frac{1}{2} - \\frac{\\sqrt{2}}{2} + 3 \\cdot \\frac{\\sqrt{3}}{3}\\right)\\left(-1 - \\frac{\\sqrt{3}}{3}\\right) = -\\left(1 - \\frac{\\sqrt{2}}{2} + \\sqrt{3}\\right)\\left(1 + \\frac{\\sqrt{3}}{3}\\right)$$\n$$= -\\frac{(2 - \\sqrt{2} + 2\\sqrt{3})(3 + \\sqrt{3})}{6} = -\\frac{12 + 8\\sqrt{3} - 3\\sqrt{2} - \\sqrt{6}}{6}.$$\n\nb) Ta có $\\cos 120^\\circ = -\\dfrac{1}{2}$, $\\cot 135^\\circ = -1$, $\\sin 90^\\circ = 1$, $\\cos 0^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$.\n$$B = 1^2 + \\left(-\\frac{1}{2}\\right)^2 + 1^2 - (\\sqrt{3})^2 + (-1)^2 = 1 + \\frac{1}{4} + 1 - 3 + 1 = \\frac{1}{4}.$$\n\nc) $C = \\dfrac{1}{2} \\cdot \\dfrac{1}{2} + \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 = \\dfrac{1}{4} + \\dfrac{3}{4} = 1$.',
            difficulty: 'TH',
            diagramType: 'unit_circle',
          },
          {
            number: 'Bài 3.2 SGK',
            question: 'Đơn giản các biểu thức sau:\na) $\\sin 100^\\circ + \\sin 80^\\circ + \\cos 16^\\circ + \\cos 164^\\circ$;\nb) $2\\sin(180^\\circ - \\alpha) \\cdot \\cot\\alpha - \\cos(180^\\circ - \\alpha) \\cdot \\tan\\alpha \\cdot \\cot(180^\\circ - \\alpha)$ với $0^\\circ < \\alpha < 90^\\circ$.',
            hint: 'Dùng tính chất hai góc bù nhau: $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$, còn $\\cos, \\tan, \\cot$ đều đổi dấu.',
            solution: 'a) Vì $100^\\circ + 80^\\circ = 180^\\circ$ và $16^\\circ + 164^\\circ = 180^\\circ$ nên $\\sin 100^\\circ = \\sin 80^\\circ$ và $\\cos 164^\\circ = -\\cos 16^\\circ$.\n$$\\sin 100^\\circ + \\sin 80^\\circ + \\cos 16^\\circ + \\cos 164^\\circ = \\sin 80^\\circ + \\sin 80^\\circ + \\cos 16^\\circ - \\cos 16^\\circ = 2\\sin 80^\\circ.$$\n\nb) Áp dụng tính chất hai góc bù nhau:\n$$2\\sin(180^\\circ - \\alpha)\\cot\\alpha - \\cos(180^\\circ - \\alpha)\\tan\\alpha\\cot(180^\\circ - \\alpha)$$\n$$= 2\\sin\\alpha \\cdot \\frac{\\cos\\alpha}{\\sin\\alpha} - (-\\cos\\alpha) \\cdot \\tan\\alpha \\cdot (-\\cot\\alpha) = 2\\cos\\alpha - \\cos\\alpha \\cdot 1 = \\cos\\alpha.$$',
            difficulty: 'TH',
            diagramType: 'unit_circle',
          },
          {
            number: 'Bài 3.3 SGK',
            question: 'Chứng minh các hệ thức sau:\na) $\\sin^2\\alpha + \\cos^2\\alpha = 1$;\nb) $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$ ($\\alpha \\ne 90^\\circ$);\nc) $1 + \\cot^2\\alpha = \\dfrac{1}{\\sin^2\\alpha}$ ($0^\\circ < \\alpha < 180^\\circ$).',
            hint: 'Câu a dùng định nghĩa trên nửa đường tròn đơn vị bán kính $OM = 1$ kết hợp định lí Pythagore. Câu b, c thay $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$, $\\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha}$ rồi quy đồng.',
            solution: 'a) Gọi $M(x; y)$ là điểm trên nửa đường tròn đơn vị sao cho $\\widehat{xOM} = \\alpha$. Theo định nghĩa: $x = \\cos\\alpha, y = \\sin\\alpha$.\nVì $OM = 1$ nên theo định lí Pythagore: $x^2 + y^2 = OM^2 = 1 \\Rightarrow \\sin^2\\alpha + \\cos^2\\alpha = 1$.\n\nb) Với $\\alpha \\ne 90^\\circ$ ($\\cos\\alpha \\ne 0$):\n$$1 + \\tan^2\\alpha = 1 + \\frac{\\sin^2\\alpha}{\\cos^2\\alpha} = \\frac{\\cos^2\\alpha + \\sin^2\\alpha}{\\cos^2\\alpha} = \\frac{1}{\\cos^2\\alpha}.$$\n\nc) Với $0^\\circ < \\alpha < 180^\\circ$ ($\\sin\\alpha \\ne 0$):\n$$1 + \\cot^2\\alpha = 1 + \\frac{\\cos^2\\alpha}{\\sin^2\\alpha} = \\frac{\\sin^2\\alpha + \\cos^2\\alpha}{\\sin^2\\alpha} = \\frac{1}{\\sin^2\\alpha}.$$',
            difficulty: 'TH',
            diagramType: 'unit_circle',
          },
          {
            number: 'Bài 3.4 SGK',
            question: 'Cho góc $\\alpha$ ($0^\\circ < \\alpha < 180^\\circ$) thoả mãn $\\tan\\alpha = 3$. Tính giá trị của biểu thức:\n$$P = \\frac{2\\sin\\alpha - 3\\cos\\alpha}{3\\sin\\alpha + 2\\cos\\alpha}.$$',
            hint: 'Vì $\\tan\\alpha = 3$ nên $\\cos\\alpha \\ne 0$. Chia cả tử và mẫu của $P$ cho $\\cos\\alpha$ để đưa biểu thức về theo $\\tan\\alpha$.',
            solution: 'Vì $\\tan\\alpha = 3$ nên $\\cos\\alpha \\ne 0$. Chia cả tử và mẫu của $P$ cho $\\cos\\alpha$:\n$$P = \\frac{2\\dfrac{\\sin\\alpha}{\\cos\\alpha} - 3}{3\\dfrac{\\sin\\alpha}{\\cos\\alpha} + 2} = \\frac{2\\tan\\alpha - 3}{3\\tan\\alpha + 2} = \\frac{2 \\cdot 3 - 3}{3 \\cdot 3 + 2} = \\frac{3}{11}.$$',
            difficulty: 'VD',
          },
        ],
      },
      {
        id: 'bai-6',
        number: 6,
        title: 'Hệ thức lượng trong tam giác',
        summary: 'Định lí côsin: $a^2 = b^2 + c^2 - 2bc\\cos A$. Định lí sin: $\\frac{a}{\\sin A} = 2R$. Năm công thức diện tích tam giác và bán kính $R, r$.',
        diagramType: 'triangle_trig',
        proTips: [
          'Khi nào dùng Định lí Côsin? Khi bài toán cho 2 cạnh và góc xen giữa (để tìm cạnh thứ ba), hoặc khi cho cả 3 cạnh (để tìm góc).',
          'Khi nào dùng Định lí Sin? Khi bài toán cho 1 cạnh và 2 góc, hoặc liên quan đến bán kính đường tròn ngoại tiếp $R$.',
          'Công thức Heron: $S = \\sqrt{p(p-a)(p-b)(p-c)}$ là cứu cánh số một khi biết độ dài 3 cạnh.',
        ],
        commonMistakes: [
          'Quên nhân đôi ở số hạng $2bc\\cos A$ trong định lý côsin.',
          'Nhầm giữa bán kính ngoại tiếp $R$ ($2R = \\frac{a}{\\sin A}$) và bán kính nội tiếp $r$ ($S = pr \\Rightarrow r = \\frac{S}{p}$).',
        ],
        keyFormulas: [
          {
            name: 'Định lí Côsin',
            formula: 'a^2 = b^2 + c^2 - 2bc \\cos A \\quad \\Leftrightarrow \\quad \\cos A = \\frac{b^2 + c^2 - a^2}{2bc}',
            note: 'Dùng tính cạnh còn lại hoặc góc trong tam giác $ABC$.',
          },
          {
            name: 'Định lí Sin',
            formula: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
            note: '$R$ là bán kính đường tròn ngoại tiếp tam giác $ABC$.',
          },
          {
            name: '5 công thức diện tích tam giác',
            formula: 'S = \\frac{1}{2}ah_a = \\frac{1}{2}ab\\sin C = \\frac{abc}{4R} = pr = \\sqrt{p(p-a)(p-b)(p-c)}',
            note: 'Nửa chu vi $p = \\frac{a+b+c}{2}$, $r$ là bán kính đường tròn nội tiếp.',
          },
        ],
        theorySections: [
          {
            title: 'Giải tam giác và ứng dụng đo đạc thực tiễn',
            content: 'Giải tam giác là tính các cạnh và góc còn lại khi đã biết đủ ba yếu tố độc lập (trong đó có ít nhất một cạnh). Ứng dụng để đo khoảng cách giữa hai điểm không đến được, đo chiều cao ngọn núi/tháp.',
            bulletPoints: [
              'Trường hợp biết 3 cạnh: Dùng định lý Côsin tìm góc.',
              'Trường hợp biết 2 cạnh và góc xen giữa: Tính cạnh còn lại bằng Côsin, sau đó dùng Sin.',
              'Trường hợp biết 1 cạnh và 2 góc: Tính góc thứ 3 bằng $180^\\circ - (B+C)$, dùng Sin tìm 2 cạnh còn lại.',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c3-b6-dang-1',
            title: 'Dạng 1. Giải tam giác (Biết 2 cạnh & góc xen giữa, 1 cạnh & 2 góc, hoặc 3 cạnh)',
            method: [
              '**Biết 2 cạnh và góc xen giữa**: Dùng định lí côsin tính cạnh thứ ba, sau đó dùng định lí sin (hoặc hệ quả côsin) tính một góc nhọn và suy ra góc còn lại từ tổng $180^\\circ$.',
              '**Biết 1 cạnh và 2 góc**: Tính góc thứ ba bằng $180^\\circ$ trừ tổng hai góc đã biết, sau đó áp dụng định lí sin tính hai cạnh còn lại.',
              '**Biết 3 cạnh**: Dùng hệ quả định lí côsin tính $\\cos A, \\cos B$, từ đó suy ra $\\widehat{A}, \\widehat{B}$ và $\\widehat{C} = 180^\\circ - (\\widehat{A} + \\widehat{B})$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Giải tam giác $ABC$ trong mỗi trường hợp sau:\na) Biết $b = 32,\\; c = 45$ và $\\widehat{A} = 87^\\circ$;\nb) Biết $\\widehat{A} = 15^\\circ,\\; \\widehat{B} = 120^\\circ$ và $c = 6$.',
                solution: 'a) Áp dụng định lí côsin:\n$$a^2 = b^2 + c^2 - 2bc\\cos A = 32^2 + 45^2 - 2 \\cdot 32 \\cdot 45 \\cdot \\cos 87^\\circ \\approx 2898{,}27 \\Rightarrow a \\approx 53{,}84.$$\nÁp dụng định lí sin (chú ý $b < a$ nên $\\widehat{B}$ nhọn):\n$$\\sin B = \\frac{b\\sin A}{a} \\approx \\frac{32\\sin 87^\\circ}{53{,}84} \\approx 0{,}5935 \\Rightarrow \\widehat{B} \\approx 36^\\circ 24\'.$$\nSuy ra $\\widehat{C} = 180^\\circ - (\\widehat{A} + \\widehat{B}) \\approx 56^\\circ 36\'$.\n\nb) Ta có $\\widehat{C} = 180^\\circ - (15^\\circ + 120^\\circ) = 45^\\circ$. Áp dụng định lí sin:\n$$a = \\frac{c\\sin A}{\\sin C} = \\frac{6\\sin 15^\\circ}{\\sin 45^\\circ} = 3(\\sqrt{3} - 1); \\qquad b = \\frac{c\\sin B}{\\sin C} = \\frac{6\\sin 120^\\circ}{\\sin 45^\\circ} = 3\\sqrt{6}.$$',
                diagramType: 'triangle_trig',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Giải tam giác $ABC$ biết ba cạnh $a = 8,\\; b = 9,\\; c = 6$.',
                solution: 'Áp dụng hệ quả định lí côsin:\n• $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} = \\dfrac{81 + 36 - 64}{2 \\cdot 9 \\cdot 6} = \\dfrac{53}{108} \\Rightarrow \\widehat{A} \\approx 60^\\circ 37\'$.\n• $\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} = \\dfrac{64 + 36 - 81}{2 \\cdot 8 \\cdot 6} = \\dfrac{19}{96} \\Rightarrow \\widehat{B} \\approx 78^\\circ 35\'$.\n• $\\widehat{C} = 180^\\circ - (\\widehat{A} + \\widehat{B}) \\approx 40^\\circ 48\'$.',
                diagramType: 'triangle_trig',
              },
            ],
          },
          {
            id: 'c3-b6-dang-2',
            title: 'Dạng 2. Tính các yếu tố trong tam giác (diện tích, đường cao, trung tuyến, R, r)',
            method: [
              'Linh hoạt phối hợp định lí côsin, định lí sin và $5$ công thức diện tích để rút ra đại lượng cần tìm: $h_a = \\dfrac{2S}{a}$, $R = \\dfrac{abc}{4S} = \\dfrac{a}{2\\sin A}$, $r = \\dfrac{S}{p}$.',
              'Độ dài đường trung tuyến xuất phát từ $A$: $m_a^2 = \\dfrac{2(b^2 + c^2) - a^2}{4}$.',
              'Trong một tam giác, góc lớn nhất đối diện với cạnh lớn nhất.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tam giác $ABC$ có $AB = 4,\\; AC = 5$ và $\\cos A = \\dfrac{3}{5}$. Tính độ dài cạnh $BC$ và đường cao $h_a$ kẻ từ đỉnh $A$.',
                solution: '• Theo định lí côsin: $BC^2 = AB^2 + AC^2 - 2AB \\cdot AC \\cos A = 4^2 + 5^2 - 2 \\cdot 4 \\cdot 5 \\cdot \\dfrac{3}{5} = 16 + 25 - 24 = 17 \\Rightarrow BC = \\sqrt{17}$.\n• Vì $0^\\circ < A < 180^\\circ$ nên $\\sin A = \\sqrt{1 - \\cos^2 A} = \\sqrt{1 - \\dfrac{9}{25}} = \\dfrac{4}{5}$.\n• Diện tích tam giác $ABC$: $S = \\dfrac{1}{2}AB \\cdot AC \\sin A = \\dfrac{1}{2} \\cdot 4 \\cdot 5 \\cdot \\dfrac{4}{5} = 8$.\n• Đường cao kẻ từ $A$: $h_a = \\dfrac{2S}{BC} = \\dfrac{16}{\\sqrt{17}} = \\dfrac{16\\sqrt{17}}{17}$.',
                diagramType: 'triangle_trig',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho tam giác $ABC$ có $a = 2\\sqrt{3},\\; b = 2\\sqrt{2},\\; c = \\sqrt{6} - \\sqrt{2}$. Tính số đo góc lớn nhất của tam giác.',
                solution: 'Vì $a = 2\\sqrt{3} \\approx 3{,}46 > b = 2\\sqrt{2} \\approx 2{,}83 > c = \\sqrt{6} - \\sqrt{2} \\approx 1{,}04$ nên góc lớn nhất là góc $\\widehat{A}$ (đối diện cạnh $a$).\nÁp dụng hệ quả định lí côsin:\n$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{8 + (6 + 2 - 4\\sqrt{3}) - 12}{2 \\cdot 2\\sqrt{2}(\\sqrt{6} - \\sqrt{2})} = \\frac{4 - 4\\sqrt{3}}{4(2\\sqrt{3} - 2)} = \\frac{1 - \\sqrt{3}}{2(\\sqrt{3} - 1)} = -\\frac{1}{2}.$$\nSuy ra góc lớn nhất của tam giác là $\\widehat{A} = 120^\\circ$.',
                diagramType: 'triangle_trig',
              },
            ],
          },
          {
            id: 'c3-b6-dang-3',
            title: 'Dạng 3. Chứng minh đẳng thức, bất đẳng thức trong tam giác',
            method: [
              'Đưa các góc về cạnh bằng cách thay $\\sin A = \\dfrac{a}{2R}$, $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$, $S = \\dfrac{1}{2}bc\\sin A = \\dfrac{abc}{4R}$.',
              'Với bài toán bất đẳng thức, kết hợp định lí côsin với bất đẳng thức Côsi ($b^2 + c^2 \\ge 2bc$) hoặc bất đẳng thức tam giác.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tam giác $ABC$ thỏa mãn $\\sin^2 A = \\sin B \\cdot \\sin C$. Chứng minh rằng:\na) $a^2 = bc$;\nb) $\\cos A \\ge \\dfrac{1}{2}$.',
                solution: 'a) Áp dụng định lí sin: $\\sin A = \\dfrac{a}{2R},\\; \\sin B = \\dfrac{b}{2R},\\; \\sin C = \\dfrac{c}{2R}$.\nThay vào giả thiết: $\\left(\\dfrac{a}{2R}\\right)^2 = \\dfrac{b}{2R} \\cdot \\dfrac{c}{2R} \\Leftrightarrow a^2 = bc$ (đpcm).\n\nb) Áp dụng hệ quả định lí côsin và câu a) ($a^2 = bc$ cùng bất đẳng thức $b^2 + c^2 \\ge 2bc$):\n$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{b^2 + c^2 - bc}{2bc} \\ge \\frac{2bc - bc}{2bc} = \\frac{1}{2} \\quad (\\text{đpcm}).$$',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Chứng minh rằng trong mọi tam giác $ABC$:\na) $\\cot A = \\dfrac{b^2 + c^2 - a^2}{4S}$;\nb) Hai đường trung tuyến $BM, CN$ vuông góc với nhau khi và chỉ khi $b^2 + c^2 = 5a^2$.',
                solution: 'a) Sử dụng $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$ và $S = \\dfrac{1}{2}bc\\sin A \\Rightarrow 2bc\\sin A = 4S$:\n$$\\cot A = \\frac{\\cos A}{\\sin A} = \\frac{b^2 + c^2 - a^2}{2bc\\sin A} = \\frac{b^2 + c^2 - a^2}{4S} \\quad (\\text{đpcm}).$$\n\nb) Gọi $G$ là trọng tâm $\\triangle ABC$. Ta có $BM \\perp CN \\Leftrightarrow \\triangle GBC$ vuông tại $G \\Leftrightarrow GB^2 + GC^2 = BC^2 \\Leftrightarrow \\dfrac{4}{9}(m_b^2 + m_c^2) = a^2$.\nThay công thức đường trung tuyến:\n$$\\frac{4}{9}\\left[\\frac{2(a^2 + c^2) - b^2}{4} + \\frac{2(a^2 + b^2) - c^2}{4}\\right] = a^2 \\Leftrightarrow 4a^2 + b^2 + c^2 = 9a^2 \\Leftrightarrow b^2 + c^2 = 5a^2 \\quad (\\text{đpcm}).$$',
              },
            ],
          },
          {
            id: 'c3-b6-dang-4',
            title: 'Dạng 4. Nhận dạng tam giác',
            method: [
              'Biến đổi giả thiết lượng giác về hệ thức thuần túy giữa ba cạnh $a, b, c$ bằng định lí sin, định lí côsin và công thức diện tích.',
              'Đưa về các dấu hiệu đặc trưng: $a = b$ (tam giác cân tại $C$), $a = b = c$ (tam giác đều), $b^2 + c^2 = a^2$ (tam giác vuông tại $A$).',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Nhận dạng tam giác $ABC$ trong mỗi trường hợp sau:\na) $\\sin C = 2\\sin B \\cos A$;\nb) $a\\sin A + b\\sin B + c\\sin C = h_a + h_b + h_c$.',
                solution: 'a) Áp dụng định lí sin và hệ quả côsin:\n$$\\frac{c}{2R} = 2 \\cdot \\frac{b}{2R} \\cdot \\frac{b^2 + c^2 - a^2}{2bc} \\Leftrightarrow c^2 = b^2 + c^2 - a^2 \\Leftrightarrow a^2 = b^2 \\Leftrightarrow a = b.$$\nVậy tam giác $ABC$ **cân tại $C$**.\n\nb) Thay $\\sin A = \\dfrac{2S}{bc},\\; h_a = \\dfrac{2S}{a}$ (và tương tự cho $B, C$):\n$$a\\cdot\\frac{2S}{bc} + b\\cdot\\frac{2S}{ca} + c\\cdot\\frac{2S}{ab} = \\frac{2S}{a} + \\frac{2S}{b} + \\frac{2S}{c} \\Leftrightarrow \\frac{a^2 + b^2 + c^2}{abc} = \\frac{ab + bc + ca}{abc}$$\n$$\\Leftrightarrow (a - b)^2 + (b - c)^2 + (c - a)^2 = 0 \\Leftrightarrow a = b = c.$$\nVậy tam giác $ABC$ là **tam giác đều**.',
              },
            ],
          },
          {
            id: 'c3-b6-dang-5',
            title: 'Dạng 5. Bài toán thực tế đo đạc khoảng cách, chiều cao và định hướng',
            method: [
              'Mô hình hóa tình huống thực tế thành một hoặc hai tam giác (thường có một tam giác vuông và một tam giác thường chung cạnh).',
              'Xác định rõ các góc nâng/góc hạ so với phương nằm ngang hoặc góc phương vị địa lí ($N\\alpha E, S\\alpha E, N\\alpha W, \\dots$).',
              'Áp dụng định lí sin hoặc định lí côsin để tính độ dài cạnh trung gian, rồi suy ra đại lượng cần tìm.',
            ],
            examples: [
              {
                title: 'Ví dụ 1 (Đo chiều cao tòa nhà)',
                problem: 'Để đo chiều cao của một tòa nhà, người ta chọn hai điểm $A, B$ thẳng hàng với chân $C$ của tòa nhà, cách nhau $AB = 15\\text{ m}$. Từ $A$ và $B$ nhìn thấy đỉnh $D$ của tòa nhà dưới các góc nâng lần lượt là $35^\\circ$ và $40^\\circ$. Tính chiều cao $CD$ của tòa nhà.',
                solution: '• Trong $\\triangle ABD$, góc ngoài $\\widehat{CBD} = 40^\\circ$ nên $\\widehat{ADB} = 40^\\circ - 35^\\circ = 5^\\circ$.\n• Áp dụng định lí sin trong $\\triangle ABD$:\n$$BD = \\frac{AB \\cdot \\sin 35^\\circ}{\\sin 5^\\circ} = \\frac{15\\sin 35^\\circ}{\\sin 5^\\circ}.$$\n• Trong tam giác vuông $BCD$:\n$$CD = BD \\cdot \\sin 40^\\circ = \\frac{15\\sin 35^\\circ \\cdot \\sin 40^\\circ}{\\sin 5^\\circ} \\approx 63{,}45\\text{ (m)}.$$',
                diagramType: 'triangle_trig',
              },
              {
                title: 'Ví dụ 2 (Định hướng tàu cá trên biển)',
                problem: 'Một tàu cá xuất phát từ đảo $A$, chạy $50\\text{ km}$ theo hướng $N24^\\circ E$ đến đảo $B$, rồi chuyển hướng $N36^\\circ W$ chạy tiếp $130\\text{ km}$ đến ngư trường $C$.\na) Tính khoảng cách $AC$ (làm tròn đến hàng đơn vị km).\nb) Xác định hướng từ $A$ đến $C$ (làm tròn đến độ).',
                solution: 'a) Tại $B$, góc giữa hai chặng đường là $\\widehat{ABC} = (90^\\circ - 24^\\circ) + (90^\\circ - 36^\\circ) = 120^\\circ$.\nÁp dụng định lí côsin cho $\\triangle ABC$:\n$$AC^2 = 50^2 + 130^2 - 2 \\cdot 50 \\cdot 130 \\cdot \\cos 120^\\circ = 2500 + 16900 + 6500 = 25900 \\Rightarrow AC = 10\\sqrt{259} \\approx 161\\text{ (km)}.$$\n\nb) Áp dụng định lí sin cho $\\triangle ABC$:\n$$\\sin \\widehat{CAB} = \\frac{BC \\cdot \\sin 120^\\circ}{AC} = \\frac{130 \\cdot \\frac{\\sqrt{3}}{2}}{10\\sqrt{259}} \\approx 0{,}6993 \\Rightarrow \\widehat{CAB} \\approx 44^\\circ.$$\nDo tia $AB$ lệch Đông $24^\\circ$ so với hướng Bắc, nên tia $AC$ lệch Tây $44^\\circ - 24^\\circ = 20^\\circ$ so với hướng Bắc. Vậy hướng từ $A$ đến $C$ là **$N20^\\circ W$**.',
                diagramType: 'triangle_trig',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 3.5 SGK',
            question: 'Cho tam giác $ABC$ có $a = 6, b = 5, c = 8$. Tính $\\cos A$, diện tích $S$ và bán kính đường tròn nội tiếp $r$.',
            hint: 'Áp dụng hệ quả định lí côsin: $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$. Tính diện tích $S$ bằng công thức Heron rồi tính $r = \\frac{S}{p}$.',
            solution: '1. Áp dụng hệ quả định lí côsin tính $\\cos A$:\n$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{5^2 + 8^2 - 6^2}{2 \\cdot 5 \\cdot 8} = \\frac{53}{80} = 0{,}6625.$$\n\n2. Nửa chu vi $p = \\dfrac{6 + 5 + 8}{2} = 9{,}5$. Theo công thức Heron:\n$$S = \\sqrt{p(p-a)(p-b)(p-c)} = \\sqrt{9{,}5 \\cdot 3{,}5 \\cdot 4{,}5 \\cdot 1{,}5} = \\frac{3\\sqrt{399}}{4} \\approx 14{,}98.$$\n\n3. Bán kính đường tròn nội tiếp $r$:\n$$r = \\frac{S}{p} \\approx \\frac{14{,}98}{9{,}5} \\approx 1{,}58.$$',
            difficulty: 'TH',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.6 SGK',
            question: 'Cho tam giác $ABC$ có $a = 10, \\widehat{A} = 45^\\circ, \\widehat{B} = 70^\\circ$. Tính bán kính đường tròn ngoại tiếp $R$, độ dài các cạnh $b$ và $c$.',
            hint: 'Tính góc $\\widehat{C} = 180^\\circ - (\\widehat{A} + \\widehat{B})$, sau đó áp dụng định lí sin: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$.',
            solution: '1. Tính góc $\\widehat{C} = 180^\\circ - (45^\\circ + 70^\\circ) = 65^\\circ$.\n\n2. Áp dụng định lí sin:\n$$R = \\frac{a}{2\\sin A} = \\frac{10}{2\\sin 45^\\circ} = 5\\sqrt{2} \\approx 7{,}07.$$\n\n3. Độ dài hai cạnh còn lại:\n$$b = 2R\\sin B = 10\\sqrt{2}\\sin 70^\\circ \\approx 13{,}29; \\qquad c = 2R\\sin C = 10\\sqrt{2}\\sin 65^\\circ \\approx 12{,}82.$$',
            difficulty: 'TH',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.7 SGK',
            question: 'Giải tam giác $ABC$ và tính diện tích của tam giác đó, biết: $\\widehat{A} = 15^\\circ, \\widehat{B} = 130^\\circ, c = 6$.',
            hint: 'Tính $\\widehat{C}$, dùng định lí sin tìm hai cạnh $a$ và $b$, rồi dùng $S = \\frac{1}{2}bc\\sin A$.',
            solution: '1. $\\widehat{C} = 180^\\circ - (15^\\circ + 130^\\circ) = 35^\\circ$.\n\n2. Áp dụng định lí sin:\n$$a = \\frac{c\\sin A}{\\sin C} = \\frac{6\\sin 15^\\circ}{\\sin 35^\\circ} \\approx 2{,}71; \\qquad b = \\frac{c\\sin B}{\\sin C} = \\frac{6\\sin 130^\\circ}{\\sin 35^\\circ} \\approx 8{,}01.$$\n\n3. Diện tích tam giác $ABC$:\n$$S = \\frac{1}{2}bc\\sin A \\approx \\frac{1}{2} \\cdot 8{,}01 \\cdot 6 \\cdot \\sin 15^\\circ \\approx 6{,}22.$$',
            difficulty: 'VD',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.8 SGK',
            question: 'Một tàu đánh cá xuất phát từ cảng $A$, đi theo hướng $S 70^\\circ E$ với vận tốc $70\\text{ km/h}$. Đi được $90$ phút thì động cơ của tàu bị hỏng nên tàu trôi tự do theo hướng nam với vận tốc $8\\text{ km/h}$. Sau $2$ giờ kể từ khi động cơ bị hỏng, tàu neo đậu được vào một hòn đảo.\na) Tính khoảng cách từ cảng $A$ tới nơi tàu neo đậu.\nb) Xác định hướng từ cảng $A$ tới nơi tàu neo đậu.',
            hint: 'Quãng đường giai đoạn 1 là $AB = 70 \\cdot 1{,}5 = 105\\text{ km}$. Quãng đường trôi tự do là $BC = 8 \\cdot 2 = 16\\text{ km}$ theo hướng Nam. Dùng định lí côsin trong $\\triangle ABC$ với $\\widehat{ABC} = 180^\\circ - 70^\\circ = 110^\\circ$.',
            solution: 'Gọi $A$ là cảng xuất phát, $B$ là vị trí hỏng động cơ, $C$ là vị trí hòn đảo.\nTa có $AB = 70 \\cdot 1{,}5 = 105\\text{ km}$, $BC = 8 \\cdot 2 = 16\\text{ km}$, và vì $BC$ song song cùng chiều với hướng Nam $AS$ nên $\\widehat{ABC} = 180^\\circ - 70^\\circ = 110^\\circ$.\n\na) Áp dụng định lí côsin trong $\\triangle ABC$:\n$$AC^2 = AB^2 + BC^2 - 2AB \\cdot BC \\cos 110^\\circ = 105^2 + 16^2 - 2 \\cdot 105 \\cdot 16 \\cdot \\cos 110^\\circ \\approx 12430{,}19$$\n$$\\Rightarrow AC \\approx 111{,}49\\text{ (km)}.$$\n\nb) Áp dụng định lí sin trong $\\triangle ABC$:\n$$\\sin \\widehat{BAC} = \\frac{BC \\sin 110^\\circ}{AC} \\approx \\frac{16 \\sin 110^\\circ}{111{,}49} \\approx 0{,}1349 \\Rightarrow \\widehat{BAC} \\approx 7{,}75^\\circ \\approx 7^\\circ 45\'.$$\nGóc hướng từ $A$ đến $C$ lệch về phía Đông so với hướng Nam một góc $70^\\circ - 7{,}75^\\circ = 62{,}25^\\circ$ (tức $62^\\circ 15\'$).\nVậy hướng từ cảng $A$ tới đảo là **$S 62{,}25^\\circ E$**.',
            difficulty: 'VD',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.9 SGK',
            question: 'Trên nóc một tòa nhà có một cột ăng-ten cao $5\\text{ m}$. Từ một vị trí quan sát $A$ cao $7\\text{ m}$ so với mặt đất có thể nhìn thấy đỉnh $B$ và chân $C$ của cột ăng-ten với các góc nâng tương ứng là $50^\\circ$ và $40^\\circ$ so với phương nằm ngang.\na) Tính các góc của tam giác $ABC$.\nb) Tính chiều cao của tòa nhà.',
            hint: 'Gọi $H$ là hình chiếu vuông góc của $A$ lên đường thẳng $BC$. Tính các góc trong $\\triangle ABH$ và $\\triangle ABC$, sau đó dùng định lí sin tính $AC$ rồi suy ra $CH$ và chiều cao tòa nhà.',
            solution: 'a) Gọi $H$ là hình chiếu của $A$ trên đường thẳng $BC$. Ta có $\\widehat{HAB} = 50^\\circ$, $\\widehat{HAC} = 40^\\circ$.\n• $\\widehat{BAC} = 50^\\circ - 40^\\circ = 10^\\circ$.\n• Trong tam giác vuông $ABH$: $\\widehat{ABC} = 90^\\circ - 50^\\circ = 40^\\circ$.\n• Suy ra $\\widehat{ACB} = 180^\\circ - 10^\\circ - 40^\\circ = 130^\\circ$.\n\nb) Áp dụng định lí sin cho $\\triangle ABC$:\n$$AC = \\frac{BC \\cdot \\sin \\widehat{ABC}}{\\sin \\widehat{BAC}} = \\frac{5 \\cdot \\sin 40^\\circ}{\\sin 10^\\circ} \\approx 18{,}51\\text{ (m)}.$$\nTrong tam giác vuông $AHC$: $CH = AC \\cdot \\sin 40^\\circ \\approx 18{,}51 \\cdot \\sin 40^\\circ \\approx 11{,}90\\text{ (m)}$.\nVậy chiều cao của tòa nhà là $CH + 7 \\approx 11{,}90 + 7 = 18{,}9\\text{ (m)}$.',
            difficulty: 'VD',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.10 SGK',
            question: 'Từ bãi biển Vũng Chùa (Quảng Bình), ta có thể ngắm được Đảo Yến. Hãy đề xuất một phương án đo đạc để xác định bề rộng của hòn đảo (theo chiều ta ngắm được) bằng định lí sin.',
            hint: 'Chọn hai vị trí quan sát $A$ và $M$ trên bãi biển sao cho đo được khoảng cách $AM = a$, dùng giác kế đo các góc ngắm tới hai đầu $B, C$ của hòn đảo rồi áp dụng định lí sin.',
            solution: 'Gọi bề rộng hòn đảo cần đo là đoạn $BC$.\n• **Bước 1**: Chọn hai điểm quan sát $A$ và $M$ trên bờ biển sao cho đo được khoảng cách $AM = a$ (thuận tiện chọn $M$ trên tia đối của tia $AH$, với $H$ là hình chiếu của $A$ trên $BC$).\n• **Bước 2**: Dùng giác kế đo các góc $\\widehat{BAC} = \\alpha$, $\\widehat{HAC} = \\beta$ và $\\widehat{HMC} = \\gamma$.\n• **Bước 3**: Trong $\\triangle AMC$, ta có $\\widehat{ACM} = \\beta - \\gamma$. Áp dụng định lí sin:\n$$AC = \\frac{a\\sin\\gamma}{\\sin(\\beta - \\gamma)}.$$\n• **Bước 4**: Trong $\\triangle ABC$, ta có $\\widehat{ABC} = 90^\\circ - (\\alpha - \\beta)$. Áp dụng định lí sin tính được bề rộng hòn đảo:\n$$BC = \\frac{AC \\cdot \\sin\\alpha}{\\sin\\widehat{ABC}} = \\frac{a\\sin\\alpha\\sin\\gamma}{\\sin(\\beta - \\gamma)\\cos(\\alpha - \\beta)}.$$',
            difficulty: 'VD',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.11 SGK',
            question: 'Để tránh núi, đường giao thông hiện tại phải đi vòng từ $A$ qua $B, C$ đến $D$ với $AB = 8\\text{ km}, BC = 6\\text{ km}, CD = 12\\text{ km}$, $\\widehat{ABC} = 105^\\circ$, $\\widehat{BCD} = 135^\\circ$. Người ta dự định làm đường hầm xuyên núi nối thẳng từ $A$ tới $D$. Hỏi độ dài đường mới sẽ giảm bao nhiêu kilômét so với đường cũ?',
            hint: 'Nối $AC$, tính $AC$ theo định lí côsin trong $\\triangle ABC$, tìm $\\widehat{ACB}$ bằng định lí sin để suy ra $\\widehat{ACD}$, rồi tính $AD$ trong $\\triangle ACD$.',
            solution: '1. Áp dụng định lí côsin trong $\\triangle ABC$:\n$$AC^2 = 8^2 + 6^2 - 2 \\cdot 8 \\cdot 6 \\cdot \\cos 105^\\circ \\approx 124{,}85 \\Rightarrow AC \\approx 11{,}17\\text{ (km)}.$$\n\n2. Áp dụng định lí sin trong $\\triangle ABC$:\n$$\\sin \\widehat{ACB} = \\frac{8 \\sin 105^\\circ}{11{,}17} \\approx 0{,}6918 \\Rightarrow \\widehat{ACB} \\approx 43{,}77^\\circ.$$\nSuy ra $\\widehat{ACD} = 135^\\circ - 43{,}77^\\circ = 91{,}23^\\circ$.\n\n3. Áp dụng định lí côsin trong $\\triangle ACD$:\n$$AD^2 = 12^2 + 11{,}17^2 - 2 \\cdot 12 \\cdot 11{,}17 \\cdot \\cos 91{,}23^\\circ \\approx 274{,}61 \\Rightarrow AD \\approx 16{,}57\\text{ (km)}.$$\n\n4. Chiều dài đường cũ là $8 + 6 + 12 = 26\\text{ km}$. Độ dài đường mới giảm được so với đường cũ là $26 - 16{,}57 = 9{,}43\\text{ km}$ (khoảng $9{,}4\\text{ km}$).',
            difficulty: 'VDC',
            diagramType: 'triangle_trig',
          },
        ],
      },
      {
        id: 'bai-cuoi-chuong-3',
        number: 'Ôn III',
        title: 'Bài tập cuối chương III',
        summary: 'Ôn tập toàn diện hệ thức lượng trong tam giác: Định lí côsin, định lí sin, 5 công thức tính diện tích tam giác, bán kính ngoại tiếp $R$, nội tiếp $r$ và giải các bài toán đo đạc thực tế.',
        proTips: [
          'Khi biết độ dài 3 cạnh, nên tính góc đối diện cạnh lớn nhất trước bằng định lí côsin: nếu $\\cos > 0$ thì tam giác nhọn, $\\cos = 0$ tam giác vuông, $\\cos < 0$ tam giác tù.',
          'Công thức đường trung tuyến: $m_a^2 = \\frac{2(b^2 + c^2) - a^2}{4}$.',
        ],
        commonMistakes: [
          'Nhầm giữa đường kính $2R$ và bán kính $R$ trong định lí sin: $\\frac{a}{\\sin A} = 2R \\Rightarrow R = \\frac{a}{2\\sin A}$.',
          'Quên tính nửa chu vi $p = \\frac{a+b+c}{2}$ trước khi áp dụng công thức Heron hoặc công thức $r = \\frac{S}{p}$.',
        ],
        keyFormulas: [
          {
            name: 'Định lí Côsin & Định lí Sin',
            formula: 'a^2 = b^2 + c^2 - 2bc\\cos A; \\quad \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
            note: '$R$ là bán kính đường tròn ngoại tiếp tam giác $ABC$.',
          },
          {
            name: 'Hệ thức diện tích và bán kính nội tiếp',
            formula: 'S = pr = \\sqrt{p(p-a)(p-b)(p-c)} \\quad \\Rightarrow \\quad r = \\frac{S}{p}',
            note: '$p = \\frac{a+b+c}{2}$ là nửa chu vi tam giác, $r$ là bán kính đường tròn nội tiếp.',
          },
        ],
        theorySections: [
          {
            title: 'Sơ đồ lựa chọn công thức giải tam giác',
            content: '- Biết 2 cạnh và góc xen giữa: Dùng định lí côsin tính cạnh thứ ba, sau đó dùng định lí sin tính góc.\n- Biết 1 cạnh và 2 góc: Tính góc thứ ba qua tổng $180^\\circ$, dùng định lí sin tính 2 cạnh còn lại.\n- Biết 3 cạnh: Dùng hệ quả định lí côsin tính góc, dùng công thức Heron tính diện tích $S$.',
            bulletPoints: [
              'Chiều cao: $h_a = \\frac{2S}{a}$.',
              'Bán kính ngoại tiếp: $R = \\frac{abc}{4S}$.',
              'Bán kính nội tiếp: $r = \\frac{S}{p}$.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 3.12 SGK',
            question: 'Cho tam giác $ABC$ có $a = 12, b = 15, c = 18$.\na) Tính diện tích $S$ của tam giác $ABC$.\nb) Tính bán kính đường tròn ngoại tiếp $R$, bán kính đường tròn nội tiếp $r$ và độ dài đường cao $h_a$ kẻ từ đỉnh $A$.',
            hint: 'Tính nửa chu vi $p$, áp dụng công thức Heron để tính diện tích $S$. Sau đó suy ra $R = \\frac{abc}{4S}$, $r = \\frac{S}{p}$, $h_a = \\frac{2S}{a}$.',
            solution: '1. Nửa chu vi tam giác $ABC$:\n$$p = \\frac{a + b + c}{2} = \\frac{12 + 15 + 18}{2} = \\frac{45}{2} = 22{,}5$$.\n\na) Diện tích tam giác tính theo công thức Heron:\n$$S = \\sqrt{p(p-a)(p-b)(p-c)} = \\sqrt{\\frac{45}{2} \\left(\\frac{45}{2} - 12\\right) \\left(\\frac{45}{2} - 15\\right) \\left(\\frac{45}{2} - 18\\right)}$$\n$$S = \\sqrt{\\frac{45}{2} \\times \\frac{21}{2} \\times \\frac{15}{2} \\times \\frac{9}{2}} = \\frac{\\sqrt{127575}}{4} = \\frac{135\\sqrt{7}}{4} \\approx 89{,}30$$.\n\nb) Các đại lượng bán kính và đường cao:\n- Bán kính ngoại tiếp: $$R = \\frac{abc}{4S} = \\frac{12 \\times 15 \\times 18}{4 \\times \\frac{135\\sqrt{7}}{4}} = \\frac{3240}{135\\sqrt{7}} = \\frac{24}{\\sqrt{7}} = \\frac{24\\sqrt{7}}{7} \\approx 9{,}07$$.\n- Bán kính nội tiếp: $$r = \\frac{S}{p} = \\frac{\\frac{135\\sqrt{7}}{4}}{\\frac{45}{2}} = \\frac{3\\sqrt{7}}{2} \\approx 3{,}97$$.\n- Chiều cao kẻ từ $A$: $$h_a = \\frac{2S}{a} = \\frac{2 \\times \\frac{135\\sqrt{7}}{4}}{12} = \\frac{45\\sqrt{7}}{8} \\approx 14{,}88$$.',
            difficulty: 'TH',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.13 SGK',
            question: 'Cho tam giác $ABC$ có $\\widehat{A} = 60^\\circ, b = 8, c = 5$. Tính độ dài cạnh $a$ và bán kính đường tròn ngoại tiếp $R$ của tam giác.',
            hint: 'Dùng định lí côsin tính $a^2 = b^2 + c^2 - 2bc\\cos A$, sau đó dùng định lí sin tính $R = \\frac{a}{2\\sin A}$.',
            solution: '1. Áp dụng định lí côsin trong tam giác $ABC$:\n$$a^2 = b^2 + c^2 - 2bc \\cos A = 8^2 + 5^2 - 2(8)(5) \\cos 60^\\circ$$\n$$a^2 = 64 + 25 - 80 \\times \\frac{1}{2} = 89 - 40 = 49 \\Rightarrow a = 7$$.\n\n2. Áp dụng định lí sin tính bán kính đường tròn ngoại tiếp $R$:\n$$\\frac{a}{\\sin A} = 2R \\Rightarrow R = \\frac{a}{2\\sin A} = \\frac{7}{2\\sin 60^\\circ} = \\frac{7}{2 \\times \\frac{\\sqrt{3}}{2}} = \\frac{7}{\\sqrt{3}} = \\frac{7\\sqrt{3}}{3} \\approx 4{,}04$$.\nVậy $a = 7$ và $R = \\frac{7\\sqrt{3}}{3}$.',
            difficulty: 'TH',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.14 SGK',
            question: 'Chứng minh rằng trong mọi tam giác $ABC$, ta luôn có hệ thức:\n$$a = b\\cos C + c\\cos B$$.',
            hint: 'Áp dụng hệ quả của định lí côsin cho $\\cos B = \\frac{a^2+c^2-b^2}{2ac}$ và $\\cos C = \\frac{a^2+b^2-c^2}{2ab}$, hoặc hạ đường cao $AH$.',
            solution: 'Cách 1 (Đại số hóa bằng hệ quả định lí côsin):\nTheo định lí côsin, ta có:\n$$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} \\quad \\text{và} \\quad \\cos B = \\frac{a^2 + c^2 - b^2}{2ac}$$.\nThay vào vế phải (VP):\n$$VP = b\\cos C + c\\cos B = b \\cdot \\frac{a^2 + b^2 - c^2}{2ab} + c \\cdot \\frac{a^2 + c^2 - b^2}{2ac}$$\n$$= \\frac{a^2 + b^2 - c^2}{2a} + \\frac{a^2 + c^2 - b^2}{2a} = \\frac{(a^2 + b^2 - c^2) + (a^2 + c^2 - b^2)}{2a}$$\n$$= \\frac{2a^2}{2a} = a = VT \\quad \\text{(đpcm)}$$.\n\nCách 2 (Hình học): Kẻ đường cao $AH$ vuông góc với $BC$. Điểm $H$ chia cạnh $BC$ thành hai đoạn hình chiếu: $BC = BH + HC = c\\cos B + b\\cos C = a$.',
            difficulty: 'TH',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.15 SGK',
            question: 'Hai tàu thuyền xuất phát đồng thời từ một hải cảng $O$, di chuyển theo hai hướng tạo với nhau một góc $60^\\circ$. Tàu thứ nhất chạy với vận tốc $20\\text{ hải lí/h}$, tàu thứ hai chạy với vận tốc $15\\text{ hải lí/h}$. Sau $2$ giờ di chuyển, khoảng cách giữa hai tàu là bao nhiêu hải lí?',
            hint: 'Tính quãng đường mỗi tàu đi được sau 2 giờ: $OA = v_1 \\times t$ và $OB = v_2 \\times t$. Áp dụng định lí côsin trong tam giác $OAB$.',
            solution: '1. Quãng đường tàu thứ nhất đi được sau $2$ giờ là:\n$$OA = 20 \\times 2 = 40\\text{ (hải lí)}$$.\nQuãng đường tàu thứ hai đi được sau $2$ giờ là:\n$$OB = 15 \\times 2 = 30\\text{ (hải lí)}$$.\nGóc giữa hai hướng đi là $\\widehat{AOB} = 60^\\circ$.\n\n2. Áp dụng định lí côsin trong tam giác $OAB$ để tính khoảng cách $AB$ giữa hai tàu:\n$$AB^2 = OA^2 + OB^2 - 2OA \\cdot OB \\cos \\widehat{AOB}$$\n$$AB^2 = 40^2 + 30^2 - 2(40)(30) \\cos 60^\\circ = 1600 + 900 - 2400 \\times \\frac{1}{2}$$\n$$AB^2 = 2500 - 1200 = 1300 \\Rightarrow AB = \\sqrt{1300} = 10\\sqrt{13} \\approx 36{,}06\\text{ (hải lí)}$$.\nVậy sau 2 giờ, hai tàu cách nhau khoảng $36{,}06$ hải lí.',
            difficulty: 'VD',
            diagramType: 'triangle_trig',
          },
          {
            number: 'Bài 3.16 SGK',
            question: 'Để đo khoảng cách từ điểm $A$ trên bờ đến một con tàu $C$ neo đậu ngoài khơi, người ta chọn một điểm $B$ trên bờ sao cho $AB = 500\\text{ m}$. Sử dụng giác kế, người ta đo được các góc $\\widehat{CAB} = 75^\\circ$ và $\\widehat{CBA} = 60^\\circ$. Tính khoảng cách $AC$ từ vị trí $A$ đến con tàu.',
            hint: 'Tính góc $\\widehat{ACB} = 180^\\circ - (\\widehat{CAB} + \\widehat{CBA})$, sau đó áp dụng định lí sin: $\\frac{AC}{\\sin \\widehat{CBA}} = \\frac{AB}{\\sin \\widehat{ACB}}$.',
            solution: 'Trong tam giác $ABC$:\n1. Tính góc $\\widehat{ACB}$:\n$$\\widehat{ACB} = 180^\\circ - (\\widehat{CAB} + \\widehat{CBA}) = 180^\\circ - (75^\\circ + 60^\\circ) = 180^\\circ - 135^\\circ = 45^\\circ$$.\n\n2. Áp dụng định lí sin:\n$$\\frac{AC}{\\sin \\widehat{CBA}} = \\frac{AB}{\\sin \\widehat{ACB}} \\Leftrightarrow \\frac{AC}{\\sin 60^\\circ} = \\frac{500}{\\sin 45^\\circ}$$\nSuy ra khoảng cách $AC$ là:\n$$AC = \\frac{500 \\cdot \\sin 60^\\circ}{\\sin 45^\\circ} = \\frac{500 \\times \\frac{\\sqrt{3}}{2}}{\\frac{\\sqrt{2}}{2}} = 500 \\cdot \\frac{\\sqrt{3}}{\\sqrt{2}} = 250\\sqrt{6} \\approx 612{,}37\\text{ m}$$.\nVậy khoảng cách từ điểm $A$ đến con tàu $C$ xấp xỉ $612{,}4\\text{ m}$.',
            difficulty: 'VD',
            diagramType: 'triangle_trig',
          },
        ],
      },
    ],
  },

  {
    id: 'chuong-4',
    number: 4,
    title: 'Vectơ',
    term: 1,
    termLabel: 'Học kỳ I',
    badgeColor: 'from-violet-600 to-indigo-600',
    description: 'Các khái niệm mở đầu về vectơ, tổng và hiệu hai vectơ, tích của một vectơ với một số, tọa độ vectơ trong mặt phẳng Oxy và tích vô hướng của hai vectơ.',
    lessons: [
      {
        id: 'bai-7',
        number: 7,
        title: 'Các khái niệm mở đầu',
        summary: 'Khái niệm vectơ (đoạn thẳng có hướng), độ dài vectơ, giá của vectơ, hai vectơ cùng phương, cùng hướng, ngược hướng, hai vectơ bằng nhau và vectơ-không $\\vec{0}$.',
        diagramType: 'vector_rules',
        proTips: [
          'Vectơ có hai yếu tố quyết định là ĐỘ DÀI và HƯỚNG. Đổi điểm đầu và điểm cuối sẽ tạo ra vectơ ngược hướng: $\\overrightarrow{BA}$ ngược hướng với $\\overrightarrow{AB}$.',
          'Ba điểm phân biệt $A, B, C$ thẳng hàng khi và chỉ khi hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương.',
          'Tứ giác $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC}$ (với $A, B, C, D$ không thẳng hàng).',
        ],
        commonMistakes: [
          'Nhầm lẫn hai vectơ cùng phương với cùng hướng: hai vectơ cùng phương có thể CÙNG HƯỚNG hoặc NGƯỢC HƯỚNG.',
          'Bỏ qua điều kiện không thẳng hàng khi dùng $\\overrightarrow{AB} = \\overrightarrow{DC}$ để kết luận $ABCD$ là hình bình hành.',
          'Quên quy ước đặc biệt: vectơ-không $\\vec{0}$ cùng phương và cùng hướng với MỌI vectơ, và có độ dài bằng $0$.',
        ],
        keyFormulas: [
          {
            name: 'Độ dài của vectơ',
            formula: '|\\overrightarrow{AB}| = AB; \\quad |\\vec{0}| = 0',
            note: 'Độ dài vectơ là khoảng cách giữa điểm đầu và điểm cuối.',
          },
          {
            name: 'Hai vectơ bằng nhau',
            formula: '\\vec{a} = \\vec{b} \\Leftrightarrow \\begin{cases} \\vec{a} \\text{ cùng hướng } \\vec{b} \\\\ |\\vec{a}| = |\\vec{b}| \\end{cases}',
            note: 'Với mỗi điểm O và vectơ a, có duy nhất điểm A sao cho OA = a.',
          },
          {
            name: 'Điều kiện thẳng hàng & hình bình hành',
            formula: 'A, B, C \\text{ thẳng hàng} \\Leftrightarrow \\overrightarrow{AB}, \\overrightarrow{AC} \\text{ cùng phương}',
            note: 'Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\overrightarrow{AD} = \\overrightarrow{BC}$.',
          },
        ],
        theorySections: [
          {
            title: '1. Khái niệm vectơ và độ dài của vectơ',
            content: 'Vectơ là một đoạn thẳng có hướng, nghĩa là đã chỉ ra điểm đầu và điểm cuối. Vectơ có điểm đầu $A$, điểm cuối $B$ được kí hiệu là $\\overrightarrow{AB}$, đọc là "vectơ $AB$". Khi không cần chỉ rõ điểm đầu và điểm cuối, vectơ còn được kí hiệu là $\\vec{a}, \\vec{b}, \\vec{x}, \\vec{y}, \\dots$',
            bulletPoints: [
              'Đường thẳng đi qua điểm đầu và điểm cuối của một vectơ được gọi là giá của vectơ đó.',
              'Độ dài của vectơ là khoảng cách giữa điểm đầu và điểm cuối của vectơ đó: $|\\overrightarrow{AB}| = AB$.',
              'Với $n$ điểm phân biệt, số vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối lấy từ $n$ điểm đó là $n(n-1)$.',
            ],
            sampleExample: {
              problem: 'Cho hình vuông $ABCD$ có cạnh bằng $a$. Tính độ dài của các vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.',
              solution: 'Ta có $|\\overrightarrow{AB}| = AB = a$. Vì $ABCD$ là hình vuông cạnh $a$ nên theo định lí Pythagore trong $\\triangle ABC$ vuông tại $B$: $AC = \\sqrt{AB^2 + BC^2} = \\sqrt{a^2 + a^2} = a\\sqrt{2}$. Vậy $|\\overrightarrow{AC}| = a\\sqrt{2}$.',
            },
          },
          {
            title: '2. Hai vectơ cùng phương, cùng hướng, bằng nhau',
            content: 'Hai vectơ được gọi là cùng phương nếu chúng có giá song song hoặc trùng nhau. Nếu hai vectơ cùng phương thì chúng chỉ có thể cùng hướng hoặc ngược hướng.',
            bulletPoints: [
              'Hai vectơ $\\vec{a}$ và $\\vec{b}$ được gọi là bằng nhau, kí hiệu $\\vec{a} = \\vec{b}$, nếu chúng có cùng độ dài và cùng hướng.',
              'Với một điểm $O$ và một vectơ $\\vec{a}$ cho trước, tồn tại duy nhất điểm $A$ sao cho $\\overrightarrow{OA} = \\vec{a}$.',
              'Chú ý quan hệ bắc cầu: nếu hai vectơ $\\vec{a}, \\vec{b}$ cùng phương (hoặc cùng hướng) với vectơ $\\vec{c} \\ne \\vec{0}$ thì $\\vec{a}$ và $\\vec{b}$ cùng phương (hoặc cùng hướng) với nhau.',
            ],
          },
          {
            title: '3. Vectơ-không',
            content: 'Vectơ-không là vectơ có điểm đầu và điểm cuối trùng nhau, kí hiệu là $\\vec{0}$ (ví dụ $\\overrightarrow{AA} = \\overrightarrow{BB} = \\vec{0}$).',
            bulletPoints: [
              'Quy ước: Vectơ-không $\\vec{0}$ có độ dài bằng $0$ và cùng phương, cùng hướng với mọi vectơ.',
              'Mọi vectơ-không đều bằng nhau: $\\overrightarrow{AA} = \\overrightarrow{BB} = \\overrightarrow{MM} = \\vec{0}$.',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c4-b7-dang-1',
            title: 'Dạng 1. Xác định vectơ, phương, hướng và độ dài của vectơ',
            method: [
              'Với $n$ điểm phân biệt, mỗi cặp có thứ tự tạo thành $1$ vectơ khác $\\vec{0}$, do đó có tất cả $n(n - 1)$ vectơ khác $\\vec{0}$.',
              'Hai vectơ cùng phương khi giá của chúng song song hoặc trùng nhau; khi đã cùng phương, đối chiếu chiều mũi tên để phân biệt cùng hướng hay ngược hướng.',
              'Tính độ dài $|\\overrightarrow{AB}| = AB$ dựa vào định lí Pythagore, hệ thức lượng trong tam giác hoặc tính chất đa giác đều.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho lục giác đều $ABCDEF$ có tâm $O$. Xét các vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối là các đỉnh của lục giác đều $ABCDEF$:\na) Có bao nhiêu vectơ cùng phương với $\\overrightarrow{OC}$? Hãy liệt kê chúng.\nb) Có bao nhiêu vectơ bằng vectơ $\\overrightarrow{OC}$?',
                solution: 'a) Trong lục giác đều $ABCDEF$ tâm $O$, đường chéo $FC$ đi qua $O$ và song song với hai cạnh $AB$ và $ED$.\nDo đó các vectơ có điểm đầu và điểm cuối là các đỉnh của lục giác và cùng phương với $\\overrightarrow{OC}$ gồm $6$ vectơ:\n$$\\overrightarrow{AB},\\; \\overrightarrow{BA},\\; \\overrightarrow{ED},\\; \\overrightarrow{DE},\\; \\overrightarrow{FC},\\; \\overrightarrow{CF}.$$\n\nb) Vì $AB = ED = OC$ và hai vectơ $\\overrightarrow{AB}, \\overrightarrow{ED}$ cùng hướng với $\\overrightarrow{OC}$ nên có $2$ vectơ thỏa mãn là $\\overrightarrow{AB}$ và $\\overrightarrow{ED}$ (nếu tính thêm đỉnh $O$ thì có thêm $\\overrightarrow{FO}$).',
                diagramType: 'vector_rules',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho tam giác đều $ABC$ cạnh bằng $6$, có trọng tâm $G$. Gọi $I$ là trung điểm của đoạn thẳng $AG$. Tính độ dài của vectơ $\\overrightarrow{BI}$ (làm tròn đến hàng phần trăm).',
                solution: 'Gọi $M$ là trung điểm của cạnh $BC$. Do $\\triangle ABC$ đều cạnh $6$ nên đường cao $AM = \\frac{6\\sqrt{3}}{2} = 3\\sqrt{3}$ và $BM = 3$.\nVì $G$ là trọng tâm $\\triangle ABC$ nên $AG = \\frac{2}{3}AM = 2\\sqrt{3}$ và $GM = \\frac{1}{3}AM = \\sqrt{3}$.\nDo $I$ là trung điểm $AG$ nên $IG = \\frac{1}{2}AG = \\sqrt{3}$, suy ra:\n$$IM = IG + GM = \\sqrt{3} + \\sqrt{3} = 2\\sqrt{3}.$$\nXét tam giác $BMI$ vuông tại $M$, theo định lí Pythagore:\n$$BI = \\sqrt{BM^2 + IM^2} = \\sqrt{3^2 + (2\\sqrt{3})^2} = \\sqrt{9 + 12} = \\sqrt{21} \\approx 4{,}58.$$\nVậy $|\\overrightarrow{BI}| = \\sqrt{21} \\approx 4{,}58$.',
                diagramType: 'equilateral_vector',
              },
            ],
          },
          {
            id: 'c4-b7-dang-2',
            title: 'Dạng 2. Chứng minh hai vectơ bằng nhau',
            method: [
              'Đưa về kiểm tra đồng thời hai điều kiện: cùng độ dài ($AB = CD$) và cùng hướng.',
              'Phương pháp chủ đạo: chứng minh tứ giác tương ứng là hình bình hành (cặp cạnh đối song song và bằng nhau) hoặc vận dụng tính chất đường trung bình, tính chất đối xứng.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tam giác $ABC$ có $I$ là trung điểm của $BC$ và $G$ là trọng tâm tam giác. Lấy điểm $B\'$ sao cho $\\overrightarrow{B\'B} = \\overrightarrow{AG}$ và gọi $J$ là trung điểm của đoạn $BB\'$. Chứng minh rằng:\na) $\\overrightarrow{AB\'} = \\overrightarrow{GB}$;\nb) $\\overrightarrow{BJ} = \\overrightarrow{IG}$.',
                solution: 'a) Vì $\\overrightarrow{B\'B} = \\overrightarrow{AG}$ (và $A, B, G$ không thẳng hàng) nên tứ giác $AB\'BG$ là hình bình hành.\nTừ tính chất hai cạnh đối của hình bình hành $AB\'BG$, ta suy ra ngay $\\overrightarrow{AB\'} = \\overrightarrow{GB}$.\n\nb) Vì $J$ là trung điểm của $BB\'$ nên $\\overrightarrow{BJ} = \\frac{1}{2}\\overrightarrow{BB\'} = -\\frac{1}{2}\\overrightarrow{B\'B} = -\\frac{1}{2}\\overrightarrow{AG}$.\nMặt khác, theo tính chất trọng tâm $G$ trên trung tuyến $AI$, ta có $IG = \\frac{1}{2}AG$ và $\\overrightarrow{IG}$ ngược hướng với $\\overrightarrow{AG}$, nên $\\overrightarrow{IG} = -\\frac{1}{2}\\overrightarrow{AG}$.\nVậy $\\overrightarrow{BJ} = \\overrightarrow{IG}$ (đpcm).',
                diagramType: 'triangle_vector',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho hình bình hành $ABCD$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB$ và $CD$. Chứng minh rằng $\\overrightarrow{AM} = \\overrightarrow{NC}$ và $\\overrightarrow{AN} = \\overrightarrow{MC}$.',
                solution: 'Vì $ABCD$ là hình bình hành nên $AB \\parallel CD$ và $AB = CD$.\nDo $M, N$ lần lượt là trung điểm của $AB, CD$ nên $AM = NC = \\frac{1}{2}AB$ và $AM \\parallel NC$.\nHơn nữa, hướng từ $A$ đến $M$ cùng hướng với hướng từ $N$ đến $C$, suy ra $\\overrightarrow{AM} = \\overrightarrow{NC}$.\nTứ giác $AMCN$ có $AM \\parallel NC$ và $AM = NC$ nên $AMCN$ là hình bình hành, suy ra cặp vectơ cạnh đối $\\overrightarrow{AN} = \\overrightarrow{MC}$ (đpcm).',
                diagramType: 'parallelogram_vector',
              },
            ],
          },
          {
            id: 'c4-b7-dang-3',
            title: 'Dạng 3. Bài toán thực tế về phương, hướng và độ dài vectơ',
            method: [
              'Mô hình hóa đại lượng có hướng (độ dịch chuyển, vận tốc, trọng lực, lực căng dây) bằng một vectơ có điểm đặt, phương, hướng và độ lớn xác định.',
              'Với hướng địa lí ($N, S, E, W$), chú ý đổi chiều chuyển động sẽ làm vectơ ngược hướng lại.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Một vật có khối lượng $m = 10\\text{ kg}$ được treo đứng yên bởi một sợi dây mảnh không giãn gắn cố định vào trần nhà (lấy $g = 9{,}8\\text{ m/s}^2$). So sánh phương, hướng và độ dài của vectơ trọng lực $\\vec{P}$ và vectơ lực căng dây $\\vec{T}$ tác dụng lên vật.',
                solution: 'Cả hai lực $\\vec{P}$ và $\\vec{T}$ đều có giá trùng với sợi dây thẳng đứng nên chúng **cùng phương**.\n- Vectơ trọng lực $\\vec{P}$ hướng thẳng đứng **xuống dưới**.\n- Vectơ lực căng dây $\\vec{T}$ hướng thẳng đứng **lên trên**.\nDo đó $\\vec{P}$ và $\\vec{T}$ **ngược hướng** nhau.\nVì vật đứng yên cân bằng nên hai lực có cường độ bằng nhau:\n$$|\\vec{P}| = |\\vec{T}| = m\\cdot g = 10 \\times 9{,}8 = 98\\text{ (N)}.$$',
                diagramType: 'vector_rules',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Hai xe máy xuất phát cùng lúc từ ngã tư $O$: xe thứ nhất đi thẳng về hướng Đông với vận tốc $40\\text{ km/h}$, xe thứ hai đi thẳng về hướng Bắc với vận tốc $30\\text{ km/h}$. Sau $2$ giờ, hai xe lần lượt đến các vị trí $A$ và $B$. Tính độ dài của vectơ $\\overrightarrow{AB}$.',
                solution: 'Sau $2$ giờ:\n- Quãng đường xe thứ nhất đi được là $OA = 40 \\times 2 = 80\\text{ (km)}$.\n- Quãng đường xe thứ hai đi được là $OB = 30 \\times 2 = 60\\text{ (km)}$.\nVì hướng Đông và hướng Bắc vuông góc nhau ($OA \\perp OB$) nên $\\triangle OAB$ vuông tại $O$.\nTheo định lí Pythagore:\n$$|\\overrightarrow{AB}| = AB = \\sqrt{OA^2 + OB^2} = \\sqrt{80^2 + 60^2} = 100\\text{ (km)}.$$',
                diagramType: 'vector_rules',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 4.1 SGK',
            question: 'Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ đều khác vectơ $\\vec{0}$. Các khẳng định sau đúng hay sai?\na) Nếu hai vectơ $\\vec{a}, \\vec{b}$ cùng hướng với vectơ $\\vec{0}$ thì chúng cùng hướng.\nb) Nếu $\\vec{b}$ không cùng hướng với $\\vec{a}$ thì $\\vec{b}$ ngược hướng với $\\vec{a}$.\nc) Nếu $\\vec{a}$ và $\\vec{b}$ đều cùng phương với $\\vec{c}$ thì $\\vec{a}$ và $\\vec{b}$ cùng phương.\nd) Nếu $\\vec{a}$ và $\\vec{b}$ đều cùng hướng với $\\vec{c}$ thì $\\vec{a}$ và $\\vec{b}$ cùng hướng.',
            hint: 'Dùng định nghĩa hai vectơ cùng phương, cùng hướng, ngược hướng và lưu ý vectơ-không cùng hướng với mọi vectơ (nên không suy ra tính bắc cầu qua $\\vec{0}$).',
            solution: 'a) **SAI**. Vì theo quy ước, mọi vectơ đều cùng hướng với $\\vec{0}$. Do đó $\\vec{a}$ và $\\vec{b}$ bất kì (kể cả không cùng phương) vẫn cùng hướng với $\\vec{0}$, nên không thể suy ra $\\vec{a}, \\vec{b}$ cùng hướng.\n\nb) **SAI**. Nếu $\\vec{b}$ không cùng hướng với $\\vec{a}$ thì có thể xảy ra hai trường hợp: $\\vec{b}$ ngược hướng với $\\vec{a}$ (khi chúng cùng phương) hoặc $\\vec{a}, \\vec{b}$ không cùng phương.\n\nc) **ĐÚNG**. Vì $\\vec{c} \\ne \\vec{0}$, giá của $\\vec{a}$ và giá của $\\vec{b}$ đều song song hoặc trùng với giá của $\\vec{c}$, suy ra giá của $\\vec{a}$ và $\\vec{b}$ song song hoặc trùng nhau, tức là $\\vec{a}$ và $\\vec{b}$ cùng phương.\n\nd) **ĐÚNG**. Vì $\\vec{c} \\ne \\vec{0}$, hai vectơ $\\vec{a}$ và $\\vec{b}$ đều cùng hướng với vectơ khác $\\vec{0}$ là $\\vec{c}$ nên chúng cùng hướng với nhau.',
            difficulty: 'NB',
            diagramType: 'vector_rules',
          },
          {
            number: 'Bài 4.2 SGK',
            question: 'Trong mặt phẳng tọa độ (theo mô hình lưới ô vuông SGK Hình 4.12), cho bốn vectơ: $\\vec{a} = (3; 0)$ hướng sang phải, $\\vec{b} = (-2; 0)$ hướng sang trái, $\\vec{c} = (1; 0)$ hướng sang phải và $\\vec{u} = (0; 2)$ hướng lên trên.\na) Chỉ ra các vectơ cùng phương với nhau.\nb) Chỉ ra các cặp vectơ cùng hướng, ngược hướng.',
            hint: 'Quan sát phương của các giá vectơ: các vectơ nằm ngang (song song $Ox$) cùng phương với nhau; kiểm tra chiều mũi tên để phân loại cùng hướng hay ngược hướng.',
            solution: 'a) Các vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ đều có giá nằm ngang (song song hoặc trùng với trục $Ox$) nên $\\vec{a}, \\vec{b}, \\vec{c}$ là các vectơ cùng phương với nhau. Vectơ $\\vec{u}$ có giá thẳng đứng nên không cùng phương với ba vectơ kia.\n\nb) Trong ba vectơ cùng phương $\\vec{a}, \\vec{b}, \\vec{c}$:\n- Cặp vectơ **cùng hướng**: $\\vec{a}$ và $\\vec{c}$ (cùng hướng từ trái sang phải).\n- Các cặp vectơ **ngược hướng**: $\\vec{a}$ và $\\vec{b}$; $\\vec{b}$ và $\\vec{c}$.',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.3 SGK',
            question: 'Chứng minh rằng tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\overrightarrow{BC} = \\overrightarrow{AD}$.',
            hint: 'Chứng minh hai chiều: dùng tính chất cặp cạnh đối song song và bằng nhau của hình bình hành kết hợp định nghĩa hai vectơ bằng nhau.',
            solution: '1. **Chiều thuận ($\\Rightarrow$):** Giả sử $ABCD$ là hình bình hành.\nKhi đó hai cạnh đối $BC$ và $AD$ song song ($BC \\parallel AD$) và có độ dài bằng nhau ($BC = AD$).\nHơn nữa, theo thứ tự các đỉnh của hình bình hành $ABCD$, hướng từ $B$ đến $C$ cùng hướng với hướng từ $A$ đến $D$.\nDo $\\overrightarrow{BC}$ và $\\overrightarrow{AD}$ cùng độ dài và cùng hướng nên $\\overrightarrow{BC} = \\overrightarrow{AD}$.\n\n2. **Chiều đảo ($\\Leftarrow$):** Giả sử tứ giác $ABCD$ có $\\overrightarrow{BC} = \\overrightarrow{AD}$.\nTheo định nghĩa hai vectơ bằng nhau:\n- $|\\overrightarrow{BC}| = |\\overrightarrow{AD}| \\Rightarrow BC = AD$.\n- $\\overrightarrow{BC}$ cùng hướng với $\\overrightarrow{AD}$, đồng thời vì $ABCD$ là tứ giác nên bốn điểm $A, B, C, D$ không cùng nằm trên một đường thẳng $\\Rightarrow BC \\parallel AD$.\nTứ giác $ABCD$ có một cặp cạnh đối song song và bằng nhau ($BC \\parallel AD$ và $BC = AD$) nên $ABCD$ là hình bình hành (đpcm).',
            difficulty: 'NB',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài 4.4 SGK',
            question: 'Cho hình vuông $ABCD$ có tâm $O$. Gọi $S$ là tập hợp tất cả các vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối thuộc tập $\\{A; B; C; D; O\\}$.\na) Tập $S$ có bao nhiêu vectơ?\nb) Hãy chia tập $S$ thành các nhóm sao cho hai vectơ thuộc cùng một nhóm khi và chỉ khi chúng bằng nhau.',
            hint: 'Với $5$ điểm phân biệt, mỗi cách chọn cặp có thứ tự tạo ra $1$ vectơ khác $\\vec{0}$. Sau đó gom các vectơ cùng độ dài và cùng hướng theo cạnh, nửa đường chéo và đường chéo.',
            solution: 'a) Có $5$ điểm là $A, B, C, D, O$. Với mỗi điểm đầu (có $5$ cách chọn), ta chọn $1$ trong $4$ điểm còn lại làm điểm cuối. Do đó số vectơ khác $\\vec{0}$ trong tập $S$ là:\n$$5 \\times 4 = 20 \\text{ (vectơ)}.$$\n\nb) Chia $20$ vectơ của $S$ thành **$12$ nhóm** các vectơ bằng nhau:\n- **4 nhóm cạnh hình vuông** (mỗi nhóm $2$ vectơ):\n  $\\{\\overrightarrow{AB}; \\overrightarrow{DC}\\}$, $\\{\\overrightarrow{BA}; \\overrightarrow{CD}\\}$, $\\{\\overrightarrow{AD}; \\overrightarrow{BC}\\}$, $\\{\\overrightarrow{DA}; \\overrightarrow{CB}\\}$.\n- **4 nhóm nửa đường chéo** (mỗi nhóm $2$ vectơ):\n  $\\{\\overrightarrow{AO}; \\overrightarrow{OC}\\}$, $\\{\\overrightarrow{OA}; \\overrightarrow{CO}\\}$, $\\{\\overrightarrow{OB}; \\overrightarrow{DO}\\}$, $\\{\\overrightarrow{BO}; \\overrightarrow{OD}\\}$.\n- **4 nhóm đường chéo** (mỗi nhóm $1$ vectơ):\n  $\\{\\overrightarrow{AC}\\}$, $\\{\\overrightarrow{CA}\\}$, $\\{\\overrightarrow{BD}\\}$, $\\{\\overrightarrow{DB}\\}$.',
            difficulty: 'TH',
            diagramType: 'square_vector',
          },
          {
            number: 'Bài 4.5 SGK',
            question: 'Trên mặt phẳng tọa độ $Oxy$, hãy vẽ các vectơ $\\overrightarrow{OA}, \\overrightarrow{MN}$ với $A(1; 2)$, $M(0; -1)$ và $N(3; 5)$.\na) Chỉ ra mối quan hệ giữa hai vectơ trên.\nb) Một vật thể khởi hành từ $M$ và chuyển động thẳng đều với vận tốc (tính theo giờ) được biểu diễn bởi vectơ $\\vec{v} = \\overrightarrow{OA}$. Hỏi vật thể đó có đi qua $N$ không? Nếu có thì sau bao lâu kể từ khi khởi hành?',
            hint: 'Dùng tam giác đồng dạng trên lưới tọa độ để so sánh phương, hướng và độ dài của $\\overrightarrow{OA}$ và $\\overrightarrow{MN}$.',
            solution: 'a) Xét tọa độ các điểm trên mặt phẳng $Oxy$: $O(0;0), A(1;2), M(0;-1), N(3;5)$.\n- Độ dời từ $O$ đến $A$: sang phải $1$ đơn vị, lên trên $2$ đơn vị $\\Rightarrow OA = \\sqrt{1^2 + 2^2} = \\sqrt{5}$.\n- Độ dời từ $M$ đến $N$: sang phải $3 - 0 = 3$ đơn vị, lên trên $5 - (-1) = 6$ đơn vị $\\Rightarrow MN = \\sqrt{3^2 + 6^2} = \\sqrt{45} = 3\\sqrt{5}$.\nVì $\\frac{3}{1} = \\frac{6}{2} = 3 > 0$, nên hai vectơ $\\overrightarrow{OA}$ và $\\overrightarrow{MN}$ **cùng phương, cùng hướng** và có độ dài thỏa mãn $|\\overrightarrow{MN}| = 3|\\overrightarrow{OA}|$.\n\nb) Vì vật thể khởi hành từ $M$ chuyển động thẳng đều với vận tốc $\\vec{v} = \\overrightarrow{OA}$ cùng hướng với $\\overrightarrow{MN}$ nên vật thể **có đi qua điểm $N$**.\nThời gian để vật đi từ $M$ đến $N$ là:\n$$t = \\frac{MN}{|\\vec{v}|} = \\frac{3\\sqrt{5}}{\\sqrt{5}} = 3 \\text{ (giờ)}.$$',
            difficulty: 'VD',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài tập mở rộng 4.1',
            question: 'Cho hình vuông $ABCD$ cạnh $a$. Gọi $M$ là trung điểm của cạnh $AB$ và $N$ là điểm đối xứng với $C$ qua $D$. Tính độ dài của các vectơ $\\overrightarrow{MD}$ và $\\overrightarrow{MN}$.',
            hint: 'Áp dụng định lí Pythagore trong tam giác vuông $MAD$ và dựng hình chữ nhật / tam giác vuông có cạnh huyền $MN$.',
            solution: '1. **Tính $|\\overrightarrow{MD}|$:**\nVì $M$ là trung điểm của $AB$ nên $AM = \\frac{a}{2}$.\nXét tam giác vuông $MAD$ vuông tại $A$:\n$$MD = \\sqrt{AD^2 + AM^2} = \\sqrt{a^2 + \\left(\\frac{a}{2}\\right)^2} = \\sqrt{\\frac{5a^2}{4}} = \\frac{a\\sqrt{5}}{2}.$$\nVậy $|\\overrightarrow{MD}| = \\frac{a\\sqrt{5}}{2}$.\n\n2. **Tính $|\\overrightarrow{MN}|$:**\nGọi $H$ là hình chiếu vuông góc của $M$ lên đường thẳng $CD$. Khi đó $AMHD$ là hình chữ nhật nên $MH = AD = a$ và $DH = AM = \\frac{a}{2}$.\nVì $N$ đối xứng với $C$ qua $D$ nên $DN = DC = a$ và $D$ nằm giữa $N$ và $H$, suy ra:\n$$NH = ND + DH = a + \\frac{a}{2} = \\frac{3a}{2}.$$\nÁp dụng định lí Pythagore trong tam giác vuông $MHN$ (vuông tại $H$):\n$$MN = \\sqrt{MH^2 + NH^2} = \\sqrt{a^2 + \\left(\\frac{3a}{2}\\right)^2} = \\sqrt{\\frac{13a^2}{4}} = \\frac{a\\sqrt{13}}{2}.$$\nVậy $|\\overrightarrow{MN}| = \\frac{a\\sqrt{13}}{2}$.',
            difficulty: 'TH',
            diagramType: 'square_vector',
          },
          {
            number: 'Bài tập mở rộng 4.2',
            question: 'Cho tứ giác $ABCD$. Gọi $M, N, P, Q$ lần lượt là trung điểm của các cạnh $AB, BC, CD, DA$. Chứng minh rằng $\\overrightarrow{MN} = \\overrightarrow{QP}$ và $\\overrightarrow{MQ} = \\overrightarrow{NP}$.',
            hint: 'Sử dụng tính chất đường trung bình trong các tam giác $ABC$, $ADC$ để chứng minh $MNPQ$ là hình bình hành.',
            solution: '1. Xét $\\triangle ABC$, có $M, N$ lần lượt là trung điểm của $AB, BC$ nên $MN$ là đường trung bình của $\\triangle ABC$:\n$$MN \\parallel AC \\quad \\text{và} \\quad MN = \\frac{1}{2}AC.$$\n2. Xét $\\triangle ADC$, có $Q, P$ lần lượt là trung điểm của $AD, DC$ nên $QP$ là đường trung bình của $\\triangle ADC$:\n$$QP \\parallel AC \\quad \\text{và} \\quad QP = \\frac{1}{2}AC.$$\n3. Từ (1) và (2) suy ra $MN \\parallel QP$ và $MN = QP$, nên tứ giác $MNPQ$ là hình bình hành.\nTheo tính chất vectơ của hình bình hành $MNPQ$, ta có:\n$$\\overrightarrow{MN} = \\overrightarrow{QP} \\quad \\text{và} \\quad \\overrightarrow{MQ} = \\overrightarrow{NP} \\quad \\text{(đpcm)}.$$',
            difficulty: 'TH',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài tập thực tế 4.3',
            question: 'Một con tàu rời cảng $A$, chuyển động thẳng đều theo hướng $N20^\\circ E$ (lệch về phía Đông $20^\\circ$ so với hướng Bắc) với vận tốc $20\\text{ km/h}$. Sau $2$ giờ tàu đến vị trí $B$.\na) Tính độ dài của vectơ dịch chuyển $\\overrightarrow{AB}$.\nb) Xác định phương và hướng của cảng $A$ so với vị trí $B$.',
            hint: 'Quãng đường đi được bằng vận tốc nhân thời gian. Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BA}$ ngược hướng nhau.',
            solution: 'a) Quãng đường tàu đi được sau $2$ giờ là:\n$$AB = v \\cdot t = 20 \\times 2 = 40\\text{ (km)}.$$\nVậy độ dài của vectơ dịch chuyển là $|\\overrightarrow{AB}| = 40\\text{ km}$.\n\nb) Vectơ chỉ vị trí cảng $A$ so với $B$ là $\\overrightarrow{BA}$, ngược hướng hoàn toàn với $\\overrightarrow{AB}$.\nVì $\\overrightarrow{AB}$ có hướng $N20^\\circ E$ (Bắc lệch Đông $20^\\circ$) nên hướng ngược lại $\\overrightarrow{BA}$ là hướng **$S20^\\circ W$** (Nam lệch Tây $20^\\circ$).',
            difficulty: 'TH',
            diagramType: 'vector_rules',
          },
        ],
      },
      {
        id: 'bai-8',
        number: 8,
        title: 'Tổng và hiệu của hai vectơ',
        summary: 'Định nghĩa tổng hai vectơ, quy tắc ba điểm, quy tắc hình bình hành, tính chất phép cộng, vectơ đối và quy tắc hiệu hai vectơ.',
        diagramType: 'vector_rules',
        proTips: [
          'Quy tắc ba điểm phép cộng: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ ("nối đuôi" — điểm cuối vectơ này là điểm đầu vectơ kia).',
          'Quy tắc hiệu hai vectơ chung gốc: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$ (đọc ngược: điểm cuối trừ điểm đầu).',
          'Khi gặp bài toán tính độ dài tổng/hiệu $|\\vec{a} \\pm \\vec{b}|$, hãy rút gọn bên trong dấu trị tuyệt đối thành MỘT vectơ duy nhất trước khi tính độ dài!',
          'Tổng hợp lực theo quy tắc hình bình hành: $|\\overrightarrow{F_1} + \\overrightarrow{F_2}| = \\sqrt{F_1^2 + F_2^2 + 2F_1 F_2 \\cos(\\overrightarrow{F_1}, \\overrightarrow{F_2})}$.',
        ],
        commonMistakes: [
          'Nhầm dấu khi áp dụng quy tắc trừ: viết nhầm $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{BC}$ (SAI! Phải là $\\overrightarrow{CB}$).',
          'Tách độ dài của tổng thành tổng các độ dài: viết $|\\vec{a} + \\vec{b}| = |\\vec{a}| + |\\vec{b}|$ là SAI trong trường hợp tổng quát (chỉ đúng khi $\\vec{a}, \\vec{b}$ cùng hướng).',
          'Nhầm góc kề trong hình bình hành với góc giữa hai vectơ lực khi dùng định lí côsin.',
        ],
        keyFormulas: [
          {
            name: 'Quy tắc ba điểm (phép cộng)',
            formula: '\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}',
            note: 'Chèn điểm $B$ bất kì: $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}$.',
          },
          {
            name: 'Quy tắc hình bình hành',
            formula: '\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}',
            note: 'Với $ABCD$ là hình bình hành ($AC$ là đường chéo xuất phát từ đỉnh chung $A$).',
          },
          {
            name: 'Vectơ đối & Quy tắc hiệu',
            formula: '\\vec{a} + (-\\vec{a}) = \\vec{0}; \\quad \\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}',
            note: 'Phép trừ hai vectơ chung gốc O: lấy ngọn trước nối từ ngọn sau.',
          },
        ],
        theorySections: [
          {
            title: '1. Tổng của hai vectơ, quy tắc ba điểm & quy tắc hình bình hành',
            content: 'Cho hai vectơ $\\vec{a}, \\vec{b}$. Lấy một điểm $A$ tùy ý, vẽ $\\overrightarrow{AB} = \\vec{a}$ và $\\overrightarrow{BC} = \\vec{b}$. Khi đó vectơ $\\overrightarrow{AC}$ được gọi là tổng của hai vectơ $\\vec{a}$ và $\\vec{b}$, kí hiệu $\\vec{a} + \\vec{b}$.',
            bulletPoints: [
              '**Quy tắc ba điểm:** Với ba điểm bất kì $A, B, C$, ta luôn có $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.',
              '**Quy tắc hình bình hành:** Nếu $ABCD$ là hình bình hành thì $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.',
              '**Tính chất phép cộng:** Giao hoán ($\\vec{a}+\\vec{b}=\\vec{b}+\\vec{a}$); Kết hợp ($(\\vec{a}+\\vec{b})+\\vec{c}=\\vec{a}+(\\vec{b}+\\vec{c})$); Cộng với vectơ-không ($\\vec{a}+\\vec{0}=\\vec{0}+\\vec{a}=\\vec{a}$).',
            ],
            sampleExample: {
              problem: 'Cho hình vuông $ABCD$ cạnh $a$. Tính độ dài vectơ $\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{AD}$.',
              solution: 'Theo quy tắc hình bình hành áp dụng cho hình vuông $ABCD$: $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$. Suy ra $|\\vec{u}| = |\\overrightarrow{AC}| = AC = a\\sqrt{2}$.',
            },
          },
          {
            title: '2. Vectơ đối và hiệu của hai vectơ',
            content: 'Vectơ có cùng độ dài và ngược hướng với vectơ $\\vec{a}$ được gọi là vectơ đối của $\\vec{a}$, kí hiệu $-\\vec{a}$. Hai vectơ $\\vec{a}, \\vec{b}$ là hai vectơ đối nhau khi và chỉ khi $\\vec{a} + \\vec{b} = \\vec{0}$.',
            bulletPoints: [
              'Vectơ đối của $\\vec{0}$ là $\\vec{0}$; vectơ đối của $\\overrightarrow{AB}$ là $\\overrightarrow{BA}$ (tức $-\\overrightarrow{AB} = \\overrightarrow{BA}$).',
              '**Hiệu của hai vectơ:** $\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})$.',
              '**Quy tắc hiệu:** Với ba điểm $O, A, B$ tùy ý, ta luôn có $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$ (hay $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$).',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c4-b8-dang-1',
            title: 'Dạng 1. Tính độ dài của tổng, hiệu các vectơ',
            method: [
              'Rút gọn biểu thức vectơ bên trong dấu giá trị tuyệt đối về một vectơ duy nhất $\\overrightarrow{PQ}$ bằng quy tắc ba điểm, quy tắc hiệu và quy tắc hình bình hành.',
              'Tuyệt đối không viết $|\\vec{a} \\pm \\vec{b}| = |\\vec{a}| \\pm |\\vec{b}|$. Sau khi thu gọn thành $PQ$, tính độ dài đoạn $PQ$ bằng hình học phẳng.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho hình vuông $ABCD$ cạnh $a$, tâm $O$ và điểm $M$ tùy ý. Tính độ dài các vectơ:\na) $\\vec{u} = \\overrightarrow{OA} - \\overrightarrow{CB}$;\nb) $\\vec{v} = \\overrightarrow{CD} - \\overrightarrow{DA}$;\nc) $\\vec{w} = \\overrightarrow{MA} + \\overrightarrow{MB} - \\overrightarrow{MC} - \\overrightarrow{MD}$.',
                solution: 'a) Vì $ABCD$ là hình vuông nên $\\overrightarrow{BC} = \\overrightarrow{AD}$. Do đó:\n$$\\vec{u} = \\overrightarrow{OA} - \\overrightarrow{CB} = \\overrightarrow{OA} + \\overrightarrow{BC} = \\overrightarrow{OA} + \\overrightarrow{AD} = \\overrightarrow{OD}.$$\nSuy ra $|\\vec{u}| = OD = \\frac{BD}{2} = \\frac{a\\sqrt{2}}{2}$.\n\nb) Thay $\\overrightarrow{CD} = \\overrightarrow{BA}$, ta có:\n$$\\vec{v} = \\overrightarrow{CD} - \\overrightarrow{DA} = \\overrightarrow{BA} + \\overrightarrow{AD} = \\overrightarrow{BD}.$$\nSuy ra $|\\vec{v}| = BD = a\\sqrt{2}$.\n\nc) Ghép cặp quy tắc hiệu rồi chèn lần lượt $B$ và $A$:\n$$\\vec{w} = (\\overrightarrow{MA} - \\overrightarrow{MC}) + (\\overrightarrow{MB} - \\overrightarrow{MD}) = \\overrightarrow{CA} + \\overrightarrow{DB} = (\\overrightarrow{CB} + \\overrightarrow{BA}) + (\\overrightarrow{DA} + \\overrightarrow{AB}) = \\overrightarrow{CB} + \\overrightarrow{DA} + (\\overrightarrow{BA} + \\overrightarrow{AB}).$$\nVì $\\overrightarrow{BA} + \\overrightarrow{AB} = \\vec{0}$ và $\\overrightarrow{DA} = \\overrightarrow{CB}$ nên $\\vec{w} = 2\\overrightarrow{CB}$.\nVậy $|\\vec{w}| = |2\\overrightarrow{CB}| = 2a$.',
                diagramType: 'square_vector',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho hình thoi $ABCD$ cạnh $2a$ có $\\widehat{BAD} = 60^\\circ$. Tính độ dài của các vectơ $\\overrightarrow{AB} + \\overrightarrow{AD}$ và $\\overrightarrow{BA} - \\overrightarrow{BC}$.',
                solution: '• Theo quy tắc hình bình hành: $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.\nGọi $O$ là tâm hình thoi $ABCD$. Trong tam giác $AOB$ vuông tại $O$, có $AB = 2a$ và $\\widehat{BAO} = 30^\\circ$:\n$$AO = AB \\cdot \\cos 30^\\circ = 2a \\cdot \\frac{\\sqrt{3}}{2} = a\\sqrt{3} \\Rightarrow AC = 2AO = 2a\\sqrt{3}.$$\nVậy $|\\overrightarrow{AB} + \\overrightarrow{AD}| = 2a\\sqrt{3}$.\n\n• Theo quy tắc hiệu: $\\overrightarrow{BA} - \\overrightarrow{BC} = \\overrightarrow{CA}$.\nDo đó $|\\overrightarrow{BA} - \\overrightarrow{BC}| = CA = 2a\\sqrt{3}$.',
                diagramType: 'parallelogram_vector',
              },
            ],
          },
          {
            id: 'c4-b8-dang-2',
            title: 'Dạng 2. Chứng minh đẳng thức vectơ',
            method: [
              'Sử dụng các phép biến đổi tương đương hoặc biến đổi vế phức tạp về vế đơn giản (hoặc xét hiệu $VT - VP = \\vec{0}$).',
              'Nhóm các cặp vectơ có chung điểm nối đuôi (quy tắc ba điểm) hoặc chung gốc (quy tắc hiệu), kết hợp tính chất trung điểm của đoạn thẳng.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho năm điểm $A, B, C, D, E$ bất kì. Chứng minh rằng:\n$$\\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{EA} = \\overrightarrow{CB} + \\overrightarrow{ED}.$$',
                solution: 'Xét hiệu hai vế:\n$$VT - VP = (\\overrightarrow{AB} - \\overrightarrow{CB}) + (\\overrightarrow{CD} - \\overrightarrow{ED}) + \\overrightarrow{EA}$$\n$$= (\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{CD} + \\overrightarrow{DE}) + \\overrightarrow{EA}$$\n$$= \\overrightarrow{AC} + \\overrightarrow{CE} + \\overrightarrow{EA} = \\overrightarrow{AE} + \\overrightarrow{EA} = \\vec{0}.$$\nVậy $\\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{EA} = \\overrightarrow{CB} + \\overrightarrow{ED}$ (đpcm).',
                diagramType: 'vector_rules',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho tam giác $ABC$ có $M, N, P$ lần lượt là trung điểm của các cạnh $BC, CA, AB$. Chứng minh rằng:\na) $\\overrightarrow{BM} + \\overrightarrow{CN} + \\overrightarrow{AP} = \\vec{0}$;\nb) $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OM} + \\overrightarrow{ON} + \\overrightarrow{OP}$ với mọi điểm $O$.',
                solution: 'a) Vì $M, N, P$ lần lượt là trung điểm của các cạnh $BC, CA, AB$ của $\\triangle ABC$ nên:\n$$\\overrightarrow{BM} = \\frac{1}{2}\\overrightarrow{BC},\\quad \\overrightarrow{CN} = \\frac{1}{2}\\overrightarrow{CA},\\quad \\overrightarrow{AP} = \\frac{1}{2}\\overrightarrow{AB}.$$\nCộng vế theo vế ba đẳng thức trên:\n$$\\overrightarrow{BM} + \\overrightarrow{CN} + \\overrightarrow{AP} = \\frac{1}{2}(\\overrightarrow{BC} + \\overrightarrow{CA} + \\overrightarrow{AB}) = \\frac{1}{2}\\vec{0} = \\vec{0}.$$\n\nb) Chuyển vế cần chứng minh về xét hiệu:\n$$VT - VP = (\\overrightarrow{OA} - \\overrightarrow{OM}) + (\\overrightarrow{OB} - \\overrightarrow{ON}) + (\\overrightarrow{OC} - \\overrightarrow{OP}) = \\overrightarrow{MA} + \\overrightarrow{NB} + \\overrightarrow{PC}.$$\nChèn các đỉnh $B, C, A$ vào từng vectơ:\n$$\\overrightarrow{MA} + \\overrightarrow{NB} + \\overrightarrow{PC} = (\\overrightarrow{MB} + \\overrightarrow{BA}) + (\\overrightarrow{NC} + \\overrightarrow{CB}) + (\\overrightarrow{PA} + \\overrightarrow{AC})$$\n$$= -(\\overrightarrow{BM} + \\overrightarrow{CN} + \\overrightarrow{AP}) + (\\overrightarrow{BA} + \\overrightarrow{AC} + \\overrightarrow{CB}) = -\\vec{0} + \\vec{0} = \\vec{0}.$$\nVậy $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OM} + \\overrightarrow{ON} + \\overrightarrow{OP}$ (đpcm).',
                diagramType: 'triangle_vector',
              },
            ],
          },
          {
            id: 'c4-b8-dang-3',
            title: 'Dạng 3. Toán thực tế tổng hợp lực và tổng hợp vận tốc',
            method: [
              'Hợp lực $\\vec{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$ tuân theo quy tắc hình bình hành; nếu vật cân bằng thì tổng các vectơ lực bằng $\\vec{0}$.',
              'Vận tốc thực của vật chuyển động trong môi trường (gió, dòng nước): $\\vec{v} = \\overrightarrow{v_{\\text{riêng}}} + \\overrightarrow{v_{\\text{môi trường}}}$.',
              'Dùng định lí Pythagore (nếu hai vectơ vuông góc) hoặc định lí côsin cho tam giác lực/vận tốc để tính độ lớn.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Hai lực $\\overrightarrow{F_1}, \\overrightarrow{F_2}$ có cường độ lần lượt là $30\\text{ N}$ và $40\\text{ N}$ cùng tác dụng vào một chất điểm $A$ theo hai phương vuông góc nhau. Tính cường độ của hợp lực $\\vec{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$.',
                solution: 'Dựng hình chữ nhật $ABDC$ có $\\overrightarrow{AB} = \\overrightarrow{F_1}$, $\\overrightarrow{AC} = \\overrightarrow{F_2}$ với $AB = 30\\text{ N}$, $AC = 40\\text{ N}$.\nTheo quy tắc hình bình hành, hợp lực là $\\vec{F} = \\overrightarrow{AD}$.\nTrong tam giác $ABD$ vuông tại $B$ ($BD = AC = 40$):\n$$AD = \\sqrt{AB^2 + BD^2} = \\sqrt{30^2 + 40^2} = 50\\text{ (N)}.$$\nVậy cường độ hợp lực bằng $50\\text{ N}$.',
                diagramType: 'parallelogram_vector',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Một máy bay đang bay theo hướng Bắc với vận tốc riêng $200\\text{ km/h}$ thì gặp gió thổi từ hướng Tây sang hướng Đông với vận tốc $60\\text{ km/h}$. Tính tốc độ thực tế của máy bay so với mặt đất (làm tròn đến hàng phần mười).',
                solution: 'Gọi $\\overrightarrow{v_1}$ là vận tốc riêng của máy bay ($|\\overrightarrow{v_1}| = 200\\text{ km/h}$, hướng Bắc) và $\\overrightarrow{v_2}$ là vận tốc gió ($|\\overrightarrow{v_2}| = 60\\text{ km/h}$, hướng Đông).\nVì hướng Bắc và hướng Đông vuông góc nhau nên $\\overrightarrow{v_1} \\perp \\overrightarrow{v_2}$.\nVận tốc thực tế của máy bay là $\\vec{v} = \\overrightarrow{v_1} + \\overrightarrow{v_2}$ có độ lớn:\n$$|\\vec{v}| = \\sqrt{200^2 + 60^2} = \\sqrt{43600} = 20\\sqrt{109} \\approx 208{,}8\\text{ (km/h)}.$$',
                diagramType: 'parallelogram_vector',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 4.6 SGK',
            question: 'Cho bốn điểm $A, B, C, D$. Chứng minh rằng:\na) $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} + \\overrightarrow{DA} = \\vec{0}$;\nb) $\\overrightarrow{AC} - \\overrightarrow{AD} = \\overrightarrow{BC} - \\overrightarrow{BD}$.',
            hint: 'Câu a ghép cặp theo quy tắc ba điểm phép cộng; câu b áp dụng quy tắc hiệu cho cả hai vế.',
            solution: 'a) Áp dụng tính chất kết hợp và quy tắc ba điểm liên tiếp:\n$$VT = (\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{CD} + \\overrightarrow{DA}) = \\overrightarrow{AC} + \\overrightarrow{CA} = \\overrightarrow{AA} = \\vec{0} = VP \\quad \\text{(đpcm)}.$$\n\nb) Áp dụng quy tắc hiệu cho hai vế:\n- Vế trái: $\\overrightarrow{AC} - \\overrightarrow{AD} = \\overrightarrow{DC}$.\n- Vế phải: $\\overrightarrow{BC} - \\overrightarrow{BD} = \\overrightarrow{DC}$.\nVậy $\\overrightarrow{AC} - \\overrightarrow{AD} = \\overrightarrow{BC} - \\overrightarrow{BD}$ (đpcm).',
            difficulty: 'NB',
            diagramType: 'vector_rules',
          },
          {
            number: 'Bài 4.7 SGK',
            question: 'Cho hình bình hành $ABCD$. Tìm điểm $M$ thỏa mãn $\\overrightarrow{BM} = \\overrightarrow{AB} + \\overrightarrow{AD}$. Khi đó, nêu mối quan hệ giữa hai vectơ $\\overrightarrow{CD}$ và $\\overrightarrow{CM}$.',
            hint: 'Dùng quy tắc hình bình hành thay $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$, suy ra $\\overrightarrow{BM} = \\overrightarrow{AC}$ nên $ABMC$ là hình bình hành.',
            solution: '1. Vì $ABCD$ là hình bình hành nên theo quy tắc hình bình hành ta có:\n$$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}.$$\nDo đó điều kiện bài toán trở thành:\n$$\\overrightarrow{BM} = \\overrightarrow{AC}.$$\nSuy ra $M$ là đỉnh thứ tư của hình bình hành $ABMC$ (hay $M$ là điểm đối xứng với $D$ qua $C$, vì $\\overrightarrow{CM} = \\overrightarrow{BA} = \\overrightarrow{DC}$).\n\n2. Xét mối quan hệ giữa $\\overrightarrow{CD}$ và $\\overrightarrow{CM}$:\nVì $ABCD$ là hình bình hành nên $\\overrightarrow{CD} = \\overrightarrow{BA}$.\nVì $ABMC$ là hình bình hành nên $\\overrightarrow{CM} = \\overrightarrow{AB}$.\nDo đó $\\overrightarrow{CD} + \\overrightarrow{CM} = \\overrightarrow{BA} + \\overrightarrow{AB} = \\vec{0}$, tức là $\\overrightarrow{CD}$ và $\\overrightarrow{CM}$ là **hai vectơ đối nhau** ($\\overrightarrow{CD} = -\\overrightarrow{CM}$).',
            difficulty: 'TH',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài 4.8 SGK',
            question: 'Cho tam giác đều $ABC$ có cạnh bằng $a$. Tính độ dài của các vectơ $\\overrightarrow{AB} - \\overrightarrow{AC}$ và $\\overrightarrow{AB} + \\overrightarrow{AC}$.',
            hint: 'Dùng quy tắc hiệu $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$ và quy tắc hình bình hành dựng hình thoi $ABDC$ để tính $|\\overrightarrow{AB} + \\overrightarrow{AC}|$.',
            solution: '1. **Tính $|\\overrightarrow{AB} - \\overrightarrow{AC}|$:**\nTheo quy tắc hiệu: $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$.\nDo đó $|\\overrightarrow{AB} - \\overrightarrow{AC}| = |\\overrightarrow{CB}| = CB = a$.\n\n2. **Tính $|\\overrightarrow{AB} + \\overrightarrow{AC}|$:**\nDựng hình bình hành $ABDC$. Vì $AB = AC = a$ nên $ABDC$ là hình thoi cạnh $a$.\nTheo quy tắc hình bình hành: $\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD}$.\nGọi $H$ là giao điểm hai đường chéo $AD$ và $BC$ của hình thoi, khi đó $H$ là trung điểm $BC$ và $AH \\perp BC$.\nTrong tam giác đều $ABC$ cạnh $a$, đường cao $AH = \\frac{a\\sqrt{3}}{2}$.\nDo đó $AD = 2AH = 2 \\cdot \\frac{a\\sqrt{3}}{2} = a\\sqrt{3}$.\nVậy $|\\overrightarrow{AB} + \\overrightarrow{AC}| = |\\overrightarrow{AD}| = a\\sqrt{3}$.',
            difficulty: 'TH',
            diagramType: 'equilateral_vector',
          },
          {
            number: 'Bài 4.9 SGK',
            question: 'Cho hai lực $\\overrightarrow{F_1}, \\overrightarrow{F_2}$ cùng có điểm đặt tại $O$ và tạo với nhau một góc $120^\\circ$. Biết cường độ của hai lực lần lượt là $|\\overrightarrow{F_1}| = 3\\text{ N}$ và $|\\overrightarrow{F_2}| = 2\\text{ N}$. Tính cường độ của hợp lực $\\vec{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$.',
            hint: 'Dựng hình bình hành $OACB$ với $\\overrightarrow{OA} = \\overrightarrow{F_1}, \\overrightarrow{OB} = \\overrightarrow{F_2}$ thì $\\overrightarrow{OC} = \\vec{F}$. Trong $\\triangle OAC$, góc $\\widehat{OAC} = 180^\\circ - 120^\\circ = 60^\\circ$, áp dụng định lí côsin tính $OC$.',
            solution: 'Dựng hình bình hành $OACB$ sao cho $\\overrightarrow{OA} = \\overrightarrow{F_1}$ và $\\overrightarrow{OB} = \\overrightarrow{F_2}$.\nTheo quy tắc hình bình hành, hợp lực là $\\vec{F} = \\overrightarrow{OA} + \\overrightarrow{OB} = \\overrightarrow{OC}$.\nTa có: $OA = 3$, $AC = OB = 2$, và $\\widehat{AOB} = 120^\\circ$.\nVì $OB \\parallel AC$ nên hai góc trong cùng phía bù nhau:\n$$\\widehat{OAC} = 180^\\circ - \\widehat{AOB} = 180^\\circ - 120^\\circ = 60^\\circ.$$\nÁp dụng định lí côsin cho tam giác $OAC$:\n$$OC^2 = OA^2 + AC^2 - 2 \\cdot OA \\cdot AC \\cdot \\cos \\widehat{OAC}$$\n$$OC^2 = 3^2 + 2^2 - 2 \\cdot 3 \\cdot 2 \\cdot \\cos 60^\\circ = 9 + 4 - 12 \\cdot \\frac{1}{2} = 7.$$\nSuy ra $OC = \\sqrt{7}$.\nVậy cường độ của hợp lực là $|\\overrightarrow{F_1} + \\overrightarrow{F_2}| = \\sqrt{7}\\text{ N} \\approx 2{,}65\\text{ N}$.',
            difficulty: 'VD',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài 4.10 SGK',
            question: 'Hai con tàu xuất phát cùng lúc từ một vị trí bên bờ sông để đi sang bờ bên kia song song với bờ xuất phát. Biết vận tốc riêng của hai tàu bằng nhau và hai người lái luôn giữ cho mũi tàu tạo với bờ cùng một góc nhọn, nhưng tàu $1$ hướng xuôi xuống hạ lưu còn tàu $2$ hướng ngược lên thượng nguồn. Hỏi con tàu nào sang đến bờ bên kia trước?',
            hint: 'Phân tích vectơ vận tốc thực tế $\\vec{v} = \\overrightarrow{v_{\\text{riêng}}} + \\overrightarrow{v_{\\text{nước}}}$, xét thành phần vận tốc vuông góc với bờ sông (chiều sang ngang) của hai tàu.',
            solution: 'Gọi $\\overrightarrow{v_n}$ là vectơ vận tốc dòng nước (song song với bờ sông, hướng về hạ lưu), $\\overrightarrow{v_1}, \\overrightarrow{v_2}$ là vectơ vận tốc riêng của hai tàu với $|\\overrightarrow{v_1}| = |\\overrightarrow{v_2}| = v_0$.\nGọi $\\alpha$ ($0^\\circ < \\alpha < 90^\\circ$) là góc nhọn tạo bởi mũi mỗi tàu với bờ sông.\n- Thành phần vận tốc vuông góc với bờ sông (giúp tàu đi qua bề rộng $d$ của con sông) của tàu $1$ là $v_{1\\perp} = v_0 \\sin\\alpha$.\n- Thành phần vận tốc vuông góc với bờ sông của tàu $2$ là $v_{2\\perp} = v_0 \\sin\\alpha$.\n- Thành phần vận tốc dòng nước $\\overrightarrow{v_n}$ song song với bờ sông nên **không có thành phần vuông góc với bờ**, chỉ làm lệch vị trí cập bến dọc theo bờ (tàu $1$ bị trôi xa về hạ lưu hơn, còn tàu $2$ ít bị trôi hơn).\nDo bề rộng $d$ như nhau và thành phần vận tốc sang ngang bằng nhau ($v_{1\\perp} = v_{2\\perp} = v_0 \\sin\\alpha$), thời gian sang sông của hai tàu là bằng nhau:\n$$t_1 = t_2 = \\frac{d}{v_0 \\sin\\alpha}.$$\nVậy **hai con tàu sang đến bờ bên kia cùng một lúc**.\n*(Lưu ý: Nếu đề bài giả thiết **quỹ đạo thực tế** chứ không phải mũi tàu tạo với bờ góc $\\alpha$, thì tàu $1$ xuôi dòng có độ lớn vận tốc tổng hợp lớn hơn nên sang đến bờ bên kia trước).*',
            difficulty: 'VD',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài tập mở rộng 4.4',
            question: 'Cho tam giác $ABC$ vuông tại $A$, có $\\widehat{ABC} = 30^\\circ$ và $BC = a\\sqrt{5}$. Tính độ dài của các vectơ:\na) $\\overrightarrow{AB} + \\overrightarrow{BC}$;\nb) $\\overrightarrow{AC} - \\overrightarrow{BC}$;\nc) $\\overrightarrow{AB} + \\overrightarrow{AC}$.',
            hint: 'Rút gọn từng tổng/hiệu vectơ trước bằng quy tắc ba điểm và quy tắc hình bình hành (hình chữ nhật $ABDC$), rồi dùng tỉ số lượng giác trong tam giác vuông $ABC$.',
            solution: 'Trong tam giác vuông $ABC$ vuông tại $A$ có $\\widehat{B} = 30^\\circ$, $BC = a\\sqrt{5}$:\n- $AC = BC \\cdot \\sin 30^\\circ = \\frac{a\\sqrt{5}}{2}$.\n- $AB = BC \\cdot \\cos 30^\\circ = a\\sqrt{5} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{a\\sqrt{15}}{2}$.\n\na) $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC} \\Rightarrow |\\overrightarrow{AB} + \\overrightarrow{BC}| = AC = \\frac{a\\sqrt{5}}{2}$.\n\nb) $\\overrightarrow{AC} - \\overrightarrow{BC} = \\overrightarrow{AC} + \\overrightarrow{CB} = \\overrightarrow{AB} \\Rightarrow |\\overrightarrow{AC} - \\overrightarrow{BC}| = AB = \\frac{a\\sqrt{15}}{2}$.\n\nc) Dựng hình chữ nhật $ABDC$. Theo quy tắc hình bình hành:\n$$\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD}.$$\nVì hai đường chéo hình chữ nhật bằng nhau nên $AD = BC = a\\sqrt{5}$.\nVậy $|\\overrightarrow{AB} + \\overrightarrow{AC}| = a\\sqrt{5}$.',
            difficulty: 'TH',
            diagramType: 'triangle_vector',
          },
          {
            number: 'Bài tập thực tế 4.5',
            question: 'Một chất điểm $A$ nằm yên dưới tác dụng của ba lực $\\overrightarrow{F_1}, \\overrightarrow{F_2}, \\overrightarrow{F_3}$ nằm trong cùng một mặt phẳng. Biết cường độ $|\\overrightarrow{F_1}| = |\\overrightarrow{F_2}| = 100\\text{ N}$ và góc giữa $\\overrightarrow{F_1}$ và $\\overrightarrow{F_2}$ bằng $120^\\circ$. Tính cường độ của lực $\\overrightarrow{F_3}$.',
            hint: 'Chất điểm đứng yên $\\Leftrightarrow \\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3} = \\vec{0} \\Leftrightarrow \\overrightarrow{F_3} = -(\\overrightarrow{F_1} + \\overrightarrow{F_2})$, suy ra $|\\overrightarrow{F_3}| = |\\overrightarrow{F_1} + \\overrightarrow{F_2}|$.',
            solution: 'Vì chất điểm $A$ đứng yên (cân bằng) nên tổng hợp lực bằng $\\vec{0}$:\n$$\\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3} = \\vec{0} \\Rightarrow \\overrightarrow{F_3} = -(\\overrightarrow{F_1} + \\overrightarrow{F_2}) \\Rightarrow |\\overrightarrow{F_3}| = |\\overrightarrow{F_1} + \\overrightarrow{F_2}|.$$\nDựng hình thoi $ABDC$ sao cho $\\overrightarrow{AB} = \\overrightarrow{F_1}, \\overrightarrow{AC} = \\overrightarrow{F_2}$ với $AB = AC = 100$ và $\\widehat{BAC} = 120^\\circ$.\nKhi đó $\\overrightarrow{AD} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$ và $\\widehat{ABD} = 180^\\circ - 120^\\circ = 60^\\circ$.\nSuy ra $\\triangle ABD$ là tam giác đều cạnh $100$, nên $AD = 100$.\nVậy cường độ của lực $\\overrightarrow{F_3}$ là $|\\overrightarrow{F_3}| = 100\\text{ N}$.',
            difficulty: 'VD',
            diagramType: 'parallelogram_vector',
          },
        ],
      },
      {
        id: 'bai-9',
        number: 9,
        title: 'Tích của một vectơ với một số',
        summary: 'Định nghĩa và tính chất phép nhân vectơ với một số thực $k$, hệ thức trung điểm, hệ thức trọng tâm tam giác, điều kiện cùng phương và phân tích một vectơ theo hai vectơ không cùng phương.',
        diagramType: 'triangle_vector',
        proTips: [
          'Nhận dạng trung điểm nhanh: $I$ là trung điểm $AB \\Leftrightarrow \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0} \\Leftrightarrow \\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$ ($\\forall M$).',
          'Nhận dạng trọng tâm nhanh: $G$ là trọng tâm $\\triangle ABC \\Leftrightarrow \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0} \\Leftrightarrow \\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$ ($\\forall M$).',
          'Để chứng minh $3$ điểm $A, B, C$ thẳng hàng, hãy biểu thị $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ theo hai vectơ gốc không cùng phương rồi chỉ ra $\\overrightarrow{AC} = k\\overrightarrow{AB}$.',
          'Để tìm tập hợp điểm $M$ thỏa mãn $|\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} + \\gamma\\overrightarrow{MC}| = R$ ($\\alpha+\\beta+\\gamma \\ne 0$), hãy chọn tâm tỉ cự $I$ sao cho $\\alpha\\overrightarrow{IA} + \\beta\\overrightarrow{IB} + \\gamma\\overrightarrow{IC} = \\vec{0}$.',
        ],
        commonMistakes: [
          'Quên dấu giá trị tuyệt đối khi lấy độ dài: viết $|k\\vec{a}| = k|\\vec{a}|$ (SAI khi $k < 0$! Phải là $|k\\vec{a}| = |k|\\cdot|\\vec{a}|$).',
          'Nhầm chiều khi gặp $k < 0$: nếu $\\overrightarrow{AB} = -2\\overrightarrow{AC}$ thì $A$ nằm GIỮA $B$ và $C$ chứ không phải $C$ là trung điểm $AB$.',
        ],
        keyFormulas: [
          {
            name: 'Độ dài của tích số với vectơ',
            formula: '|k\\vec{a}| = |k| \\cdot |\\vec{a}|',
            note: '$k > 0$: cùng hướng với $\\vec{a}$; $k < 0$: ngược hướng với $\\vec{a}$; $k = 0$ hoặc $\\vec{a} = \\vec{0}$ thì $k\\vec{a} = \\vec{0}$.',
          },
          {
            name: 'Hệ thức trung điểm & trọng tâm',
            formula: '\\overrightarrow{OA} + \\overrightarrow{OB} = 2\\overrightarrow{OI}; \\quad \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}',
            note: 'Đúng với mọi điểm $O$ tùy ý ($I$ là trung điểm $AB$, $G$ là trọng tâm $\\triangle ABC$).',
          },
          {
            name: 'Điều kiện cùng phương & phân tích vectơ',
            formula: '\\vec{b} \\text{ cùng phương } \\vec{a} \\ne \\vec{0} \\Leftrightarrow \\exists k \\in \\mathbb{R}: \\vec{b} = k\\vec{a}',
            note: 'Mọi vectơ $\\vec{u}$ biểu thị duy nhất dạng $\\vec{u} = x\\vec{a} + y\\vec{b}$ theo hai vectơ $\\vec{a}, \\vec{b}$ không cùng phương.',
          },
        ],
        theorySections: [
          {
            title: '1. Định nghĩa và tính chất tích của một vectơ với một số',
            content: 'Cho số thực $k \\ne 0$ và vectơ $\\vec{a} \\ne \\vec{0}$. Tích của số $k$ với vectơ $\\vec{a}$ là một vectơ, kí hiệu là $k\\vec{a}$:',
            bulletPoints: [
              '**Hướng:** Cùng hướng với $\\vec{a}$ nếu $k > 0$, ngược hướng với $\\vec{a}$ nếu $k < 0$.',
              '**Độ dài:** $|k\\vec{a}| = |k|\\cdot|\\vec{a}|$. Quy ước $0\\vec{a} = \\vec{0}$ và $k\\vec{0} = \\vec{0}$.',
              '**Tính chất:** Với mọi $k, t \\in \\mathbb{R}$ và mọi $\\vec{a}, \\vec{b}$: $k(\\vec{a} \\pm \\vec{b}) = k\\vec{a} \\pm k\\vec{b}$; $(k + t)\\vec{a} = k\\vec{a} + t\\vec{a}$; $k(t\\vec{a}) = (kt)\\vec{a}$; $1\\vec{a} = \\vec{a}$; $(-1)\\vec{a} = -\\vec{a}$.',
            ],
            sampleExample: {
              problem: 'Cho $\\triangle ABC$ có $M$ là trung điểm $BC$. Biểu thị $\\overrightarrow{AM}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.',
              solution: 'Theo hệ thức trung điểm với điểm $A$ và trung điểm $M$ của $BC$: $\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM} \\Rightarrow \\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AC}$.',
            },
          },
          {
            title: '2. Trung điểm, trọng tâm và điều kiện thẳng hàng',
            content: 'Phép nhân vectơ với một số là công cụ then chốt để biểu diễn hình học và chứng minh các tính chất thẳng hàng, đồng quy.',
            bulletPoints: [
              '**Trung điểm:** $I$ là trung điểm đoạn $AB \\Leftrightarrow \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0} \\Leftrightarrow \\overrightarrow{OA} + \\overrightarrow{OB} = 2\\overrightarrow{OI}$ ($\\forall O$).',
              '**Trọng tâm:** $G$ là trọng tâm $\\triangle ABC \\Leftrightarrow \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0} \\Leftrightarrow \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$ ($\\forall O$).',
              '**Ba điểm thẳng hàng:** $A, B, C$ phân biệt thẳng hàng $\\Leftrightarrow \\exists k \\in \\mathbb{R}: \\overrightarrow{AB} = k\\overrightarrow{AC}$.',
              '**Định lí phân tích vectơ:** Cho hai vectơ $\\vec{a}, \\vec{b}$ không cùng phương. Mọi vectơ $\\vec{u}$ đều biểu thị duy nhất dưới dạng $\\vec{u} = x\\vec{a} + y\\vec{b}$ ($x, y \\in \\mathbb{R}$).',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c4-b9-dang-1',
            title: 'Dạng 1. Dựng vectơ và tính độ dài biểu thức chứa $k\\vec{a}$',
            method: [
              'Biến đổi biểu thức bên trong dấu giá trị tuyệt đối về một vectơ đơn hoặc tổng của hai vectơ có điểm nối tiếp/góc xác định.',
              'Nếu tổng hệ số trước $\\overrightarrow{MA}, \\overrightarrow{MB}, \\dots$ bằng $0$, chèn một đỉnh cố định (như $O$ hoặc $A$) để triệt tiêu điểm $M$ di động.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tam giác đều $ABC$ cạnh $a$, gọi $M$ là trung điểm của cạnh $BC$. Tính độ dài của các vectơ sau theo $a$:\na) $\\vec{u} = \\frac{1}{2}\\overrightarrow{CB} + \\overrightarrow{MA}$;\nb) $\\vec{v} = \\overrightarrow{BA} - \\frac{1}{2}\\overrightarrow{BC}$;\nc) $\\vec{w} = \\frac{1}{2}\\overrightarrow{AB} + 2\\overrightarrow{AC}$.',
                solution: 'a) Vì $M$ là trung điểm $BC$ nên $\\frac{1}{2}\\overrightarrow{CB} = \\overrightarrow{CM}$. Áp dụng quy tắc ba điểm:\n$$\\vec{u} = \\overrightarrow{CM} + \\overrightarrow{MA} = \\overrightarrow{CA} \\Rightarrow |\\vec{u}| = CA = a.$$\n\nb) Vì $\\frac{1}{2}\\overrightarrow{BC} = \\overrightarrow{BM}$ nên:\n$$\\vec{v} = \\overrightarrow{BA} - \\overrightarrow{BM} = \\overrightarrow{MA}.$$\nĐộ dài đường cao trong tam giác đều cạnh $a$ là $MA = \\frac{a\\sqrt{3}}{2}$, vậy $|\\vec{v}| = \\frac{a\\sqrt{3}}{2}$.\n\nc) Gọi $E$ là trung điểm $AB$ ($\\overrightarrow{AE} = \\frac{1}{2}\\overrightarrow{AB}$) và lấy điểm $F$ sao cho $\\overrightarrow{AF} = 2\\overrightarrow{AC}$ ($C$ là trung điểm $AF$).\nDựng hình bình hành $AEKF$ thì $\\vec{w} = \\overrightarrow{AE} + \\overrightarrow{AF} = \\overrightarrow{AK}$.\nXét $\\triangle AEK$ có $AE = \\frac{a}{2}$, $EK = AF = 2a$ và $\\widehat{AEK} = 180^\\circ - \\widehat{BAC} = 120^\\circ$.\nTheo định lí côsin:\n$$AK^2 = \\left(\\frac{a}{2}\\right)^2 + (2a)^2 - 2\\cdot\\frac{a}{2}\\cdot 2a\\cdot\\cos 120^\\circ = \\frac{a^2}{4} + 4a^2 + a^2 = \\frac{21a^2}{4}.$$\nVậy $|\\vec{w}| = AK = \\frac{a\\sqrt{21}}{2}$.',
                diagramType: 'equilateral_vector',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho hình vuông $ABCD$ cạnh $a$ tâm $O$ và điểm $M$ tùy ý. Chứng minh rằng vectơ $\\vec{u} = 4\\overrightarrow{MA} - 3\\overrightarrow{MB} + \\overrightarrow{MC} - 2\\overrightarrow{MD}$ không phụ thuộc vào vị trí điểm $M$ và tính độ dài $|\\vec{u}|$.',
                solution: 'Tổng các hệ số bằng $4 - 3 + 1 - 2 = 0$, ta chèn điểm $O$ vào các vectơ:\n$$\\vec{u} = 4(\\overrightarrow{MO} + \\overrightarrow{OA}) - 3(\\overrightarrow{MO} + \\overrightarrow{OB}) + (\\overrightarrow{MO} + \\overrightarrow{OC}) - 2(\\overrightarrow{MO} + \\overrightarrow{OD})$$\n$$= (4 - 3 + 1 - 2)\\overrightarrow{MO} + 4\\overrightarrow{OA} - 3\\overrightarrow{OB} + \\overrightarrow{OC} - 2\\overrightarrow{OD}.$$\nVì $O$ là trung điểm của $AC$ và $BD$ nên $\\overrightarrow{OC} = -\\overrightarrow{OA}$ và $\\overrightarrow{OD} = -\\overrightarrow{OB}$. Thay vào ta được:\n$$\\vec{u} = 4\\overrightarrow{OA} - 3\\overrightarrow{OB} - \\overrightarrow{OA} + 2\\overrightarrow{OB} = 3\\overrightarrow{OA} - \\overrightarrow{OB}.$$\nBiểu thức này không phụ thuộc vào $M$.\nTrong hình vuông $ABCD$ cạnh $a$, ta có $OA \\perp OB$ và $OA = OB = \\frac{a\\sqrt{2}}{2}$. Theo định lí Pythagore:\n$$|\\vec{u}| = \\sqrt{(3OA)^2 + OB^2} = \\sqrt{9\\cdot\\frac{a^2}{2} + \\frac{a^2}{2}} = \\sqrt{5a^2} = a\\sqrt{5}.$$',
                diagramType: 'square_vector',
              },
            ],
          },
          {
            id: 'c4-b9-dang-2',
            title: 'Dạng 2. Chứng minh đẳng thức vectơ bằng hệ thức trung điểm – trọng tâm',
            method: [
              'Sử dụng linh hoạt $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$ ($I$ trung điểm $AB$) và $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$ ($G$ trọng tâm $\\triangle ABC$).',
              'Với chứng minh đẳng thức trọng tâm hai tam giác, chèn các điểm $G, G\'$ vào từng cạnh nối tương ứng $\\overrightarrow{AA\'}, \\overrightarrow{BB\'}, \\overrightarrow{CC\'}$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tứ giác $ABCD$. Gọi $I, J$ lần lượt là trung điểm của hai cạnh $AB, CD$ và $O$ là trung điểm của đoạn thẳng $IJ$. Chứng minh rằng:\n$$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\vec{0}.$$',
                solution: 'Vì $I$ là trung điểm $AB$ nên $\\overrightarrow{OA} + \\overrightarrow{OB} = 2\\overrightarrow{OI}$.\nVì $J$ là trung điểm $CD$ nên $\\overrightarrow{OC} + \\overrightarrow{OD} = 2\\overrightarrow{OJ}$.\nCộng vế theo vế hai đẳng thức trên:\n$$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 2(\\overrightarrow{OI} + \\overrightarrow{OJ}).$$\nVì $O$ là trung điểm của $IJ$ nên $\\overrightarrow{OI} + \\overrightarrow{OJ} = \\vec{0}$, suy ra tổng bốn vectơ trên bằng $\\vec{0}$ (đpcm).',
                diagramType: 'vector_rules',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho hai tam giác $ABC$ và $A\'B\'C\'$ có trọng tâm lần lượt là $G$ và $G\'$. Chứng minh rằng:\n$$\\overrightarrow{AA\'} + \\overrightarrow{BB\'} + \\overrightarrow{CC\'} = 3\\overrightarrow{GG\'}.$$\nTừ đó suy ra điều kiện cần và đủ để hai tam giác có cùng trọng tâm.',
                solution: 'Chèn hai điểm $G$ và $G\'$ vào từng vectơ ở vế trái:\n- $\\overrightarrow{AA\'} = \\overrightarrow{AG} + \\overrightarrow{GG\'} + \\overrightarrow{G\'A\'}$.\n- $\\overrightarrow{BB\'} = \\overrightarrow{BG} + \\overrightarrow{GG\'} + \\overrightarrow{G\'B\'}$.\n- $\\overrightarrow{CC\'} = \\overrightarrow{CG} + \\overrightarrow{GG\'} + \\overrightarrow{G\'C\'}$.\nCộng ba đẳng thức vế theo vế:\n$$\\overrightarrow{AA\'} + \\overrightarrow{BB\'} + \\overrightarrow{CC\'} = (\\overrightarrow{AG} + \\overrightarrow{BG} + \\overrightarrow{CG}) + 3\\overrightarrow{GG\'} + (\\overrightarrow{G\'A\'} + \\overrightarrow{G\'B\'} + \\overrightarrow{G\'C\'}).$$\nVì $G, G\'$ là trọng tâm hai tam giác nên $\\overrightarrow{AG} + \\overrightarrow{BG} + \\overrightarrow{CG} = \\vec{0}$ và $\\overrightarrow{G\'A\'} + \\overrightarrow{G\'B\'} + \\overrightarrow{G\'C\'} = \\vec{0}$.\nDo đó $\\overrightarrow{AA\'} + \\overrightarrow{BB\'} + \\overrightarrow{CC\'} = 3\\overrightarrow{GG\'}$.\n*Suy ra:* $G \\equiv G\' \\Leftrightarrow \\overrightarrow{GG\'} = \\vec{0} \\Leftrightarrow \\overrightarrow{AA\'} + \\overrightarrow{BB\'} + \\overrightarrow{CC\'} = \\vec{0}$.',
                diagramType: 'triangle_vector',
              },
            ],
          },
          {
            id: 'c4-b9-dang-3',
            title: 'Dạng 3. Phân tích vectơ theo hai vectơ không cùng phương và chứng minh thẳng hàng',
            method: [
              'Chọn cặp vectơ cơ sở không cùng phương (thường là $\\overrightarrow{AB}, \\overrightarrow{AC}$ trong tam giác hoặc $\\overrightarrow{AB}, \\overrightarrow{AD}$ trong hình bình hành).',
              'Biểu diễn các vectơ cần xét theo cặp vectơ cơ sở rồi tìm hệ số $k$ sao cho $\\overrightarrow{MN} = k\\overrightarrow{MG}$ để kết luận $M, G, N$ thẳng hàng.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tam giác $ABC$ có trọng tâm $G$. Lấy điểm $M$ thuộc cạnh $AB$ sao cho $\\overrightarrow{AM} = \\frac{1}{4}\\overrightarrow{AB}$ và điểm $N$ thuộc cạnh $BC$ sao cho $\\overrightarrow{BN} = \\frac{3}{5}\\overrightarrow{BC}$.\na) Biểu thị $\\overrightarrow{MG}$ và $\\overrightarrow{MN}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.\nb) Chứng minh ba điểm $M, G, N$ thẳng hàng.',
                solution: 'a) Vì $G$ là trọng tâm $\\triangle ABC$ nên $\\overrightarrow{AG} = \\frac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC})$.\nTa có:\n- $\\overrightarrow{MG} = \\overrightarrow{AG} - \\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC} - \\frac{1}{4}\\overrightarrow{AB} = \\frac{1}{12}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$.\n- $\\overrightarrow{MN} = \\overrightarrow{MB} + \\overrightarrow{BN} = \\frac{3}{4}\\overrightarrow{AB} + \\frac{3}{5}(\\overrightarrow{AC} - \\overrightarrow{AB}) = \\frac{3}{20}\\overrightarrow{AB} + \\frac{3}{5}\\overrightarrow{AC}$.\n\nb) So sánh hệ số, ta nhận thấy:\n$$\\overrightarrow{MN} = \\frac{3}{20}\\overrightarrow{AB} + \\frac{3}{5}\\overrightarrow{AC} = \\frac{9}{5}\\left(\\frac{1}{12}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}\\right) = \\frac{9}{5}\\overrightarrow{MG}.$$\nDo hai vectơ $\\overrightarrow{MN}$ và $\\overrightarrow{MG}$ cùng phương nên ba điểm $M, G, N$ thẳng hàng (đpcm).',
                diagramType: 'triangle_vector',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho hình bình hành $ABCD$. Lấy điểm $M$ trên cạnh $AB$ sao cho $AB = 3AM$, điểm $N$ trên cạnh $CD$ sao cho $CD = 2CN$, và gọi $G$ là trọng tâm tam giác $MNB$. Hãy biểu thị $\\overrightarrow{AG}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$.',
                solution: 'Theo giả thiết:\n- $\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB}$.\n- $N$ là trung điểm $CD$ nên $\\overrightarrow{DN} = \\frac{1}{2}\\overrightarrow{DC} = \\frac{1}{2}\\overrightarrow{AB} \\Rightarrow \\overrightarrow{AN} = \\overrightarrow{AD} + \\frac{1}{2}\\overrightarrow{AB}$.\nVì $G$ là trọng tâm $\\triangle MNB$ nên:\n$$\\overrightarrow{AG} = \\frac{1}{3}(\\overrightarrow{AM} + \\overrightarrow{AN} + \\overrightarrow{AB}) = \\frac{1}{3}\\left(\\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AB}\\right) = \\frac{11}{18}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AD}.$$',
                diagramType: 'parallelogram_vector',
              },
            ],
          },
          {
            id: 'c4-b9-dang-4',
            title: 'Dạng 4. Tìm tập hợp điểm thỏa mãn đẳng thức độ dài vectơ',
            method: [
              'Với $\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} + \\gamma\\overrightarrow{MC}$ ($\\alpha+\\beta+\\gamma \\ne 0$), xác định điểm cố định $I$ thỏa mãn $\\alpha\\overrightarrow{IA} + \\beta\\overrightarrow{IB} + \\gamma\\overrightarrow{IC} = \\vec{0}$ để rút gọn thành $|(\\alpha+\\beta+\\gamma)\\overrightarrow{MI}|$.',
              'Đối chiếu phương trình khoảng cách: $MI = R$ là đường tròn tâm $I$ bán kính $R$; $MI = MJ$ là đường trung trực của $IJ$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tam giác $ABC$. Tìm tập hợp tất cả các điểm $M$ trong mặt phẳng thỏa mãn:\n$$|\\overrightarrow{MA} + \\overrightarrow{MB}| = |\\overrightarrow{MA} + \\overrightarrow{MC}|.$$',
                solution: 'Gọi $E, F$ lần lượt là trung điểm của hai cạnh $AB$ và $AC$.\nTheo hệ thức trung điểm: $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{ME}$ và $\\overrightarrow{MA} + \\overrightarrow{MC} = 2\\overrightarrow{MF}$.\nĐẳng thức trở thành:\n$$|2\\overrightarrow{ME}| = |2\\overrightarrow{MF}| \\Leftrightarrow 2ME = 2MF \\Leftrightarrow ME = MF.$$\nVậy tập hợp điểm $M$ là **đường trung trực của đoạn thẳng $EF$** (đường trung trực của đường trung bình ứng với cạnh $BC$).',
                diagramType: 'triangle_vector',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho đoạn thẳng $AB$ có độ dài bằng $6\\text{ cm}$. Tìm tập hợp tất cả các điểm $M$ thỏa mãn $|\\overrightarrow{MA} + 2\\overrightarrow{MB}| = 6$.',
                solution: 'Xác định điểm $I$ cố định thỏa mãn $\\overrightarrow{IA} + 2\\overrightarrow{IB} = \\vec{0} \\Leftrightarrow \\overrightarrow{IA} = -2\\overrightarrow{IB}$.\nĐiểm $I$ nằm trên đoạn thẳng $AB$ sao cho $IB = \\frac{1}{3}AB = 2\\text{ cm}$ và $IA = 4\\text{ cm}$.\nChèn điểm $I$ vào vế trái:\n$$\\overrightarrow{MA} + 2\\overrightarrow{MB} = 3\\overrightarrow{MI} + (\\overrightarrow{IA} + 2\\overrightarrow{IB}) = 3\\overrightarrow{MI}.$$\nĐẳng thức trở thành $|3\\overrightarrow{MI}| = 6 \\Leftrightarrow 3MI = 6 \\Leftrightarrow MI = 2\\text{ (cm)}$.\nVậy tập hợp điểm $M$ là **đường tròn tâm $I$, bán kính $R = 2\\text{ cm}$**.',
                diagramType: 'vector_rules',
              },
            ],
          },
          {
            id: 'c4-b9-dang-5',
            title: 'Dạng 5. Toán thực tế về đại lượng tỉ lệ cùng phương, ngược phương',
            method: [
              'Khi hai đại lượng vật lí (vận tốc, trọng lực, lực đẩy) có cùng giá, biểu diễn đại lượng này bằng $k$ lần đại lượng kia ($k > 0$ nếu cùng hướng, $k < 0$ nếu ngược hướng).',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Hai máy bay chở khách cùng bay ở độ cao hành trình song song mặt đất: chiếc thứ nhất bay về hướng Đông với vận tốc $\\vec{a}$ có độ lớn $800\\text{ km/h}$, chiếc thứ hai bay về hướng Tây với vận tốc $\\vec{b}$ có độ lớn $400\\text{ km/h}$. Hãy biểu diễn vectơ $\\vec{b}$ theo $\\vec{a}$.',
                solution: 'Vì hướng Đông và hướng Tây ngược chiều nhau trên cùng phương Đông – Tây nên hai vectơ $\\vec{a}$ và $\\vec{b}$ **ngược hướng**.\nTỉ số độ lớn là $\\frac{|\\vec{b}|}{|\\vec{a}|} = \\frac{400}{800} = \\frac{1}{2}$.\nDo đó $\\vec{b} = -\\frac{1}{2}\\vec{a}$.',
                diagramType: 'vector_rules',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Một khối gỗ đặc có thể tích $V$ nổi cân bằng trên mặt nước sao cho một nửa thể tích của nó chìm trong nước. Gọi $d$ và $d\'$ lần lượt là trọng lượng riêng của gỗ và của nước; biết trọng lực $\\vec{P}$ có độ lớn $dV$ và lực đẩy Archimedes $\\overrightarrow{F_A}$ có độ lớn $d\'\\cdot\\frac{V}{2}$. Thiết lập hệ thức vectơ giữa $\\vec{P}$ và $\\overrightarrow{F_A}$, từ đó tính tỉ số $\\frac{d}{d\'}$.',
                solution: 'Vì khối gỗ nằm cân bằng trên mặt nước nên hợp lực tác dụng lên khối gỗ bằng $\\vec{0}$:\n$$\\vec{P} + \\overrightarrow{F_A} = \\vec{0} \\Leftrightarrow \\vec{P} = -\\overrightarrow{F_A}.$$\nSuy ra hai lực có độ lớn bằng nhau:\n$$|\\vec{P}| = |\\overrightarrow{F_A}| \\Leftrightarrow d\\cdot V = d\'\\cdot\\frac{V}{2} \\Leftrightarrow \\frac{d}{d\'} = \\frac{1}{2}.$$',
                diagramType: 'vector_rules',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 4.11 SGK',
            question: 'Cho hình bình hành $ABCD$. Gọi $M$ là trung điểm của cạnh $BC$. Hãy biểu thị $\\overrightarrow{AM}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$.',
            hint: 'Chèn điểm $B$ vào $\\overrightarrow{AM}$ và thay $\\overrightarrow{BM} = \\frac{1}{2}\\overrightarrow{BC} = \\frac{1}{2}\\overrightarrow{AD}$.',
            solution: 'Vì $ABCD$ là hình bình hành nên $\\overrightarrow{BC} = \\overrightarrow{AD}$.\nVì $M$ là trung điểm cạnh $BC$ nên $\\overrightarrow{BM} = \\frac{1}{2}\\overrightarrow{BC} = \\frac{1}{2}\\overrightarrow{AD}$.\nÁp dụng quy tắc ba điểm cho tam giác $ABM$:\n$$\\overrightarrow{AM} = \\overrightarrow{AB} + \\overrightarrow{BM} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}.$$',
            difficulty: 'NB',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài 4.12 SGK',
            question: 'Cho tứ giác $ABCD$. Gọi $M, N$ tương ứng là trung điểm của các cạnh $AB, CD$. Chứng minh rằng:\n$$\\overrightarrow{BC} + \\overrightarrow{AD} = 2\\overrightarrow{MN} = \\overrightarrow{AC} + \\overrightarrow{BD}.$$',
            hint: 'Dùng quy tắc ba điểm chèn $M$ và $N$ vào từng vectơ ở vế trái và vế phải, sử dụng $\\overrightarrow{MA} + \\overrightarrow{MB} = \\vec{0}$ và $\\overrightarrow{NC} + \\overrightarrow{ND} = \\vec{0}$.',
            solution: 'Vì $M$ là trung điểm $AB$ và $N$ là trung điểm $CD$ nên:\n$$\\overrightarrow{MA} + \\overrightarrow{MB} = \\vec{0} \\quad \\text{và} \\quad \\overrightarrow{NC} + \\overrightarrow{ND} = \\vec{0}.$$\n1. Biểu diễn $\\overrightarrow{MN}$ theo hai đường đi:\n- $\\overrightarrow{MN} = \\overrightarrow{MB} + \\overrightarrow{BC} + \\overrightarrow{CN}$.\n- $\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AD} + \\overrightarrow{DN}$.\nCộng vế theo vế hai đẳng thức trên:\n$$2\\overrightarrow{MN} = (\\overrightarrow{MB} + \\overrightarrow{MA}) + (\\overrightarrow{BC} + \\overrightarrow{AD}) + (\\overrightarrow{CN} + \\overrightarrow{DN}) = \\vec{0} + \\overrightarrow{BC} + \\overrightarrow{AD} + \\vec{0} = \\overrightarrow{BC} + \\overrightarrow{AD}.$$\n\n2. Tương tự, biểu diễn $\\overrightarrow{MN}$ qua các đường chéo:\n- $\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AC} + \\overrightarrow{CN}$.\n- $\\overrightarrow{MN} = \\overrightarrow{MB} + \\overrightarrow{BD} + \\overrightarrow{DN}$.\nCộng vế theo vế:\n$$2\\overrightarrow{MN} = (\\overrightarrow{MA} + \\overrightarrow{MB}) + (\\overrightarrow{AC} + \\overrightarrow{BD}) + (\\overrightarrow{CN} + \\overrightarrow{DN}) = \\overrightarrow{AC} + \\overrightarrow{BD}.$$\nVậy $\\overrightarrow{BC} + \\overrightarrow{AD} = 2\\overrightarrow{MN} = \\overrightarrow{AC} + \\overrightarrow{BD}$ (đpcm).',
            difficulty: 'TH',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài 4.13 SGK',
            question: 'Cho hai điểm phân biệt $A$ và $B$.\na) Hãy xác định điểm $K$ sao cho $\\overrightarrow{KA} + 2\\overrightarrow{KB} = \\vec{0}$.\nb) Chứng minh rằng với mọi điểm $O$, ta có $\\overrightarrow{OK} = \\frac{1}{3}\\overrightarrow{OA} + \\frac{2}{3}\\overrightarrow{OB}$.',
            hint: 'Câu a chèn điểm $B$ vào $\\overrightarrow{KA}$ để tìm $\\overrightarrow{BK} = \\frac{1}{3}\\overrightarrow{BA}$. Câu b chèn điểm $K$ vào $\\overrightarrow{OA}$ và $\\overrightarrow{OB}$.',
            solution: 'a) Từ $\\overrightarrow{KA} + 2\\overrightarrow{KB} = \\vec{0} \\Leftrightarrow \\overrightarrow{KA} = -2\\overrightarrow{KB}$, suy ra $\\overrightarrow{KA}$ và $\\overrightarrow{KB}$ ngược hướng (tức $K$ nằm trên đoạn thẳng $AB$) và $KA = 2KB$.\nVì $KA + KB = AB$ nên $KB = \\frac{1}{3}AB$ và $KA = \\frac{2}{3}AB$.\nVậy $K$ là điểm thuộc đoạn thẳng $AB$ sao cho $AK = \\frac{2}{3}AB$ (hay $BK = \\frac{1}{3}AB$).\n\nb) Với mọi điểm $O$, ta chèn điểm $K$:\n$$\\overrightarrow{OA} + 2\\overrightarrow{OB} = (\\overrightarrow{OK} + \\overrightarrow{KA}) + 2(\\overrightarrow{OK} + \\overrightarrow{KB}) = 3\\overrightarrow{OK} + (\\overrightarrow{KA} + 2\\overrightarrow{KB}).$$\nVì $\\overrightarrow{KA} + 2\\overrightarrow{KB} = \\vec{0}$ nên $3\\overrightarrow{OK} = \\overrightarrow{OA} + 2\\overrightarrow{OB}$, suy ra:\n$$\\overrightarrow{OK} = \\frac{1}{3}\\overrightarrow{OA} + \\frac{2}{3}\\overrightarrow{OB} \\quad \\text{(đpcm)}.$$',
            difficulty: 'TH',
            diagramType: 'vector_rules',
          },
          {
            number: 'Bài 4.14 SGK',
            question: 'Cho tam giác $ABC$.\na) Hãy xác định điểm $M$ để $\\overrightarrow{MA} + \\overrightarrow{MB} + 2\\overrightarrow{MC} = \\vec{0}$.\nb) Chứng minh rằng với mọi điểm $O$, ta có $\\overrightarrow{OA} + \\overrightarrow{OB} + 2\\overrightarrow{OC} = 4\\overrightarrow{OM}$.',
            hint: 'Gọi $I$ là trung điểm $AB$, thay $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$ để tìm vị trí điểm $M$.',
            solution: 'a) Gọi $I$ là trung điểm của cạnh $AB$. Khi đó $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.\nĐẳng thức đã cho trở thành:\n$$2\\overrightarrow{MI} + 2\\overrightarrow{MC} = \\vec{0} \\Leftrightarrow \\overrightarrow{MI} + \\overrightarrow{MC} = \\vec{0}.$$\nDo đó **$M$ là trung điểm của đoạn thẳng $IC$** (trung điểm của đường trung tuyến kẻ từ đỉnh $C$ của $\\triangle ABC$).\n\nb) Với mọi điểm $O$, chèn điểm $M$ vào vế trái:\n$$\\overrightarrow{OA} + \\overrightarrow{OB} + 2\\overrightarrow{OC} = (\\overrightarrow{OM} + \\overrightarrow{MA}) + (\\overrightarrow{OM} + \\overrightarrow{MB}) + 2(\\overrightarrow{OM} + \\overrightarrow{MC})$$\n$$= 4\\overrightarrow{OM} + (\\overrightarrow{MA} + \\overrightarrow{MB} + 2\\overrightarrow{MC}) = 4\\overrightarrow{OM} + \\vec{0} = 4\\overrightarrow{OM} \\quad \\text{(đpcm)}.$$',
            difficulty: 'TH',
            diagramType: 'triangle_vector',
          },
          {
            number: 'Bài 4.15 SGK',
            question: 'Một chất điểm $A$ chịu tác dụng của ba lực $\\overrightarrow{F_1}, \\overrightarrow{F_2}, \\overrightarrow{F_3}$ nằm trong cùng một mặt phẳng và ở trạng thái cân bằng. Biết rằng $\\overrightarrow{F_1} \\perp \\overrightarrow{F_2}$, góc giữa $\\overrightarrow{F_2}$ và $\\overrightarrow{F_3}$ bằng $120^\\circ$ và $|\\overrightarrow{F_1}| = 20\\text{ N}$. Tính cường độ của hai lực $\\overrightarrow{F_2}$ và $\\overrightarrow{F_3}$.',
            hint: 'Dựng hình chữ nhật $ABDC$ với $\\overrightarrow{AB} = \\overrightarrow{F_1}, \\overrightarrow{AC} = \\overrightarrow{F_2}$ thì $\\overrightarrow{AD} = -\\overrightarrow{F_3}$. Từ góc $(\\overrightarrow{F_2}, \\overrightarrow{F_3}) = 120^\\circ$ suy ra góc $\\widehat{CAD} = 60^\\circ$.',
            solution: 'Do chất điểm $A$ ở trạng thái cân bằng nên:\n$$\\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3} = \\vec{0} \\Rightarrow \\overrightarrow{F_1} + \\overrightarrow{F_2} = -\\overrightarrow{F_3}.$$\nDựng hình chữ nhật $ABDC$ (vì $\\overrightarrow{F_1} \\perp \\overrightarrow{F_2}$) sao cho $\\overrightarrow{AB} = \\overrightarrow{F_1}$ và $\\overrightarrow{AC} = \\overrightarrow{F_2}$.\nKhi đó $\\overrightarrow{AD} = \\overrightarrow{F_1} + \\overrightarrow{F_2} = -\\overrightarrow{F_3}$, tức $\\overrightarrow{AD}$ ngược hướng với $\\overrightarrow{F_3}$ và $AD = |\\overrightarrow{F_3}|$.\nVì góc giữa $\\overrightarrow{F_2}$ (tức $\\overrightarrow{AC}$) và $\\overrightarrow{F_3}$ bằng $120^\\circ$ nên góc giữa $\\overrightarrow{AC}$ và $\\overrightarrow{AD}$ là:\n$$\\widehat{CAD} = 180^\\circ - 120^\\circ = 60^\\circ.$$\nXét tam giác vuông $ACD$ vuông tại $C$, có $CD = AB = |\\overrightarrow{F_1}| = 20\\text{ N}$ và $\\widehat{CAD} = 60^\\circ$:\n- $AC = \\frac{CD}{\\tan 60^\\circ} = \\frac{20}{\\sqrt{3}} = \\frac{20\\sqrt{3}}{3} \\approx 11{,}55\\text{ N}$.\n- $AD = \\frac{CD}{\\sin 60^\\circ} = \\frac{20}{\\frac{\\sqrt{3}}{2}} = \\frac{40\\sqrt{3}}{3} \\approx 23{,}09\\text{ N}$.\nVậy $|\\overrightarrow{F_2}| = \\frac{20\\sqrt{3}}{3}\\text{ N}$ và $|\\overrightarrow{F_3}| = \\frac{40\\sqrt{3}}{3}\\text{ N}$.',
            difficulty: 'VD',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài tập mở rộng 4.7',
            question: '(Đường thẳng Euler) Cho tam giác $ABC$ có trực tâm $H$, trọng tâm $G$ và tâm đường tròn ngoại tiếp $O$.\na) Chứng minh rằng $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OH}$.\nb) Chứng minh rằng $\\overrightarrow{GH} + 2\\overrightarrow{GO} = \\vec{0}$, từ đó suy ra ba điểm $O, G, H$ thẳng hàng.',
            hint: 'Kẻ đường kính $AD$ của đường tròn $(O)$, chứng minh $BHCD$ là hình bình hành để suy ra $\\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{AH}$.',
            solution: 'a) Nếu $\\triangle ABC$ vuông tại $A$ thì $H \\equiv A$, $O$ là trung điểm $BC \\Rightarrow \\overrightarrow{OB} + \\overrightarrow{OC} = \\vec{0} \\Rightarrow \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OA} = \\overrightarrow{OH}$.\nNếu $\\triangle ABC$ không vuông: Kẻ đường kính $AD$ của đường tròn ngoại tiếp $(O)$.\nTa có $BD \\perp AB$ và $CH \\perp AB \\Rightarrow BD \\parallel CH$; tương tự $CD \\perp AC$ và $BH \\perp AC \\Rightarrow CD \\parallel BH$.\nSuy ra tứ giác $BHCD$ là hình bình hành.\nGọi $M$ là trung điểm $BC$, khi đó $M$ cũng là trung điểm $HD$. Do $O$ là trung điểm $AD$ nên $OM$ là đường trung bình của $\\triangle AHD$, suy ra:\n$$\\overrightarrow{AH} = 2\\overrightarrow{OM} = \\overrightarrow{OB} + \\overrightarrow{OC}.$$\nCộng hai vế với $\\overrightarrow{OA}$:\n$$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OA} + \\overrightarrow{AH} = \\overrightarrow{OH} \\quad \\text{(đpcm)}.$$\n\nb) Vì $G$ là trọng tâm $\\triangle ABC$ nên $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$.\nKết hợp câu a, ta có $\\overrightarrow{OH} = 3\\overrightarrow{OG}$.\nChèn điểm $G$ vào vế trái: $\\overrightarrow{OG} + \\overrightarrow{GH} = 3\\overrightarrow{OG} \\Leftrightarrow \\overrightarrow{GH} = 2\\overrightarrow{OG} = -2\\overrightarrow{GO} \\Leftrightarrow \\overrightarrow{GH} + 2\\overrightarrow{GO} = \\vec{0}$.\nVì $\\overrightarrow{GH} = -2\\overrightarrow{GO}$ nên hai vectơ $\\overrightarrow{GH}, \\overrightarrow{GO}$ cùng phương, suy ra ba điểm $O, G, H$ thẳng hàng (đường thẳng Euler).',
            difficulty: 'VDC',
            diagramType: 'triangle_vector',
          },
          {
            number: 'Bài tập mở rộng 4.8',
            question: 'Cho tam giác $ABC$. Tìm tập hợp tất cả các điểm $M$ thỏa mãn đẳng thức:\n$$|2\\overrightarrow{MA} + 3\\overrightarrow{MB} + 4\\overrightarrow{MC}| = |\\overrightarrow{MB} - \\overrightarrow{MA}|.$$',
            hint: 'Gọi điểm $I$ cố định thỏa mãn $2\\overrightarrow{IA} + 3\\overrightarrow{IB} + 4\\overrightarrow{IC} = \\vec{0}$, chèn $I$ vào vế trái và rút gọn vế phải bằng quy tắc hiệu.',
            solution: '1. Xác định điểm $I$ cố định thỏa mãn $2\\overrightarrow{IA} + 3\\overrightarrow{IB} + 4\\overrightarrow{IC} = \\vec{0}$ (điểm $I$ tồn tại duy nhất vì tổng hệ số $2 + 3 + 4 = 9 \\ne 0$).\n\n2. Biến đổi vế trái bằng cách chèn điểm $I$:\n$$2\\overrightarrow{MA} + 3\\overrightarrow{MB} + 4\\overrightarrow{MC} = (2+3+4)\\overrightarrow{MI} + (2\\overrightarrow{IA} + 3\\overrightarrow{IB} + 4\\overrightarrow{IC}) = 9\\overrightarrow{MI}.$$\n3. Biến đổi vế phải theo quy tắc hiệu:\n$$\\overrightarrow{MB} - \\overrightarrow{MA} = \\overrightarrow{AB}.$$\n4. Đẳng thức đã cho trở thành:\n$$|9\\overrightarrow{MI}| = |\\overrightarrow{AB}| \\Leftrightarrow 9MI = AB \\Leftrightarrow MI = \\frac{AB}{9}.$$\nVậy tập hợp các điểm $M$ là **đường tròn tâm $I$, bán kính $R = \\frac{AB}{9}$**.',
            difficulty: 'VD',
            diagramType: 'triangle_vector',
          },
        ],
      },
      {
        id: 'bai-10',
        number: 10,
        title: 'Vectơ trong mặt phẳng tọa độ',
        summary: 'Hệ trục tọa độ $Oxy$, tọa độ của vectơ và điểm, biểu thức tọa độ của phép cộng, trừ, nhân với một số, điều kiện cùng phương, độ dài vectơ, khoảng cách hai điểm, tọa độ trung điểm và trọng tâm.',
        diagramType: 'vector_plane',
        proTips: [
          'Tọa độ vectơ qua 2 điểm: $\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$ — luôn lấy tọa độ ĐIỂM CUỐI trừ ĐIỂM ĐẦU.',
          'Kiểm tra nhanh hai vectơ $\\vec{u}=(x;y)$ và $\\vec{v}=(x\';y\')$ cùng phương bằng tích chéo: $xy\' - x\'y = 0$ (không cần chia mẫu, không lo trường hợp bằng $0$).',
          'Mẹo tìm đỉnh thứ $4$ của hình bình hành $ABCD$: $x_A + x_C = x_B + x_D$ và $y_A + y_C = y_B + y_D$ (vì hai đường chéo cắt nhau tại trung điểm mỗi đường).',
        ],
        commonMistakes: [
          'Nhầm dấu khi tính $\\overrightarrow{AB}$: lấy $x_A - x_B$ thay vì $x_B - x_A$.',
          'Nhầm thứ tự hoành độ và tung độ khi viết $\\vec{u} = 3\\vec{j} - 2\\vec{i}$: phải viết đúng $\\vec{u} = (-2; 3)$ chứ không phải $(3; -2)$.',
          'Quên chia cho $3$ khi tính tọa độ trọng tâm tam giác (nhầm thành chia $2$ như trung điểm).',
        ],
        keyFormulas: [
          {
            name: 'Tọa độ vectơ & các phép toán',
            formula: '\\vec{u} \\pm \\vec{v} = (x \\pm x\';\\; y \\pm y\'); \\quad k\\vec{u} = (kx;\\; ky)',
            note: 'Với $\\vec{u} = (x; y)$, $\\vec{v} = (x\'; y\')$. Hai vectơ bằng nhau khi $x = x\'$ và $y = y\'$.',
          },
          {
            name: 'Tọa độ vectơ AB & độ dài',
            formula: '\\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A); \\quad AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}',
            note: 'Độ dài vectơ $\\vec{u} = (x; y)$ là $|\\vec{u}| = \\sqrt{x^2 + y^2}$.',
          },
          {
            name: 'Trung điểm, trọng tâm & cùng phương',
            formula: 'M\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2}\\right);\\; G\\left(\\frac{x_A+x_B+x_C}{3};\\frac{y_A+y_B+y_C}{3}\\right);\\; xy\' - x\'y = 0',
            note: 'Điều kiện $\\vec{u} = (x; y)$ và $\\vec{v} = (x\'; y\')$ cùng phương là $xy\' - x\'y = 0$.',
          },
        ],
        theorySections: [
          {
            title: '1. Tọa độ của vectơ và tọa độ của điểm',
            content: 'Trong mặt phẳng tọa độ $(O; \\vec{i}, \\vec{j})$ với hai vectơ đơn vị $\\vec{i} \\perp \\vec{j}$ và $|\\vec{i}| = |\\vec{j}| = 1$:',
            bulletPoints: [
              'Vectơ $\\vec{u}$ có tọa độ $(x; y)$, kí hiệu $\\vec{u} = (x; y)$, khi và chỉ khi $\\vec{u} = x\\vec{i} + y\\vec{j}$.',
              'Điểm $M$ có tọa độ $(x; y)$, kí hiệu $M(x; y)$, khi và chỉ khi $\\overrightarrow{OM} = (x; y)$.',
              'Đặc biệt: $\\vec{i} = (1; 0)$, $\\vec{j} = (0; 1)$, $\\vec{0} = (0; 0)$. Điểm thuộc $Ox$ có tung độ $y = 0$; điểm thuộc $Oy$ có hoành độ $x = 0$.',
            ],
            sampleExample: {
              problem: 'Cho $\\vec{u} = 2\\vec{i} - 5\\vec{j}$ và $A(1; -2), B(4; 2)$. Tìm tọa độ của $\\vec{u}$, $\\overrightarrow{AB}$ và độ dài đoạn $AB$.',
              solution: 'Ta có $\\vec{u} = (2; -5)$. Tọa độ $\\overrightarrow{AB} = (4 - 1; 2 - (-2)) = (3; 4)$. Độ dài $AB = |\\overrightarrow{AB}| = \\sqrt{3^2 + 4^2} = 5$.',
            },
          },
          {
            title: '2. Biểu thức tọa độ của các phép toán vectơ và ứng dụng',
            content: 'Cho $\\vec{u} = (x; y)$, $\\vec{v} = (x\'; y\')$ và $k \\in \\mathbb{R}$; cho các điểm $A(x_A; y_A), B(x_B; y_B), C(x_C; y_C)$.',
            bulletPoints: [
              '$\\vec{u} + \\vec{v} = (x + x\'; y + y\')$; $\\quad \\vec{u} - \\vec{v} = (x - x\'; y - y\')$; $\\quad k\\vec{u} = (kx; ky)$.',
              'Hai vectơ $\\vec{v}$ và $\\vec{u} \\ne \\vec{0}$ cùng phương $\\Leftrightarrow \\exists k \\in \\mathbb{R}: \\begin{cases} x\' = kx \\\\ y\' = ky \\end{cases} \\Leftrightarrow xy\' - x\'y = 0$.',
              'Tọa độ trung điểm $M$ của $AB$: $x_M = \\frac{x_A + x_B}{2}$, $y_M = \\frac{y_A + y_B}{2}$.',
              'Tọa độ trọng tâm $G$ của $\\triangle ABC$: $x_G = \\frac{x_A + x_B + x_C}{3}$, $y_G = \\frac{y_A + y_B + y_C}{3}$.',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c4-b10-dang-1',
            title: 'Dạng 1. Tọa độ vectơ và các phép toán tổng, hiệu, nhân với số thực',
            method: [
              'Đưa về dạng $\\vec{u} = x\\vec{i} + y\\vec{j} \\Leftrightarrow \\vec{u} = (x; y)$ và tính $\\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A)$.',
              'Thực hiện phép toán tọa độ từng thành phần: $m\\vec{a} + n\\vec{b} = (mx_1 + nx_2;\\; my_1 + ny_2)$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{a} = (2; -1)$, $\\vec{b} = (-3; 4)$ và $\\vec{c} = 5\\vec{i} - 2\\vec{j}$. Tìm tọa độ và độ dài của vectơ $\\vec{u} = 2\\vec{a} - 3\\vec{b} + \\vec{c}$.',
                solution: 'Ta có $\\vec{c} = 5\\vec{i} - 2\\vec{j} = (5; -2)$.\nKhi đó:\n- Hoành độ: $x_{\\vec{u}} = 2(2) - 3(-3) + 5 = 4 + 9 + 5 = 18$.\n- Tung độ: $y_{\\vec{u}} = 2(-1) - 3(4) + (-2) = -2 - 12 - 2 = -16$.\nVậy $\\vec{u} = (18; -16)$ và $|\\vec{u}| = \\sqrt{18^2 + (-16)^2} = \\sqrt{580} = 2\\sqrt{145}$.',
                diagramType: 'vector_plane',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A(1; -2)$, $B(3; 2)$ và $C(-1; 4)$. Tìm tọa độ điểm $M$ thỏa mãn $\\overrightarrow{MA} + 2\\overrightarrow{MB} - \\overrightarrow{MC} = \\vec{0}$.',
                solution: 'Gọi $M(x; y)$. Ta có $\\overrightarrow{MA} = (1-x; -2-y)$, $\\overrightarrow{MB} = (3-x; 2-y)$, $\\overrightarrow{MC} = (-1-x; 4-y)$.\nTừ $\\overrightarrow{MA} + 2\\overrightarrow{MB} - \\overrightarrow{MC} = \\vec{0}$, ta lập hệ:\n$$\\begin{cases} (1-x) + 2(3-x) - (-1-x) = 0 \\\\ (-2-y) + 2(2-y) - (4-y) = 0 \\end{cases} \\Leftrightarrow \\begin{cases} 8 - 2x = 0 \\\\ -2 - 2y = 0 \\end{cases} \\Leftrightarrow \\begin{cases} x = 4 \\\\ y = -1 \\end{cases}.$$\nVậy $M(4; -1)$.',
                diagramType: 'vector_plane',
              },
            ],
          },
          {
            id: 'c4-b10-dang-2',
            title: 'Dạng 2. Điều kiện hai vectơ cùng phương, thẳng hàng và phân tích vectơ',
            method: [
              'Hai vectơ $\\vec{u} = (x; y)$ và $\\vec{v} = (x\'; y\')$ cùng phương khi và chỉ khi $xy\' - x\'y = 0$.',
              'Ba điểm $A, B, D$ thẳng hàng $\\Leftrightarrow \\overrightarrow{AB}, \\overrightarrow{AD}$ cùng phương.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Tìm tất cả các giá trị của tham số $m$ để hai vectơ $\\vec{u} = (m^2 + m - 2;\\; 4)$ và $\\vec{v} = (m;\\; 2)$ cùng phương.',
                solution: 'Hai vectơ $\\vec{u}$ và $\\vec{v}$ cùng phương khi và chỉ khi:\n$$(m^2 + m - 2)\\cdot 2 - 4\\cdot m = 0 \\Leftrightarrow 2m^2 - 2m - 4 = 0 \\Leftrightarrow m^2 - m - 2 = 0 \\Leftrightarrow \\left[\\begin{array}{l} m = -1 \\\\ m = 2 \\end{array}\\right..$$\nVậy $m = -1$ hoặc $m = 2$.',
                diagramType: 'vector_plane',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(6; 3)$ và $B(-3; 6)$. Tìm tọa độ điểm $D$ thuộc trục hoành $Ox$ sao cho ba điểm $A, B, D$ thẳng hàng.',
                solution: 'Vì $D \\in Ox$ nên $D(x; 0)$. Ta có $\\overrightarrow{AB} = (-9; 3)$ và $\\overrightarrow{AD} = (x - 6; -3)$.\nĐể $A, B, D$ thẳng hàng, $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$ phải cùng phương:\n$$(-9)(-3) - 3(x - 6) = 0 \\Leftrightarrow 27 - 3x + 18 = 0 \\Leftrightarrow 3x = 45 \\Leftrightarrow x = 15.$$\nVậy $D(15; 0)$.',
                diagramType: 'vector_plane',
              },
            ],
          },
          {
            id: 'c4-b10-dang-3',
            title: 'Dạng 3. Tọa độ trung điểm, trọng tâm và đỉnh hình bình hành',
            method: [
              'Trung điểm $M$ của $AB$: $x_M = \\frac{x_A + x_B}{2},\\; y_M = \\frac{y_A + y_B}{2}$.',
              'Trọng tâm $G$ của $\\triangle ABC$: $x_G = \\frac{x_A + x_B + x_C}{3},\\; y_G = \\frac{y_A + y_B + y_C}{3}$.',
              'Tứ giác $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC}$ (tức $x_B - x_A = x_C - x_D$ và $y_B - y_A = y_C - y_D$).',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có trung điểm của các cạnh $AB, BC, CA$ lần lượt là $M(2; 1)$, $N(5; 3)$ và $P(3; -4)$. Tìm tọa độ các đỉnh $A, B, C$.',
                solution: 'Theo công thức trung điểm, ta có hệ hoành độ:\n$$\\begin{cases} x_A + x_B = 2x_M = 4 \\\\ x_B + x_C = 2x_N = 10 \\\\ x_C + x_A = 2x_P = 6 \\end{cases} \\Rightarrow 2(x_A + x_B + x_C) = 20 \\Rightarrow x_A + x_B + x_C = 10.$$\nSuy ra $x_A = 10 - 10 = 0$; $x_B = 10 - 6 = 4$; $x_C = 10 - 4 = 6$.\nTương tự cho tung độ:\n$$\\begin{cases} y_A + y_B = 2 \\\\ y_B + y_C = 6 \\\\ y_C + y_A = -8 \\end{cases} \\Rightarrow y_A + y_B + y_C = 0 \\Rightarrow y_A = -6,\\; y_B = 8,\\; y_C = -2.$$\nVậy $A(0; -6)$, $B(4; 8)$ và $C(6; -2)$.',
                diagramType: 'vector_plane',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Trong mặt phẳng $Oxy$, cho $A(-1; 2)$, $B(3; 4)$, $C(1; -3)$. Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành và tìm tọa độ tâm $I$ của hình bình hành đó.',
                solution: 'Gọi $D(x; y)$. Để $ABCD$ là hình bình hành thì $\\overrightarrow{AB} = \\overrightarrow{DC}$.\nTa có $\\overrightarrow{AB} = (4; 2)$ và $\\overrightarrow{DC} = (1 - x; -3 - y)$.\nSuy ra $\\begin{cases} 1 - x = 4 \\\\ -3 - y = 2 \\end{cases} \\Leftrightarrow \\begin{cases} x = -3 \\\\ y = -5 \\end{cases} \\Rightarrow D(-3; -5)$.\nTâm $I$ là trung điểm của đường chéo $AC$ nên $I\\left(\\frac{-1 + 1}{2};\\; \\frac{2 - 3}{2}\\right) = I\\left(0; -\\frac{1}{2}\\right)$.',
                diagramType: 'vector_plane',
              },
            ],
          },
          {
            id: 'c4-b10-dang-4',
            title: 'Dạng 4. Điểm đối xứng và bài toán thực tế trên mặt phẳng tọa độ',
            method: [
              'Điểm đối xứng với $M(x; y)$ qua trục $Ox$ là $(x; -y)$; qua trục $Oy$ là $(-x; y)$; qua gốc $O$ là $(-x; -y)$.',
              'Với chuyển động thẳng đều $\\vec{v} = (a; b)$, vị trí sau khoảng thời gian $\\Delta t$ là $B = A + \\Delta t\\cdot\\vec{v}$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Trong mặt phẳng $Oxy$, cho điểm $A(3; -5)$. Tìm tọa độ các điểm $A_1, A_2, A_3$ lần lượt là điểm đối xứng của $A$ qua trục $Ox$, trục $Oy$ và gốc tọa độ $O$.',
                solution: '- Đối xứng qua trục $Ox$: giữ nguyên hoành độ, đổi dấu tung độ $\\Rightarrow A_1(3; 5)$.\n- Đối xứng qua trục $Oy$: giữ nguyên tung độ, đổi dấu hoành độ $\\Rightarrow A_2(-3; -5)$.\n- Đối xứng qua gốc $O(0; 0)$: đổi dấu cả hoành độ và tung độ $\\Rightarrow A_3(-3; 5)$.',
                diagramType: 'vector_plane',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Trên hệ trục tọa độ $Oxy$ (đơn vị hải lí), một con tàu di chuyển thẳng đều với vận tốc không đổi, đi qua điểm $B(5; 5)$ lúc $8$ giờ sáng và đến điểm $C(11; 13)$ lúc $10$ giờ sáng. Tính tốc độ của con tàu và tìm tọa độ của tàu lúc $12$ giờ trưa.',
                solution: 'Trong $2$ giờ (từ $8$ giờ đến $10$ giờ), vectơ dịch chuyển của tàu là $\\overrightarrow{BC} = (11 - 5; 13 - 5) = (6; 8)$.\nQuãng đường tàu đi được trong $2$ giờ là $BC = \\sqrt{6^2 + 8^2} = 10$ (hải lí).\nSuy ra tốc độ của tàu là $v = \\frac{10}{2} = 5$ (hải lí/giờ).\nTừ $10$ giờ đến $12$ giờ (thêm $2$ giờ nữa), tàu tiếp tục dịch chuyển một đoạn $\\overrightarrow{CD} = \\overrightarrow{BC} = (6; 8)$.\nDo đó lúc $12$ giờ, tọa độ của tàu là $D(11 + 6;\\; 13 + 8) = D(17; 21)$.',
                diagramType: 'vector_plane',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 4.16 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $M(1; 3)$ và $N(4; 2)$.\na) Tính độ dài của các đoạn thẳng $OM, ON, MN$.\nb) Chứng minh rằng tam giác $OMN$ vuông cân.',
            hint: 'Dùng công thức khoảng cách giữa hai điểm $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ và kiểm tra định lí Pythagore đảo.',
            solution: 'a) Với $O(0; 0), M(1; 3), N(4; 2)$, ta có:\n- $OM = \\sqrt{(1 - 0)^2 + (3 - 0)^2} = \\sqrt{1 + 9} = \\sqrt{10}$.\n- $ON = \\sqrt{(4 - 0)^2 + (2 - 0)^2} = \\sqrt{16 + 4} = \\sqrt{20} = 2\\sqrt{5}$.\n- $MN = \\sqrt{(4 - 1)^2 + (2 - 3)^2} = \\sqrt{9 + 1} = \\sqrt{10}$.\n\nb) Xét tam giác $OMN$, ta thấy:\n- $OM = MN = \\sqrt{10} \\Rightarrow \\triangle OMN$ cân tại $M$.\n- $OM^2 + MN^2 = 10 + 10 = 20 = ON^2 \\Rightarrow \\triangle OMN$ vuông tại $M$ (định lí Pythagore đảo).\nVậy tam giác $OMN$ là **tam giác vuông cân tại $M$** (đpcm).',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.17 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho các vectơ $\\vec{a} = 3\\vec{i} - 2\\vec{j}$, $\\vec{b} = (4; -1)$ và hai điểm $M(-3; 6)$, $N(3; -3)$.\na) Tìm mối liên hệ giữa hai vectơ $\\overrightarrow{MN}$ và $2\\vec{a} - \\vec{b}$.\nb) Chứng minh rằng ba điểm $O, M, N$ không thẳng hàng.\nc) Tìm tọa độ điểm $P$ sao cho tứ giác $OMNP$ là hình bình hành.',
            hint: 'Tính tọa độ $\\overrightarrow{MN}$ và $2\\vec{a} - \\vec{b}$. Để chứng minh $O, M, N$ không thẳng hàng, kiểm tra $\\overrightarrow{OM}$ và $\\overrightarrow{ON}$ không cùng phương.',
            solution: 'a) Ta có $\\vec{a} = (3; -2)$, $\\vec{b} = (4; -1)$:\n- $2\\vec{a} - \\vec{b} = (2\\cdot 3 - 4;\\; 2(-2) - (-1)) = (2; -3)$.\n- $\\overrightarrow{MN} = (3 - (-3);\\; -3 - 6) = (6; -9) = 3(2; -3)$.\nVậy $\\overrightarrow{MN} = 3(2\\vec{a} - \\vec{b})$.\n\nb) Ta có $\\overrightarrow{OM} = (-3; 6)$ và $\\overrightarrow{ON} = (3; -3)$.\nXét tỉ số (hoặc tích chéo): $(-3)(-3) - 6 \\cdot 3 = 9 - 18 = -9 \\ne 0$.\nDo đó $\\overrightarrow{OM}$ và $\\overrightarrow{ON}$ không cùng phương, suy ra ba điểm $O, M, N$ không thẳng hàng.\n\nc) Gọi $P(x; y)$. Tứ giác $OMNP$ là hình bình hành khi và chỉ khi:\n$$\\overrightarrow{OP} = \\overrightarrow{MN} \\Leftrightarrow (x; y) = (6; -9) \\Leftrightarrow x = 6,\\; y = -9.$$\nVậy $P(6; -9)$.',
            difficulty: 'TH',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.18 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A(1; 3)$, $B(2; 4)$ và $C(-3; 2)$.\na) Chứng minh rằng ba điểm $A, B, C$ không thẳng hàng.\nb) Tìm tọa độ trung điểm $M$ của đoạn thẳng $AB$.\nc) Tìm tọa độ trọng tâm $G$ của tam giác $ABC$.\nd) Tìm tọa độ điểm $D$ sao cho $O(0; 0)$ là trọng tâm của tam giác $ABD$.',
            hint: 'Dùng công thức trung điểm và trọng tâm tam giác. Câu d giải hệ phương trình từ công thức trọng tâm $x_O = \\frac{x_A + x_B + x_D}{3}$, $y_O = \\frac{y_A + y_B + y_D}{3}$.',
            solution: 'a) Ta có $\\overrightarrow{AB} = (2 - 1; 4 - 3) = (1; 1)$ và $\\overrightarrow{AC} = (-3 - 1; 2 - 3) = (-4; -1)$.\nVì $1 \\cdot (-1) - 1 \\cdot (-4) = 3 \\ne 0$ nên $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ không cùng phương, suy ra $A, B, C$ không thẳng hàng.\n\nb) Trung điểm $M$ của $AB$ có tọa độ:\n$$x_M = \\frac{1 + 2}{2} = \\frac{3}{2}; \\quad y_M = \\frac{3 + 4}{2} = \\frac{7}{2} \\Rightarrow M\\left(\\frac{3}{2}; \\frac{7}{2}\\right).$$\n\nc) Trọng tâm $G$ của $\\triangle ABC$ có tọa độ:\n$$x_G = \\frac{1 + 2 + (-3)}{3} = 0; \\quad y_G = \\frac{3 + 4 + 2}{3} = 3 \\Rightarrow G(0; 3).$$\n\nd) Gọi $D(x_D; y_D)$. Vì $O(0; 0)$ là trọng tâm $\\triangle ABD$ nên:\n$$\\begin{cases} \\dfrac{1 + 2 + x_D}{3} = 0 \\\\ \\dfrac{3 + 4 + y_D}{3} = 0 \\end{cases} \\Leftrightarrow \\begin{cases} x_D = -3 \\\\ y_D = -7 \\end{cases} \\Rightarrow D(-3; -7).$$',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.19 SGK',
            question: 'Sự chuyển động của một tàu thủy được thể hiện trên một mặt phẳng tọa độ như sau: Tàu khởi hành từ vị trí $A(1; 2)$ chuyển động thẳng đều với vận tốc (tính theo giờ) được biểu thị bởi vectơ $\\vec{v} = (3; 4)$. Xác định vị trí của tàu (trên mặt phẳng tọa độ) tại thời điểm sau khi khởi hành $1{,}5$ giờ.',
            hint: 'Sau $1{,}5$ giờ tàu đến vị trí $B(x; y)$ thỏa mãn $\\overrightarrow{AB} = 1{,}5\\vec{v}$.',
            solution: 'Gọi $B(x; y)$ là vị trí của tàu sau khi khởi hành $1{,}5$ giờ.\nKhi đó vectơ dịch chuyển là $\\overrightarrow{AB} = (x - 1; y - 2)$ và đồng thời $\\overrightarrow{AB} = 1{,}5\\vec{v} = 1{,}5(3; 4) = (4{,}5; 6)$.\nSuy ra:\n$$\\begin{cases} x - 1 = 4{,}5 \\\\ y - 2 = 6 \\end{cases} \\Leftrightarrow \\begin{cases} x = 5{,}5 \\\\ y = 8 \\end{cases}.$$\nVậy sau $1{,}5$ giờ khởi hành, tàu ở vị trí có tọa độ $B(5{,}5; 8)$.',
            difficulty: 'TH',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.20 SGK',
            question: 'Trên bàn cờ vua được gắn hệ tọa độ ô vuông (hoành độ và tung độ là các số nguyên từ $0$ đến $7$), một quân mã đang đứng ở vị trí có tọa độ $(1; 2)$. Hỏi sau một nước đi đúng luật (đi hình chữ $L$: dịch chuyển $2$ ô theo phương này và $1$ ô theo phương vuông góc), quân mã có thể đứng ở những tọa độ nào?',
            hint: 'Vectơ dịch chuyển của quân mã thuộc tập $\\{(\\pm 2; \\pm 1), (\\pm 1; \\pm 2)\\}$. Cộng vào $(1; 2)$ và lọc các vị trí nằm trong phạm vi $[0; 7] \\times [0; 7]$.',
            solution: 'Một nước đi của quân mã tương ứng với $8$ vectơ dịch chuyển:\n$$\\vec{u} \\in \\{(2;1), (2;-1), (-2;1), (-2;-1), (1;2), (1;-2), (-1;2), (-1;-2)\\}.$$\nCộng lần lượt với vị trí ban đầu $(1; 2)$ và giữ lại các tọa độ $(x; y)$ thỏa mãn $0 \\le x \\le 7$ và $0 \\le y \\le 7$:\n- $(1+2; 2+1) = (3; 3)$ (thỏa mãn).\n- $(1+2; 2-1) = (3; 1)$ (thỏa mãn).\n- $(1+1; 2+2) = (2; 4)$ (thỏa mãn).\n- $(1+1; 2-2) = (2; 0)$ (thỏa mãn).\n- $(1-1; 2+2) = (0; 4)$ (thỏa mãn).\n- $(1-1; 2-2) = (0; 0)$ (thỏa mãn).\n- $(1-2; 2+1) = (-1; 3)$ và $(1-2; 2-1) = (-1; 1)$ (loại vì nằm ngoài bàn cờ).\nVậy sau một nước đi, quân mã có thể đứng ở **$6$ vị trí**: $(3; 3)$, $(3; 1)$, $(2; 4)$, $(2; 0)$, $(0; 4)$, $(0; 0)$.',
            difficulty: 'TH',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài tập mở rộng 4.10',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho ba vectơ $\\vec{a} = (1; 2)$, $\\vec{b} = (-2; 3)$ và $\\vec{c} = (4; 1)$. Hãy phân tích vectơ $\\vec{c}$ theo hai vectơ $\\vec{a}$ và $\\vec{b}$.',
            hint: 'Đặt $\\vec{c} = x\\vec{a} + y\\vec{b}$, đưa về hệ hai phương trình bậc nhất hai ẩn $x, y$.',
            solution: 'Vì $1 \\cdot 3 - 2 \\cdot (-2) = 7 \\ne 0$ nên hai vectơ $\\vec{a}, \\vec{b}$ không cùng phương.\nĐặt $\\vec{c} = x\\vec{a} + y\\vec{b}$ ($x, y \\in \\mathbb{R}$). Ta có:\n$$x\\vec{a} + y\\vec{b} = (x - 2y;\\; 2x + 3y).$$\nTừ $\\vec{c} = x\\vec{a} + y\\vec{b}$ ta được hệ phương trình:\n$$\\begin{cases} x - 2y = 4 \\\\ 2x + 3y = 1 \\end{cases} \\Leftrightarrow \\begin{cases} x = 4 + 2y \\\\ 2(4 + 2y) + 3y = 1 \\end{cases} \\Leftrightarrow \\begin{cases} 7y = -7 \\\\ x = 4 + 2y \\end{cases} \\Leftrightarrow \\begin{cases} y = -1 \\\\ x = 2 \\end{cases}.$$\nVậy $\\vec{c} = 2\\vec{a} - \\vec{b}$.',
            difficulty: 'TH',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài tập thực tế 4.11',
            question: 'Người ta cần kéo một đường dây điện thẳng gồm $4$ cột điện cách đều nhau đi qua một hồ nước hình chữ nhật kích thước $200\\text{ m} \\times 180\\text{ m}$. Chọn hệ trục tọa độ $Oxy$ (đơn vị mét) gắn với hai cạnh hồ sao cho cột đầu tiên đặt tại $C_1(20; 0)$ và cột cuối cùng đặt tại $C_4(170; 180)$. Hãy xác định tọa độ của hai cột điện trung gian $C_2$ và $C_3$.',
            hint: 'Vì $4$ cột thẳng hàng và cách đều nhau nên $\\overrightarrow{C_1 C_2} = \\frac{1}{3}\\overrightarrow{C_1 C_4}$ và $\\overrightarrow{C_1 C_3} = \\frac{2}{3}\\overrightarrow{C_1 C_4}$.',
            solution: 'Ta có tọa độ vectơ nối cột đầu và cột cuối:\n$$\\overrightarrow{C_1 C_4} = (170 - 20;\\; 180 - 0) = (150; 180).$$\nDo $4$ cột điện thẳng hàng và chia đoạn $C_1 C_4$ thành $3$ phần bằng nhau:\n1. $\\overrightarrow{C_1 C_2} = \\frac{1}{3}\\overrightarrow{C_1 C_4} = (50; 60)$.\n   Suy ra $C_2(20 + 50;\\; 0 + 60) = C_2(70; 60)$.\n2. $\\overrightarrow{C_1 C_3} = \\frac{2}{3}\\overrightarrow{C_1 C_4} = (100; 120)$.\n   Suy ra $C_3(20 + 100;\\; 0 + 120) = C_3(120; 120)$.\nVậy hai cột trung gian cần đặt tại các vị trí có tọa độ $C_2(70; 60)$ và $C_3(120; 120)$.',
            difficulty: 'VD',
            diagramType: 'vector_plane',
          },
        ],
      },
      {
        id: 'bai-11',
        number: 11,
        title: 'Tích vô hướng của hai vectơ',
        summary: 'Góc giữa hai vectơ, định nghĩa tích vô hướng, biểu thức tọa độ của tích vô hướng, điều kiện hai vectơ vuông góc, các tính chất đại số và ứng dụng tính công cơ học.',
        diagramType: 'vector_plane',
        proTips: [
          'Tích vô hướng của hai vectơ là MỘT SỐ THỰC, KHÔNG phải vectơ!',
          'Luôn đưa hai vectơ về CHUNG ĐIỂM ĐẦU trước khi xác định góc: trong $\\triangle ABC$, $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\widehat{A}$ nhưng $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 180^\\circ - \\widehat{B}$.',
          'Điều kiện vuông góc cực mạnh trong hình học tọa độ: $\\vec{u} \\perp \\vec{v} \\Leftrightarrow \\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow xx\' + yy\' = 0$.',
          'Mẹo tính bình phương độ dài: $|\\vec{a} \\pm \\vec{b}|^2 = (\\vec{a} \\pm \\vec{b})^2 = |\\vec{a}|^2 \\pm 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2$.',
        ],
        commonMistakes: [
          'Lấy nhầm góc trong tam giác khi hai vectơ chưa chung gốc (ví dụ viết $(\\overrightarrow{AB}, \\overrightarrow{BC}) = \\widehat{B}$ là SAI, phải là $180^\\circ - \\widehat{B}$).',
          'Nhầm công thức tích vô hướng $\\vec{u}\\cdot\\vec{v} = xx\' + yy\'$ với công thức cùng phương $xy\' - x\'y = 0$.',
          'Nhầm lẫn dấu chấm tích vô hướng với phép nhân số: từ $\\vec{a}\\cdot\\vec{b} = \\vec{a}\\cdot\\vec{c}$ KHÔNG được rút gọn thành $\\vec{b} = \\vec{c}$ (chỉ suy ra $\\vec{a} \\perp (\\vec{b} - \\vec{c})$).',
        ],
        keyFormulas: [
          {
            name: 'Định nghĩa tích vô hướng & bình phương vô hướng',
            formula: '\\vec{u} \\cdot \\vec{v} = |\\vec{u}| \\cdot |\\vec{v}| \\cdot \\cos(\\vec{u}, \\vec{v}); \\quad \\vec{u}^2 = |\\vec{u}|^2',
            note: 'Với mọi $\\vec{u}, \\vec{v} \\ne \\vec{0}$. Nếu một trong hai vectơ bằng $\\vec{0}$ thì $\\vec{u} \\cdot \\vec{v} = 0$.',
          },
          {
            name: 'Biểu thức tọa độ & điều kiện vuông góc',
            formula: '\\vec{u} \\cdot \\vec{v} = xx\' + yy\'; \\quad \\vec{u} \\perp \\vec{v} \\Leftrightarrow xx\' + yy\' = 0',
            note: 'Với $\\vec{u} = (x; y)$ và $\\vec{v} = (x\'; y\')$.',
          },
          {
            name: 'Côsin góc giữa hai vectơ & Công cơ học',
            formula: '\\cos(\\vec{u}, \\vec{v}) = \\frac{xx\' + yy\'}{\\sqrt{x^2 + y^2}\\sqrt{x\'^2 + y\'^2}}; \\quad A = \\vec{F} \\cdot \\vec{d}',
            note: 'Công cơ học $A$ sinh bởi lực $\\vec{F}$ khi làm vật dịch chuyển theo vectơ $\\vec{d}$.',
          },
        ],
        theorySections: [
          {
            title: '1. Góc giữa hai vectơ và định nghĩa tích vô hướng',
            content: 'Cho hai vectơ $\\vec{u}, \\vec{v}$ khác $\\vec{0}$. Từ điểm $O$ bất kì vẽ $\\overrightarrow{OA} = \\vec{u}$ và $\\overrightarrow{OB} = \\vec{v}$. Góc $\\widehat{AOB}$ với số đo từ $0^\\circ$ đến $180^\\circ$ được gọi là góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$, kí hiệu $(\\vec{u}, \\vec{v})$.',
            bulletPoints: [
              'Nếu $(\\vec{u}, \\vec{v}) = 90^\\circ$ thì ta nói $\\vec{u}$ và $\\vec{v}$ vuông góc với nhau, kí hiệu $\\vec{u} \\perp \\vec{v}$. Quy ước $\\vec{0}$ vuông góc với mọi vectơ.',
              '**Tích vô hướng:** $\\vec{u} \\cdot \\vec{v} = |\\vec{u}| \\cdot |\\vec{v}| \\cdot \\cos(\\vec{u}, \\vec{v})$.',
              '**Hệ quả quan trọng:** $\\vec{u} \\perp \\vec{v} \\Leftrightarrow \\vec{u} \\cdot \\vec{v} = 0$; bình phương vô hướng $\\vec{u}^2 = \\vec{u}\\cdot\\vec{u} = |\\vec{u}|^2$.',
            ],
            sampleExample: {
              problem: 'Cho tam giác đều $ABC$ cạnh $a$. Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ và $\\overrightarrow{AB}\\cdot\\overrightarrow{BC}$.',
              solution: 'Ta có $(\\overrightarrow{AB}, \\overrightarrow{AC}) = 60^\\circ \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = a\\cdot a\\cdot\\cos 60^\\circ = \\frac{a^2}{2}$. Còn $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 180^\\circ - 60^\\circ = 120^\\circ \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{BC} = a\\cdot a\\cdot\\cos 120^\\circ = -\\frac{a^2}{2}$.',
            },
          },
          {
            title: '2. Biểu thức tọa độ, tính chất và ứng dụng vật lí',
            content: 'Cho hai vectơ $\\vec{u} = (x; y)$ và $\\vec{v} = (x\'; y\')$ trong mặt phẳng tọa độ $Oxy$. Khi đó tích vô hướng của chúng là:',
            bulletPoints: [
              '$\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$.',
              '**Tính chất:** Giao hoán ($\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}$); Phân phối ($\\vec{u}\\cdot(\\vec{v} \\pm \\vec{w}) = \\vec{u}\\cdot\\vec{v} \\pm \\vec{u}\\cdot\\vec{w}$); $(k\\vec{u})\\cdot\\vec{v} = k(\\vec{u}\\cdot\\vec{v})$.',
              '**Hằng đẳng thức:** $(\\vec{u} \\pm \\vec{v})^2 = \\vec{u}^2 \\pm 2\\vec{u}\\cdot\\vec{v} + \\vec{v}^2$; $\\quad (\\vec{u} + \\vec{v})\\cdot(\\vec{u} - \\vec{v}) = \\vec{u}^2 - \\vec{v}^2$.',
              '**Ứng dụng vật lí:** Công cơ học $A$ sinh bởi lực không đổi $\\vec{F}$ khi làm vật dịch chuyển theo vectơ $\\vec{d}$ là $A = \\vec{F} \\cdot \\vec{d} = |\\vec{F}|\\cdot|\\vec{d}|\\cdot\\cos(\\vec{F}, \\vec{d})$ (đơn vị Jun — $\\text{J}$).',
            ],
          },
        ],
        exerciseTypes: [
          {
            id: 'c4-b11-dang-1',
            title: 'Dạng 1. Tính tích vô hướng, góc và độ dài theo phương pháp hình học',
            method: [
              'Đưa hai vectơ về chung điểm đầu để xác định đúng góc $(\\vec{u}, \\vec{v}) \\in [0^\\circ; 180^\\circ]$, sau đó áp dụng $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos(\\vec{u}, \\vec{v})$.',
              'Với biểu thức phức tạp, phân tích qua cặp vectơ cạnh có sẵn độ dài và góc, rồi khai triển theo tính chất phân phối hoặc bình phương vô hướng $|\\vec{a} \\pm \\vec{b}|^2 = \\vec{a}^2 \\pm 2\\vec{a}\\cdot\\vec{b} + \\vec{b}^2$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Cho tam giác đều $ABC$ cạnh bằng $a$. Tính giá trị biểu thức:\n$$P = (\\overrightarrow{AB} + 2\\overrightarrow{AC}) \\cdot (\\overrightarrow{AB} - 3\\overrightarrow{BC}).$$',
                solution: 'Thay $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$, ta có:\n$$\\overrightarrow{AB} - 3\\overrightarrow{BC} = \\overrightarrow{AB} - 3(\\overrightarrow{AC} - \\overrightarrow{AB}) = 4\\overrightarrow{AB} - 3\\overrightarrow{AC}.$$\nSuy ra:\n$$P = (\\overrightarrow{AB} + 2\\overrightarrow{AC}) \\cdot (4\\overrightarrow{AB} - 3\\overrightarrow{AC}) = 4\\overrightarrow{AB}^2 + 5\\overrightarrow{AB}\\cdot\\overrightarrow{AC} - 6\\overrightarrow{AC}^2.$$\nVì $\\triangle ABC$ đều cạnh $a$ nên $\\overrightarrow{AB}^2 = \\overrightarrow{AC}^2 = a^2$ và $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = a\\cdot a\\cdot\\cos 60^\\circ = \\frac{a^2}{2}$.\nDo đó:\n$$P = 4a^2 + 5\\cdot\\frac{a^2}{2} - 6a^2 = \\frac{a^2}{2}.$$',
                diagramType: 'equilateral_vector',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Cho hai vectơ $\\vec{a}, \\vec{b}$ thỏa mãn $|\\vec{a}| = |\\vec{b}| = 1$ và $|2\\vec{a} - 3\\vec{b}| = 3$. Tính $\\cos(\\vec{a}, \\vec{b})$.',
                solution: 'Bình phương hai vế của đẳng thức $|2\\vec{a} - 3\\vec{b}| = 3$:\n$$(2\\vec{a} - 3\\vec{b})^2 = 9 \\Leftrightarrow 4|\\vec{a}|^2 - 12\\vec{a}\\cdot\\vec{b} + 9|\\vec{b}|^2 = 9.$$\nThay $|\\vec{a}| = |\\vec{b}| = 1$ vào phương trình trên:\n$$4\\cdot 1 - 12\\vec{a}\\cdot\\vec{b} + 9\\cdot 1 = 9 \\Leftrightarrow 12\\vec{a}\\cdot\\vec{b} = 4 \\Leftrightarrow \\vec{a}\\cdot\\vec{b} = \\frac{1}{3}.$$\nSuy ra $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|} = \\frac{1/3}{1\\cdot 1} = \\frac{1}{3}$.',
                diagramType: 'vector_rules',
              },
            ],
          },
          {
            id: 'c4-b11-dang-2',
            title: 'Dạng 2. Biểu thức tọa độ tích vô hướng, góc, vuông góc và hình chiếu',
            method: [
              'Sử dụng $\\vec{u}\\cdot\\vec{v} = xx\' + yy\'$ để tính tích vô hướng, xét điều kiện vuông góc ($xx\' + yy\' = 0$) và tính côsin góc.',
              'Tìm hình chiếu vuông góc $H$ của $A$ lên đường thẳng $BC$: giải hệ $\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0$ và $\\overrightarrow{BH}, \\overrightarrow{BC}$ cùng phương.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $OAB$ với $O(0; 0)$, $A(1; 3)$ và $B(4; 2)$. Tính chu vi và diện tích của tam giác $OAB$.',
                solution: 'Ta có $\\overrightarrow{OA} = (1; 3)$, $\\overrightarrow{OB} = (4; 2)$ và $\\overrightarrow{AB} = (3; -1)$.\n- Độ dài các cạnh: $OA = \\sqrt{1^2 + 3^2} = \\sqrt{10}$; $AB = \\sqrt{3^2 + (-1)^2} = \\sqrt{10}$; $OB = \\sqrt{4^2 + 2^2} = 2\\sqrt{5}$.\nChu vi tam giác $OAB$ là $2p = OA + AB + OB = 2\\sqrt{10} + 2\\sqrt{5}$.\n- Xét tích vô hướng $\\overrightarrow{AO}\\cdot\\overrightarrow{AB} = (-1)\\cdot 3 + (-3)(-1) = 0 \\Rightarrow AO \\perp AB$.\nVậy $\\triangle OAB$ vuông cân tại $A$, có diện tích là:\n$$S_{\\triangle OAB} = \\frac{1}{2}OA\\cdot AB = \\frac{1}{2}\\sqrt{10}\\cdot\\sqrt{10} = 5.$$',
                diagramType: 'vector_plane',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(-1; 2)$, $B(3; 0)$ và $C(1; 4)$. Tìm tọa độ hình chiếu vuông góc $H$ của đỉnh $A$ lên đường thẳng $BC$.',
                solution: 'Ta có $\\overrightarrow{BC} = (-2; 4)$.\nVì $H$ thuộc đường thẳng $BC$ nên $\\overrightarrow{BH} = t\\overrightarrow{BC} = (-2t; 4t)$, suy ra tọa độ $H(3 - 2t;\\; 4t)$.\nKhi đó $\\overrightarrow{AH} = (4 - 2t;\\; 4t - 2)$.\nVì $AH \\perp BC$ nên $\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0$:\n$$(-2)(4 - 2t) + 4(4t - 2) = 0 \\Leftrightarrow -8 + 4t + 16t - 8 = 0 \\Leftrightarrow 20t = 16 \\Leftrightarrow t = \\frac{4}{5}.$$\nThay $t = \\frac{4}{5}$ vào tọa độ $H$, ta được $H\\left(\\frac{7}{5};\\; \\frac{16}{5}\\right)$.',
                diagramType: 'vector_plane',
              },
            ],
          },
          {
            id: 'c4-b11-dang-3',
            title: 'Dạng 3. Toán thực tế tính công cơ học bằng tích vô hướng',
            method: [
              'Áp dụng công thức $A = \\vec{F}\\cdot\\vec{d} = |\\vec{F}|\\cdot|\\vec{d}|\\cdot\\cos(\\vec{F}, \\vec{d})$ (hoặc $A = F_x d_x + F_y d_y$ nếu lực và độ dịch chuyển cho theo tọa độ).',
              'Với lực không đổi trên đường gấp khúc $M \\to N \\to P$, tổng công bằng $A = \\vec{F}\\cdot\\overrightarrow{MN} + \\vec{F}\\cdot\\overrightarrow{NP} = \\vec{F}\\cdot\\overrightarrow{MP}$.',
            ],
            examples: [
              {
                title: 'Ví dụ 1',
                problem: 'Một người đẩy một xe hàng trên mặt sàn phẳng đi được quãng đường $200\\text{ m}$ bằng một lực không đổi $\\vec{F}$ có độ lớn $60\\text{ N}$, hướng lực hợp với phương dịch chuyển một góc $60^\\circ$. Tính công $A$ sinh bởi lực $\\vec{F}$.',
                solution: 'Công cơ học do lực $\\vec{F}$ thực hiện trên quãng đường $d = 200\\text{ m}$ là:\n$$A = \\vec{F}\\cdot\\vec{d} = |\\vec{F}|\\cdot|\\vec{d}|\\cdot\\cos 60^\\circ = 60 \\times 200 \\times \\frac{1}{2} = 6000\\text{ (J)}.$$',
                diagramType: 'vector_rules',
              },
              {
                title: 'Ví dụ 2',
                problem: 'Trong mặt phẳng tọa độ $Oxy$ (đơn vị mét), một vật di chuyển thẳng từ $M(1; 0)$ đến $N(3; 2)$ rồi tiếp tục đi thẳng đến $P(6; 4)$ dưới tác dụng của một lực không đổi $\\vec{F} = (4; 3)$ (đơn vị Niutơn). Tính tổng công $A$ của lực $\\vec{F}$ trên cả hai đoạn đường.',
                solution: 'Ta có các vectơ dịch chuyển $\\overrightarrow{MN} = (2; 2)$ và $\\overrightarrow{NP} = (3; 2)$.\nTheo tính chất phân phối của tích vô hướng:\n$$A = \\vec{F}\\cdot\\overrightarrow{MN} + \\vec{F}\\cdot\\overrightarrow{NP} = \\vec{F}\\cdot(\\overrightarrow{MN} + \\overrightarrow{NP}) = \\vec{F}\\cdot\\overrightarrow{MP}.$$\nVới $\\overrightarrow{MP} = (6 - 1;\\; 4 - 0) = (5; 4)$, ta tính được:\n$$A = 4\\cdot 5 + 3\\cdot 4 = 20 + 12 = 32\\text{ (J)}.$$',
                diagramType: 'vector_plane',
              },
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 4.21 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, hãy tính góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ trong mỗi trường hợp sau:\na) $\\vec{a} = (-3; 1)$, $\\vec{b} = (2; 6)$;\nb) $\\vec{a} = (3; 1)$, $\\vec{b} = (2; 4)$;\nc) $\\vec{a} = (-\\sqrt{2}; 1)$, $\\vec{b} = (2; -\\sqrt{2})$.',
            hint: 'Sử dụng công thức $\\cos(\\vec{a}, \\vec{b}) = \\frac{x_1 x_2 + y_1 y_2}{\\sqrt{x_1^2 + y_1^2}\\sqrt{x_2^2 + y_2^2}}$.',
            solution: 'a) $\\vec{a} \\cdot \\vec{b} = (-3)\\cdot 2 + 1 \\cdot 6 = -6 + 6 = 0$.\nDo đó $\\vec{a} \\perp \\vec{b}$, suy ra $(\\vec{a}, \\vec{b}) = 90^\\circ$.\n\nb) Ta có:\n$$\\cos(\\vec{a}, \\vec{b}) = \\frac{3\\cdot 2 + 1\\cdot 4}{\\sqrt{3^2 + 1^2}\\cdot\\sqrt{2^2 + 4^2}} = \\frac{10}{\\sqrt{10}\\cdot\\sqrt{20}} = \\frac{10}{10\\sqrt{2}} = \\frac{\\sqrt{2}}{2}.$$\nSuy ra $(\\vec{a}, \\vec{b}) = 45^\\circ$.\n\nc) Ta có:\n$$\\cos(\\vec{a}, \\vec{b}) = \\frac{(-\\sqrt{2})\\cdot 2 + 1\\cdot(-\\sqrt{2})}{\\sqrt{(-\\sqrt{2})^2 + 1^2}\\cdot\\sqrt{2^2 + (-\\sqrt{2})^2}} = \\frac{-3\\sqrt{2}}{\\sqrt{3}\\cdot\\sqrt{6}} = \\frac{-3\\sqrt{2}}{3\\sqrt{2}} = -1.$$\nSuy ra $(\\vec{a}, \\vec{b}) = 180^\\circ$.',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.22 SGK',
            question: 'Tìm điều kiện của hai vectơ khác $\\vec{0}$ là $\\vec{u}$ và $\\vec{v}$ để:\na) $\\vec{u} \\cdot \\vec{v} = |\\vec{u}|\\cdot|\\vec{v}|$;\nb) $\\vec{u} \\cdot \\vec{v} = -|\\vec{u}|\\cdot|\\vec{v}|$.',
            hint: 'Từ định nghĩa $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos(\\vec{u}, \\vec{v})$, rút ra giá trị của $\\cos(\\vec{u}, \\vec{v})$.',
            solution: 'Vì $\\vec{u} \\ne \\vec{0}$ và $\\vec{v} \\ne \\vec{0}$ nên $|\\vec{u}|\\cdot|\\vec{v}| > 0$.\n\na) $\\vec{u} \\cdot \\vec{v} = |\\vec{u}|\\cdot|\\vec{v}| \\Leftrightarrow |\\vec{u}|\\cdot|\\vec{v}|\\cdot\\cos(\\vec{u}, \\vec{v}) = |\\vec{u}|\\cdot|\\vec{v}| \\Leftrightarrow \\cos(\\vec{u}, \\vec{v}) = 1 \\Leftrightarrow (\\vec{u}, \\vec{v}) = 0^\\circ$.\nVậy điều kiện là $\\vec{u}$ và $\\vec{v}$ **cùng hướng**.\n\nb) $\\vec{u} \\cdot \\vec{v} = -|\\vec{u}|\\cdot|\\vec{v}| \\Leftrightarrow \\cos(\\vec{u}, \\vec{v}) = -1 \\Leftrightarrow (\\vec{u}, \\vec{v}) = 180^\\circ$.\nVậy điều kiện là $\\vec{u}$ và $\\vec{v}$ **ngược hướng**.',
            difficulty: 'NB',
            diagramType: 'vector_rules',
          },
          {
            number: 'Bài 4.23 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(1; 2)$, $B(-4; 3)$. Gọi $M(t; 0)$ là một điểm thuộc trục hoành $Ox$.\na) Tính $\\overrightarrow{AM} \\cdot \\overrightarrow{BM}$ theo $t$.\nb) Tính $t$ để góc $\\widehat{AMB} = 90^\\circ$.',
            hint: 'Tính tọa độ $\\overrightarrow{AM}, \\overrightarrow{BM}$ theo $t$ rồi nhân vô hướng. Câu b giải phương trình $\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = 0$.',
            solution: 'a) Ta có tọa độ hai vectơ:\n- $\\overrightarrow{AM} = (t - 1;\\; -2)$.\n- $\\overrightarrow{BM} = (t + 4;\\; -3)$.\nSuy ra tích vô hướng:\n$$\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = (t - 1)(t + 4) + (-2)(-3) = (t^2 + 3t - 4) + 6 = t^2 + 3t + 2.$$\n\nb) Góc $\\widehat{AMB} = 90^\\circ \\Leftrightarrow \\overrightarrow{AM} \\perp \\overrightarrow{BM} \\Leftrightarrow \\overrightarrow{AM} \\cdot \\overrightarrow{BM} = 0$:\n$$t^2 + 3t + 2 = 0 \\Leftrightarrow (t + 1)(t + 2) = 0 \\Leftrightarrow \\left[\\begin{array}{l} t = -1 \\\\ t = -2 \\end{array}\\right..$$\nVậy $t = -1$ hoặc $t = -2$ (tức $M(-1; 0)$ hoặc $M(-2; 0)$).',
            difficulty: 'TH',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.24 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho ba điểm không thẳng hàng $A(-4; 1)$, $B(2; 4)$ và $C(2; -2)$.\na) Giải tam giác $ABC$.\nb) Tìm tọa độ trực tâm $H$ của tam giác $ABC$.',
            hint: 'Câu a tính tọa độ các cạnh $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{BC}$, suy ra độ dài 3 cạnh và dùng tích vô hướng tính góc. Câu b giải hệ $\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=0$ và $\\overrightarrow{BH}\\cdot\\overrightarrow{AC}=0$.',
            solution: 'a) Tính tọa độ và độ dài các cạnh:\n- $\\overrightarrow{BC} = (0; -6) \\Rightarrow a = BC = 6$.\n- $\\overrightarrow{AC} = (6; -3) \\Rightarrow b = AC = \\sqrt{6^2 + (-3)^2} = 3\\sqrt{5}$.\n- $\\overrightarrow{AB} = (6; 3) \\Rightarrow c = AB = \\sqrt{6^2 + 3^2} = 3\\sqrt{5}$.\nTa thấy $\\triangle ABC$ cân tại $A$ (vì $AB = AC = 3\\sqrt{5}$).\nTính góc $\\widehat{A}$:\n$$\\cos A = \\frac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{AB\\cdot AC} = \\frac{6\\cdot 6 + 3(-3)}{3\\sqrt{5}\\cdot 3\\sqrt{5}} = \\frac{27}{45} = \\frac{3}{5} = 0{,}6 \\Rightarrow \\widehat{A} \\approx 53^\\circ 8\'.$$\nVì $\\triangle ABC$ cân tại $A$ nên:\n$$\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - \\widehat{A}}{2} \\approx 63^\\circ 26\'.$$\n\nb) Gọi $H(x; y)$ là trực tâm $\\triangle ABC$. Ta có $\\overrightarrow{AH} = (x + 4; y - 1)$ và $\\overrightarrow{BH} = (x - 2; y - 4)$.\nĐiều kiện trực tâm:\n$$\\begin{cases} \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0 \\\\ \\overrightarrow{BH} \\cdot \\overrightarrow{AC} = 0 \\end{cases} \\Leftrightarrow \\begin{cases} 0(x + 4) - 6(y - 1) = 0 \\\\ 6(x - 2) - 3(y - 4) = 0 \\end{cases} \\Leftrightarrow \\begin{cases} y = 1 \\\\ 6x - 12 - 3(1 - 4) = 0 \\end{cases} \\Leftrightarrow \\begin{cases} y = 1 \\\\ x = \\dfrac{1}{2} \\end{cases}.$$\nVậy tọa độ trực tâm là $H\\left(\\frac{1}{2}; 1\\right)$.',
            difficulty: 'VD',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.25 SGK',
            question: 'Chứng minh rằng với mọi tam giác $ABC$, ta có công thức diện tích:\n$$S_{ABC} = \\frac{1}{2}\\sqrt{\\overrightarrow{AB}^2 \\cdot \\overrightarrow{AC}^2 - (\\overrightarrow{AB} \\cdot \\overrightarrow{AC})^2}.$$',
            hint: 'Xuất phát từ $S_{ABC} = \\frac{1}{2} AB \\cdot AC \\cdot \\sin A$ và dùng hệ thức $\\sin^2 A = 1 - \\cos^2 A$.',
            solution: 'Ta có diện tích tam giác $ABC$ là $S_{ABC} = \\frac{1}{2}AB \\cdot AC \\cdot \\sin A$ (với $\\sin A > 0$).\nBình phương hai vế và sử dụng $\\sin^2 A = 1 - \\cos^2 A$:\n$$S_{ABC}^2 = \\frac{1}{4} AB^2 \\cdot AC^2 \\cdot \\sin^2 A = \\frac{1}{4} AB^2 \\cdot AC^2 (1 - \\cos^2 A)$$\n$$= \\frac{1}{4}\\left[AB^2 \\cdot AC^2 - (AB \\cdot AC \\cdot \\cos A)^2\\right].$$\nVì $AB^2 = \\overrightarrow{AB}^2$, $AC^2 = \\overrightarrow{AC}^2$ và $AB \\cdot AC \\cdot \\cos A = \\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ nên:\n$$S_{ABC}^2 = \\frac{1}{4}\\left[\\overrightarrow{AB}^2 \\cdot \\overrightarrow{AC}^2 - (\\overrightarrow{AB} \\cdot \\overrightarrow{AC})^2\\right].$$\nLấy căn bậc hai hai vế (do $S_{ABC} > 0$) ta được:\n$$S_{ABC} = \\frac{1}{2}\\sqrt{\\overrightarrow{AB}^2 \\cdot \\overrightarrow{AC}^2 - (\\overrightarrow{AB} \\cdot \\overrightarrow{AC})^2} \\quad \\text{(đpcm)}.$$',
            difficulty: 'VD',
            diagramType: 'triangle_vector',
          },
          {
            number: 'Bài 4.26 SGK',
            question: 'Cho tam giác $ABC$ có trọng tâm $G$. Chứng minh rằng với mọi điểm $M$, ta luôn có:\n$$MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2.$$',
            hint: 'Viết $MA^2 = \\overrightarrow{MA}^2 = (\\overrightarrow{MG} + \\overrightarrow{GA})^2$, khai triển tương tự cho $MB^2, MC^2$ rồi cộng vế theo vế.',
            solution: 'Chèn điểm $G$ vào từng bình phương độ dài:\n- $MA^2 = \\overrightarrow{MA}^2 = (\\overrightarrow{MG} + \\overrightarrow{GA})^2 = MG^2 + 2\\overrightarrow{MG}\\cdot\\overrightarrow{GA} + GA^2$.\n- $MB^2 = \\overrightarrow{MB}^2 = (\\overrightarrow{MG} + \\overrightarrow{GB})^2 = MG^2 + 2\\overrightarrow{MG}\\cdot\\overrightarrow{GB} + GB^2$.\n- $MC^2 = \\overrightarrow{MC}^2 = (\\overrightarrow{MG} + \\overrightarrow{GC})^2 = MG^2 + 2\\overrightarrow{MG}\\cdot\\overrightarrow{GC} + GC^2$.\n\nCộng vế theo vế ba đẳng thức trên:\n$$MA^2 + MB^2 + MC^2 = 3MG^2 + 2\\overrightarrow{MG}\\cdot(\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}) + GA^2 + GB^2 + GC^2.$$\nVì $G$ là trọng tâm $\\triangle ABC$ nên $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.\nDo đó:\n$$MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2 \\quad \\text{(đpcm)}.$$\n*Hệ quả:* $MA^2 + MB^2 + MC^2$ đạt giá trị nhỏ nhất khi và chỉ khi $M \\equiv G$.',
            difficulty: 'VD',
            diagramType: 'triangle_vector',
          },
          {
            number: 'Bài tập thực tế 4.12',
            question: 'Một người kéo một kiện hàng đi quãng đường thẳng $50\\text{ m}$ trên mặt sàn ngang bằng một lực không đổi $\\vec{F}$ có độ lớn $20\\text{ N}$. Biết dây kéo hợp với phương chuyển động ngang một góc $60^\\circ$. Tính công $A$ sinh bởi lực $\\vec{F}$.',
            hint: 'Áp dụng công thức công cơ học $A = \\vec{F} \\cdot \\vec{d} = |\\vec{F}|\\cdot|\\vec{d}|\\cdot\\cos(\\vec{F}, \\vec{d})$.',
            solution: 'Công sinh bởi lực $\\vec{F}$ là:\n$$A = \\vec{F} \\cdot \\vec{d} = |\\vec{F}| \\cdot |\\vec{d}| \\cdot \\cos 60^\\circ = 20 \\cdot 50 \\cdot \\frac{1}{2} = 500\\text{ (J)}.$$\nVậy lực $\\vec{F}$ thực hiện một công bằng $500\\text{ J}$.',
            difficulty: 'NB',
            diagramType: 'vector_rules',
          },
          {
            number: 'Bài tập thực tế 4.13',
            question: 'Một máy bay đang bay theo hướng Đông với vận tốc riêng $650\\text{ km/h}$ thì gặp luồng gió thổi theo hướng Đông Bắc (hợp với hướng bay một góc $45^\\circ$) với vận tốc $35\\text{ km/h}$. Tính vận tốc thực tế của máy bay so với mặt đất (làm tròn đến hàng phần mười).',
            hint: 'Vận tốc thực tế $\\vec{v} = \\overrightarrow{v_1} + \\overrightarrow{v_2}$. Dùng bình phương vô hướng $|\\vec{v}|^2 = (\\overrightarrow{v_1} + \\overrightarrow{v_2})^2 = v_1^2 + v_2^2 + 2v_1 v_2 \\cos 45^\\circ$.',
            solution: 'Gọi $\\overrightarrow{v_1}$ là vectơ vận tốc riêng của máy bay ($|\\overrightarrow{v_1}| = 650\\text{ km/h}$) và $\\overrightarrow{v_2}$ là vectơ vận tốc gió ($|\\overrightarrow{v_2}| = 35\\text{ km/h}$).\nGóc giữa hai vectơ là $(\\overrightarrow{v_1}, \\overrightarrow{v_2}) = 45^\\circ$.\nVận tốc thực tế của máy bay là $\\vec{v} = \\overrightarrow{v_1} + \\overrightarrow{v_2}$. Ta có:\n$$|\\vec{v}|^2 = (\\overrightarrow{v_1} + \\overrightarrow{v_2})^2 = |\\overrightarrow{v_1}|^2 + |\\overrightarrow{v_2}|^2 + 2|\\overrightarrow{v_1}|\\cdot|\\overrightarrow{v_2}|\\cdot\\cos 45^\\circ$$\n$$= 650^2 + 35^2 + 2 \\cdot 650 \\cdot 35 \\cdot \\frac{\\sqrt{2}}{2} = 423725 + 22750\\sqrt{2} \\approx 455898{,}36.$$\nSuy ra $|\\vec{v}| \\approx \\sqrt{455898{,}36} \\approx 675{,}2\\text{ km/h}$.',
            difficulty: 'VD',
            diagramType: 'parallelogram_vector',
          },
        ],
      },
      {
        id: 'bai-cuoi-chuong-4',
        number: 'Ôn IV',
        title: 'Bài tập cuối chương IV',
        summary: 'Tổng hợp toàn bộ kiến thức Chương IV (Vectơ): khái niệm vectơ, tổng – hiệu, tích với một số, trung điểm – trọng tâm, hệ tọa độ $Oxy$, tích vô hướng, tìm trực tâm – tâm ngoại tiếp – cực trị vectơ và ứng dụng vật lí.',
        diagramType: 'vector_plane',
        proTips: [
          'Chèn điểm là kỹ thuật vạn năng trong hình học vectơ: chèn trung điểm $M$ khi có $\\overrightarrow{AB} + \\overrightarrow{AC}$, chèn trọng tâm $G$ khi có tổng $3$ đỉnh.',
          'Tìm cực trị tọa độ trên trục $Ox$ hoặc $Oy$: dùng tính chất hình chiếu vuông góc cho bài toán $|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}+\\gamma\\overrightarrow{MC}|_{\\min}$ và tính chất đối xứng qua trục cho bài toán $MA + MB$ nhỏ nhất.',
          'Trong bài toán tìm trực tâm $H$ và tâm ngoại tiếp $I$, hãy luôn kiểm tra lại bằng đường thẳng Euler: $\\overrightarrow{GH} = -2\\overrightarrow{GI}$.',
        ],
        commonMistakes: [
          'Nhầm lẫn hướng của trọng lực khi tính công lên dốc: khi vật đi LÊN dốc nghiêng $\\alpha$, góc giữa trọng lực $\\vec{P}$ (hướng thẳng đứng xuống dưới) và vectơ dịch chuyển là $90^\\circ + \\alpha$, nên công trọng lực mang giá trị ÂM (công cản).',
          'Quên kiểm tra vị trí tương đối của hai điểm $A, B$ so với trục $Ox$ (cùng phía hay khác phía) khi tìm $E \\in Ox$ để $EA + EB$ nhỏ nhất.',
        ],
        keyFormulas: [
          {
            name: 'Các quy tắc hình học cốt lõi',
            formula: '\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC};\\; \\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB};\\; \\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}=3\\overrightarrow{OG}',
            note: 'Nền tảng cho mọi bài toán chứng minh đẳng thức và phân tích vectơ.',
          },
          {
            name: 'Hệ tọa độ Oxy & Tích vô hướng',
            formula: '\\vec{u}\\cdot\\vec{v} = xx\' + yy\'; \\quad \\vec{u} \\perp \\vec{v} \\Leftrightarrow xx\' + yy\' = 0; \\quad \\vec{u} \\parallel \\vec{v} \\Leftrightarrow xy\' - x\'y = 0',
            note: 'Phân biệt rõ điều kiện vuông góc (dấu cộng) và điều kiện cùng phương (tích chéo bằng 0).',
          },
        ],
        theorySections: [
          {
            title: 'Hệ thống hóa 5 mảng kiến thức trọng tâm Chương IV',
            content: 'Chương IV liên kết chặt chẽ giữa hình học thuần túy, đại số tọa độ và các bài toán tổng hợp lực – công cơ học trong Vật lí:',
            bulletPoints: [
              '**Bài 7:** Vectơ, độ dài, cùng phương, cùng hướng, bằng nhau, vectơ-không $\\vec{0}$.',
              '**Bài 8:** Quy tắc ba điểm, quy tắc hình bình hành, vectơ đối và quy tắc hiệu.',
              '**Bài 9:** Tích $k\\vec{a}$, hệ thức trung điểm – trọng tâm, điều kiện thẳng hàng và phân tích vectơ.',
              '**Bài 10:** Tọa độ vectơ, tọa độ điểm, biểu thức tọa độ các phép toán, trung điểm, trọng tâm, khoảng cách.',
              '**Bài 11:** Góc giữa hai vectơ, tích vô hướng $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos(\\vec{u},\\vec{v}) = xx\' + yy\'$, vuông góc và công cơ học.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 4.27 SGK',
            question:
              '**(A – Trắc nghiệm)** Trong mặt phẳng tọa độ, cặp vectơ nào sau đây có cùng phương?\nA. $\\vec{u} = (2; 3)$ và $\\vec{v} = \\left(\\frac{1}{2}; 6\\right)$.\nB. $\\vec{a} = (\\sqrt{2}; 6)$ và $\\vec{b} = (1; 3\\sqrt{2})$.\nC. $\\vec{i} = (0; 1)$ và $\\vec{j} = (1; 0)$.\nD. $\\vec{c} = (1; 3)$ và $\\vec{d} = (2; -6)$.',
            hint: 'Hai vectơ $\\vec{u} = (x_1; y_1)$ và $\\vec{v} = (x_2; y_2)$ cùng phương khi và chỉ khi $x_1 y_2 - x_2 y_1 = 0$ (hoặc $\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$ nếu $x_2, y_2 \\ne 0$).',
            solution:
              'Kiểm tra từng cặp vectơ:\n- **Đáp án A:** $\\frac{2}{1/2} = 4 \\ne \\frac{3}{6} = \\frac{1}{2}$ nên $\\vec{u}, \\vec{v}$ không cùng phương.\n- **Đáp án B:** Ta có $\\frac{\\sqrt{2}}{1} = \\sqrt{2}$ và $\\frac{6}{3\\sqrt{2}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$ (tức $\\vec{a} = \\sqrt{2}\\vec{b}$), suy ra $\\vec{a}$ và $\\vec{b}$ cùng phương.\n- **Đáp án C:** $0\\cdot 0 - 1\\cdot 1 = -1 \\ne 0$ nên $\\vec{i}, \\vec{j}$ không cùng phương (chúng vuông góc).\n- **Đáp án D:** $\\frac{1}{2} \\ne \\frac{3}{-6} = -\\frac{1}{2}$ nên $\\vec{c}, \\vec{d}$ không cùng phương.\n\n**Chọn B.**',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.28 SGK',
            question:
              '**(A – Trắc nghiệm)** Trong mặt phẳng tọa độ, cặp vectơ nào sau đây vuông góc với nhau?\nA. $\\vec{u} = (2; 3)$ và $\\vec{v} = (4; 6)$.\nB. $\\vec{a} = (1; -1)$ và $\\vec{b} = (-1; 1)$.\nC. $\\vec{z} = (a; b)$ và $\\vec{t} = (-b; a)$.\nD. $\\vec{n} = (1; 1)$ và $\\vec{k} = (2; 0)$.',
            hint: 'Hai vectơ $\\vec{u} = (x_1; y_1)$ và $\\vec{v} = (x_2; y_2)$ vuông góc khi và chỉ khi tích vô hướng $\\vec{u}\\cdot\\vec{v} = x_1 x_2 + y_1 y_2 = 0$.',
            solution:
              'Tính tích vô hướng từng cặp:\n- **Đáp án A:** $\\vec{u}\\cdot\\vec{v} = 2\\cdot 4 + 3\\cdot 6 = 26 \\ne 0$.\n- **Đáp án B:** $\\vec{a}\\cdot\\vec{b} = 1\\cdot(-1) + (-1)\\cdot 1 = -2 \\ne 0$.\n- **Đáp án C:** $\\vec{z}\\cdot\\vec{t} = a\\cdot(-b) + b\\cdot a = -ab + ab = 0 \\Rightarrow \\vec{z} \\perp \\vec{t}$.\n- **Đáp án D:** $\\vec{n}\\cdot\\vec{k} = 1\\cdot 2 + 1\\cdot 0 = 2 \\ne 0$.\n\n**Chọn C.**',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.29 SGK',
            question:
              '**(A – Trắc nghiệm)** Trong mặt phẳng tọa độ, vectơ nào sau đây có độ dài bằng $1$?\nA. $\\vec{a} = (1; 1)$.\nB. $\\vec{b} = (1; -1)$.\nC. $\\vec{c} = \\left(2; \\frac{1}{2}\\right)$.\nD. $\\vec{d} = \\left(\\frac{1}{\\sqrt{2}}; \\frac{-1}{\\sqrt{2}}\\right)$.',
            hint: 'Áp dụng công thức độ dài vectơ $\\vec{u} = (x; y)$: $|\\vec{u}| = \\sqrt{x^2 + y^2}$.',
            solution:
              'Tính độ dài của từng vectơ:\n- **Đáp án A:** $|\\vec{a}| = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\ne 1$.\n- **Đáp án B:** $|\\vec{b}| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2} \\ne 1$.\n- **Đáp án C:** $|\\vec{c}| = \\sqrt{2^2 + \\left(\\frac{1}{2}\\right)^2} = \\frac{\\sqrt{17}}{2} \\ne 1$.\n- **Đáp án D:** $|\\vec{d}| = \\sqrt{\\left(\\frac{1}{\\sqrt{2}}\\right)^2 + \\left(\\frac{-1}{\\sqrt{2}}\\right)^2} = \\sqrt{\\frac{1}{2} + \\frac{1}{2}} = \\sqrt{1} = 1$.\n\n**Chọn D.**',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.30 SGK',
            question:
              '**(A – Trắc nghiệm)** Góc giữa vectơ $\\vec{a} = (1; -1)$ và vectơ $\\vec{b} = (-2; 0)$ có số đo bằng:\nA. $90^\\circ$.\nB. $0^\\circ$.\nC. $135^\\circ$.\nD. $45^\\circ$.',
            hint: 'Dùng công thức $\\cos(\\vec{a}, \\vec{b}) = \\frac{x_1 x_2 + y_1 y_2}{\\sqrt{x_1^2 + y_1^2}\\cdot\\sqrt{x_2^2 + y_2^2}}$.',
            solution:
              'Ta có:\n$$\\cos(\\vec{a}, \\vec{b}) = \\frac{1\\cdot(-2) + (-1)\\cdot 0}{\\sqrt{1^2 + (-1)^2}\\cdot\\sqrt{(-2)^2 + 0^2}} = \\frac{-2}{\\sqrt{2}\\cdot 2} = -\\frac{\\sqrt{2}}{2}.$$\nVì $0^\\circ \\le (\\vec{a}, \\vec{b}) \\le 180^\\circ$ nên $(\\vec{a}, \\vec{b}) = 135^\\circ$.\n\n**Chọn C.**',
            difficulty: 'NB',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.31 SGK',
            question:
              '**(A – Trắc nghiệm)** Khẳng định nào sau đây là đúng?\nA. $(\\vec{a}\\cdot\\vec{b})\\vec{c} = \\vec{a}(\\vec{b}\\cdot\\vec{c})$.\nB. $(\\vec{a}\\cdot\\vec{b})^2 = \\vec{a}^2\\cdot\\vec{b}^2$.\nC. $\\vec{a}\\cdot\\vec{b} = |\\vec{a}|\\cdot|\\vec{b}|\\sin(\\vec{a}, \\vec{b})$.\nD. $\\vec{a}\\cdot(\\vec{b} - \\vec{c}) = \\vec{a}\\cdot\\vec{b} - \\vec{a}\\cdot\\vec{c}$.',
            hint: 'Kiểm tra lại định nghĩa và các tính chất của tích vô hướng hai vectơ (chú ý tích vô hướng không có tính chất kết hợp dạng ở câu A).',
            solution:
              '- **A sai:** $(\\vec{a}\\cdot\\vec{b})\\vec{c}$ là một vectơ cùng phương với $\\vec{c}$, còn $\\vec{a}(\\vec{b}\\cdot\\vec{c})$ là một vectơ cùng phương với $\\vec{a}$; hai vectơ này nói chung không bằng nhau.\n- **B sai:** $(\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2 \\cos^2(\\vec{a}, \\vec{b}) \\le \\vec{a}^2\\cdot\\vec{b}^2$.\n- **C sai:** Công thức đúng là $\\vec{a}\\cdot\\vec{b} = |\\vec{a}|\\cdot|\\vec{b}|\\cos(\\vec{a}, \\vec{b})$.\n- **D đúng:** Đây là tính chất phân phối của tích vô hướng đối với phép trừ hai vectơ.\n\n**Chọn D.**',
            difficulty: 'NB',
            diagramType: 'vector_rules',
          },
          {
            number: 'Bài 4.32 SGK',
            question:
              '**(A – Trắc nghiệm)** Cho hình vuông $ABCD$ có cạnh $a$. Khẳng định nào sau đây là đúng?\nA. $(\\overrightarrow{AB}, \\overrightarrow{BD}) = 45^\\circ$.\nB. $\\overrightarrow{AC} \\cdot \\overrightarrow{BC} = a^2$.\nC. $\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = a^2\\sqrt{2}$.\nD. $\\overrightarrow{BA} \\cdot \\overrightarrow{BD} = -a^2$.',
            hint: 'Đưa các cặp vectơ về chung gốc để xác định đúng góc giữa chúng trong hình vuông $ABCD$ cạnh $a$ (đường chéo dài $a\\sqrt{2}$).',
            solution:
              'Xét hình vuông $ABCD$ cạnh $a$ có $AC = BD = a\\sqrt{2}$ và $AC \\perp BD$:\n- **A sai:** $(\\overrightarrow{AB}, \\overrightarrow{BD}) = 180^\\circ - (\\overrightarrow{BA}, \\overrightarrow{BD}) = 180^\\circ - 45^\\circ = 135^\\circ$.\n- **B đúng:** Ta có $(\\overrightarrow{AC}, \\overrightarrow{BC}) = (\\overrightarrow{CA}, \\overrightarrow{CB}) = \\widehat{ACB} = 45^\\circ$, suy ra:\n$$\\overrightarrow{AC}\\cdot\\overrightarrow{BC} = AC\\cdot BC\\cdot\\cos 45^\\circ = (a\\sqrt{2})\\cdot a\\cdot\\frac{\\sqrt{2}}{2} = a^2.$$\n- **C sai:** Vì $AC \\perp BD$ nên $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = 0$.\n- **D sai:** $(\\overrightarrow{BA}, \\overrightarrow{BD}) = \\widehat{ABD} = 45^\\circ$ nên $\\overrightarrow{BA}\\cdot\\overrightarrow{BD} = a\\cdot a\\sqrt{2}\\cdot\\cos 45^\\circ = a^2 \\ne -a^2$.\n\n**Chọn B.**',
            difficulty: 'TH',
            diagramType: 'square_vector',
          },
          {
            number: 'Bài 4.33 SGK',
            question:
              '**(B – Tự luận)** Trên cạnh $BC$ của tam giác $ABC$ lấy điểm $M$ sao cho $MB = 3MC$.\na) Tìm mối liên hệ giữa hai vectơ $\\overrightarrow{MB}$ và $\\overrightarrow{MC}$.\nb) Biểu thị vectơ $\\overrightarrow{AM}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.',
            hint: 'Câu a chú ý $M$ nằm trên đoạn $BC$ nên $\\overrightarrow{MB}, \\overrightarrow{MC}$ ngược hướng. Câu b chèn điểm $A$ vào đẳng thức câu a ($\\overrightarrow{MB} = \\overrightarrow{AB} - \\overrightarrow{AM}$, $\\overrightarrow{MC} = \\overrightarrow{AC} - \\overrightarrow{AM}$).',
            solution:
              'a) Vì điểm $M$ nằm trên cạnh (đoạn thẳng) $BC$ và $MB = 3MC$ nên hai vectơ $\\overrightarrow{MB}$ và $\\overrightarrow{MC}$ **ngược hướng**, đồng thời $|\\overrightarrow{MB}| = 3|\\overrightarrow{MC}|$.\nDo đó:\n$$\\overrightarrow{MB} = -3\\overrightarrow{MC}.$$\n\nb) Chèn điểm $A$ vào đẳng thức $\\overrightarrow{MB} = -3\\overrightarrow{MC}$, ta có:\n$$\\overrightarrow{AB} - \\overrightarrow{AM} = -3(\\overrightarrow{AC} - \\overrightarrow{AM})$$\n$$\\Leftrightarrow \\overrightarrow{AB} - \\overrightarrow{AM} = -3\\overrightarrow{AC} + 3\\overrightarrow{AM} \\Leftrightarrow 4\\overrightarrow{AM} = \\overrightarrow{AB} + 3\\overrightarrow{AC}$$\n$$\\Leftrightarrow \\overrightarrow{AM} = \\frac{1}{4}\\overrightarrow{AB} + \\frac{3}{4}\\overrightarrow{AC}.$$',
            difficulty: 'TH',
            diagramType: 'triangle_vector',
          },
          {
            number: 'Bài 4.34 SGK',
            question:
              '**(B – Tự luận)** Cho hình bình hành $ABCD$. Chứng minh rằng với mọi điểm $M$, ta có:\n$$\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB} + \\overrightarrow{MD}.$$',
            hint: 'Cách 1: Gọi $O$ là tâm hình bình hành $ABCD$ (trung điểm chung của $AC$ và $BD$) và dùng tính chất trung điểm. Cách 2: Chèn điểm $B$ và $D$ vào vế trái.',
            solution:
              '**Cách 1 (Dùng tâm hình bình hành):**\nGọi $O$ là giao điểm hai đường chéo của hình bình hành $ABCD$. Khi đó $O$ là trung điểm của cả $AC$ và $BD$.\nVới mọi điểm $M$, áp dụng tính chất trung điểm ta có:\n- $\\overrightarrow{MA} + \\overrightarrow{MC} = 2\\overrightarrow{MO}$.\n- $\\overrightarrow{MB} + \\overrightarrow{MD} = 2\\overrightarrow{MO}$.\nSuy ra $\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB} + \\overrightarrow{MD}$ (đpcm).\n\n**Cách 2 (Quy tắc ba điểm):**\nTa có:\n$$\\overrightarrow{MA} + \\overrightarrow{MC} = (\\overrightarrow{MB} + \\overrightarrow{BA}) + (\\overrightarrow{MD} + \\overrightarrow{DC}) = (\\overrightarrow{MB} + \\overrightarrow{MD}) + (\\overrightarrow{BA} + \\overrightarrow{DC}).$$\nVì $ABCD$ là hình bình hành nên $\\overrightarrow{AB} = \\overrightarrow{DC} \\Rightarrow \\overrightarrow{BA} + \\overrightarrow{DC} = \\vec{0}$.\nVậy $\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB} + \\overrightarrow{MD}$ (đpcm).',
            difficulty: 'TH',
            diagramType: 'parallelogram_vector',
          },
          {
            number: 'Bài 4.35 SGK',
            question:
              '**(B – Tự luận)** Trong mặt phẳng tọa độ $Oxy$, cho $A(2; 1)$, $B(-2; 5)$ và $C(-5; 2)$.\na) Tìm tọa độ của các vectơ $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$.\nb) Chứng minh rằng $A, B, C$ là ba đỉnh của một tam giác vuông. Tính diện tích và chu vi của tam giác đó.\nc) Tìm tọa độ trọng tâm $G$ của tam giác $ABC$.\nd) Tìm tọa độ của điểm $D$ sao cho tứ giác $BCAD$ là một hình bình hành.',
            hint: 'Câu b kiểm tra $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 0$. Câu d chú ý thứ tự đỉnh $BCAD$ là hình bình hành khi và chỉ khi $\\overrightarrow{BC} = \\overrightarrow{DA}$.',
            solution:
              'a) Tọa độ hai vectơ:\n- $\\overrightarrow{BA} = (2 - (-2);\\; 1 - 5) = (4; -4)$.\n- $\\overrightarrow{BC} = (-5 - (-2);\\; 2 - 5) = (-3; -3)$.\n\nb) Xét tích vô hướng:\n$$\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 4\\cdot(-3) + (-4)\\cdot(-3) = -12 + 12 = 0.$$\nSuy ra $\\overrightarrow{BA} \\perp \\overrightarrow{BC}$ (hai vectơ khác $\\vec{0}$ và vuông góc nên $A, B, C$ không thẳng hàng).\nVậy $\\triangle ABC$ là tam giác **vuông tại $B$**.\nĐộ dài các cạnh:\n- $BA = \\sqrt{4^2 + (-4)^2} = 4\\sqrt{2}$.\n- $BC = \\sqrt{(-3)^2 + (-3)^2} = 3\\sqrt{2}$.\n- $AC = \\sqrt{(-5 - 2)^2 + (2 - 1)^2} = \\sqrt{49 + 1} = 5\\sqrt{2}$.\nSuy ra:\n- **Chu vi:** $P = AB + BC + AC = 4\\sqrt{2} + 3\\sqrt{2} + 5\\sqrt{2} = 12\\sqrt{2}$.\n- **Diện tích:** $S = \\frac{1}{2}BA\\cdot BC = \\frac{1}{2}\\cdot 4\\sqrt{2}\\cdot 3\\sqrt{2} = 12$ (đvdt).\n\nc) Tọa độ trọng tâm $G$ của $\\triangle ABC$:\n$$x_G = \\frac{2 + (-2) + (-5)}{3} = -\\frac{5}{3}; \\quad y_G = \\frac{1 + 5 + 2}{3} = \\frac{8}{3} \\Rightarrow G\\left(-\\frac{5}{3};\\; \\frac{8}{3}\\right).$$\n\nd) Gọi $D(x_D; y_D)$. Tứ giác $BCAD$ là hình bình hành khi và chỉ khi $\\overrightarrow{DA} = \\overrightarrow{BC}$ (với $\\overrightarrow{DA} = (2 - x_D;\\; 1 - y_D)$ và $\\overrightarrow{BC} = (-3; -3)$):\n$$\\begin{cases} 2 - x_D = -3 \\\\ 1 - y_D = -3 \\end{cases} \\Leftrightarrow \\begin{cases} x_D = 5 \\\\ y_D = 4 \\end{cases}.$$\nVậy $D(5; 4)$.',
            difficulty: 'TH',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.36 SGK',
            question:
              '**(B – Tự luận)** Trong mặt phẳng tọa độ $Oxy$, cho $A(1; 2)$, $B(3; 4)$, $C(-1; -2)$ và $D(6; 5)$.\na) Tìm tọa độ của các vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$.\nb) Hãy giải thích tại sao các vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ cùng phương.\nc) Giả sử $E$ là điểm có tọa độ $(a; 1)$. Tìm $a$ để các vectơ $\\overrightarrow{AC}$ và $\\overrightarrow{BE}$ cùng phương.\nd) Với $a$ tìm được, hãy biểu thị vectơ $\\overrightarrow{AE}$ theo các vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.',
            hint: 'Câu b chỉ ra $\\overrightarrow{CD} = \\frac{7}{2}\\overrightarrow{AB}$. Câu c dùng điều kiện cùng phương của $\\overrightarrow{AC}$ và $\\overrightarrow{BE}$. Câu d giải hệ phương trình từ $\\overrightarrow{AE} = m\\overrightarrow{AB} + n\\overrightarrow{AC}$.',
            solution:
              'a) Tọa độ hai vectơ:\n- $\\overrightarrow{AB} = (3 - 1;\\; 4 - 2) = (2; 2)$.\n- $\\overrightarrow{CD} = (6 - (-1);\\; 5 - (-2)) = (7; 7)$.\n\nb) Ta thấy $\\overrightarrow{CD} = (7; 7) = \\frac{7}{2}(2; 2) = \\frac{7}{2}\\overrightarrow{AB}$ (hoặc $2\\cdot 7 - 2\\cdot 7 = 0$).\nVậy hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ cùng phương.\n\nc) Ta có $\\overrightarrow{AC} = (-1 - 1;\\; -2 - 2) = (-2; -4)$ và $\\overrightarrow{BE} = (a - 3;\\; 1 - 4) = (a - 3;\\; -3)$.\nHai vectơ $\\overrightarrow{AC}$ và $\\overrightarrow{BE}$ cùng phương khi và chỉ khi:\n$$(-2)\\cdot(-3) - (-4)(a - 3) = 0 \\Leftrightarrow 6 + 4a - 12 = 0 \\Leftrightarrow 4a = 6 \\Leftrightarrow a = \\frac{3}{2}.$$\n\nd) Với $a = \\frac{3}{2}$, ta có $E\\left(\\frac{3}{2}; 1\\right)$, suy ra $\\overrightarrow{AE} = \\left(\\frac{3}{2} - 1;\\; 1 - 2\\right) = \\left(\\frac{1}{2}; -1\\right)$.\nĐặt $\\overrightarrow{AE} = m\\overrightarrow{AB} + n\\overrightarrow{AC} = m(2; 2) + n(-2; -4) = (2m - 2n;\\; 2m - 4n)$.\nTa có hệ phương trình:\n$$\\begin{cases} 2m - 2n = \\dfrac{1}{2} \\\\ 2m - 4n = -1 \\end{cases} \\Leftrightarrow \\begin{cases} 2n = \\dfrac{3}{2} \\\\ 2m - 2n = \\dfrac{1}{2} \\end{cases} \\Leftrightarrow \\begin{cases} n = \\dfrac{3}{4} \\\\ m = 1 \\end{cases}.$$\nVậy $\\overrightarrow{AE} = \\overrightarrow{AB} + \\frac{3}{4}\\overrightarrow{AC}$.',
            difficulty: 'VD',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.37 SGK',
            question:
              '**(B – Tự luận)** Cho vectơ $\\vec{a} \\ne \\vec{0}$. Chứng minh rằng $\\frac{1}{|\\vec{a}|}\\vec{a}$ (còn được viết là $\\frac{\\vec{a}}{|\\vec{a}|}$) là một vectơ đơn vị, cùng hướng với vectơ $\\vec{a}$.',
            hint: 'Sử dụng định nghĩa tích của một số với một vectơ: $|k\\vec{a}| = |k|\\cdot|\\vec{a}|$, và nếu $k > 0$ thì $k\\vec{a}$ cùng hướng với $\\vec{a}$.',
            solution:
              'Vì $\\vec{a} \\ne \\vec{0}$ nên $|\\vec{a}| > 0$, suy ra số thực $k = \\frac{1}{|\\vec{a}|} > 0$.\nXét vectơ $\\vec{u} = \\frac{1}{|\\vec{a}|}\\vec{a}$:\n- **Về độ dài:**\n$$|\\vec{u}| = \\left|\\frac{1}{|\\vec{a}|}\\vec{a}\\right| = \\left|\\frac{1}{|\\vec{a}|}\\right|\\cdot|\\vec{a}| = \\frac{1}{|\\vec{a}|}\\cdot|\\vec{a}| = 1.$$\nDo đó $\\vec{u}$ là một **vectơ đơn vị**.\n- **Về hướng:** Vì $k = \\frac{1}{|\\vec{a}|} > 0$ nên $\\vec{u}$ **cùng hướng** với $\\vec{a}$.\n\nVậy $\\frac{1}{|\\vec{a}|}\\vec{a}$ là một vectơ đơn vị, cùng hướng với vectơ $\\vec{a}$ (đpcm).',
            difficulty: 'TH',
            diagramType: 'vector_rules',
          },
          {
            number: 'Bài 4.38 SGK',
            question:
              '**(B – Tự luận)** Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{u}$ với $|\\vec{a}| = 1$, $|\\vec{b}| = 1$ và $\\vec{a} \\perp \\vec{b}$. Xét một hệ trục tọa độ $Oxy$ với các vectơ đơn vị $\\vec{i} = \\vec{a}$, $\\vec{j} = \\vec{b}$. Chứng minh rằng:\na) Vectơ $\\vec{u}$ có tọa độ là $(\\vec{u}\\cdot\\vec{a};\\; \\vec{u}\\cdot\\vec{b})$.\nb) $\\vec{u} = (\\vec{u}\\cdot\\vec{a})\\vec{a} + (\\vec{u}\\cdot\\vec{b})\\vec{b}$.',
            hint: 'Giả sử $\\vec{u} = (x; y)$ trong hệ tọa độ đã cho, tức $\\vec{u} = x\\vec{a} + y\\vec{b}$. Sau đó lần lượt nhân vô hướng hai vế với $\\vec{a}$ và $\\vec{b}$, sử dụng $\\vec{a}^2 = \\vec{b}^2 = 1$ và $\\vec{a}\\cdot\\vec{b} = 0$.',
            solution:
              'a) Trong hệ trục tọa độ $Oxy$ có các vectơ đơn vị $\\vec{i} = \\vec{a}$ và $\\vec{j} = \\vec{b}$, giả sử vectơ $\\vec{u}$ có tọa độ là $(x; y)$, nghĩa là:\n$$\\vec{u} = x\\vec{i} + y\\vec{j} = x\\vec{a} + y\\vec{b}.$$\nTheo giả thiết, $\\vec{a}^2 = |\\vec{a}|^2 = 1$, $\\vec{b}^2 = |\\vec{b}|^2 = 1$ và $\\vec{a}\\cdot\\vec{b} = 0$.\nNhân vô hướng hai vế với $\\vec{a}$:\n$$\\vec{u}\\cdot\\vec{a} = (x\\vec{a} + y\\vec{b})\\cdot\\vec{a} = x\\vec{a}^2 + y(\\vec{b}\\cdot\\vec{a}) = x\\cdot 1 + y\\cdot 0 = x.$$\nNhân vô hướng hai vế với $\\vec{b}$:\n$$\\vec{u}\\cdot\\vec{b} = (x\\vec{a} + y\\vec{b})\\cdot\\vec{b} = x(\\vec{a}\\cdot\\vec{b}) + y\\vec{b}^2 = x\\cdot 0 + y\\cdot 1 = y.$$\nVậy tọa độ của vectơ $\\vec{u}$ là $(\\vec{u}\\cdot\\vec{a};\\; \\vec{u}\\cdot\\vec{b})$ (đpcm).\n\nb) Thay $x = \\vec{u}\\cdot\\vec{a}$ và $y = \\vec{u}\\cdot\\vec{b}$ vào biểu thức $\\vec{u} = x\\vec{a} + y\\vec{b}$, ta được:\n$$\\vec{u} = (\\vec{u}\\cdot\\vec{a})\\vec{a} + (\\vec{u}\\cdot\\vec{b})\\vec{b} \\quad \\text{(đpcm)}.$$',
            difficulty: 'VD',
            diagramType: 'vector_plane',
          },
          {
            number: 'Bài 4.39 SGK',
            question:
              '**(B – Tự luận)** Trên sông, một ca nô chuyển động thẳng đều theo hướng $S15^\\circ E$ với vận tốc có độ lớn bằng $20\\text{ km/h}$. Tính vận tốc riêng của ca nô, biết rằng nước trên sông chảy về hướng đông với vận tốc có độ lớn bằng $3\\text{ km/h}$.',
            hint: 'Vận tốc thực tế $\\vec{v} = \\overrightarrow{v_r} + \\overrightarrow{v_n} \\Rightarrow \\overrightarrow{v_r} = \\vec{v} - \\overrightarrow{v_n}$. Hướng $S15^\\circ E$ hợp với hướng đông (E) một góc $90^\\circ - 15^\\circ = 75^\\circ$. Dùng bình phương vô hướng $|\\overrightarrow{v_r}|^2 = (\\vec{v} - \\overrightarrow{v_n})^2$.',
            solution:
              'Gọi $\\vec{v}$ là vận tốc thực tế của ca nô ($|\\vec{v}| = 20\\text{ km/h}$, hướng $S15^\\circ E$), $\\overrightarrow{v_n}$ là vận tốc dòng nước ($|\\overrightarrow{v_n}| = 3\\text{ km/h}$, hướng đông) và $\\overrightarrow{v_r}$ là vận tốc riêng của ca nô.\nTa có mối liên hệ vận tốc:\n$$\\vec{v} = \\overrightarrow{v_r} + \\overrightarrow{v_n} \\Rightarrow \\overrightarrow{v_r} = \\vec{v} - \\overrightarrow{v_n}.$$\nVì hướng $S15^\\circ E$ lệch về phía đông góc $15^\\circ$ so với hướng nam, mà hướng nam vuông góc với hướng đông, nên góc giữa hai vectơ $\\vec{v}$ và $\\overrightarrow{v_n}$ là:\n$$(\\vec{v}, \\overrightarrow{v_n}) = 90^\\circ - 15^\\circ = 75^\\circ.$$\nBình phương vô hướng hai vế của $\\overrightarrow{v_r} = \\vec{v} - \\overrightarrow{v_n}$:\n$$|\\overrightarrow{v_r}|^2 = (\\vec{v} - \\overrightarrow{v_n})^2 = |\\vec{v}|^2 + |\\overrightarrow{v_n}|^2 - 2|\\vec{v}|\\cdot|\\overrightarrow{v_n}|\\cdot\\cos 75^\\circ$$\n$$= 20^2 + 3^2 - 2\\cdot 20\\cdot 3\\cdot\\cos 75^\\circ = 409 - 120\\cos 75^\\circ \\approx 377{,}94.$$\nSuy ra độ lớn vận tốc riêng của ca nô là:\n$$|\\overrightarrow{v_r}| \\approx \\sqrt{377{,}94} \\approx 19{,}44\\text{ (km/h)}.$$',
            difficulty: 'VD',
            diagramType: 'parallelogram_vector',
          },
        ],
      },
    ],
  },

  {
    id: 'chuong-5',
    number: 5,
    title: 'Các số đặc trưng của mẫu số liệu không ghép nhóm',
    term: 1,
    termLabel: 'Học kỳ I',
    badgeColor: 'from-pink-600 to-rose-600',
    description: 'Số gần đúng, sai số tuyệt đối, sai số tương đối, số trung bình, trung vị, tứ phân vị ($Q_1, Q_2, Q_3$), mốt, phương sai và độ lệch chuẩn.',
    lessons: [
      ...CHUONG_5_LESSONS,
      {
        id: 'bai-cuoi-chuong-5',
        number: 'Ôn V',
        title: 'Bài tập cuối chương V',
        summary: 'Ôn tập toàn diện các số đặc trưng đo xu thế trung tâm (Số trung bình, Trung vị, Tứ phân vị, Mốt) và đo mức độ phân tán (Khoảng biến thiên, Khoảng tứ phân vị, Phương sai, Độ lệch chuẩn), nhận diện giá trị bất thường.',
        proTips: [
          'Bước 1 bất di bất dịch khi làm việc với trung vị, tứ phân vị: luôn sắp xếp mẫu số liệu theo thứ tự không giảm.',
          'Khi so sánh độ đồng đều của 2 nhóm có cùng số trung bình, nhóm có phương sai $s^2$ và độ lệch chuẩn $s$ bé hơn sẽ có kết quả đồng đều, ổn định hơn.',
        ],
        commonMistakes: [
          'Nhầm giữa khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ và khoảng biến thiên $R = x_{\\max} - x_{\\min}$.',
          'Quên căn bậc hai khi chuyển từ phương sai $s^2$ sang độ lệch chuẩn $s = \\sqrt{s^2}$.',
        ],
        keyFormulas: [
          {
            name: 'Khoảng tứ phân vị & Khoảng biến thiên',
            formula: '\\Delta_Q = Q_3 - Q_1; \\quad R = x_{\\max} - x_{\\min}',
            note: '$\\Delta_Q$ ít bị ảnh hưởng bởi giá trị bất thường hơn khoảng biến thiên $R$.',
          },
          {
            name: 'Ranh giới nhận diện giá trị bất thường (Outlier)',
            formula: 'x < Q_1 - 1{,}5\\Delta_Q \\quad \\text{hoặc} \\quad x > Q_3 + 1{,}5\\Delta_Q',
            note: 'Giá trị nằm ngoài đoạn này được xem là giá trị bất thường.',
          },
        ],
        theorySections: [
          {
            title: 'Hệ thống các số đặc trưng mẫu số liệu',
            content: '1. Đo xu thế trung tâm: Số trung bình $\\bar{x}$, Trung vị $M_e = Q_2$, Tứ phân vị ($Q_1, Q_2, Q_3$), Mốt $M_o$.\n2. Đo độ phân tán: Khoảng biến thiên $R$, Khoảng tứ phân vị $\\Delta_Q$, Phương sai $s^2$, Độ lệch chuẩn $s$.\n3. Giá trị bất thường: Giá trị quá lớn hoặc quá bé so với số đông dữ liệu.',
            bulletPoints: [
              'Biểu đồ hộp (Box plot) thể hiện trực quan 5 số đặc trưng: $x_{\\min}, Q_1, Q_2, Q_3, x_{\\max}$.',
              'Độ lệch chuẩn $s$ cùng đơn vị đo với mẫu số liệu gốc.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 5.17 SGK',
            question: 'Khi cân một bao gạo bằng một cân treo với thang chia $0{,}2\\text{ kg}$ thì độ chính xác $d$ là:\nA. $0{,}1\\text{ kg}$.\nB. $0{,}2\\text{ kg}$.\nC. $0{,}3\\text{ kg}$.\nD. $0{,}4\\text{ kg}$.',
            hint: 'Sai số dụng cụ thường lấy bằng một nửa độ chia nhỏ nhất của dụng cụ đo.',
            solution: 'Độ chia nhỏ nhất của cân treo là $0{,}2\\text{ kg}$.\nĐộ chính xác của phép đo bằng một nửa độ chia nhỏ nhất:\n$$d = \\dfrac{0{,}2}{2} = 0{,}1\\text{ (kg)}.$$\n**Chọn đáp án A.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 5.18 SGK',
            question: 'Trong hai mẫu số liệu, mẫu nào có phương sai lớn hơn thì có độ lệch chuẩn lớn hơn, đúng hay sai?\nA. Đúng.\nB. Sai.',
            hint: 'Nhớ mối liên hệ $s = \\sqrt{s^2}$ với phương sai $s^2 \\ge 0$.',
            solution: 'Khẳng định trên là **Đúng**.\nGiải thích: Gọi phương sai và độ lệch chuẩn của hai mẫu lần lượt là $s_1^2, s_1$ và $s_2^2, s_2$.\nVì phương sai luôn không âm ($s_1^2 > s_2^2 \\ge 0$) và độ lệch chuẩn là căn bậc hai số học của phương sai nên:\n$$s_1 = \\sqrt{s_1^2} > \\sqrt{s_2^2} = s_2.$$\n**Chọn đáp án A.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 5.19 SGK',
            question: 'Có $25\\%$ giá trị của mẫu số liệu nằm giữa $Q_1$ và $Q_3$, đúng hay sai?\nA. Đúng.\nB. Sai.',
            hint: 'Ba tứ phân vị $Q_1, Q_2, Q_3$ chia mẫu đã sắp xếp thành $4$ phần bằng nhau, mỗi phần chiếm khoảng $25\\%$.',
            solution: 'Khẳng định trên là **Sai**.\nGiải thích: Các tứ phân vị $Q_1, Q_2, Q_3$ chia mẫu số liệu đã sắp xếp theo thứ tự không giảm thành $4$ phần đều nhau, mỗi phần chứa khoảng $25\\%$ số giá trị của mẫu.\nDo đó, phần nằm giữa $Q_1$ và $Q_3$ gồm $2$ phần (từ $Q_1$ đến $Q_2$ và từ $Q_2$ đến $Q_3$), nên chứa khoảng **$50\\%$** (chứ không phải $25\\%$) số giá trị của mẫu.\n**Chọn đáp án B.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 5.20 SGK',
            question: 'Số đặc trưng nào sau đây đo độ phân tán của mẫu số liệu?\nA. Số trung bình.\nB. Mốt.\nC. Trung vị.\nD. Độ lệch chuẩn.',
            hint: 'Phân biệt hai nhóm số đặc trưng: đo xu thế trung tâm và đo độ phân tán.',
            solution: '- Số trung bình ($\\bar{x}$), mốt ($M_o$) và trung vị ($M_e$) là các số đặc trưng **đo xu thế trung tâm**.\n- **Độ lệch chuẩn** ($s$), cùng với khoảng biến thiên ($R$), khoảng tứ phân vị ($\\Delta_Q$), phương sai ($s^2$), là số đặc trưng **đo độ phân tán**.\n**Chọn đáp án D.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 5.21 SGK',
            question: 'Điểm trung bình môn học kì I một số môn học của bạn An là $8;\\; 9;\\; 7;\\; 6;\\; 5;\\; 7;\\; 3$. Nếu An được cộng thêm mỗi môn $0{,}5$ điểm chuyên cần thì các số đặc trưng nào sau đây của mẫu số liệu **không** thay đổi?\nA. Số trung bình.\nB. Trung vị.\nC. Độ lệch chuẩn.\nD. Tứ phân vị.',
            hint: 'Khi tịnh tiến toàn bộ mẫu thêm một hằng số $c$, khoảng cách giữa mỗi giá trị $x_i$ và số trung bình $\\bar{x}$ không đổi.',
            solution: 'Khi cộng thêm cùng một số $c = 0{,}5$ vào mỗi giá trị $x_i$ thì:\n- Số trung bình mới là $\\bar{x}\' = \\bar{x} + 0{,}5$ (tăng $0{,}5$).\n- Trung vị $Q_2$ và các tứ phân vị $Q_1, Q_3$ đều tăng thêm $0{,}5$.\n- Hiệu độ lệch của từng giá trị so với số trung bình không đổi:\n$$(x_i + 0{,}5) - (\\bar{x} + 0{,}5) = x_i - \\bar{x}.$$\nSuy ra phương sai $s^2$ và **độ lệch chuẩn $s$ không thay đổi**.\n**Chọn đáp án C.**',
            difficulty: 'TH',
          },
          {
            number: 'Bài 5.22 SGK',
            question: 'Lương khởi điểm của $5$ sinh viên vừa tốt nghiệp tại một trường đại học (đơn vị: triệu đồng) là:\n$$3{,}5;\\quad 9{,}2;\\quad 9{,}2;\\quad 9{,}5;\\quad 10{,}5.$$\na) Giải thích tại sao nên dùng trung vị để thể hiện mức lương khởi điểm của sinh viên tốt nghiệp từ trường đại học này.\nb) Nên dùng khoảng biến thiên hay khoảng tứ phân vị để đo độ phân tán? Vì sao?',
            hint: 'Quan sát xem trong mẫu có giá trị nào chênh lệch quá lớn so với đa số các giá trị còn lại không.',
            solution: 'Mẫu số liệu đã sắp xếp theo thứ tự không giảm ($n = 5$): $3{,}5;\\; 9{,}2;\\; 9{,}2;\\; 9{,}5;\\; 10{,}5$.\n\na) Số trung bình: $\\bar{x} = \\dfrac{3{,}5 + 9{,}2 + 9{,}2 + 9{,}5 + 10{,}5}{5} = \\dfrac{41{,}9}{5} = 8{,}38$ (triệu đồng).\nTrung vị (giá trị đứng ở vị trí thứ $3$): $M_e = Q_2 = 9{,}2$ (triệu đồng).\nVì giá trị $3{,}5$ nhỏ hơn rất nhiều so với $4$ giá trị còn lại (tập trung từ $9{,}2$ đến $10{,}5$ triệu đồng), số trung bình bị kéo xuống còn $8{,}38$ triệu đồng — thấp hơn lương thực tế của $4/5$ sinh viên. Trong khi đó, trung vị $M_e = 9{,}2$ không bị ảnh hưởng bởi giá trị quá bé đó nên thể hiện mức lương khởi điểm phù hợp hơn.\n\nb) Khoảng biến thiên $R = 10{,}5 - 3{,}5 = 7$; $Q_1 = \\dfrac{3{,}5 + 9{,}2}{2} = 6{,}35$, $Q_3 = \\dfrac{9{,}5 + 10{,}5}{2} = 10 \\Rightarrow \\Delta_Q = Q_3 - Q_1 = 3{,}65$.\nNên dùng **khoảng tứ phân vị** ($\\Delta_Q$) để đo độ phân tán vì khoảng biến thiên $R$ phụ thuộc vào hai đầu mút nên bị phóng đại bởi giá trị quá nhỏ $3{,}5$, còn $\\Delta_Q$ ít bị ảnh hưởng bởi các giá trị bất thường.',
            difficulty: 'TH',
            diagramType: 'boxplot',
          },
          {
            number: 'Bài 5.23 SGK',
            question: 'Điểm Toán và điểm Tiếng Anh của $11$ học sinh lớp $10$ được cho trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|c|c|c|c|c|c|}\\hline \\text{Học sinh} & \\text{A} & \\text{B} & \\text{C} & \\text{D} & \\text{E} & \\text{F} & \\text{G} & \\text{H} & \\text{I} & \\text{J} & \\text{K} \\\\ \\hline \\text{Toán} & 62 & 91 & 43 & 31 & 57 & 63 & 80 & 37 & 43 & 5 & 78 \\\\ \\hline \\text{Tiếng Anh} & 65 & 57 & 55 & 37 & 62 & 70 & 73 & 49 & 65 & 41 & 64 \\\\ \\hline\\end{array}$$\nHãy so sánh mức độ “học đều” của học sinh trong môn Tiếng Anh và môn Toán thông qua các số đặc trưng: khoảng biến thiên, khoảng tứ phân vị, độ lệch chuẩn.',
            hint: 'Sắp xếp từng mẫu $11$ số theo thứ tự không giảm; tính $R = x_{\\max} - x_{\\min}$, $\\Delta_Q = Q_3 - Q_1$, và chia tổng bình phương độ lệch cho $n = 11$ trước khi khai căn tính độ lệch chuẩn $s$.',
            solution: '**1. Môn Toán** ($n = 11$):\nSắp xếp không giảm: $5;\\; 31;\\; 37;\\; 43;\\; 43;\\; 57;\\; 62;\\; 63;\\; 78;\\; 80;\\; 91$.\n- Số trung bình: $\\bar{x}_{\\text{Toán}} = \\dfrac{590}{11} \\approx 53{,}64$.\n- Khoảng biến thiên: $R_{\\text{Toán}} = 91 - 5 = 86$.\n- Tứ phân vị: $Q_2 = 57$; $Q_1 = 37$; $Q_3 = 78 \\Rightarrow \\Delta_{Q,\\text{Toán}} = 78 - 37 = 41$.\n- Phương sai và độ lệch chuẩn:\n$$s_{\\text{Toán}}^2 = \\dfrac{37\\,880}{11} - \\left(\\dfrac{590}{11}\\right)^2 = \\dfrac{68\\,580}{121} \\approx 566{,}78 \\Rightarrow s_{\\text{Toán}} = \\sqrt{\\dfrac{68\\,580}{121}} \\approx 23{,}81.$$\n\n**2. Môn Tiếng Anh** ($n = 11$):\nSắp xếp không giảm: $37;\\; 41;\\; 49;\\; 55;\\; 57;\\; 62;\\; 64;\\; 65;\\; 65;\\; 70;\\; 73$.\n- Số trung bình: $\\bar{x}_{\\text{TA}} = \\dfrac{638}{11} = 58$.\n- Khoảng biến thiên: $R_{\\text{TA}} = 73 - 37 = 36$.\n- Tứ phân vị: $Q_2 = 62$; $Q_1 = 49$; $Q_3 = 65 \\Rightarrow \\Delta_{Q,\\text{TA}} = 65 - 49 = 16$.\n- Phương sai và độ lệch chuẩn:\n$$s_{\\text{TA}}^2 = \\dfrac{1}{11}\\sum_{i=1}^{11}(x_i - 58)^2 = \\dfrac{1340}{11} \\approx 121{,}82 \\Rightarrow s_{\\text{TA}} = \\sqrt{\\dfrac{1340}{11}} \\approx 11{,}04.$$\n\n**3. So sánh:** Vì cả khoảng biến thiên ($36 < 86$), khoảng tứ phân vị ($16 < 41$) và độ lệch chuẩn ($11{,}04 < 23{,}81$) của môn Tiếng Anh đều nhỏ hơn hẳn môn Toán nên học sinh học **môn Tiếng Anh đồng đều hơn môn Toán**.',
            difficulty: 'VD',
            diagramType: 'boxplot',
          },
          {
            number: 'Bài 5.24 SGK',
            question: 'Bảng sau cho biết dân số của các tỉnh/thành phố Đồng bằng Bắc Bộ năm $2018$ (đơn vị: triệu người):\n$$\\begin{array}{|l|c||l|c|}\\hline \\textbf{Tỉnh/thành phố} & \\textbf{Dân số} & \\textbf{Tỉnh/thành phố} & \\textbf{Dân số} \\\\ \\hline \\text{Hà Nội} & 7{,}52 & \\text{Hưng Yên} & 1{,}19 \\\\ \\hline \\text{Vĩnh Phúc} & 1{,}09 & \\text{Thái Bình} & 1{,}79 \\\\ \\hline \\text{Bắc Ninh} & 1{,}25 & \\text{Hà Nam} & 0{,}81 \\\\ \\hline \\text{Quảng Ninh} & 1{,}27 & \\text{Nam Định} & 1{,}85 \\\\ \\hline \\text{Hải Dương} & 1{,}81 & \\text{Ninh Bình} & 0{,}97 \\\\ \\hline \\text{Hải Phòng} & 2{,}01 & & \\\\ \\hline\\end{array}$$\na) Tìm số trung bình và trung vị của mẫu số liệu trên.\nb) Giải thích tại sao số trung bình và trung vị lại có sự sai khác nhiều.\nc) Nên sử dụng số trung bình hay trung vị để đại diện cho dân số của các tỉnh thuộc Đồng bằng Bắc Bộ?',
            hint: 'Kiểm tra xem dân số Hà Nội ($7{,}52$ triệu) có phải là giá trị bất thường so với $10$ tỉnh còn lại hay không.',
            solution: 'Sắp xếp mẫu số liệu ($n = 11$) theo thứ tự không giảm:\n$$0{,}81;\\; 0{,}97;\\; 1{,}09;\\; 1{,}19;\\; 1{,}25;\\; 1{,}27;\\; 1{,}79;\\; 1{,}81;\\; 1{,}85;\\; 2{,}01;\\; 7{,}52.$$\n\na) - Số trung bình:\n$$\\bar{x} = \\dfrac{21{,}56}{11} = 1{,}96\\text{ (triệu người)}.$$\n- Trung vị (giá trị thứ $6$): $M_e = Q_2 = 1{,}27$ (triệu người).\n\nb) Ta có $Q_1 = 1{,}09$, $Q_3 = 1{,}85 \\Rightarrow \\Delta_Q = 0{,}76$.\nNgưỡng trên: $Q_3 + 1{,}5\\Delta_Q = 1{,}85 + 1{,}5 \\cdot 0{,}76 = 2{,}99 < 7{,}52$.\nNhư vậy dân số Hà Nội ($7{,}52$ triệu người) là một **giá trị bất thường**, kéo số trung bình ($1{,}96$ triệu) lên cao hơn dân số của $9/11$ địa phương, trong khi trung vị ($1{,}27$ triệu) không bị ảnh hưởng nên hai đại lượng sai khác nhiều.\n\nc) Nên sử dụng **trung vị ($1{,}27$ triệu người)** làm số đại diện cho dân số của các tỉnh thuộc Đồng bằng Bắc Bộ.',
            difficulty: 'TH',
            diagramType: 'boxplot',
          },
          {
            number: 'Bài 5.25 SGK',
            question: 'Hai mẫu số liệu sau đây cho biết số lượng trường Trung học phổ thông ở mỗi tỉnh/thành phố thuộc Đồng bằng sông Hồng và Đồng bằng sông Cửu Long năm $2017$:\n- **Đồng bằng sông Hồng:** $187;\\; 34;\\; 35;\\; 46;\\; 54;\\; 57;\\; 37;\\; 39;\\; 23;\\; 57;\\; 27$.\n- **Đồng bằng sông Cửu Long:** $33;\\; 34;\\; 33;\\; 29;\\; 24;\\; 39;\\; 42;\\; 24;\\; 23;\\; 19;\\; 24;\\; 15;\\; 26$.\na) Tính số trung bình, trung vị, các tứ phân vị, mốt, khoảng biến thiên, khoảng tứ phân vị, độ lệch chuẩn cho mỗi mẫu số liệu trên.\nb) Tại sao số trung bình của hai mẫu số liệu có sự sai khác nhiều trong khi trung vị thì không?\nc) Tại sao khoảng biến thiên và độ lệch chuẩn của hai mẫu số liệu khác nhau nhiều trong khi khoảng tứ phân vị thì không?',
            hint: 'Cẩn thận khi tính phương sai: chia tổng bình phương độ lệch cho đúng kích thước mẫu ($n_1 = 11$ và $n_2 = 13$).',
            solution: '**a) Tính các số đặc trưng:**\n**1. Đồng bằng sông Hồng ($n_1 = 11$):**\nSắp xếp: $23;\\; 27;\\; 34;\\; 35;\\; 37;\\; 39;\\; 46;\\; 54;\\; 57;\\; 57;\\; 187$.\n- Số trung bình: $\\bar{x}_1 = \\dfrac{596}{11} \\approx 54{,}18$.\n- Trung vị và tứ phân vị: $M_{e1} = Q_2 = 39$; $Q_1 = 34$, $Q_3 = 57$. Mốt: $M_{o1} = 57$.\n- Khoảng biến thiên: $R_1 = 187 - 23 = 164$. Khoảng tứ phân vị: $\\Delta_{Q1} = 57 - 34 = 23$.\n- Phương sai và độ lệch chuẩn:\n$$s_1^2 = \\dfrac{53\\,028}{11} - \\left(\\dfrac{596}{11}\\right)^2 = \\dfrac{228\\,092}{121} \\approx 1885{,}06 \\Rightarrow s_1 = \\sqrt{\\dfrac{228\\,092}{121}} \\approx 43{,}42.$$\n\n**2. Đồng bằng sông Cửu Long ($n_2 = 13$):**\nSắp xếp: $15;\\; 19;\\; 23;\\; 24;\\; 24;\\; 24;\\; 26;\\; 29;\\; 33;\\; 33;\\; 34;\\; 39;\\; 42$.\n- Số trung bình: $\\bar{x}_2 = \\dfrac{365}{13} \\approx 28{,}08$.\n- Trung vị và tứ phân vị: $M_{e2} = Q_2 = 26$; $Q_1 = \\dfrac{23 + 24}{2} = 23{,}5$; $Q_3 = \\dfrac{33 + 34}{2} = 33{,}5$. Mốt: $M_{o2} = 24$.\n- Khoảng biến thiên: $R_2 = 42 - 15 = 27$. Khoảng tứ phân vị: $\\Delta_{Q2} = 33{,}5 - 23{,}5 = 10$.\n- Phương sai và độ lệch chuẩn:\n$$s_2^2 = \\dfrac{10\\,979}{13} - \\left(\\dfrac{365}{13}\\right)^2 = \\dfrac{9502}{169} \\approx 56{,}22 \\Rightarrow s_2 = \\sqrt{\\dfrac{9502}{169}} \\approx 7{,}50.$$\n\n**b)** Số trung bình sai khác nhiều ($54{,}18$ so với $28{,}08$) trong khi trung vị khá gần ($39$ so với $26$) là do mẫu Đồng bằng sông Hồng có giá trị bất thường $187$ (vượt xa ngưỡng $Q_3 + 1{,}5\\Delta_{Q1} = 91{,}5$) làm kéo tăng mạnh $\\bar{x}_1$ nhưng không ảnh hưởng đến trung vị.\n\n**c)** Khoảng biến thiên ($164$ so với $27$) và độ lệch chuẩn ($43{,}42$ so với $7{,}50$) khác nhau nhiều vì cả hai phụ thuộc trực tiếp vào giá trị bất thường $187$, còn khoảng tứ phân vị ($23$ và $10$) chỉ dựa trên $50\\%$ số liệu ở giữa nên không bị chi phối bởi $187$.',
            difficulty: 'VD',
            diagramType: 'boxplot',
          },
          {
            number: 'Bài 5.26 SGK',
            question: 'Tỉ lệ trẻ em suy dinh dưỡng (tính theo cân nặng ứng với độ tuổi, đơn vị: $\\%$) của $10$ tỉnh thuộc Đồng bằng sông Hồng được cho như sau:\n$$5{,}5;\\quad 13{,}8;\\quad 10{,}2;\\quad 12{,}2;\\quad 11{,}0;\\quad 7{,}4;\\quad 11{,}4;\\quad 13{,}1;\\quad 12{,}5;\\quad 13{,}4.$$\na) Tính số trung bình, trung vị, khoảng biến thiên và độ lệch chuẩn của mẫu số liệu trên.\nb) Thực hiện làm tròn đến hàng đơn vị cho các giá trị trong mẫu số liệu. Sai số tuyệt đối của phép làm tròn này không vượt quá bao nhiêu?',
            hint: 'Sắp xếp $10$ số theo thứ tự không giảm; khi làm tròn đến hàng đơn vị, độ chính xác là $0{,}5$.',
            solution: 'a) Sắp xếp mẫu số liệu ($n = 10$) theo thứ tự không giảm:\n$$5{,}5;\\; 7{,}4;\\; 10{,}2;\\; 11{,}0;\\; 11{,}4;\\; 12{,}2;\\; 12{,}5;\\; 13{,}1;\\; 13{,}4;\\; 13{,}8.$$\n- Số trung bình:\n$$\\bar{x} = \\dfrac{110{,}5}{10} = 11{,}05.$$\n- Trung vị:\n$$M_e = Q_2 = \\dfrac{11{,}4 + 12{,}2}{2} = 11{,}8.$$\n- Khoảng biến thiên:\n$$R = 13{,}8 - 5{,}5 = 8{,}3.$$\n- Phương sai và độ lệch chuẩn:\n$$s^2 = \\dfrac{1}{10}\\sum_{i=1}^{10}(x_i - 11{,}05)^2 = \\dfrac{65{,}685}{10} = 6{,}5685 \\Rightarrow s = \\sqrt{6{,}5685} \\approx 2{,}56.$$\n\nb) Làm tròn các giá trị trong mẫu số liệu ban đầu đến hàng đơn vị ta được:\n$$6;\\; 14;\\; 10;\\; 12;\\; 11;\\; 7;\\; 11;\\; 13;\\; 13;\\; 13.$$\nKhi quy tròn đến hàng đơn vị, sai số tuyệt đối của phép làm tròn đối với mỗi số không vượt quá nửa đơn vị của hàng làm tròn, tức là không vượt quá **$0{,}5$**.',
            difficulty: 'VD',
            diagramType: 'boxplot',
          },
        ],
      },
    ],
  },

  // ==========================================
  // HỌC KỲ II
  // ==========================================
  {
    id: 'chuong-6',
    number: 6,
    title: 'Hàm số, đồ thị và ứng dụng',
    term: 2,
    termLabel: 'Học kỳ II',
    badgeColor: 'from-amber-600 to-yellow-600',
    description: 'Tập xác định, sự biến thiên của hàm số, hàm số bậc hai $y = ax^2 + bx + c$, dấu của tam thức bậc hai và phương trình chứa căn quy về bậc hai.',
    lessons: [
      ...CHUONG_6_LESSONS,
      {
        id: 'bai-cuoi-chuong-6',
        number: 'Ôn VI',
        title: 'Bài tập cuối chương VI',
        summary: 'Ôn tập hàm số bậc hai, đồ thị parabol, mô hình hoá thực tế quỹ đạo và cổng vòm parabol, xét dấu tam thức bậc hai, giải bất phương trình bậc hai và phương trình căn thức quy về bậc hai.',
        proTips: [
          'Phương trình căn thức dạng $\\sqrt{f(x)} = g(x)$: Bước then chốt là đặt điều kiện $g(x) \\ge 0$ trước khi bình phương hai vế để loại bỏ nghiệm ngoại lai.',
          'Đối với bài toán thực tế về độ cao/diện tích cực đại parabol $y = ax^2 + bx + c$ ($a < 0$), giá trị cực đại luôn đạt tại đỉnh $x = -\\frac{b}{2a}$.',
        ],
        commonMistakes: [
          'Quên thử lại nghiệm vào phương trình ban đầu sau khi bình phương hai vế phương trình vô tỉ.',
          'Nhầm dấu của tam thức bậc hai khi hệ số $a < 0$: "Trong trái ngoài cùng" nghĩa là trong khoảng 2 nghiệm tam thức mang dấu dương (+).',
        ],
        keyFormulas: [
          {
            name: 'Phương trình căn thức quy về bậc hai',
            formula: '\\sqrt{f(x)} = g(x) \\Leftrightarrow \\begin{cases} g(x) \\ge 0 \\\\ f(x) = [g(x)]^2 \\end{cases}',
            note: 'Vế phải $g(x)$ bắt buộc phải không âm ($g(x) \\ge 0$).',
          },
          {
            name: 'Phương trình hai căn thức',
            formula: '\\sqrt{f(x)} = \\sqrt{g(x)} \\Leftrightarrow \\begin{cases} g(x) \\ge 0 \\\\ f(x) = g(x) \\end{cases}',
            note: 'Chỉ cần một trong hai biểu thức không âm ($f(x) \\ge 0$ hoặc $g(x) \\ge 0$).',
          },
        ],
        theorySections: [
          {
            title: 'Sơ đồ tư duy Hàm số và Phương trình bậc hai',
            content: '1. Parabol $y = ax^2 + bx + c$ ($a \\ne 0$): Đỉnh $I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)$, trục đối xứng $x = -\\frac{b}{2a}$.\n2. Dấu tam thức bậc hai: $\\Delta > 0$ có 2 nghiệm $x_1 < x_2$, "trong trái ngoài cùng" với $a$.\n3. Bất phương trình bậc hai: Đưa về xét dấu tam thức tương ứng.\n4. Giải phương trình chứa căn: Đặt điều kiện hoặc bình phương và thử lại nghiệm.',
            bulletPoints: [
              'Khi $a > 0$, hàm số đạt giá trị nhỏ nhất tại đỉnh.',
              'Khi $a < 0$, hàm số đạt giá trị lớn nhất tại đỉnh.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 6.24 SGK',
            question:
              'Tập xác định của hàm số $y = \\dfrac{1}{\\sqrt{x - 2}}$ là:\nA. $[2;\\; +\\infty)$.\nB. $(2;\\; +\\infty)$.\nC. $\\mathbb{R} \\setminus \\{2\\}$.\nD. $(-\\infty;\\; 2)$.',
            hint: 'Biểu thức nằm dưới dấu căn ở mẫu phải dương hẳn.',
            solution:
              'Điều kiện xác định: $x - 2 > 0 \\Leftrightarrow x > 2$.\nVậy tập xác định là $D = (2;\\; +\\infty)$. Chọn **B**.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 6.25 SGK',
            question:
              'Đỉnh của parabol $y = -x^2 + 2x + 3$ có tọa độ là:\nA. $(-1;\\; 0)$.\nB. $(2;\\; 3)$.\nC. $(-1;\\; 4)$.\nD. $(1;\\; 4)$.',
            hint: 'Tính $x_I = -\\dfrac{b}{2a}$ rồi thay vào hàm số tìm $y_I$.',
            solution:
              'Ta có $a = -1$, $b = 2$, $c = 3$.\n- Hoành độ đỉnh: $x_I = -\\dfrac{2}{2(-1)} = 1$.\n- Tung độ đỉnh: $y_I = -(1)^2 + 2(1) + 3 = 4$.\nVậy đỉnh parabol là $I(1;\\; 4)$. Chọn **D**.',
            difficulty: 'NB',
            diagramType: 'parabola',
          },
          {
            number: 'Bài 6.26 SGK',
            question:
              'Hàm số $y = x^2 - 5x + 4$ nghịch biến trên khoảng nào sau đây?\nA. $(3;\\; +\\infty)$.\nB. $(2;\\; 4)$.\nC. $(-\\infty;\\; 1)$.\nD. $(1;\\; 4)$.',
            hint: 'Hàm số bậc hai có $a = 1 > 0$ nên nghịch biến trên $(-\\infty;\\; x_I)$.',
            solution:
              'Parabol có $a = 1 > 0$ và hoành độ đỉnh $x_I = \\dfrac{5}{2} = 2{,}5$, nên hàm số nghịch biến trên $\\left(-\\infty;\\; \\dfrac{5}{2}\\right)$.\nVì $(-\\infty;\\; 1) \\subset \\left(-\\infty;\\; \\dfrac{5}{2}\\right)$ nên hàm số nghịch biến trên $(-\\infty;\\; 1)$. Chọn **C**.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 6.27 SGK',
            question:
              'Giá trị nào của $m$ sau đây làm cho bất phương trình $x^2 - 2mx + 4 > 0$ nghiệm đúng với mọi $x \\in \\mathbb{R}$?\nA. $m = -1$.\nB. $m = 2$.\nC. $m = -2$.\nD. $m = 3$.',
            hint: 'Vì $a = 1 > 0$, yêu cầu tương đương $\\Delta\' < 0$.',
            solution:
              'Điều kiện để $x^2 - 2mx + 4 > 0$ với mọi $x \\in \\mathbb{R}$ là:\n$$\\Delta\' = m^2 - 4 < 0 \\Leftrightarrow -2 < m < 2.$$\nTrong các phương án đã cho, chỉ có $m = -1 \\in (-2;\\; 2)$. Chọn **A**.',
            difficulty: 'TH',
            diagramType: 'sign_chart',
          },
          {
            number: 'Bài 6.28 SGK',
            question:
              'Tập nghiệm của phương trình $\\sqrt{2x^2 - 3} = x - 1$ là:\nA. $\\{-1 - \\sqrt{5};\\; -1 + \\sqrt{5}\\}$.\nB. $\\varnothing$.\nC. $\\{-1 + \\sqrt{5}\\}$.\nD. $\\{1 + \\sqrt{5}\\}$.',
            hint: 'Đặt điều kiện $x - 1 \\ge 0$ trước khi bình phương hai vế.',
            solution:
              'Điều kiện: $x - 1 \\ge 0 \\Leftrightarrow x \\ge 1$.\nBình phương hai vế:\n$$2x^2 - 3 = x^2 - 2x + 1 \\Leftrightarrow x^2 + 2x - 4 = 0 \\Leftrightarrow x = -1 \\pm \\sqrt{5}.$$\nĐối chiếu điều kiện $x \\ge 1$: $-1 + \\sqrt{5} \\approx 1{,}24 \\ge 1$ (nhận); $-1 - \\sqrt{5} < 1$ (loại).\nVậy $S = \\{-1 + \\sqrt{5}\\}$. Chọn **C**.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 6.29 SGK',
            question:
              'Tìm tập xác định của các hàm số sau:\na) $y = \\sqrt{2x - 1} + \\sqrt{5 - x}$;\nb) $y = \\dfrac{1}{\\sqrt{x - 1}}$.',
            hint: 'Đặt biểu thức trong căn ở tử $\\ge 0$ và biểu thức trong căn ở mẫu $> 0$.',
            solution:
              'a) Điều kiện xác định:\n$$\\begin{cases} 2x - 1 \\ge 0 \\\\ 5 - x \\ge 0 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge \\dfrac{1}{2} \\\\ x \\le 5 \\end{cases} \\Leftrightarrow \\frac{1}{2} \\le x \\le 5.$$\nVậy tập xác định là $D = \\left[\\dfrac{1}{2};\\; 5\\right]$.\n\nb) Điều kiện xác định: $x - 1 > 0 \\Leftrightarrow x > 1$.\nVậy tập xác định là $D = (1;\\; +\\infty)$.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 6.30 SGK',
            question:
              'Tìm tọa độ đỉnh, tập giá trị và các khoảng đồng biến, nghịch biến của mỗi hàm số bậc hai sau:\na) $y = -x^2 + 6x - 9$;\nb) $y = -x^2 - 4x + 1$;\nc) $y = x^2 + 4x$;\nd) $y = 2x^2 + 2x + 1$.',
            hint: 'Tính $x_I = -\\dfrac{b}{2a}$, $y_I = f(x_I)$ và căn cứ vào dấu của hệ số $a$.',
            solution:
              'a) $y = -x^2 + 6x - 9 = -(x - 3)^2$ ($a = -1 < 0$):\n- Đỉnh $I(3;\\; 0)$; tập giá trị $(-\\infty;\\; 0]$.\n- Đồng biến trên $(-\\infty;\\; 3)$, nghịch biến trên $(3;\\; +\\infty)$.\n\nb) $y = -x^2 - 4x + 1$ ($a = -1 < 0$):\n- Đỉnh $I(-2;\\; 5)$; tập giá trị $(-\\infty;\\; 5]$.\n- Đồng biến trên $(-\\infty;\\; -2)$, nghịch biến trên $(-2;\\; +\\infty)$.\n\nc) $y = x^2 + 4x$ ($a = 1 > 0$):\n- Đỉnh $I(-2;\\; -4)$; tập giá trị $[-4;\\; +\\infty)$.\n- Nghịch biến trên $(-\\infty;\\; -2)$, đồng biến trên $(-2;\\; +\\infty)$.\n\nd) $y = 2x^2 + 2x + 1$ ($a = 2 > 0$):\n- Đỉnh $I\\left(-\\dfrac{1}{2};\\; \\dfrac{1}{2}\\right)$; tập giá trị $\\left[\\dfrac{1}{2};\\; +\\infty\\right)$.\n- Nghịch biến trên $\\left(-\\infty;\\; -\\dfrac{1}{2}\\right)$, đồng biến trên $\\left(-\\dfrac{1}{2};\\; +\\infty\\right)$.',
            difficulty: 'TH',
            diagramType: 'parabola',
          },
          {
            number: 'Bài 6.31 SGK',
            question:
              'Xác định parabol $(P): y = ax^2 + bx + 3$ ($a \\ne 0$) biết rằng $(P)$:\na) Đi qua hai điểm $A(-1; 0)$ và $B(2; -6)$;\nb) Đi qua điểm $A(1; 2)$ và có trục đối xứng $x = 1$;\nc) Có đỉnh $I(1; 4)$.',
            hint: 'Lập hệ hai phương trình bậc nhất theo $a$ và $b$ từ hai giả thiết trong mỗi câu.',
            solution:
              'a) $(P)$ đi qua $A(-1; 0)$ và $B(2; -6)$:\n$$\\begin{cases} a - b + 3 = 0 \\\\ 4a + 2b + 3 = -6 \\end{cases} \\Leftrightarrow \\begin{cases} a - b = -3 \\\\ 2a + b = -\\dfrac{9}{2} \\end{cases} \\Leftrightarrow \\begin{cases} a = -\\dfrac{5}{2} \\\\ b = \\dfrac{1}{2}. \\end{cases}$$\nVậy $(P): y = -\\dfrac{5}{2}x^2 + \\dfrac{1}{2}x + 3$.\n\nb) $(P)$ đi qua $A(1; 2)$ và có trục đối xứng $x = 1$:\n$$\\begin{cases} a + b + 3 = 2 \\\\ -\\dfrac{b}{2a} = 1 \\end{cases} \\Leftrightarrow \\begin{cases} a + b = -1 \\\\ b = -2a \\end{cases} \\Leftrightarrow \\begin{cases} a = 1 \\\\ b = -2. \\end{cases}$$\nVậy $(P): y = x^2 - 2x + 3$.\n\nc) $(P)$ có đỉnh $I(1; 4)$:\n$$\\begin{cases} -\\dfrac{b}{2a} = 1 \\\\ a + b + 3 = 4 \\end{cases} \\Leftrightarrow \\begin{cases} b = -2a \\\\ -a = 1 \\end{cases} \\Leftrightarrow \\begin{cases} a = -1 \\\\ b = 2. \\end{cases}$$\nVậy $(P): y = -x^2 + 2x + 3$.',
            difficulty: 'TH',
            diagramType: 'parabola',
          },
          {
            number: 'Bài 6.32 SGK',
            question:
              'Giải các bất phương trình bậc hai sau:\na) $2x^2 - 3x + 1 > 0$;\nb) $x^2 + 5x + 4 < 0$;\nc) $-3x^2 + 12x - 12 \\ge 0$;\nd) $2x^2 + 2x + 1 < 0$.',
            hint: 'Tính biệt thức $\\Delta$, tìm nghiệm và áp dụng định lí về dấu tam thức bậc hai.',
            solution:
              'a) $2x^2 - 3x + 1 = 0 \\Leftrightarrow x = \\dfrac{1}{2}$ hoặc $x = 1$. Vì $a = 2 > 0$ nên:\n$$S = \\left(-\\infty;\\; \\frac{1}{2}\\right) \\cup (1;\\; +\\infty).$$\n\nb) $x^2 + 5x + 4 = 0 \\Leftrightarrow x = -4$ hoặc $x = -1$. Vì $a = 1 > 0$ nên:\n$$S = (-4;\\; -1).$$\n\nc) $-3x^2 + 12x - 12 = -3(x - 2)^2 \\le 0$ với mọi $x \\in \\mathbb{R}$.\nDo đó $-3(x - 2)^2 \\ge 0 \\Leftrightarrow x - 2 = 0 \\Leftrightarrow x = 2$. Tập nghiệm: $S = \\{2\\}$.\n\nd) $2x^2 + 2x + 1$ có $a = 2 > 0$ và $\\Delta\' = 1 - 2 = -1 < 0$, nên $2x^2 + 2x + 1 > 0$ với mọi $x \\in \\mathbb{R}$.\nDo đó bất phương trình vô nghiệm: $S = \\varnothing$.',
            difficulty: 'NB',
            diagramType: 'sign_chart',
          },
          {
            number: 'Bài 6.33 SGK',
            question:
              'Giải các phương trình sau:\na) $\\sqrt{2x^2 - 14} = x - 1$;\nb) $\\sqrt{-x^2 - 5x + 2} = \\sqrt{x^2 - 2x - 3}$.',
            hint: 'Đặt điều kiện tương ứng hoặc bình phương hai vế rồi thử lại nghiệm.',
            solution:
              'a) Điều kiện: $x - 1 \\ge 0 \\Leftrightarrow x \\ge 1$.\nBình phương hai vế:\n$$2x^2 - 14 = x^2 - 2x + 1 \\Leftrightarrow x^2 + 2x - 15 = 0 \\Leftrightarrow x = 3 \\text{ hoặc } x = -5.$$\nĐối chiếu điều kiện $x \\ge 1$, nhận $x = 3$, loại $x = -5$. Vậy $S = \\{3\\}$.\n\nb) Bình phương hai vế:\n$$-x^2 - 5x + 2 = x^2 - 2x - 3 \\Leftrightarrow 2x^2 + 3x - 5 = 0 \\Leftrightarrow x = 1 \\text{ hoặc } x = -\\frac{5}{2}.$$\nThử lại vào biểu thức $x^2 - 2x - 3$:\n- Với $x = 1$: $1^2 - 2(1) - 3 = -4 < 0$ (loại).\n- Với $x = -\\dfrac{5}{2}$: $\\left(-\\dfrac{5}{2}\\right)^2 - 2\\left(-\\dfrac{5}{2}\\right) - 3 = \\dfrac{33}{4} > 0$ (nhận).\nVậy $S = \\left\\{-\\dfrac{5}{2}\\right\\}$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 6.34 SGK',
            question:
              'Số lượng máy tính xách tay bán ra của một cửa hàng (đơn vị: nghìn chiếc) sau $t$ năm kể từ năm $2018$ ($t = 0$ ứng với năm $2018$) được mô hình hóa bởi hàm số bậc hai $y = at^2 + b$. Biết năm $2018$ cửa hàng bán được $3{,}2$ nghìn chiếc và năm $2020$ bán được $6{,}4$ nghìn chiếc.\na) Xác định các hệ số $a, b$.\nb) Dự báo số lượng máy tính xách tay bán ra trong năm $2024$.\nc) Hỏi từ năm nào số lượng máy tính xách tay bán ra vượt mức $52$ nghìn chiếc?',
            hint: 'Thay $t = 0 \\Rightarrow y = 3{,}2$ và $t = 2 \\Rightarrow y = 6{,}4$ để tìm $a, b$.',
            solution:
              'a) Thay $t = 0, y = 3{,}2$ vào $y = at^2 + b$ ta được $b = 3{,}2$.\nNăm $2020$ ứng với $t = 2$, thay $t = 2, y = 6{,}4$:\n$$4a + 3{,}2 = 6{,}4 \\Leftrightarrow 4a = 3{,}2 \\Leftrightarrow a = 0{,}8 = \\frac{4}{5}.$$\nVậy $y = \\dfrac{4}{5}t^2 + 3{,}2$.\n\nb) Năm $2024$ ứng với $t = 2024 - 2018 = 6$:\n$$y(6) = 0{,}8 \\cdot 6^2 + 3{,}2 = 28{,}8 + 3{,}2 = 32 \\text{ (nghìn chiếc)}.$$\n\nc) Số lượng máy tính vượt $52$ nghìn chiếc khi:\n$$0{,}8t^2 + 3{,}2 > 52 \\Leftrightarrow 0{,}8t^2 > 48{,}8 \\Leftrightarrow t^2 > 61 \\Rightarrow t > \\sqrt{61} \\approx 7{,}81 \\text{ (vì } t \\ge 0).$$\nGiá trị nguyên nhỏ nhất là $t = 8$, ứng với năm $2018 + 8 = 2026$.\nVậy từ năm $2026$, số lượng máy tính bán ra vượt mức $52$ nghìn chiếc.',
            difficulty: 'VD',
          },
        ],
      },
    ],
  },

  {
    id: 'chuong-7',
    number: 7,
    title: 'Phương pháp toạ độ trong mặt phẳng',
    term: 2,
    termLabel: 'Học kỳ II',
    badgeColor: 'from-blue-700 to-indigo-800',
    description: 'Phương trình tham số, phương trình tổng quát của đường thẳng, khoảng cách từ điểm đến đường thẳng, góc giữa hai đường thẳng, phương trình đường tròn và ba đường conic (Elip, Hypebol, Parabol).',
    lessons: [
      ...CHUONG_7_LESSONS,
      {
        id: 'bai-cuoi-chuong-7',
        number: 'Ôn VII',
        title: 'Bài tập cuối chương VII',
        summary: 'Ôn tập phương pháp toạ độ trong mặt phẳng: vectơ pháp tuyến, vectơ chỉ phương, phương trình tham số và tổng quát của đường thẳng, khoảng cách từ điểm đến đường thẳng, góc giữa hai đường thẳng, phương trình đường tròn và ba đường conic (elip, hypebol, parabol).',
        proTips: [
          'Khoảng cách giữa hai đường thẳng song song $\\Delta_1: ax + by + c_1 = 0$ và $\\Delta_2: ax + by + c_2 = 0$ được tính nhanh: $d(\\Delta_1, \\Delta_2) = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$.',
          'Phương trình tiếp tuyến của $(C)$ tại điểm $M_0(x_0; y_0) \\in (C)$ có VTPT là $\\vec{n} = \\overrightarrow{IM_0}$ với $I$ là tâm đường tròn.',
          'Elip $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b > 0$) luôn có $c = \\sqrt{a^2 - b^2}$, tiêu cự $2c$, độ dài trục lớn $2a$, trục nhỏ $2b$.',
        ],
        commonMistakes: [
          'Áp dụng công thức khoảng cách giữa 2 đường thẳng song song khi hệ số $a, b$ của hai phương trình chưa được chuẩn hóa về giống hệt nhau.',
          'Nhầm giữa độ dài trục lớn $2a$ và bán trục lớn $a$ trong elip.',
        ],
        keyFormulas: [
          {
            name: 'Khoảng cách giữa 2 đường thẳng song song',
            formula: 'd(\\Delta_1, \\Delta_2) = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}} \\quad (\\Delta_1 \\parallel \\Delta_2)',
            note: 'Phải đưa hai phương trình về cùng bộ hệ số $a$ và $b$ trước khi lấy $|c_1 - c_2|$.',
          },
          {
            name: 'Phương trình tiếp tuyến đường tròn',
            formula: '(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0',
            note: 'Tiếp tuyến của đường tròn tâm $I(a; b)$ tại điểm $M_0(x_0; y_0)$ nằm trên đường tròn.',
          },
          {
            name: 'Hệ thức ba đường conic',
            formula: '\\text{Elip: } c^2 = a^2 - b^2; \\quad \\text{Hypebol: } c^2 = a^2 + b^2; \\quad \\text{Parabol: } y^2 = 2px',
            note: 'Đường chuẩn của parabol có phương trình $x = -\\frac{p}{2}$, tiêu điểm $F\\left(\\frac{p}{2}; 0\\right)$.',
          },
        ],
        theorySections: [
          {
            title: 'Hệ thống hóa hình học giải tích phẳng Oxy',
            content: '1. Đường thẳng: Xác định bởi 1 điểm và 1 VTPT (PTTQ $ax+by+c=0$) hoặc 1 VTCP (PTTS).\n2. Đường tròn: Tâm $I(a; b)$, bán kính $R$. Dạng chính tắc $(x-a)^2 + (y-b)^2 = R^2$ và dạng khai triển $x^2 + y^2 - 2ax - 2by + c = 0$ ($a^2 + b^2 - c > 0$).\n3. Ba đường Conic: Elip, Hypebol, Parabol biểu diễn các quỹ đạo thiên thể và quang học phản xạ.',
            bulletPoints: [
              'Khoảng cách từ điểm đến đường thẳng: $d(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
              'Góc giữa hai đường thẳng: $\\cos\\varphi = \\frac{|a_1 a_2 + b_1 b_2|}{\\sqrt{a_1^2 + b_1^2} \\sqrt{a_2^2 + b_2^2}}$.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 7.26 SGK',
            question: 'Cho đường thẳng $\\Delta: 2x - 3y + 1 = 0$. Vectơ nào sau đây là một vectơ chỉ phương của $\\Delta$?\nA. $\\vec{u} = (2; -3)$\nB. $\\vec{u} = (3; 2)$\nC. $\\vec{u} = (2; 3)$\nD. $\\vec{u} = (-3; 2)$',
            solution: 'Đường thẳng $\\Delta$ có VTPT $\\vec{n} = (2; -3)$, nên một VTCP là $\\vec{u} = (3; 2)$ (vì $\\vec{n}\\cdot\\vec{u} = 2\\cdot 3 + (-3)\\cdot 2 = 0$). **Chọn B.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 7.27 SGK',
            question: 'Cho hai đường thẳng $\\Delta_1: x - 2y + 3 = 0$ và $\\Delta_2: 2x + y - 5 = 0$. Khẳng định nào sau đây đúng?\nA. $\\Delta_1$ và $\\Delta_2$ vuông góc với nhau.\nB. $\\Delta_1$ và $\\Delta_2$ song song với nhau.\nC. $\\Delta_1$ và $\\Delta_2$ trùng nhau.\nD. Góc giữa $\\Delta_1$ và $\\Delta_2$ bằng $45^\\circ$.',
            solution: 'Ta có $\\vec{n}_1 = (1; -2)$ và $\\vec{n}_2 = (2; 1)$. Tích vô hướng $\\vec{n}_1\\cdot\\vec{n}_2 = 1\\cdot 2 + (-2)\\cdot 1 = 0 \\Rightarrow \\Delta_1 \\perp \\Delta_2$. **Chọn A.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 7.28 SGK',
            question: 'Khoảng cách từ điểm $M(1; -2)$ đến đường thẳng $\\Delta: 3x - 4y - 1 = 0$ bằng:\nA. $1$\nB. $\\dfrac{4}{5}$\nC. $2$\nD. $4$',
            solution: '$d(M, \\Delta) = \\dfrac{|3(1) - 4(-2) - 1|}{\\sqrt{3^2 + (-4)^2}} = \\dfrac{|3 + 8 - 1|}{5} = \\dfrac{10}{5} = 2$. **Chọn C.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 7.29 SGK',
            question: 'Phương trình đường tròn tâm $I(-2; 3)$ và bán kính $R = 4$ là:\nA. $(x - 2)^2 + (y + 3)^2 = 16$\nB. $(x + 2)^2 + (y - 3)^2 = 4$\nC. $(x - 2)^2 + (y + 3)^2 = 4$\nD. $(x + 2)^2 + (y - 3)^2 = 16$',
            solution: 'Áp dụng $(x - a)^2 + (y - b)^2 = R^2$ với $a = -2, b = 3, R = 4$, ta được $(x + 2)^2 + (y - 3)^2 = 16$. **Chọn D.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 7.30 SGK',
            question: 'Phương trình nào sau đây là phương trình chính tắc của một đường hypebol?\nA. $\\dfrac{x^2}{4} + \\dfrac{y^2}{9} = 1$\nB. $\\dfrac{x^2}{1} - \\dfrac{y^2}{6} = 1$\nC. $\\dfrac{x^2}{9} - \\dfrac{y^2}{4} = -1$\nD. $y^2 = 6x$',
            solution: 'Phương trình chính tắc của hypebol có dạng $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ ($a, b > 0$), nên chỉ có phương án B đúng. **Chọn B.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 7.31 SGK',
            question: 'Tiêu điểm của parabol $y^2 = 12x$ là:\nA. $F(6; 0)$\nB. $F(-3; 0)$\nC. $F(3; 0)$\nD. $F(0; 3)$',
            solution: 'Ta có $2p = 12 \\Rightarrow p = 6 \\Rightarrow \\dfrac{p}{2} = 3$. Vậy tiêu điểm là $F(3; 0)$. **Chọn C.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 7.32 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(1; 1)$, $B(5; 3)$ và $C(-1; 7)$. Tính diện tích tam giác $ABC$.',
            solution: 'Ta có $\\overrightarrow{AB} = (4; 2) = 2(2; 1)$, nên $AB = \\sqrt{16 + 4} = 2\\sqrt{5}$ và PTTQ của $AB$ là $1(x - 1) - 2(y - 1) = 0 \\Leftrightarrow x - 2y + 1 = 0$.\nĐường cao từ $C(-1; 7)$: $h_C = d(C, AB) = \\dfrac{|-1 - 14 + 1|}{\\sqrt{1^2 + (-2)^2}} = \\dfrac{14}{\\sqrt{5}}$.\nVậy diện tích $S_{\\triangle ABC} = \\dfrac{1}{2} AB \\cdot h_C = \\dfrac{1}{2} \\cdot 2\\sqrt{5} \\cdot \\dfrac{14}{\\sqrt{5}} = 14$.',
            difficulty: 'TH',
            diagramType: 'line_plane',
          },
          {
            number: 'Bài 7.33 SGK',
            question: 'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $I(-1; 0)$ và $A(3; 1)$.\na) Viết phương trình đường tròn $(C)$ tâm $I$ đi qua $A$.\nb) Viết phương trình đường thẳng $\\Delta$ đi qua $I$ và $A$.\nc) Viết phương trình đường tròn tâm $O(0; 0)$ và tiếp xúc với đường thẳng $\\Delta$.',
            solution: 'a) $R = IA = \\sqrt{(3 + 1)^2 + (1 - 0)^2} = \\sqrt{17} \\Rightarrow (C): (x + 1)^2 + y^2 = 17$.\n\nb) $\\overrightarrow{IA} = (4; 1) \\Rightarrow$ VTPT $(1; -4)$. Phương trình $\\Delta$: $1(x + 1) - 4(y - 0) = 0 \\Leftrightarrow x - 4y + 1 = 0$.\n\nc) Bán kính đường tròn tâm $O$ tiếp xúc $\\Delta$: $r = d(O, \\Delta) = \\dfrac{|0 - 0 + 1|}{\\sqrt{1^2 + (-4)^2}} = \\dfrac{1}{\\sqrt{17}}$.\nPhương trình đường tròn: $x^2 + y^2 = \\dfrac{1}{17}$.',
            difficulty: 'TH',
            diagramType: 'circle_plane',
          },
          {
            number: 'Bài 7.34 SGK',
            question: 'Cho đường tròn $(C): x^2 + y^2 - 4x + 6y - 12 = 0$.\na) Tìm tọa độ tâm $I$ và bán kính $R$ của $(C)$.\nb) Viết phương trình tiếp tuyến của $(C)$ tại điểm $M(5; 1)$.',
            solution: 'a) Có $a = 2, b = -3, c = -12 \\Rightarrow I(2; -3)$ và $R = \\sqrt{2^2 + (-3)^2 - (-12)} = 5$.\n\nb) Kiểm tra $M(5; 1) \\in (C)$: $(5 - 2)^2 + (1 + 3)^2 = 25$ (đúng).\nVTPT của tiếp tuyến là $\\overrightarrow{IM} = (3; 4)$.\nPhương trình tiếp tuyến: $3(x - 5) + 4(y - 1) = 0 \\Leftrightarrow 3x + 4y - 19 = 0$.',
            difficulty: 'TH',
            diagramType: 'circle_plane',
          },
          {
            number: 'Bài 7.35 SGK',
            question: 'Chứng minh rằng với mọi điểm $M(x; y)$ nằm trên elip $(E): \\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ ($a > b > 0$), ta luôn có $b \\le OM \\le a$.',
            solution: 'Vì $a > b > 0$ nên $\\dfrac{1}{a^2} < \\dfrac{1}{b^2}$. Với $M(x; y) \\in (E)$, ta có:\n• $1 = \\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} \\ge \\dfrac{x^2}{a^2} + \\dfrac{y^2}{a^2} = \\dfrac{OM^2}{a^2} \\Rightarrow OM^2 \\le a^2 \\Rightarrow OM \\le a$.\n• $1 = \\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} \\le \\dfrac{x^2}{b^2} + \\dfrac{y^2}{b^2} = \\dfrac{OM^2}{b^2} \\Rightarrow OM^2 \\ge b^2 \\Rightarrow OM \\ge b$.\nVậy $b \\le OM \\le a$ (đpcm).',
            difficulty: 'VD',
            diagramType: 'conics',
          },
          {
            number: 'Bài 7.36 SGK',
            question: 'Cho hypebol $(H): \\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ ($a, b > 0$). Lấy hai điểm $M_1, M_2$ thuộc hai nhánh khác nhau của $(H)$. Chứng minh rằng $M_1 M_2 \\ge 2a$ và tìm vị trí của $M_1, M_2$ để $M_1 M_2$ nhỏ nhất.',
            solution: 'Với $M_1(x_1; y_1)$ thuộc nhánh trái ($x_1 \\le -a$) và $M_2(x_2; y_2)$ thuộc nhánh phải ($x_2 \\ge a$), ta có $x_2 - x_1 \\ge a - (-a) = 2a$.\nDo đó $M_1 M_2 = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \\ge |x_2 - x_1| \\ge 2a$.\nDấu bằng xảy ra khi và chỉ khi $x_1 = -a, x_2 = a$ và $y_1 = y_2 = 0$, tức $M_1(-a; 0), M_2(a; 0)$ là hai đỉnh của hypebol.',
            difficulty: 'VD',
            diagramType: 'conics',
          },
          {
            number: 'Bài 7.37 SGK',
            question: 'Một cột đèn (hoặc tháp) có mặt cắt dọc là một phần của hypebol có phương trình chính tắc $\\dfrac{x^2}{0{,}16} - \\dfrac{y^2}{16} = 1$ (đơn vị mét), chỗ thắt eo nhỏ nhất nằm ở độ cao $3\\text{ m}$ so với mặt đất. Tính đường kính mặt cắt ngang tại độ cao $5\\text{ m}$ so với mặt đất (làm tròn đến hàng phần trăm).',
            solution: 'Chọn gốc $O$ tại tâm chỗ thắt eo (độ cao $3\\text{ m}$), trục $Oy$ thẳng đứng.\nTại độ cao $5\\text{ m}$ so với mặt đất, tung độ là $y = 5 - 3 = 2\\text{ m}$.\nThay $y = 2$ vào phương trình hypebol:\n$$\\frac{x^2}{0{,}16} - \\frac{2^2}{16} = 1 \\Leftrightarrow \\frac{x^2}{0{,}16} = 1 + 0{,}25 = 1{,}25 \\Leftrightarrow x^2 = 0{,}2 \\Rightarrow |x| = \\sqrt{0{,}2}.$$\nĐường kính mặt cắt ngang tại độ cao $5\\text{ m}$ là:\n$$2|x| = 2\\sqrt{0{,}2} = \\sqrt{0{,}8} \\approx 0{,}89\\text{ m}.$$',
            difficulty: 'VD',
            diagramType: 'conics',
          },
        ],
      },
    ],
  },

  {
    id: 'chuong-8',
    number: 8,
    title: 'Đại số tổ hợp',
    term: 2,
    termLabel: 'Học kỳ II',
    badgeColor: 'from-purple-600 to-fuchsia-600',
    description: 'Quy tắc cộng, quy tắc nhân, sơ đồ cây, hoán vị $P_n = n!$, chỉnh hợp $A_n^k$, tổ hợp $C_n^k$ và công thức Nhị thức Newton bậc 4, bậc 5.',
    lessons: [
      ...CHUONG_8_LESSONS,
      {
        id: 'bai-cuoi-chuong-8',
        number: 'Ôn VIII',
        title: 'Bài tập cuối chương VIII',
        summary: 'Ôn tập Đại số tổ hợp: Quy tắc cộng, quy tắc nhân, sơ đồ cây, hoán vị $P_n = n!$, chỉnh hợp $A_n^k$, tổ hợp $C_n^k$ và công thức khai triển Nhị thức Newton bậc 4, bậc 5.',
        proTips: [
          'Phân biệt hoán vị, chỉnh hợp và tổ hợp:\n- Chọn và sắp xếp có thứ tự hoặc phân công vai trò khác nhau $\\Rightarrow A_n^k$.\n- Chỉ chọn một nhóm / tập con không phân biệt thứ tự $\\Rightarrow C_n^k$.\n- Đổi chỗ tất cả $n$ phần tử $\\Rightarrow P_n = n!$.',
          'Phương pháp phần bù (biến cố đối): Khi đếm bài toán chứa điều kiện "có ít nhất" hoặc "không cùng lúc", hãy lấy tổng số trường hợp trừ đi số trường hợp vi phạm.',
        ],
        commonMistakes: [
          'Quên xét trường hợp chữ số hàng đầu tiên $a \\ne 0$ trong các bài toán lập số tự nhiên.',
          'Quên lũy thừa dấu âm $(-b)^k$ trong khai triển nhị thức $(a - b)^n$.',
        ],
        keyFormulas: [
          {
            name: 'Hoán vị, Chỉnh hợp, Tổ hợp',
            formula: 'P_n = n!; \\quad A_n^k = \\frac{n!}{(n-k)!}; \\quad C_n^k = \\frac{n!}{k!(n-k)!}',
            note: 'Điều kiện $0 \\le k \\le n$ ($k, n \\in \\mathbb{N}$). Quy ước $0! = 1$.',
          },
          {
            name: 'Khai triển Nhị thức Newton bậc 4 và 5',
            formula: '(a+b)^4 = \\sum_{k=0}^4 C_4^k a^{4-k} b^k; \\quad (a+b)^5 = \\sum_{k=0}^5 C_5^k a^{5-k} b^k',
            note: 'Hệ số tương ứng: (1, 4, 6, 4, 1) và (1, 5, 10, 10, 5, 1).',
          },
        ],
        theorySections: [
          {
            title: 'Sơ đồ tư duy Đại số tổ hợp',
            content: '1. Quy tắc cộng: Phân chia thành các phương án độc lập, không giao nhau (hoặc phương án này HOẶC phương án kia).\n2. Quy tắc nhân: Thực hiện qua các công đoạn nối tiếp nhau (hoàn thành công đoạn 1 VÀ công đoạn 2...).\n3. Tổ hợp và Chỉnh hợp: Khái niệm cơ bản của xác suất và khoa học dữ liệu.',
            bulletPoints: [
              'Quy tắc bù: $n(A) = n(E) - n(\\overline{A})$.',
              'Đẳng thức đối xứng: $C_n^k = C_n^{n-k}$.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 8.17 SGK',
            question: 'Có bao nhiêu cách xếp $4$ bạn học sinh thành một hàng dọc?\nA. $16$\nB. $24$\nC. $12$\nD. $4$',
            solution: 'Số cách xếp là $P_4 = 4! = 24$. **Chọn B.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 8.18 SGK',
            question: 'Từ các chữ số $1, 2, 3, 4, 5$, lập được bao nhiêu số tự nhiên có $3$ chữ số đôi một khác nhau?\nA. $125$\nB. $60$\nC. $10$\nD. $120$',
            solution: 'Mỗi số là một chỉnh hợp chập $3$ của $5$: $A_5^3 = 5 \\cdot 4 \\cdot 3 = 60$. **Chọn B.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 8.19 SGK',
            question: 'Từ $10$ điểm phân biệt trên mặt phẳng, không có $3$ điểm nào thẳng hàng, lập được bao nhiêu tam giác?\nA. $720$\nB. $45$\nC. $120$\nD. $30$',
            solution: 'Số tam giác là $C_{10}^3 = 120$. **Chọn C.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 8.20 SGK',
            question: 'Khai triển nhị thức $(2x + 1)^4$ có bao nhiêu số hạng?\nA. $4$\nB. $6$\nC. $5$\nD. $3$',
            solution: 'Khai triển $(a + b)^n$ có $n + 1$ số hạng, với $n = 4$ có $4 + 1 = 5$ số hạng. **Chọn C.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 8.21 SGK',
            question: 'Tìm hệ số của $x^4$ trong khai triển nhị thức $(3x - 4)^5$:\nA. $1620$\nB. $-324$\nC. $-405$\nD. $-1620$',
            solution: 'Số hạng chứa $x^4$ trong $(3x - 4)^5$ ứng với $k = 1$: $C_5^1 (3x)^4 (-4)^1 = 5 \\cdot 81 \\cdot (-4) x^4 = -1620 x^4$. **Chọn D.**',
            difficulty: 'TH',
          },
          {
            number: 'Bài 8.22 SGK',
            question: 'Một mật khẩu gồm $5$ chữ cái tiếng Anh viết thường (trong $26$ chữ cái).\na) Nếu các chữ cái có thể lặp lại thì lập được bao nhiêu mật khẩu?\nb) Nếu các chữ cái phải đôi một khác nhau thì lập được bao nhiêu mật khẩu?',
            solution: 'a) Mỗi vị trí có $26$ cách chọn: $26^5 = 11\\,881\\,376$ mật khẩu.\n\nb) Chọn và xếp $5$ chữ cái khác nhau từ $26$ chữ cái: $A_{26}^5 = 26 \\cdot 25 \\cdot 24 \\cdot 23 \\cdot 22 = 7\\,893\\,600$ mật khẩu.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 8.23 SGK',
            question: 'Có $5$ bạn học sinh gồm An, Bình, Chi, Dũng, Em đứng xếp hàng ngang chụp ảnh.\na) Có bao nhiêu cách xếp tùy ý?\nb) Có bao nhiêu cách xếp sao cho An và Bình luôn đứng cạnh nhau?',
            solution: 'a) $P_5 = 5! = 120$ cách.\n\nb) Buộc An và Bình thành $1$ khối ($2!$ cách đổi chỗ), xếp cùng $3$ bạn kia có $4!$ cách $\\Rightarrow 4! \\cdot 2! = 48$ cách.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 8.24 SGK',
            question: 'Loài sinh vật A có bộ nhiễm sắc thể $2n = 16$ ($8$ cặp tương đồng khác nhau) cho $2^8 = 256$ loại giao tử (không có trao đổi chéo). Loài B có $14$ nhóm phân loại độc lập tạo $224$ tổ hợp. So sánh số loại giao tử của loài A ($2^8 = 256$) với $224$.',
            solution: 'Loài A có $8$ cặp nhiễm sắc thể tương đồng phân li độc lập, mỗi cặp cho $2$ khả năng nên tạo ra $2^8 = 256$ loại giao tử, nhiều hơn $224$ ($256 > 224$).',
            difficulty: 'TH',
          },
          {
            number: 'Bài 8.25 SGK',
            question: 'Một lớp có $15$ học sinh nam và $25$ học sinh nữ. Giáo viên chọn ngẫu nhiên một ban cán sự gồm $3$ học sinh (không phân biệt chức vụ).\na) Có bao nhiêu cách chọn tùy ý?\nb) Có bao nhiêu cách chọn gồm $2$ nam và $1$ nữ?\nc) Có bao nhiêu cách chọn có ít nhất $1$ học sinh nữ?',
            solution: 'Tổng số học sinh là $40$.\na) $C_{40}^3 = 9880$ cách.\nb) $C_{15}^2 \\cdot C_{25}^1 = 105 \\times 25 = 2625$ cách.\nc) Dùng phần bù (trừ trường hợp cả $3$ đều nam $C_{15}^3 = 455$): $9880 - 455 = 9425$ cách.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 8.26 SGK',
            question: 'Trong khai triển nhị thức $(2x + 3)^5$, hệ số của $x^4$ hay hệ số của $x^3$ lớn hơn?',
            solution: 'Số hạng tổng quát: $T_{k+1} = C_5^k (2x)^{5-k} 3^k$.\n• Hệ số của $x^4$ ($k = 1$): $C_5^1 \\cdot 2^4 \\cdot 3^1 = 5 \\cdot 16 \\cdot 3 = 240$.\n• Hệ số của $x^3$ ($k = 2$): $C_5^2 \\cdot 2^3 \\cdot 3^2 = 10 \\cdot 8 \\cdot 9 = 720$.\nVì $720 > 240$ nên hệ số của **$x^3$ lớn hơn** hệ số của $x^4$.',
            difficulty: 'TH',
          },
        ],
      },
    ],
  },

  {
    id: 'chuong-9',
    number: 9,
    title: 'Tính xác suất theo định nghĩa cổ điển',
    term: 2,
    termLabel: 'Học kỳ II',
    badgeColor: 'from-emerald-700 to-green-600',
    description: 'Không gian mẫu $\\Omega$, biến cố, tính xác suất biến cố $P(A) = \\frac{n(A)}{n(\\Omega)}$, quy tắc tính xác suất của biến cố đối.',
    lessons: [
      ...CHUONG_9_LESSONS,
      {
        id: 'bai-cuoi-chuong-9',
        number: 'Ôn IX',
        title: 'Bài tập cuối chương IX',
        summary: 'Ôn tập tính xác suất theo định nghĩa cổ điển: Không gian mẫu $\\Omega$, biến cố ngẫu nhiên, biến cố đối $\\overline{A}$, công thức xác suất cổ điển $P(A) = \\frac{n(A)}{n(\\Omega)}$, và các quy tắc xác suất cơ bản.',
        proTips: [
          'Biến cố đối là "chìa khóa vàng": Khi đề bài có cụm từ "có ít nhất một", hãy luôn nghĩ ngay đến biến cố đối $\\overline{A}$ ("không có cái nào") vì việc tính $P(\\overline{A})$ thường chỉ cần một trường hợp duy nhất.',
          'Tính xác suất qua $n(\\Omega)$ và $n(A)$: Luôn đảm bảo rằng các kết quả đơn lẻ cấu thành không gian mẫu là đồng khả năng xuất hiện.',
        ],
        commonMistakes: [
          'Quên rằng xác suất $P(A)$ bắt buộc phải thỏa mãn $0 \\le P(A) \\le 1$. Nếu tính ra lớn hơn 1 hoặc nhỏ hơn 0 thì chắc chắn đã nhầm lẫn $n(A)$ hoặc $n(\\Omega)$.',
          'Nhầm giữa phép chọn không hoàn lại (tổ hợp $C_n^k$) và phép chọn có lặp lại.',
        ],
        keyFormulas: [
          {
            name: 'Định nghĩa cổ điển của xác suất',
            formula: 'P(A) = \\frac{n(A)}{n(\\Omega)}',
            note: '$n(A)$ là số kết quả thuận lợi cho biến cố $A$, $n(\\Omega)$ là số phần tử không gian mẫu.',
          },
          {
            name: 'Xác suất của biến cố đối',
            formula: 'P(\\overline{A}) = 1 - P(A) \\quad \\Leftrightarrow \\quad P(A) = 1 - P(\\overline{A})',
            note: 'Áp dụng hiệu quả khi tính trực tiếp $P(A)$ có quá nhiều trường hợp phức tạp.',
          },
          {
            name: 'Xác suất của hai biến cố độc lập',
            formula: 'P(A \\cap B) = P(A) \\cdot P(B)',
            note: 'Khi biến cố $A$ và biến cố $B$ độc lập với nhau.',
          },
        ],
        theorySections: [
          {
            title: 'Quy trình 4 bước giải bài toán xác suất',
            content: '1. Xác định phép thử và tính số phần tử của không gian mẫu $n(\\Omega)$ (dùng quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp).\n2. Gọi tên biến cố $A$ cần tính xác suất.\n3. Tính số kết quả thuận lợi cho biến cố $A$, tức $n(A)$.\n4. Tính xác suất theo công thức $P(A) = \\frac{n(A)}{n(\\Omega)}$ và rút gọn phân số.',
            bulletPoints: [
              '$P(\\Omega) = 1; \\quad P(\\emptyset) = 0$.',
              'Hai biến cố xung khắc: $P(A \\cup B) = P(A) + P(B)$.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài 9.13 SGK',
            question: 'Gieo một con xúc xắc cân đối và đồng chất một lần. Biến cố nào sau đây là biến cố chắc chắn?\nA. "Số chấm xuất hiện lớn hơn $1$"\nB. "Số chấm xuất hiện là số chẵn"\nC. "Số chấm xuất hiện bằng $6$"\nD. "Số chấm xuất hiện không vượt quá $6$"',
            solution: 'Mọi mặt của con xúc xắc đều có số chấm từ $1$ đến $6$ nên số chấm luôn không vượt quá $6$. **Chọn D.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 9.14 SGK',
            question: 'Chọn ngẫu nhiên một số nguyên dương từ $1$ đến $20$. Xác suất để số được chọn chia hết cho $5$ là:\nA. $\\dfrac{1}{4}$\nB. $\\dfrac{1}{5}$\nC. $\\dfrac{1}{20}$\nD. $\\dfrac{3}{20}$',
            solution: 'Các số chia hết cho $5$ trong $\\{1..20\\}$ là $\\{5; 10; 15; 20\\}$ ($4$ số). Vậy $P = \\dfrac{4}{20} = \\dfrac{1}{5}$. **Chọn B.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 9.15 SGK',
            question: 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất để hai con xúc xắc xuất hiện cùng một số chấm là:\nA. $\\dfrac{1}{36}$\nB. $\\dfrac{1}{6}$\nC. $\\dfrac{1}{12}$\nD. $\\dfrac{1}{3}$',
            solution: 'Có $6$ cặp cùng số chấm: $(1;1), (2;2), (3;3), (4;4), (5;5), (6;6)$ trong $36$ cặp. Vậy $P = \\dfrac{6}{36} = \\dfrac{1}{6}$. **Chọn B.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 9.16 SGK',
            question: 'Một hộp có $4$ bi đỏ và $3$ bi xanh. Lấy ngẫu nhiên $1$ bi. Xác suất để lấy được bi đỏ là:\nA. $\\dfrac{4}{7}$\nB. $\\dfrac{3}{7}$\nC. $\\dfrac{4}{3}$\nD. $\\dfrac{1}{7}$',
            solution: '$n(\\Omega) = 7, n(A) = 4 \\Rightarrow P(A) = \\dfrac{4}{7}$. **Chọn A.**',
            difficulty: 'NB',
          },
          {
            number: 'Bài 9.17 SGK',
            question: 'Một hộp chứa $10$ tấm thẻ cùng loại: $3$ thẻ xanh đánh số $1, 2, 3$ ($X_1, X_2, X_3$); $5$ thẻ đỏ đánh số $1, 2, 3, 4, 5$ ($D_1..D_5$) và $2$ thẻ vàng đánh số $1, 2$ ($V_1, V_2$). Rút ngẫu nhiên $1$ thẻ. Mô tả các biến cố:\n$A$: "Thẻ rút ra không phải màu xanh";\n$B$: "Thẻ rút ra ghi số $2$ hoặc số $3$".',
            solution: '• $A = \\{D_1, D_2, D_3, D_4, D_5, V_1, V_2\\}$ (gồm $7$ phần tử).\n• $B = \\{X_2, X_3, D_2, D_3, V_2\\}$ (gồm $5$ phần tử).',
            difficulty: 'NB',
          },
          {
            number: 'Bài 9.18 SGK',
            question: 'Có hai chiếc hộp giống nhau, mỗi hộp chứa $5$ tấm thẻ đánh số từ $1$ đến $5$. Rút ngẫu nhiên từ mỗi hộp $1$ tấm thẻ. Tính xác suất để số ghi trên thẻ rút từ hộp II lớn hơn số ghi trên thẻ rút từ hộp I.',
            hint: 'Mỗi cặp $(a; b)$ với $1 \\le a, b \\le 5$ là một kết quả đồng khả năng, nên $n(\\Omega) = 25$. Các cặp có $b > a$ tương ứng với chọn $2$ số khác nhau từ $5$ số ($C_5^2 = 10$).',
            solution: 'Không gian mẫu gồm các cặp $(a; b)$ với $a, b \\in \\{1; 2; 3; 4; 5\\}$, có $n(\\Omega) = 5 \\times 5 = 25$.\nBiến cố $E$: "$b > a$" gồm $10$ cặp: $(1;2),(1;3),(1;4),(1;5),(2;3),(2;4),(2;5),(3;4),(3;5),(4;5)$ (chính là $C_5^2 = 10$).\nVậy $P(E) = \\dfrac{10}{25} = \\dfrac{2}{5}$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài 9.19 SGK',
            question: 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Tính xác suất để:\na) Tổng số chấm xuất hiện bằng $8$;\nb) Tổng số chấm xuất hiện lớn hơn $6$.',
            solution: 'Có $n(\\Omega) = 36$.\na) Tổng bằng $8$: $(2;6),(3;5),(4;4),(5;3),(6;2)$ ($5$ cặp) $\\Rightarrow P = \\dfrac{5}{36}$.\n\nb) Tổng lớn hơn $6$ (bằng $7, 8, 9, 10, 11, 12$): có $6 + 5 + 4 + 3 + 2 + 1 = 21$ cặp $\\Rightarrow P = \\dfrac{21}{36} = \\dfrac{7}{12}$.',
            difficulty: 'TH',
            diagramType: 'tree_diagram',
          },
          {
            number: 'Bài 9.20 SGK',
            question: 'Gieo một đồng xu cân đối và đồng chất liên tiếp $3$ lần. Tính xác suất của các biến cố:\n$F$: "Có đúng $1$ lần xuất hiện mặt ngửa";\n$G$: "Số lần xuất hiện mặt ngửa nhiều hơn số lần xuất hiện mặt sấp".',
            solution: 'Không gian mẫu có $n(\\Omega) = 2^3 = 8$ phần tử.\n• $F = \\{NSS, SNS, SSN\\} \\Rightarrow n(F) = 3 \\Rightarrow P(F) = \\dfrac{3}{8}$.\n• $G$ ("ít nhất $2$ lần ngửa") $= \\{NNN, NNS, NSN, SNN\\} \\Rightarrow n(G) = 4 \\Rightarrow P(G) = \\dfrac{4}{8} = \\dfrac{1}{2}$.',
            difficulty: 'TH',
            diagramType: 'tree_diagram',
          },
          {
            number: 'Bài 9.21 SGK',
            question: 'Một gia đình có $3$ người con (xác suất sinh con trai, con gái như nhau). Tính xác suất để gia đình có đúng $2$ con trai và $1$ con gái.',
            solution: 'Không gian mẫu có $2^3 = 8$ kết quả đồng khả năng.\nBiến cố có đúng $2$ con trai, $1$ con gái gồm $3$ kết quả: $TTG, TGT, GTT$.\nVậy $P = \\dfrac{3}{8}$.',
            difficulty: 'NB',
          },
          {
            number: 'Bài 9.22 SGK',
            question: 'Một hộp chứa $15$ quả cầu cùng kích thước gồm $7$ quả cầu xanh và $8$ quả cầu đỏ. Lấy ngẫu nhiên đồng thời $4$ quả cầu. Gọi $A$ là biến cố "Lấy được ít nhất $1$ quả cầu màu xanh". Tính $P(\\overline{A})$ và $P(A)$.',
            solution: 'Số phần tử không gian mẫu: $n(\\Omega) = C_{15}^4 = 1365$.\n• Biến cố đối $\\overline{A}$ ("cả $4$ quả lấy ra đều màu đỏ"): $n(\\overline{A}) = C_8^4 = 70$.\n• Do đó $P(\\overline{A}) = \\dfrac{70}{1365} = \\dfrac{2}{39}$.\n• Suy ra $P(A) = 1 - P(\\overline{A}) = 1 - \\dfrac{2}{39} = \\dfrac{37}{39}$.',
            difficulty: 'VD',
          },
        ],
      },
    ],
  },

  // ==========================================
  // CHUYÊN ĐỀ HỌC TẬP TOÁN 10
  // ==========================================
  {
    id: 'chuyen-de',
    number: 'CĐ',
    title: 'Chuyên đề học tập Toán 10',
    term: 'chuyende',
    termLabel: 'Chuyên đề',
    badgeColor: 'from-amber-700 to-rose-700',
    description: 'Hệ phương trình bậc nhất ba ẩn, Phương pháp quy nạp toán học, Nhị thức Newton tổng quát và Ứng dụng thực tiễn của ba đường conic.',
    lessons: [
      {
        id: 'cd-1',
        number: 1,
        title: 'Hệ phương trình bậc nhất ba ẩn',
        summary: 'Phương pháp khử ẩn dần Gauss, biểu diễn nghiệm tổng quát, ứng dụng giải quyết các bài toán kinh tế, hoá học và vật lí.',
        proTips: [
          'Phương pháp Gauss: Khử lần lượt ẩn $x$ ở phương trình (2) và (3), sau đó khử ẩn $y$ ở phương trình (3) để đưa về hệ dạng tam giác.',
        ],
        commonMistakes: [
          'Cộng trừ nhầm dấu khi nhân hệ số hai phương trình với nhau.',
        ],
        keyFormulas: [
          {
            name: 'Hệ phương trình bậc nhất ba ẩn dạng tổng quát',
            formula: '\\begin{cases} a_1 x + b_1 y + c_1 z = d_1 \\\\ a_2 x + b_2 y + c_2 z = d_2 \\\\ a_3 x + b_3 y + c_3 z = d_3 \\end{cases}',
            note: 'Đưa về hệ dạng tam giác để giải từ phương trình dưới lên.',
          },
        ],
        theorySections: [
          {
            title: 'Phương pháp khử ẩn dần Gauss',
            content: 'Dùng các phép biến đổi tương đương: nhân phương trình với một số khác 0, cộng trừ các phương trình với nhau để lần lượt làm triệt tiêu ẩn $x$ ở phương trình 2 và 3, rồi ẩn $y$ ở phương trình 3, thu được hệ phương trình tam giác.',
            bulletPoints: [
              'Hệ có thể có nghiệm duy nhất, vô số nghiệm hoặc vô nghiệm.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài CĐ 1.1',
            question: 'Cân bằng phương trình phản ứng hóa học sau bằng cách lập hệ phương trình bậc nhất ba ẩn:\n$$x \\text{Fe} + y \\text{O}_2 \\rightarrow z \\text{Fe}_3\\text{O}_4$$',
            hint: 'Cân bằng số nguyên tử của từng nguyên tố Fe và O ở hai vế.',
            solution: '1. Cân bằng nguyên tử sắt (Fe): $x = 3z \\Leftrightarrow x - 3z = 0$.\n2. Cân bằng nguyên tử oxi (O): $2y = 4z \\Leftrightarrow y - 2z = 0$.\n3. Chọn hệ số nguyên dương nhỏ nhất bằng cách đặt $z = 1$:\n- $x = 3(1) = 3$\n- $y = 2(1) = 2$\nVậy phương trình hóa học được cân bằng là:\n$$3\\text{Fe} + 2\\text{O}_2 \\rightarrow \\text{Fe}_3\\text{O}_4$$.',
            difficulty: 'NB',
          },
          {
            number: 'Bài CĐ 1.2',
            question: 'Giải hệ phương trình sau:\n$$\\begin{cases} x + 2y - z = 4 \\\\ 2x - y + z = 3 \\\\ 3x + y + 2z = 11 \\end{cases}$$',
            solution: 'Khử ẩn $x$ từ PT(2) và PT(3):\n- Lấy PT(2) - $2 \\times$ PT(1): $-5y + 3z = -5$\n- Lấy PT(3) - $3 \\times$ PT(1): $-5y + 5z = -1$\nTrừ hai phương trình mới: $2z = 4 \\Rightarrow z = 2$.\nThay $z = 2$ vào $-5y + 3(2) = -5 \\Rightarrow -5y = -11 \\Rightarrow y = 2.2$.\nThay $y, z$ vào PT(1): $x + 2(2.2) - 2 = 4 \\Rightarrow x = 1.6$.\nNghiệm của hệ là $(x; y; z) = (1.6; 2.2; 2)$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài CĐ 1.3',
            question: 'Một nông trại cần bón phân cho cây trồng với tỉ lệ gồm 3 loại dinh dưỡng: $N$ (Đạm), $P$ (Lân), $K$ (Kali). Có 3 loại bao phân hỗn hợp thương mại A, B, C với hàm lượng phần trăm $N, P, K$ khác nhau. Cần phối trộn $x$ bao A, $y$ bao B, $z$ bao C để cung cấp đủ 12 kg N, 14 kg P và 18 kg K. Hệ phương trình được mô hình hóa bởi:\n$$\\begin{cases} x + y + z = 10 \\\\ 2x + y + 3z = 19 \\\\ x + 3y + 2z = 21 \\end{cases}$$\nHãy tìm số bao mỗi loại $x, y, z$.',
            hint: 'Dùng phương pháp khử Gauss hoặc thế để tìm bộ nghiệm $(x; y; z)$.',
            solution: 'Khử $x$ từ hệ:\n- Lấy PT(2) - $2 \\times$ PT(1): $-y + z = -1 \\Leftrightarrow y - z = 1$ (4)\n- Lấy PT(3) - PT(1): $2y + z = 11$ (5)\nCộng (4) và (5): $3y = 12 \\Rightarrow y = 4$.\nThay $y = 4$ vào (4): $4 - z = 1 \\Rightarrow z = 3$.\nThay $y = 4, z = 3$ vào PT(1): $x + 4 + 3 = 10 \\Rightarrow x = 3$.\nVậy cần 3 bao A, 4 bao B và 3 bao C.',
            difficulty: 'VD',
          },
        ],
      },
      {
        id: 'cd-2',
        number: 2,
        title: 'Quy nạp toán học & Nhị thức Newton mở rộng',
        summary: 'Các bước chứng minh bằng quy nạp: Bước cơ sở $n = 1$, Bước quy nạp (giả thiết quy nạp đúng với $n = k$, chứng minh đúng với $n = k + 1$). Khai triển Nhị thức Newton tổng quát $(a+b)^n$.',
        proTips: [
          'Bước 2 trong quy nạp: Luôn phải tận dụng triệt để giả thiết quy nạp (thay cụm $P(k)$ bằng kết quả đã biết).',
        ],
        commonMistakes: [
          'Chỉ kiểm tra với $n=1, 2, 3$ rồi vội vàng kết luận mà bỏ qua bước chứng minh tổng quát với $n = k+1$.',
        ],
        keyFormulas: [
          {
            name: 'Nhị thức Newton tổng quát',
            formula: '(a+b)^n = \\sum_{k=0}^n C_n^k a^{n-k} b^k',
            note: 'Số hạng thứ $k+1$ là $T_{k+1} = C_n^k a^{n-k} b^k$.',
          },
        ],
        theorySections: [
          {
            title: 'Phương pháp quy nạp toán học',
            content: 'Để chứng minh mệnh đề $P(n)$ đúng với mọi số nguyên dương $n \\ge n_0$:\n- Bước 1: Kiểm tra $P(n_0)$ đúng.\n- Bước 2: Giả sử $P(k)$ đúng với một số tự nhiên $k \\ge n_0$ bất kì (giả thiết quy nạp), chứng minh $P(k+1)$ cũng đúng.',
            bulletPoints: [
              'Cả hai bước đều bắt buộc, thiếu một trong hai bước chứng minh không hợp lệ.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài CĐ 2.1',
            question: 'Dùng quy nạp toán học chứng minh rằng với mọi số tự nhiên $n \\ge 1$, ta có:\n$$1 + 2 + 3 + \\dots + n = \\frac{n(n+1)}{2}$$',
            solution: '1. Với $n = 1$: Vế trái $= 1$, Vế phải $= \\frac{1(1+1)}{2} = 1$. Đẳng thức đúng.\n2. Giả sử đẳng thức đúng với $n = k \\ge 1$, tức là $1 + 2 + \\dots + k = \\frac{k(k+1)}{2}$.\nTa cần chứng minh đẳng thức đúng với $n = k + 1$, tức là:\n$$1 + 2 + \\dots + k + (k + 1) = \\frac{(k+1)(k+2)}{2}$$.\nThật vậy:\n$$VT = [1 + 2 + \\dots + k] + (k+1) = \\frac{k(k+1)}{2} + (k+1) = (k+1)\\left(\\frac{k}{2} + 1\\right) = \\frac{(k+1)(k+2)}{2} = VP$$.\nTheo nguyên lí quy nạp, đẳng thức đúng với mọi $n \\ge 1$.',
            difficulty: 'VD',
          },
          {
            number: 'Bài CĐ 2.2',
            question: 'Chứng minh bằng phương pháp quy nạp toán học: Với mọi số nguyên dương $n \\ge 1$, biểu thức $A_n = 4^n + 15n - 1$ chia hết cho $9$.',
            hint: 'Kiểm tra với $n = 1$. Giả thiết $4^k + 15k - 1 \\,\\vdots\\, 9$, xét hiệu $A_{k+1} - A_k$ hoặc tách $4^{k+1} = 4 \\cdot 4^k$.',
            solution: '1. Với $n = 1$: $A_1 = 4^1 + 15(1) - 1 = 18 = 9 \\times 2$ chia hết cho $9$. Mệnh đề đúng với $n = 1$.\n2. Giả sử mệnh đề đúng với $n = k \\ge 1$, nghĩa là $A_k = 4^k + 15k - 1 \\,\\vdots\\, 9$.\n3. Ta cần chứng minh mệnh đề đúng với $n = k + 1$, tức là $A_{k+1} = 4^{k+1} + 15(k + 1) - 1 \\,\\vdots\\, 9$.\nXét hiệu:\n$$A_{k+1} - A_k = (4^{k+1} + 15k + 14) - (4^k + 15k - 1)$$\n$$= 4 \\cdot 4^k - 4^k + 15 = 3 \\cdot 4^k + 15 = 3(4^k - 1) + 18$$.\nVì $4^k - 1 = (4 - 1)(4^{k-1} + \\dots + 1) = 3M$ nên $3(4^k - 1) = 9M \\,\\vdots\\, 9$.\nSuy ra $A_{k+1} - A_k \\,\\vdots\\, 9$.\nVì $A_k \\,\\vdots\\, 9$ nên suy ra $A_{k+1} \\,\\vdots\\, 9$.\nTheo nguyên lí quy nạp, $4^n + 15n - 1 \\,\\vdots\\, 9$ với mọi $n \\ge 1$.',
            difficulty: 'VDC',
          },
          {
            number: 'Bài CĐ 2.3',
            question: 'Tìm số hạng không chứa $x$ trong khai triển nhị thức: $$\\left(x^2 + \\frac{1}{x}\\right)^6 \\quad (x \\ne 0)$$.',
            hint: 'Số hạng tổng quát $T_{k+1} = C_6^k (x^2)^{6-k} \\left(\\frac{1}{x}\\right)^k = C_6^k x^{12 - 3k}$. Đặt số mũ bằng 0.',
            solution: 'Khai triển có số hạng tổng quát là:\n$$T_{k+1} = C_6^k (x^2)^{6-k} (x^{-1})^k = C_6^k x^{12 - 2k} x^{-k} = C_6^k x^{12 - 3k} \\quad (0 \\le k \\le 6, k \\in \\mathbb{N})$$.\nSố hạng không chứa $x$ ứng với số mũ bằng 0:\n$$12 - 3k = 0 \\Leftrightarrow 3k = 12 \\Leftrightarrow k = 4$$.\nThay $k = 4$ vào, ta được số hạng không chứa $x$ là:\n$$C_6^4 = \\frac{6 \\times 5}{2 \\times 1} = 15$$.\nVậy số hạng không chứa $x$ là $15$.',
            difficulty: 'TH',
          },
        ],
      },
      {
        id: 'cd-3',
        number: 3,
        title: 'Ứng dụng thực tiễn của ba đường conic',
        summary: 'Mô hình hóa vòm cầu, quỹ đạo hành tinh, gương phản xạ anten parabol và tính chất quang học kỳ diệu của Elip, Hypebol, Parabol.',
        diagramType: 'conics',
        proTips: [
          'Tính chất quang học của Parabol: Mọi tia sáng xuất phát từ tiêu điểm F sau khi phản xạ trên parabol đều trở thành các tia song song với trục đối xứng (và ngược lại).',
          'Vòm bán elip: Chiều rộng nhịp vòm là trục lớn $2a$, chiều cao đỉnh vòm là bán trục nhỏ $b$.',
        ],
        commonMistakes: [
          'Nhầm giữa chiều rộng chân vòm cầu ($2a$) với bán trục lớn ($a$).',
        ],
        keyFormulas: [
          {
            name: 'Mô hình vòm cầu elip',
            formula: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\quad (y \\ge 0)',
            note: '$a$ là nửa chiều rộng nhịp vòm, $b$ là chiều cao vòm tại đỉnh cao nhất.',
          },
          {
            name: 'Gương phản xạ parabol',
            formula: 'y^2 = 2px \\quad \\Rightarrow F\\left(\\frac{p}{2}; 0\\right)',
            note: 'Độ sâu của chảo anten $h$ tại bán kính miệng $R$ thỏa mãn $R^2 = 2ph$.',
          },
        ],
        theorySections: [
          {
            title: 'Tính chất quang học của ba đường conic',
            content: '1. Parabol: Tia tới song song trục phản xạ đi qua tiêu điểm $F$ (dùng cho chảo vệ tinh, đèn pha ô tô).\n2. Elip: Tia phát ra từ một tiêu điểm phản xạ trên elip sẽ đi qua tiêu điểm còn lại (phòng thì thầm whisper gallery, tán sỏi thận).\n3. Hypebol: Tia hướng về tiêu điểm thứ nhất khi phản xạ trên hypebol sẽ có đường kéo dài đi qua tiêu điểm thứ hai.',
            bulletPoints: [
              'Ứng dụng phong phú trong kiến trúc vòm, thiên văn học và truyền thông không dây.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài CĐ 3.1',
            question: 'Một đường hầm xuyên núi có mặt cắt ngang là một nửa hình elip với chiều rộng chân hầm là $12$ m và chiều cao vòm hầm tại vị trí cao nhất là $4$ m.\na) Chọn hệ trục tọa độ thích hợp và viết phương trình chính tắc của elip trên.\nb) Tính khoảng cách từ tâm đáy hầm đến hai tiêu điểm của elip.',
            hint: 'Đặt gốc tọa độ tại trung điểm chân vòm hầm. Khi đó $2a = 12 \\Rightarrow a = 6$, $b = 4$.',
            solution: 'a) Chọn hệ trục tọa độ $Oxy$ sao cho gốc $O$ là trung điểm đáy hầm trên mặt đất, trục $Ox$ nằm ngang, trục $Oy$ thẳng đứng hướng lên.\n- Chiều rộng chân hầm là $2a = 12 \\Rightarrow a = 6$.\n- Chiều cao đỉnh hầm là bán trục $b = 4$.\nPhương trình chính tắc của elip mô hình hóa vòm hầm là:\n$$\\frac{x^2}{6^2} + \\frac{y^2}{4^2} = 1 \\Leftrightarrow \\frac{x^2}{36} + \\frac{y^2}{16} = 1 \\quad (y \\ge 0)$$.\n\nb) Tiêu cự của elip: $$c = \\sqrt{a^2 - b^2} = \\sqrt{36 - 16} = \\sqrt{20} = 2\\sqrt{5} \\approx 4.47 \\text{ m}$$.\nVậy khoảng cách từ tâm đáy hầm đến mỗi tiêu điểm là $c = 2\\sqrt{5}$ m (khoảng $4.47$ m).',
            difficulty: 'TH',
            diagramType: 'satellite_parabola',
          },
          {
            number: 'Bài CĐ 3.2',
            question: 'Một ăng-ten parabol thu tín hiệu vệ tinh có đường kính miệng chảo là $1.2$ m và độ sâu của chảo tại tâm là $0.2$ m. Để thu tín hiệu tốt nhất, thiết bị thu nhận tín hiệu phải được đặt tại tiêu điểm $F$ của parabol. Hỏi thiết bị thu tín hiệu phải đặt cách đỉnh chảo parabol một khoảng bằng bao nhiêu?',
            hint: 'Chọn hệ tọa độ có đỉnh tại gốc $O(0; 0)$, trục đối xứng trùng $Ox$. Phương trình $y^2 = 2px$. Điểm mép chảo có tọa độ $(0.2; 0.6)$.',
            solution: '1. Chọn hệ trục tọa độ $Oxy$ với gốc $O$ tại đỉnh của lòng chảo parabol, trục $Ox$ là trục đối xứng của chảo.\nPhương trình parabol có dạng chính tắc: $y^2 = 2px$ ($p > 0$).\n2. Miệng chảo có đường kính $1.2$ m nên bán kính mép chảo là $R = 0.6$ m.\nĐộ sâu của chảo tại tâm là $0.2$ m.\nDo đó điểm mép chảo có tọa độ $M(0.2; 0.6)$ thuộc parabol.\n3. Thay tọa độ $M$ vào phương trình:\n$$(0.6)^2 = 2p(0.2) \\Leftrightarrow 0.36 = 0.4p \\Leftrightarrow p = \\frac{0.36}{0.4} = 0.9$$.\n4. Tiêu điểm của parabol có tọa độ $F\\left(\\frac{p}{2}; 0\\right)$.\nKhoảng cách từ đỉnh chảo đến tiêu điểm là:\n$$OF = \\frac{p}{2} = \\frac{0.9}{2} = 0.45 \\text{ m} = 45 \\text{ cm}$$.\nVậy thiết bị thu tín hiệu phải đặt cách đỉnh chảo một khoảng $45$ cm.',
            difficulty: 'VD',
            diagramType: 'satellite_parabola',
          },
        ],
      },
      {
        id: 'cd-on-tap',
        number: 'Ôn CĐ',
        title: 'Bài tập ôn tập Chuyên đề học tập',
        summary: 'Ôn tập toàn diện Chuyên đề học tập Toán 10: Hệ ba phương trình bậc nhất ba ẩn và mô hình hóa thực tế, Chứng minh quy nạp toán học, Khai triển nhị thức Newton bậc cao và Ứng dụng thực tiễn của ba đường conic.',
        proTips: [
          'Giải hệ 3 ẩn bằng Gauss: Thực hiện tuần tự triệt tiêu $x$ từ PT(2), PT(3), sau đó triệt tiêu $y$ từ PT(3) để đưa về hệ tam giác bậc thang.',
          'Quy nạp toán học: Bước chứng minh cho $n = k+1$ bắt buộc phải sử dụng giả thiết quy nạp đúng với $n = k$.',
          'Tìm số hạng không phụ thuộc $x$ trong nhị thức Newton: Luôn viết số hạng tổng quát $T_{k+1}$ dưới dạng $C_n^k A x^{P(k)}$ rồi giải phương trình $P(k) = 0$.',
        ],
        commonMistakes: [
          'Cộng trừ nhầm dấu khi nhân hệ số chéo trong phương pháp khử Gauss.',
          'Bỏ qua bước cơ sở $n = 1$ trong phương pháp quy nạp toán học.',
        ],
        keyFormulas: [
          {
            name: 'Số hạng tổng quát nhị thức Newton',
            formula: 'T_{k+1} = C_n^k a^{n-k} b^k \\quad (0 \\le k \\le n)',
            note: 'Dùng để xác định hệ số của $x^m$ hoặc số hạng không chứa $x$.',
          },
          {
            name: 'Tính chất tiêu điểm của Parabol',
            formula: 'y^2 = 2px \\quad \\Rightarrow \\quad F\\left(\\frac{p}{2}; 0\\right), \\ \\Delta: x = -\\frac{p}{2}',
            note: 'Ứng dụng trong ăng-ten vệ tinh, gương cầu thiên văn học và đèn pha hội tụ.',
          },
        ],
        theorySections: [
          {
            title: 'Hệ thống hóa kiến thức Chuyên đề Toán 10',
            content: '1. Hệ ba phương trình bậc nhất ba ẩn: Mô hình hóa các bài toán cân bằng hóa học, dinh dưỡng, tối ưu chi phí phân bón và mạch điện Kirchhoff.\n2. Quy nạp toán học: Phương pháp chứng minh các đẳng thức, bất đẳng thức và tính chia hết cho mọi số tự nhiên $n$.\n3. Ứng dụng ba đường conic: Mô hình hóa vòm cầu bán elip, tán sỏi thận, gương phản xạ parabol và quỹ đạo vũ trụ.',
            bulletPoints: [
              'Quy nạp gồm 2 bước bắt buộc: Cơ sở và Quy nạp.',
              'Gương parabol phản xạ các tia song song về một tiêu điểm $F$.',
            ],
          },
        ],
        sgkExercises: [
          {
            number: 'Bài CĐ ÔN.1',
            question: 'Giải hệ phương trình bậc nhất ba ẩn sau bằng phương pháp khử Gauss:\n$$\\begin{cases} 2x + y - 3z = -1 \\\\ x - 2y + z = 7 \\\\ 3x + 2y - z = 4 \\end{cases}$$',
            hint: 'Đổi chỗ PT(1) và PT(2) để có hệ số $x$ là 1, sau đó khử $x$ ở hai phương trình còn lại.',
            solution: '1. Đổi chỗ PT(1) và PT(2) để hệ số của $x$ ở phương trình đầu bằng 1:\n$$\\begin{cases} x - 2y + z = 7 \\quad (1) \\\\ 2x + y - 3z = -1 \\quad (2) \\\\ 3x + 2y - z = 4 \\quad (3) \\end{cases}$$\n\n2. Khử ẩn $x$ ở PT(2) và PT(3):\n- Lấy $(2) - 2 \\times (1)$:\n$$[2x + y - 3z] - 2[x - 2y + z] = -1 - 2(7) \\Leftrightarrow 5y - 5z = -15 \\Leftrightarrow y - z = -3 \\quad (4)$$\n- Lấy $(3) - 3 \\times (1)$:\n$$[3x + 2y - z] - 3[x - 2y + z] = 4 - 3(7) \\Leftrightarrow 8y - 4z = -17 \\quad (5)$$\n\n3. Khử ẩn $y$ từ (4) và (5):\nTừ (4) ta có: $y = z - 3$. Thay vào (5):\n$$8(z - 3) - 4z = -17 \\Leftrightarrow 4z - 24 = -17 \\Leftrightarrow 4z = 7 \\Rightarrow z = \\frac{7}{4} = 1{,}75$$.\n\n4. Tìm các ẩn còn lại:\n- $y = z - 3 = \\frac{7}{4} - 3 = -\\frac{5}{4} = -1{,}25$.\n- Thay $y, z$ vào (1):\n$$x - 2\\left(-\\frac{5}{4}\\right) + \\frac{7}{4} = 7 \\Leftrightarrow x + \\frac{10}{4} + \\frac{7}{4} = 7 \\Leftrightarrow x + \\frac{17}{4} = 7 \\Rightarrow x = 7 - \\frac{17}{4} = \\frac{11}{4} = 2{,}75$$.\n\nVậy hệ có nghiệm duy nhất: $$(x; y; z) = \\left(\\frac{11}{4}; -\\frac{5}{4}; \\frac{7}{4}\\right) = (2{,}75; -1{,}25; 1{,}75)$$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài CĐ ÔN.2',
            question: 'Chứng minh bằng phương pháp quy nạp toán học rằng với mọi số nguyên dương $n \\ge 1$, ta có:\n$$1^2 + 2^2 + 3^2 + \\dots + n^2 = \\frac{n(n + 1)(2n + 1)}{6}$$',
            hint: 'Kiểm tra với $n = 1$. Giả thiết đúng với $n = k$, chứng minh cho $n = k + 1$ bằng cách cộng thêm $(k + 1)^2$ vào hai vế.',
            solution: '1. Bước cơ sở: Với $n = 1$:\n- Vế trái: $VT = 1^2 = 1$.\n- Vế phải: $VP = \\frac{1(1 + 1)(2 \\cdot 1 + 1)}{6} = \\frac{1 \\times 2 \\times 3}{6} = 1$.\nTa thấy $VT = VP$, vậy đẳng thức đúng với $n = 1$.\n\n2. Bước quy nạp:\nGiả sử đẳng thức đúng với một số tự nhiên $n = k \\ge 1$ bất kì, tức là:\n$$1^2 + 2^2 + \\dots + k^2 = \\frac{k(k + 1)(2k + 1)}{6} \\quad (\\text{giả thiết quy nạp})$$.\nTa cần chứng minh đẳng thức cũng đúng với $n = k + 1$, tức là:\n$$1^2 + 2^2 + \\dots + k^2 + (k + 1)^2 = \\frac{(k + 1)(k + 2)[2(k + 1) + 1]}{6} = \\frac{(k + 1)(k + 2)(2k + 3)}{6}$$.\n\nThật vậy, biến đổi vế trái:\n$$VT = [1^2 + 2^2 + \\dots + k^2] + (k + 1)^2 = \\frac{k(k + 1)(2k + 1)}{6} + (k + 1)^2$$\nĐặt nhân tử chung $(k + 1)$:\n$$VT = (k + 1) \\left[ \\frac{k(2k + 1)}{6} + (k + 1) \\right] = (k + 1) \\left[ \\frac{2k^2 + k + 6k + 6}{6} \\right]$$\n$$VT = (k + 1) \\left[ \\frac{2k^2 + 7k + 6}{6} \\right]$$.\nPhân tích tam thức bậc hai: $2k^2 + 7k + 6 = 2k^2 + 4k + 3k + 6 = 2k(k + 2) + 3(k + 2) = (k + 2)(2k + 3)$.\nDo đó:\n$$VT = \\frac{(k + 1)(k + 2)(2k + 3)}{6} = VP$$.\nVậy đẳng thức đúng với $n = k + 1$.\nTheo nguyên lí quy nạp toán học, đẳng thức đúng với mọi số nguyên dương $n \\ge 1$.',
            difficulty: 'VD',
          },
          {
            number: 'Bài CĐ ÔN.3',
            question: 'Tìm hệ số của số hạng chứa $x^3$ trong khai triển nhị thức Newton: $$\\left(2x - \\frac{1}{x^2}\\right)^6 \\quad (x \\ne 0)$$.',
            hint: 'Số hạng tổng quát $T_{k+1} = C_6^k (2x)^{6-k} \\left(-\\frac{1}{x^2}\\right)^k = C_6^k 2^{6-k} (-1)^k x^{6 - 3k}$. Đặt $6 - 3k = 3$.',
            solution: 'Khai triển có số hạng tổng quát là:\n$$T_{k+1} = C_6^k (2x)^{6-k} \\left(-x^{-2}\\right)^k = C_6^k 2^{6-k} (-1)^k x^{6-k} x^{-2k} = C_6^k 2^{6-k} (-1)^k x^{6 - 3k} \\quad (0 \\le k \\le 6, k \\in \\mathbb{N})$$.\nĐể có số hạng chứa $x^3$, ta cần số mũ của $x$ bằng 3:\n$$6 - 3k = 3 \\Leftrightarrow 3k = 3 \\Leftrightarrow k = 1$$.\nThay $k = 1$ vào số hạng tổng quát, ta được hệ số tương ứng:\n$$C_6^1 \\times 2^{6 - 1} \\times (-1)^1 = 6 \\times 2^5 \\times (-1) = 6 \\times 32 \\times (-1) = -192$$.\nVậy hệ số của số hạng chứa $x^3$ trong khai triển là $-192$.',
            difficulty: 'TH',
          },
          {
            number: 'Bài CĐ ÔN.4',
            question: 'Một gương cầu parabol trong kính thiên văn phản xạ có đường kính miệng là $60\\text{ cm}$ và tiêu cự $OF = 50\\text{ cm}$.\na) Viết phương trình chính tắc của parabol mô tả thiết diện qua trục của gương.\nb) Tính độ sâu của gương tại đỉnh chảo (tâm gương).',
            hint: 'Chọn hệ trục tọa độ với đỉnh tại $O(0; 0)$ và trục $Ox$ là trục đối xứng. Tiêu cự là khoảng cách từ đỉnh đến tiêu điểm $OF = p/2 = 50\\text{ cm}$. Bán kính miệng gương là $R = 30\\text{ cm}$.',
            solution: 'a) Chọn hệ trục tọa độ $Oxy$ sao cho gốc $O$ trùng với đỉnh của gương parabol, trục hoành $Ox$ là trục đối xứng của gương.\nPhương trình chính tắc của parabol có dạng: $$y^2 = 2px \\quad (p > 0)$$.\nKhoảng cách từ đỉnh đến tiêu điểm là: $$OF = \\frac{p}{2} = 50\\text{ cm} \\Rightarrow p = 100\\text{ cm}$$.\nDo đó phương trình chính tắc của parabol là:\n$$y^2 = 2(100)x \\Leftrightarrow y^2 = 200x$$.\n\nb) Miệng gương có đường kính $60\\text{ cm}$, suy ra bán kính miệng gương là:\n$$R = \\frac{60}{2} = 30\\text{ cm}$$.\nĐiểm mép ngoài của miệng gương có tung độ $y = 30\\text{ cm}$.\nThay $y = 30$ vào phương trình parabol:\n$$30^2 = 200x \\Leftrightarrow 900 = 200x \\Rightarrow x = \\frac{900}{200} = 4{,}5\\text{ cm}$$.\nVậy độ sâu của gương tại tâm (đỉnh chảo parabol) là $4{,}5\\text{ cm}$.',
            difficulty: 'VD',
            diagramType: 'satellite_parabola',
          },
        ],
      },
    ],
  },
];

export const TOAN_10_CHAPTERS: Chapter[] = applyPdfTheorySync(RAW_TOAN_10_CHAPTERS);

