import type { Question, ExamConfig } from '../types/math';
import type { ReferenceLibraryDoc } from './referenceLibraryData';
import {agFigures} from './agFigures';
export const lesson82=[
 "Mệnh đề toán học",
 "Tập hợp và các phép toán",
 "Bất phương trình bậc nhất hai ẩn",
 "Hệ bất phương trình bậc nhất hai ẩn",
 "Giá trị lượng giác",
 "Hệ thức lượng trong tam giác",
 "Các khái niệm mở đầu về vectơ",
 "Tổng và hiệu hai vectơ",
 "Tích của vectơ với một số",
 "Vectơ trong mặt phẳng tọa độ",
 "Tích vô hướng",
 "Số gần đúng và sai số",
 "Xu thế trung tâm",
 "Độ phân tán"
];
export const notes82: Record<string,[number,string,'NB'|'TH'|'VD',string,string]>={
 "0101-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Gợi ý",
  "Câu ``Tổng ba góc trong một tam giác bằng $180^{\\circ}$'' là một khẳng định có tính đúng về mặt toán học nên là mệnh đề toán học. Các câu còn lại lần lượt là câu cầu khiến, câu hỏi và mệnh đề chứa biến nên không phải mệnh đề toán học."
 ],
 "0101-02": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Gợi ý",
  "Đổi mọi thành tồn tại, phủ định > bằng ≤. Chỉ cần một phản ví dụ. Áp dụng ở đây, ta được $\\exists x\\in\\mathbb R,\\ x^2+2x+3\\le0$."
 ],
 "0101-03": [
  2,
  "Biểu diễn tập hợp",
  "NB",
  "Gợi ý",
  "Theo định nghĩa các tập con thường dùng của $ℝ$, tập hợp $\\{x∈ℝ| -3<x≤ 5\\}$ được viết là nửa khoảng $(-3;5]$."
 ],
 "0101-04": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Gợi ý",
  "Thay tọa độ điểm $(-1;1)$ vào vế trái bất phương trình, ta được $2⋅(-1)-3⋅ 1+1=-4≤ 0$ (đúng).\nVậy $(-1;1)$ là một nghiệm của bất phương trình đã cho."
 ],
 "0101-05": [
  3,
  "Miền nghiệm trên mặt phẳng",
  "TH",
  "Gợi ý",
  "Đường thẳng $d$ đi qua hai điểm $(2;0)$ và $(0;4)$ nên có phương trình $\\frac{x}{2}+\\frac{y}{4}=1 ⇔ 2x+y=4$.\nMiền không bị gạch chéo chứa gốc tọa độ $O(0;0)$ và lấy cả bờ $d$. Thay $(0;0)$ vào $2x+y$, ta có $2⋅ 0+0=0≤ 4$.\nVậy bất phương trình cần tìm là $2x+y≤ 4$."
 ],
 "0101-06": [
  4,
  "Nghiệm của hệ",
  "TH",
  "Gợi ý",
  "Thay tọa độ điểm $(0;2)$ vào hệ bất phương trình, ta được $\\left\\{\\begin{matrix}0+2⋅ 2-3=1>0 (đúng)\\\\2⋅ 0-2+1=-1≤ 0 (đúng).\\end{matrix}\\right.$\nVậy điểm $(0;2)$ thuộc miền nghiệm của hệ bất phương trình đã cho."
 ],
 "0101-07": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Gợi ý",
  "Theo mối liên hệ lượng giác giữa hai góc bù nhau, ta có $\\cos 120^{\\circ}=-\\cos 60^{\\circ}=-\\frac{1}{2}$."
 ],
 "0101-08": [
  5,
  "Biến đổi lượng giác",
  "TH",
  "Gợi ý",
  "Vì $\\tan α=2$ nên $\\cos α≠ 0$. Chia cả tử và mẫu của $P$ cho $\\cos α$, ta được\n$P=\\frac{3\\tan α-1}{\\tan α+1}=\\frac{3⋅ 2-1}{2+1}=\\frac{5}{3}.$"
 ],
 "0101-09": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Gợi ý",
  "Theo quy tắc ba điểm đối với phép cộng vectơ, ta có $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$."
 ],
 "0101-10": [
  8,
  "Độ dài tổng vectơ",
  "TH",
  "Gợi ý",
  "Gọi $M$ là trung điểm của cạnh $BC$. Khi đó $\\overrightarrow{AB}+\\overrightarrow{AC}=2\\overrightarrow{AM}$.\nTrong tam giác đều $ABC$ cạnh $a$, đường cao $AM=\\frac{a\\sqrt{3}}{2}$.\nSuy ra $\\left|\\overrightarrow{AB}+\\overrightarrow{AC}\\right|=2AM=a\\sqrt{3}$."
 ],
 "0101-11": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "Tọa độ trọng tâm $G$ của tam giác $ABC$ là\n$\\left\\{\\begin{matrix}x_{G}=\\frac{1+3+(-1)}{3}=1\\\\y_{G}=\\frac{-2+5+3}{3}=2\\end{matrix}\\right. ⇒G(1;2).$"
 ],
 "0101-12": [
  12,
  "Quy tròn",
  "NB",
  "Gợi ý",
  "Hàng lớn nhất của độ chính xác $d=50$ là hàng chục nên ta quy tròn số $a$ đến hàng trăm.\nVì chữ số hàng chục là $5≥ 5$ nên số quy tròn của $a$ là $23 500$."
 ],
 "0101-13": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Gợi ý",
  "Vì $A=[-2;4)$ là nửa khoảng nên $A=\\{x∈ℝ| -2≤x<4\\}$.\nBiểu diễn trên trục số, các phần tử thuộc cả $A$ và $B$ thỏa mãn $1<x<4$, suy ra $A∩B=(1;4)$.\nCác phần tử thuộc $A$ nhưng không thuộc $B$ thỏa mãn $-2≤x≤ 1$, suy ra $A\\setminus B=[-2;1]$ (chú ý $1∉B$ nên $1∈A\\setminus B$).\nSố học sinh thích ít nhất một trong hai môn là $45-8=37$ (học sinh).\nGọi $x$ là số học sinh thích cả hai môn. Theo công thức đếm trên tập hợp, ta có $25+20-x=37 ⇒x=8$ (học sinh)."
 ],
 "0101-14": [
  6,
  "Giải tam giác",
  "TH",
  "Gợi ý",
  "Theo tính chất hai góc bù nhau, ta có $\\sin (180^{\\circ}-α)=\\sin α=\\frac{3}{5}$.\nTa có $\\cos ^{2}α=1-\\sin ^{2}α=1-\\frac{9}{25}=\\frac{16}{25}$.\nVì $90^{\\circ}<α<180^{\\circ}$ nên $\\cos α<0$, suy ra $\\cos α=-\\frac{4}{5}$.\nTa có $\\tan α=\\frac{\\sin α}{\\cos α}=-\\frac{3}{4}$ và $\\cot α=\\frac{\\cos α}{\\sin α}=-\\frac{4}{3}$.\nSuy ra $M=\\tan α+\\cot α=-\\frac{3}{4}-\\frac{4}{3}=-\\frac{25}{12}$.\nDiện tích tam giác $ABC$ là $S=\\frac{1}{2}AB⋅AC⋅\\sin α=\\frac{1}{2}⋅ 5⋅ 8⋅ \\frac{3}{5}=12$.\nÁp dụng định lí côsin, ta có $BC^{2}=AB^{2}+AC^{2}-2AB⋅AC⋅\\cos α=5^{2}+8^{2}-2⋅ 5⋅ 8⋅\\left(-\\frac{4}{5}\\right)=153$.\nSuy ra $BC=\\sqrt{153}$."
 ],
 "0101-15": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Gợi ý",
  "Theo quy tắc hình bình hành, ta có $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$.\nTa có $\\overrightarrow{AB}-\\overrightarrow{AD}=\\overrightarrow{DB}$, suy ra $\\left|\\overrightarrow{AB}-\\overrightarrow{AD}\\right|=DB=\\sqrt{AB^{2}+AD^{2}}=\\sqrt{4^{2}+3^{2}}=5$.\nVì $M$ là trung điểm của $BC$ nên $\\overrightarrow{BM}=\\frac{1}{2}\\overrightarrow{BC}=\\frac{1}{2}\\overrightarrow{AD}$.\nDo đó $\\overrightarrow{AM}=\\overrightarrow{AB}+\\overrightarrow{BM}=\\overrightarrow{AB}+\\frac{1}{2}\\overrightarrow{AD}$.\nTa có $\\overrightarrow{BD}=\\overrightarrow{AD}-\\overrightarrow{AB}$ và $\\overrightarrow{AB}⋅\\overrightarrow{AD}=0$ (do $AB⊥AD$).\nSuy ra $\\overrightarrow{AM}⋅\\overrightarrow{BD}=\\left(\\overrightarrow{AB}+\\frac{1}{2}\\overrightarrow{AD}\\right)⋅\\left(\\overrightarrow{AD}-\\overrightarrow{AB}\\right)=-AB^{2}+\\frac{1}{2}AD^{2}=-4^{2}+\\frac{1}{2}⋅ 3^{2}=-\\frac{23}{2}$."
 ],
 "0101-16": [
  4,
  "Miền nghiệm của hệ",
  "VD",
  "Gợi ý",
  "Biểu diễn từng bất phương trình trên mặt phẳng tọa độ $Oxy$ và gạch bỏ các miền không phải nghiệm, phần không bị gạch chéo (kể cả biên) là miền tứ giác $OABC$ với các đỉnh:\n$O(0;0)$, $A(4;0)$ (giao điểm của $y=0$ và $2x+y=8$), $C(0;6)$ (giao điểm của $x=0$ và $x+y=6$).\nĐiểm $B$ là giao điểm của hai đường thẳng $x+y=6$ và $2x+y=8$, suy ra $B(2;4)$.\nDiện tích tứ giác $OABC$ là\n$S_{OABC}=S_{△OAB}+S_{△OBC}=\\frac{1}{2}⋅OA⋅y_{B}+\\frac{1}{2}⋅OC⋅x_{B}=\\frac{1}{2}⋅ 4⋅ 4+\\frac{1}{2}⋅ 6⋅ 2=8+6=14.$"
 ],
 "0101-17": [
  11,
  "Công của lực",
  "VD",
  "Gợi ý",
  "Công cơ học $A$ sinh bởi lực kéo $\\vec{F}$ khi vật dịch chuyển theo vectơ $\\vec{d}$ là\n$A=\\vec{F}⋅\\vec{d}=\\left|\\vec{F}\\right|⋅\\left|\\vec{d}\\right|⋅\\cos \\left(\\vec{F},\\vec{d}\\right)=80⋅ 15⋅\\cos 60^{\\circ}=80⋅ 15⋅\\frac{1}{2}=600 (J).$"
 ],
 "0101-18": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Gợi ý",
  "Gọi $x$, $y$ lần lượt là số giỏ mây và số đèn tre cần sản xuất ($x,y∈ℕ$).\nTheo giả thiết, ta có hệ bất phương trình bậc nhất hai ẩn:\n$\\left\\{\\begin{matrix}x≥ 0\\\\y≥ 0\\\\2x+y≤ 100\\\\x+2y≤ 110.\\end{matrix}\\right.$\nTổng lợi nhuận thu được là $F(x;y)=40x+30y$ (nghìn đồng).\nBiểu diễn từng bất phương trình lên mặt phẳng tọa độ $Oxy$ và gạch bỏ miền không là nghiệm, phần không bị gạch chéo (kể cả biên) là miền tứ giác $OABC$ với các đỉnh là $O(0;0)$, $A(50;0)$, $B(30;40)$ và $C(0;55)$.\nTính giá trị của $F(x;y)$ tại các đỉnh:\n$F(0;0)=0$;\n$F(50;0)=40⋅ 50+30⋅ 0=2 000$;\n$F(30;40)=40⋅ 30+30⋅ 40=2 400$;\n$F(0;55)=40⋅ 0+30⋅ 55=1 650$.\nVậy xưởng nên sản xuất $30$ giỏ mây và $40$ đèn tre để thu được lợi nhuận lớn nhất là $2 400$ nghìn đồng."
 ],
 "0101-19": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Gợi ý",
  "Vì $\\widehat{CBD}=45^{\\circ}$ là góc ngoài tại đỉnh $B$ của $△ABC$ nên $\\widehat{ACB}=\\widehat{CBD}-\\widehat{CAB}=45^{\\circ}-30^{\\circ}=15^{\\circ}$.\nÁp dụng định lí sin trong $△ABC$, ta có\n$\\frac{BC}{\\sin \\widehat{CAB}}=\\frac{AB}{\\sin \\widehat{ACB}} ⇒BC=\\frac{40⋅\\sin 30^{\\circ}}{\\sin 15^{\\circ}}=\\frac{20}{\\sin 15^{\\circ}} (m).$\nTrong tam giác vuông $BCD$ vuông tại $D$, ta có\n$CD=BC⋅\\sin 45^{\\circ}=\\frac{20⋅\\sin 45^{\\circ}}{\\sin 15^{\\circ}}=20\\left(\\sqrt{3}+1\\right)≈ 54,6 (m).$\nVậy chiều cao của ngọn tháp khoảng $54,6$ m."
 ],
 "0101-20": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Gợi ý",
  "Gọi $I(x;y)$ là tâm đường tròn ngoại tiếp tam giác $ABC$.\nTa có:\n$IA^{2}=(x-2)^{2}+(y-6)^{2}=x^{2}+y^{2}-4x-12y+40$;\n$IB^{2}=(x+1)^{2}+(y+3)^{2}=x^{2}+y^{2}+2x+6y+10$;\n$IC^{2}=(x-6)^{2}+(y+2)^{2}=x^{2}+y^{2}-12x+4y+40$.\nVì $IA=IB=IC$ nên $IA^{2}=IB^{2}$ và $IA^{2}=IC^{2}$, suy ra\n$\\left\\{\\begin{matrix}x^{2}+y^{2}-4x-12y+40=x^{2}+y^{2}+2x+6y+10\\\\x^{2}+y^{2}-4x-12y+40=x^{2}+y^{2}-12x+4y+40\\end{matrix}\\right. ⇔ \\left\\{\\begin{matrix}-6x-18y=-30\\\\8x-16y=0\\end{matrix}\\right. ⇔ \\left\\{\\begin{matrix}x+3y=5\\\\x-2y=0.\\end{matrix}\\right.$\nGiải hệ phương trình trên, ta được $x=2$ và $y=1$, suy ra $I(2;1)$.\nBán kính đường tròn ngoại tiếp tam giác $ABC$ là $R=IA=\\sqrt{(2-2)^{2}+(1-6)^{2}}=5$.\nVậy $I(2;1)$ và $R=5$."
 ],
 "0102-01": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Bản đặc tả",
  "Đổi mọi thành tồn tại, phủ định > bằng ≤. Chỉ cần một phản ví dụ."
 ],
 "0102-02": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Bản đặc tả",
  "Giao lấy phần chung. Cả 0 và 2 đều thuộc hai tập nên lấy cả hai đầu mút."
 ],
 "0102-03": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Bản đặc tả",
  "Thay tọa độ gốc O vào vế trái được 3 > 0."
 ],
 "0102-04": [
  4,
  "Nghiệm của hệ",
  "NB",
  "Bản đặc tả",
  "Thay (1;2) được 1 + 2 − 2 = 1 và 1 − 2 + 2 = 1, đều không âm."
 ],
 "0102-05": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Bản đặc tả",
  "150° bù với 30° nên cos150° = −cos30°."
 ],
 "0102-06": [
  6,
  "Định lí côsin",
  "TH",
  "Bản đặc tả",
  "Theo định lí côsin, $BC^2=36+64-2\\cdot6\\cdot8\\cos60^\\circ=52$."
 ],
 "0102-07": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Hai cạnh đối AB và DC song song, cùng chiều và bằng nhau."
 ],
 "0102-08": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Hệ số của hai vectơ đơn vị lần lượt là 3 và −4."
 ],
 "0102-09": [
  8,
  "Độ dài tổng vectơ",
  "TH",
  "Bản đặc tả",
  "Bình phương độ dài tổng bằng $2a^2+2a^2\\cos60^\\circ=3a^2$."
 ],
 "0102-10": [
  11,
  "Tích vô hướng và vuông góc",
  "NB",
  "Bản đặc tả",
  "Nhân các tọa độ tương ứng rồi cộng, được $2\\cdot3-1\\cdot4=2$."
 ],
 "0102-11": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Quy tròn đến hàng nghìn. Ba chữ số cuối là 802 nên tăng hàng nghìn thêm 1."
 ],
 "0102-12": [
  13,
  "Trung bình cộng",
  "TH",
  "Bản đặc tả",
  "Tổng 7 điểm là 56, trung bình bằng 56/7 = 8."
 ],
 "0102-13": [
  2,
  "Phép toán tập hợp",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Với m = 1 được B = (1;4] và giao là (1;4). Khi m = −1, hợp là [−2;4), có 6 số nguyên. Để B nằm trong A cần $m\\ge-2$ và $m+3<4$."
 ],
 "0102-14": [
  6,
  "Giải tam giác",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Nửa chu vi là 10. Định lí côsin cho cos A = 1/2. Theo Heron, $S=\\sqrt{10\\cdot3\\cdot2\\cdot5}=10\\sqrt3$. Suy ra $R=abc/(4S)=7\\sqrt3/3$."
 ],
 "0102-15": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Lấy trung bình tọa độ được G(4/3;2/3). Hai vectơ AB, AC có tọa độ (−3;−4), (4;−3), tích vô hướng bằng 0 và AB = 5. D = A + C − B = (8;4)."
 ],
 "0102-16": [
  11,
  "Tích vô hướng và vuông góc",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hai vectơ AB, AC có tọa độ (4;1), (−1;5). Diện tích là $|4\\cdot5-1\\cdot(-1)|/2=10{,}5$."
 ],
 "0102-17": [
  14,
  "Khoảng tứ phân vị",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Chia dãy đã sắp thành hai nửa. Trung vị mỗi nửa là 25 và 37,5. Hiệu là 12,5."
 ],
 "0102-18": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Gọi $x,y$ lần lượt là số lượng sản phẩm loại I và loại II cần sản xuất ($x,y\\mathbb{\\in N}$). Theo đề bài, ta có hệ bất phương trình $\\left\\{ \\begin{array}{r} 2x + y \\leq 80 \\\\ x + 2y \\leq 100 \\\\ x \\geq 0 \\\\ y \\geq 0 \\end{array} \\right.$\nBiểu diễn miền nghiệm của hệ bất phương trình trên mặt phẳng toạ độ $Oxy$: Miền nghiệm là miền đa giác (tứ giác $OABC$) kể cả biên với toạ độ các đỉnh: $O(0;0)$, $A(40;0)$, $B(20;40)$, $C(0;50)$.\nTổng số tiền lãi thu được là hàm số mục tiêu bậc nhất hai ẩn: $F(x;y) = 40x + 30y$ (nghìn đồng). Tính giá trị của $F(x;y)$ tại các đỉnh của miền đa giác nghiệm: - Tại $O(0;0)$: $F(0;0) = 0$. - Tại $A(40;0)$: $F(40;0) = 40.40 + 30.0 = 1600$ (nghìn đồng). - Tại $B(20;40)$: $F(20;40) = 40.20 + 30.40 = 2000$ (nghìn đồng). - Tại $C(0;50)$: $F(0;50) = 40.0 + 30.50 = 1500$ (nghìn đồng).\nSo sánh các giá trị, ta thấy $F(x,y)$ đạt giá trị lớn nhất bằng 2000 nghìn đồng (tương ứng 2 triệu đồng) khi $x = 20$ và $y = 40$(thỏa điều kiện) Vậy phân xưởng cần sản xuất 20 sản phẩm loại I và 40 sản phẩm loại II để thu được tổng số tiền lãi lớn nhất."
 ],
 "0102-19": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Trong tam giác $ABC$, xét tổng ba góc trong tam giác ta có: $\\widehat{ABC} = 180^{\\circ} - (\\widehat{CAB} + \\widehat{ACB}) = 180^{\\circ} - (65^{\\circ} + 75^{\\circ}) = 40^{\\circ}$\nÁp dụng định lí sin trong tam giác $ABC$, ta có hệ thức: $\\frac{AB}{\\sin\\widehat{ACB}} = \\frac{AC}{\\sin\\widehat{ABC}} \\Leftrightarrow \\frac{AB}{\\sin 75^{\\circ}} = \\frac{120}{\\sin 40^{\\circ}}$\nSuy ra công thức tính khoảng cách giữa hai vị trí $A$ và $B$: $AB = \\frac{120 \\cdot \\sin 75^{\\circ}}{\\sin 40^{\\circ}}$\nLàm tròn kết quả đến hàng đơn vị theo mét: $AB \\approx 180\\text{~m}$. Vậy khoảng cách giữa hai vị trí $A$ và $B$ là khoảng 180 m."
 ],
 "0102-20": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "a) Vì điểm $M$ nằm trên cạnh $BC$ và $MB = 2MC$ nên hai vectơ $\\overrightarrow{MB}$ và $\\overrightarrow{MC}$ ngược hướng nhau. Do đó: $\\overrightarrow{MB} = - 2\\overrightarrow{MC} \\Leftrightarrow \\overrightarrow{MB} + 2\\overrightarrow{MC} = \\overset{\\rightarrow}{0}$.\nGọi toạ độ của điểm $M$ là $M(x_{M};y_{M})$. Ta có: $\\overrightarrow{MB} = (3 - x_{M}; - y_{M})$ và $\\overrightarrow{MC} = (1 - x_{M};4 - y_{M})$.\nThay vào hệ thức vectơ ta được: $(3 - x_{M}) + 2(1 - x_{M}) = 0 \\Leftrightarrow 5 - 3x_{M} = 0 \\Leftrightarrow x_{M} = \\frac{5}{3}$ $( - y_{M}) + 2(4 - y_{M}) = 0 \\Leftrightarrow 8 - 3y_{M} = 0 \\Leftrightarrow y_{M} = \\frac{8}{3}$ Vậy toạ độ điểm cần tìm là $M\\left( \\frac{5}{3};\\frac{8}{3} \\right)$.\nb) Gọi $G$ là trọng tâm của tam giác $ABC$. Toạ độ của điểm $G$ là: $x_{G} = \\frac{- 1 + 3 + 1}{3} = 1,y_{G} = \\frac{2 + 0 + 4}{3} = 2 \\Rightarrow G(1;2)$ Với mọi điểm $N$ trên mặt phẳng, theo tính chất trọng tâm ta có: $\\overrightarrow{NA} + \\overrightarrow{NB} + \\overrightarrow{NC} = 3\\overrightarrow{NG}$ Do đó: $|\\overrightarrow{NA} + \\overrightarrow{NB} + \\overrightarrow{NC}| = |3\\overrightarrow{NG}| = 3NG$. Tổng độ dài đạt giá trị nhỏ nhất khi và chỉ khi độ dài đoạn thẳng $NG$ ngắn nhất. Vì điểm $N$ thuộc trục hoành $Ox$ nên $N$ có toạ độ dạng $(x;0)$. Khoảng cách $NG = \\sqrt{\\left( x - 1)^{2} + (0 - 2 \\right)^{2}} = \\sqrt{\\left( x - 1)^{2} + 4 \\right.\\ } \\geq \\sqrt{4} = 2$. Dấu \"=\" xảy ra khi $x - 1 = 0 \\Leftrightarrow x = 1$ (khi đó $N$ là hình chiếu vuông góc của $G$ lên trục $Ox$). Vậy toạ độ điểm $N$ cần tìm là $N(1;0)$."
 ],
 "0201-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Bản đặc tả",
  "Câu cảm thán không có giá trị đúng hoặc sai."
 ],
 "0201-02": [
  2,
  "Biểu diễn tập hợp",
  "NB",
  "Bản đặc tả",
  "Liệt kê các số tự nhiên từ 0 đến 3, kể cả hai đầu."
 ],
 "0201-03": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Bản đặc tả",
  "Thay M vào x − y được −2 − 3 = −5 < 0."
 ],
 "0201-04": [
  4,
  "Nhận diện hệ",
  "NB",
  "Bản đặc tả",
  "Số hạng bình phương của x làm bất phương trình đầu không còn bậc nhất."
 ],
 "0201-05": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Hệ số của vectơ đơn vị theo trục Ox bằng 0, theo Oy bằng −2."
 ],
 "0201-06": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "Gốc tọa độ là (0;0), nên tọa độ vectơ OM trùng với tọa độ M."
 ],
 "0201-07": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Bản đặc tả",
  "Sin và cos của 45° cùng bằng $\\sqrt2/2$. Cộng lại được $\\sqrt2$."
 ],
 "0201-08": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "Chuyển vế định lí côsin được $a^2-b^2-c^2=-2bc\\cos A$. Phương án đã đổi sai dấu."
 ],
 "0201-09": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Hình thoi là hình bình hành, nên DA và CB bằng nhau cả về độ dài và hướng."
 ],
 "0201-10": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Đổi thứ tự hai số hạng cuối, ghép AB với BC được AC, ghép AC với CD được AD."
 ],
 "0201-11": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "Cộng hai hoành độ rồi chia 2, làm tương tự với tung độ, được M(2;3)."
 ],
 "0201-12": [
  11,
  "Tích vô hướng và vuông góc",
  "NB",
  "Bản đặc tả",
  "Hai cạnh kề vuông góc nên tích vô hướng bằng 0."
 ],
 "0201-13": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Doanh thu là 60x + 30y. Từ 2x + y ≤ 6 suy ra doanh thu tối đa 180, đạt tại (2;2). Khi 2x + y = 6 và x + y ≤ 4,5 thì x ≥ 1,5. Điểm (1,5;3) thỏa các ràng buộc."
 ],
 "0201-14": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Đặt A(0;0), B(140;0), D(0;50). F cách C 30 m nên F(110;50). Do đó $AF=\\sqrt{110^2+50^2}$, khoảng cách đến AB bằng 50 m."
 ],
 "0201-15": [
  14,
  "Khoảng biến thiên và phân tán",
  "TH",
  "Gợi ý",
  "Có 12 số, khoảng biến thiên là 6 − 1 = 5. Hai đội đều ghi 36 bàn nên trung bình bằng nhau. Nửa dưới gồm 1, 2, 2, 2, 2, 3 nên tứ phân vị thứ nhất bằng 2."
 ],
 "0201-16": [
  11,
  "Góc giữa hai vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Tích vô hướng là 80 − 72 = 8. Chia cho tích độ dài được $\\cos\\alpha=8/(10\\sqrt{244})$. Lấy góc và làm tròn được 87°."
 ],
 "0201-17": [
  9,
  "Trung điểm và trọng tâm",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hai vận tốc ngược hướng nên hệ số âm, trị tuyệt đối bằng 80/20 = 4."
 ],
 "0201-18": [
  2,
  "Đếm phần tử",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Gọi $A$ là tập hợp các học sinh tham gia đội bóng đá, $B$ là tập hợp các học sinh tham gia đội bóng chuyền. Theo giả thiết của bài toán, ta có $|A|=19$, $|B|=16$.\nVì mỗi học sinh của lớp 10A đều tham gia ít nhất một trong hai đội bóng đá hoặc bóng chuyền nên số học sinh tham gia ít nhất một trong hai đội là $|A∪B|=31.$\nSuy ra số học sinh tham gia đồng thời cả hai đội bóng đá và bóng chuyền là $|A∩B|=|A|+|B|-|A∪B|=19+16-31=4.$\nVậy có $4$ học sinh tham gia đồng thời cả hai đội bóng đá và bóng chuyền."
 ],
 "0201-19": [
  13,
  "Trung bình cộng",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Cộng các tần số 2 + 3 + 9 + 5 + 1 = 20 học sinh.\nTổng thời gian là 2·8,3 + 3·8,4 + 9·8,5 + 5·8,7 + 8,8 = 170,6 giây. Trung bình là 170,6/20 = 8,53 giây."
 ],
 "0201-20": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Gọi BH = x, khi đó CH = x + 118. Từ hai tam giác vuông suy ra $x\\tan60^\\circ=(x+118)\\tan30^\\circ$. Do đó 3x = x + 118, suy ra x = 59. Chiều cao $AH=59\\sqrt3$ m."
 ],
 "0301-01": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Gợi ý",
  "Hai góc bù nhau có cùng giá trị sin."
 ],
 "0301-02": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Gợi ý",
  "Đổi thứ tự và ghép AC với CB được AB, trái hướng với BA."
 ],
 "0301-03": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Gợi ý",
  "Chỉ phần tử 5 xuất hiện trong cả hai tập."
 ],
 "0301-04": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Gợi ý",
  "Tra góc đặc biệt 60°, côsin bằng 1/2."
 ],
 "0301-05": [
  9,
  "Điều kiện thẳng hàng",
  "NB",
  "Gợi ý",
  "Hoành độ B là trung bình hai hoành độ A và C. Để thẳng hàng, B phải là trung điểm AC, nên m = (2 + 8)/2 = 5."
 ],
 "0301-06": [
  6,
  "Định lí côsin",
  "TH",
  "Gợi ý",
  "Cạnh a đối diện góc A, nên trong định lí côsin phải trừ $2bc\\cos A$."
 ],
 "0301-07": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Gợi ý",
  "Thay (1;−6), vế trái bằng 1 + 12 = 13 ≥ 5."
 ],
 "0301-08": [
  12,
  "Quy tròn",
  "NB",
  "Gợi ý",
  "$\\sqrt{13}=3{,}60555\\ldots$ nên làm tròn đến phần nghìn được 3,606."
 ],
 "0301-09": [
  6,
  "Giải tam giác",
  "TH",
  "Gợi ý",
  "Tính độ dài ba cạnh đều bằng 4. Tam giác đều nên góc B bằng 60°."
 ],
 "0301-10": [
  14,
  "Phương sai và độ lệch chuẩn",
  "TH",
  "Gợi ý",
  "Trung bình là 6. Tổng các bình phương độ lệch là 16 + 4 + 0 + 4 + 16 = 40. Chia 5 được 8."
 ],
 "0301-11": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Gợi ý",
  "Hai khoảng giao nhau và phủ từ −1 tới 7, không lấy cả hai đầu."
 ],
 "0301-12": [
  13,
  "Trung bình cộng",
  "TH",
  "Gợi ý",
  "Tổng tần số bằng 20. Tổng thời gian là 198 phút, trung bình 9,9 phút."
 ],
 "0301-13": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "C(4;1), AB có tọa độ (3;1), D = A + C − B = (1;0). Tích vô hướng của AB và AD là 3·(−1) + 1·3 = 0."
 ],
 "0301-14": [
  14,
  "Khoảng biến thiên và phân tán",
  "TH",
  "Gợi ý",
  "Tổng tần số 30. Mốt 160 có tần số 8. Trung bình 4660/30 ≈ 155,33. Độ lệch chuẩn xấp xỉ 48,14792, làm tròn thành 48,15."
 ],
 "0301-15": [
  3,
  "Miền nghiệm trên mặt phẳng",
  "TH",
  "Gợi ý",
  "Đường biên qua (0;3) và (−2;0). O thỏa bất phương trình nên chọn phía chứa O. Kết hợp x ≤ 0 và y ≥ 0 được tam giác có ba đỉnh trên cùng O."
 ],
 "0301-16": [
  11,
  "Hợp lực và vận tốc",
  "VD",
  "Gợi ý",
  "Cộng hai vectơ lực, được $F=\\sqrt{150^2+190^2+2\\cdot150\\cdot190\\cos60^\\circ}\\approx295$ N."
 ],
 "0301-17": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Gợi ý",
  "Hai tia nhìn tạo góc 30° và 38° với phương ngang. Chênh lệch hình chiếu ngang bằng $200\\sin110^\\circ(\\cot30^\\circ-\\cot38^\\circ)\\approx85$ mm."
 ],
 "0301-18": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Gợi ý",
  "Ta có $B=\\left\\{x∈ℤ | -2<x≤2\\right\\}=\\left\\{-1; 0; 1; 2\\right\\}$.\n$A∩B=\\left\\{0; 1; 2\\right\\}$\n$A∪B=\\left\\{-1; 0; 1; 2; 3; 4\\right\\}$.\n$A\\setminus B=\\left\\{3; 4\\right\\}$."
 ],
 "0301-19": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Gợi ý",
  "a) Ta có $\\overrightarrow{BA}=\\left(x_{A}-x_{B}; y_{A}-y_{B}\\right)=\\left(-1-2; 3-5\\right)$.\nVậy $\\overrightarrow{BA}=\\left(-3; -2\\right)$.\nb) Gọi $I\\left(x_{I}; y_{I}\\right)$ là trung điểm của đoạn thẳng $OB$ với $O\\left(0; 0\\right)$ và $B\\left(2; 5\\right)$. Ta có $x_{I}=\\frac{0+2}{2}=1$, $y_{I}=\\frac{0+5}{2}=\\frac{5}{2}$.\nVậy tọa độ trung điểm của đoạn thẳng $OB$ là $I\\left(1; \\frac{5}{2}\\right)$."
 ],
 "0301-20": [
  6,
  "Định lí côsin",
  "TH",
  "Gợi ý",
  "Áp dụng định lí côsin trong tam giác $ABC$, ta có: $BC^{2}=AB^{2}+AC^{2}-2.AB.AC.\\cos \\widehat{BAC}$.\nThay số: $BC^{2}=6^{2}+8^{2}-2.6.8.\\cos 60^{°}$.\n$BC^{2}=36+64-96.\\frac{1}{2}=52$.\nSuy ra $BC=\\sqrt{52}=2\\sqrt{13}$ (cm)."
 ],
 "0401-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Bản đặc tả",
  "15 = 3·5. Đây là một khẳng định sai nhưng vẫn là mệnh đề vì có giá trị chân lí."
 ],
 "0401-02": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Bản đặc tả",
  "Bỏ các phần tử thuộc B khỏi A, giữ lại cả −2 và 1."
 ],
 "0401-03": [
  3,
  "Nhận diện bất phương trình",
  "NB",
  "Bản đặc tả",
  "Vế trái tuyến tính theo x, y và hai hệ số 3, −5 không đồng thời bằng 0."
 ],
 "0401-04": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Bản đặc tả",
  "Góc tù có sin dương, cos âm nên cot âm."
 ],
 "0401-05": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "Cạnh a đối diện góc A, nên trong định lí côsin phải trừ $2bc\\cos A$."
 ],
 "0401-06": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Hai cạnh đối AB và DC song song, cùng chiều và bằng nhau."
 ],
 "0401-07": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Đi từ A tới B rồi tới C tương đương đi thẳng từ A tới C."
 ],
 "0401-08": [
  9,
  "Trung điểm và trọng tâm",
  "NB",
  "Bản đặc tả",
  "I là trung điểm AB nên AI cùng hướng và dài bằng một nửa AB."
 ],
 "0401-09": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Lấy tọa độ B trừ tọa độ A, được (−1 − 2; 4 + 3) = (−3;7)."
 ],
 "0401-10": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Bản đặc tả",
  "Nhân các tọa độ tương ứng rồi cộng, được $2\\cdot3-1\\cdot4=2$."
 ],
 "0401-11": [
  13,
  "Trung bình cộng",
  "TH",
  "Bản đặc tả",
  "Tổng 8 điểm là 64 nên trung bình bằng 8."
 ],
 "0401-12": [
  13,
  "Trung vị và tứ phân vị",
  "TH",
  "Bản đặc tả",
  "Bỏ trung vị 20. Nửa dưới gồm 12, 15, 18 nên trung vị của nửa này là 15."
 ],
 "0401-13": [
  6,
  "Giải tam giác",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Định lí côsin cho a² = 49, nên a = 7. Diện tích S = 10√3, đường cao 2S/b = 5√3/2. Nửa chu vi bằng 10 nên r = S/10 = √3."
 ],
 "0401-14": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "AB và AC có tọa độ (−3;4), (8;6), tích vô hướng bằng 0. Diện tích bằng 5·10/2 = 25. Tâm ngoại tiếp là trung điểm BC (3,5;7). Hình chiếu của A lên BC là B + (C − B)/5 = (0,2;6,4)."
 ],
 "0401-15": [
  14,
  "Giá trị ngoại lệ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Giá trị lớn nhất 125000. Trung bình bằng 409050/12 = 34087,5. Trung vị bằng (20960 + 21130)/2 = 21045. Hai mức lương cao kéo trung bình lên nên trung vị đại diện tốt hơn."
 ],
 "0401-16": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Liệt kê các phần tử chung 2, 4 và 5, được 3 phần tử."
 ],
 "0401-17": [
  11,
  "Công của lực",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Công bằng $90\\cdot100\\cos60^\\circ=4500$ J."
 ],
 "0401-18": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "$A \\cap B = (1;5)$\n$A\\setminus B=\\left[-2;1\\right]$"
 ],
 "0401-19": [
  8,
  "Độ dài tổng vectơ",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "a) Ta có: $\\overrightarrow{MA}+\\overrightarrow{MC}=(\\overrightarrow{MB}+\\overrightarrow{BA})+(\\overrightarrow{MD}+\\overrightarrow{DC})$\n$=\\overrightarrow{MB}+\\overrightarrow{MD}+\\overrightarrow{DC}+\\overrightarrow{BA}=\\overrightarrow{MB}+\\overrightarrow{MD}$.\nb) Theo quy tắc hình bình hành, $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$ $⇒\\left|\\overrightarrow{AB}+\\overrightarrow{AD}\\right|=AC$.\nABCD là hình chữ nhật nên$AC=\\sqrt{AB^{2}+AD^{2}}=\\sqrt{3^{2}+4^{2}}=5$"
 ],
 "0401-20": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Ta có Gọi D(x;y) $\\overrightarrow{BA}=(-3;-4)$ và $\\overrightarrow{CD}=(x-5;y+1)$.\nDo ABCD là hình bình hành $\\overrightarrow{CD}=\\overrightarrow{BA}$ Nên $\\left\\{\\begin{gathered}x-5=-3\\\\y+1=-4\\end{gathered}\\right.⇔\\left\\{\\begin{gathered}x=2\\\\y=-5\\end{gathered}\\right.$ Vậy D(2;-5)"
 ],
 "0401-21": [
  11,
  "Công của lực",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Công sinh ra bởi lực $\\overrightarrow{F_{1}}$ là: $A_{1}=\\overrightarrow{F_{1}}⋅\\overrightarrow{AB}=60⋅50⋅\\cos 30^{°}=1500\\sqrt{3}≈2598 (J)$.\nCông sinh ra bởi lực $\\overrightarrow{F_{2}}$ là: $A_{2}=\\overrightarrow{F_{2}}⋅\\overrightarrow{AB}=80⋅50⋅\\cos 60^{°}=80⋅50⋅\\frac{1}{2}=2000 (J)$.\nLực tổng hợp tác động lên thuyền là $\\vec{F}=\\overrightarrow{F_{1}}+\\overrightarrow{F_{2}}$. Tổng công do hai người sinh ra là: $A=\\left(\\overrightarrow{F_{1}}+\\overrightarrow{F_{2}}\\right)⋅\\overrightarrow{AB}=A_{1}+A_{2}=1500\\sqrt{3}+2000≈4598 (J)$\nVì $A_{1} \\approx 2598J > A_{2} = 2000J$ nên người thứ nhất sinh công lớn hơn, lớn hơn khoảng $2598 - 2000 = 598(J)$."
 ],
 "0402-01": [
  1,
  "Mệnh đề đảo",
  "NB",
  "Đề và hướng dẫn chấm",
  "Hoán đổi giả thiết và kết luận. Mệnh đề đảo bắt đầu từ giả thiết tam giác cân."
 ],
 "0402-02": [
  1,
  "Phủ định và lượng từ",
  "TH",
  "Đề và hướng dẫn chấm",
  "Đổi mọi thành tồn tại, phủ định > bằng ≤. Chỉ cần một phản ví dụ."
 ],
 "0402-03": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Đề và hướng dẫn chấm",
  "Loại các phần tử chẵn 2 và 4 khỏi A, còn 1, 3, 5."
 ],
 "0402-04": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Đề và hướng dẫn chấm",
  "Thay (2;1) được 2 + 2·1 = 4. Dấu ≥ cho phép lấy điểm trên biên."
 ],
 "0402-05": [
  4,
  "Miền nghiệm của hệ",
  "NB",
  "Đề và hướng dẫn chấm",
  "Miền tô ở bên phải trục tung, trên đường y = 1 và phía 2x + y ≤ 5. Lấy cả ba đường biên."
 ],
 "0402-06": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Đề và hướng dẫn chấm",
  "Hai góc phụ nhau nên sin góc này bằng cos góc kia."
 ],
 "0402-07": [
  6,
  "Định lí côsin",
  "TH",
  "Đề và hướng dẫn chấm",
  "BC² = 25 + 64 − 2·5·8·cos60° = 49. Lấy căn dương được 7."
 ],
 "0402-08": [
  8,
  "Độ dài tổng vectơ",
  "NB",
  "Đề và hướng dẫn chấm",
  "Áp dụng Pythagore cho hai cạnh vuông cùng dài a."
 ],
 "0402-09": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Đề và hướng dẫn chấm",
  "Nhân từng tọa độ của vectơ a với 2 rồi trừ tọa độ tương ứng của b, được (5;2)."
 ],
 "0402-10": [
  11,
  "Tích vô hướng và vuông góc",
  "NB",
  "Đề và hướng dẫn chấm",
  "Nhân các tọa độ tương ứng rồi cộng, được $2\\cdot3-1\\cdot4=2$."
 ],
 "0402-11": [
  12,
  "Quy tròn",
  "NB",
  "Đề và hướng dẫn chấm",
  "Độ chính xác 0,016 nhỏ hơn 0,1 nên quy tròn đến hàng phần mười."
 ],
 "0402-12": [
  13,
  "Trung vị và tứ phân vị",
  "TH",
  "Đề và hướng dẫn chấm",
  "Theo định nghĩa trung vị, ít nhất nửa mẫu không nhỏ hơn 7,5 và ít nhất nửa mẫu không lớn hơn 7,5."
 ],
 "0402-13": [
  2,
  "Phép toán tập hợp",
  "VD",
  "Đề và hướng dẫn chấm",
  "Giao là (−1;3], hợp là (−∞;5]. Hiệu B bỏ A là (3;5] vì 3 thuộc A. Số khách không dùng là 50 − (32 + 25 − 12) = 5."
 ],
 "0402-14": [
  6,
  "Giải tam giác",
  "VD",
  "Đề và hướng dẫn chấm",
  "Diện tích bằng 60·100·sin120°/2 = 1500√3. Định lí côsin cho BC² = 19600 nên BC = 140. Đường cao bằng 2S/140 ≈ 37,1 m."
 ],
 "0402-15": [
  14,
  "Phương sai và độ lệch chuẩn",
  "VD",
  "Đề và hướng dẫn chấm",
  "Trung bình là 210/7 = 30, trung vị 30. Tổng bình phương độ lệch là 10 nên độ lệch chuẩn √(10/7) ≈ 1,20, nhỏ hơn 2,5."
 ],
 "0402-16": [
  4,
  "Tối ưu tuyến tính",
  "TH",
  "Đề và hướng dẫn chấm",
  "Các đỉnh (0;0), (4;0), (2;4), (0;6) lần lượt cho 0, 12, 14, 12. Lớn nhất 14."
 ],
 "0402-17": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Đề và hướng dẫn chấm",
  "Độ cao là cạnh đối, bằng 200·sin8° ≈ 27,8 m."
 ],
 "0402-18": [
  6,
  "Định lí sin",
  "NB",
  "Đề và hướng dẫn chấm",
  "$\\widehat{A} = 45^{\\circ}$. Theo định lí sin: $\\frac{AC}{\\sin B} = \\frac{BC}{\\sin A}$\n$\\Rightarrow AC = \\frac{12\\sin 60^{\\circ}}{\\sin 45^{\\circ}} = 6\\sqrt{6}$."
 ],
 "0402-19": [
  9,
  "Trung điểm và trọng tâm",
  "TH",
  "Đề và hướng dẫn chấm",
  "$\\overrightarrow{MA} = \\overrightarrow{MG} + \\overrightarrow{GA}$, $\\overrightarrow{MB} = \\overrightarrow{MG} + \\overrightarrow{GB}$, $\\overrightarrow{MC} = \\overrightarrow{MG} + \\overrightarrow{GC}$.\nCộng vế: $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG} + \\left( \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} \\right)$.\nVì $G$ là trọng tâm nên $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{0}$. Suy ra điều phải chứng minh."
 ],
 "0402-20": [
  9,
  "Điều kiện thẳng hàng",
  "VD",
  "Đề và hướng dẫn chấm",
  "a) $\\overrightarrow{MN} = \\overrightarrow{AN} - \\overrightarrow{AM} = \\frac{2}{3}\\overrightarrow{AC} - \\frac{1}{2}\\overrightarrow{AB}$.\n$\\overrightarrow{AP} = \\overrightarrow{AB} + 2\\overrightarrow{BC} = 2\\overrightarrow{AC} - \\overrightarrow{AB} \\Rightarrow \\overrightarrow{MP} = \\overrightarrow{AP} - \\overrightarrow{AM} = 2\\overrightarrow{AC} - \\frac{3}{2}\\overrightarrow{AB}$.\nb) Ta có $\\overrightarrow{MP} = 3\\left( \\frac{2}{3}\\overrightarrow{AC} - \\frac{1}{2}\\overrightarrow{AB} \\right) = 3\\overrightarrow{MN}$.\nHai vectơ $\\overrightarrow{MP}$, $\\overrightarrow{MN}$ cùng phương và có chung điểm $M$ nên $M$, $N$, $P$ thẳng hàng."
 ],
 "0501-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Bản đặc tả",
  "15 = 3·5. Đây là một khẳng định sai nhưng vẫn là mệnh đề vì có giá trị chân lí."
 ],
 "0501-02": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Bản đặc tả",
  "Lấy phần chung từ 0 tới 3, cả hai đầu mút đều thỏa."
 ],
 "0501-03": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Bản đặc tả",
  "Giữ các phần tử của X không thuộc Y, được 1, 3, 5."
 ],
 "0501-04": [
  3,
  "Nhận diện bất phương trình",
  "NB",
  "Bản đặc tả",
  "Cả hai ẩn đều bậc nhất và không có tích xy."
 ],
 "0501-05": [
  4,
  "Nghiệm của hệ",
  "NB",
  "Bản đặc tả",
  "Thay (2;1) được 5 > 3 và 1 ≤ 1."
 ],
 "0501-06": [
  12,
  "Độ chính xác",
  "NB",
  "Bản đặc tả",
  "Lấy giá trị 120 trừ và cộng sai số 0,5."
 ],
 "0501-07": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Bản đặc tả",
  "Hai góc bù nhau có cùng giá trị sin."
 ],
 "0501-08": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "Cạnh a đối diện góc A, nên trong định lí côsin phải trừ $2bc\\cos A$."
 ],
 "0501-09": [
  6,
  "Định lí sin",
  "NB",
  "Bản đặc tả",
  "Định lí sin cho tỉ số giữa cạnh và sin góc đối diện bằng đường kính ngoại tiếp."
 ],
 "0501-10": [
  6,
  "Diện tích tam giác",
  "TH",
  "Bản đặc tả",
  "Nhân hai cạnh với sin góc xen giữa rồi chia 2, được $12\\sqrt3$."
 ],
 "0501-11": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Hai cạnh đối AB và DC song song, cùng chiều và bằng nhau."
 ],
 "0501-12": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Đi từ A tới B rồi tới C tương đương đi thẳng từ A tới C."
 ],
 "0501-13": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "A gồm các số từ −2 đến dưới 4, có 6 số nguyên. Khi m = 1, hợp là [−2;5). Để A nằm trong B chỉ cần m ≤ −2, bao gồm cả trường hợp bằng."
 ],
 "0501-14": [
  13,
  "Trung vị và tứ phân vị",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Tổng 72 chia 9 bằng 8. Giá trị 8 xuất hiện 3 lần. Nửa dưới gồm 6,7,7,8 nên Q₁ = 7. Khoảng biến thiên 10 − 6 = 4."
 ],
 "0501-15": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "AB có tọa độ (2;−4), độ dài √20. AC có tọa độ (4;2). Tích vô hướng bằng 0 nên tam giác vuông tại A."
 ],
 "0501-16": [
  2,
  "Đếm phần tử",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Có 25 + 20 − 12 = 33 học sinh thích ít nhất một môn. Số em không thích môn nào là 45 − 33 = 12."
 ],
 "0501-17": [
  11,
  "Hợp lực và vận tốc",
  "VD",
  "Gợi ý",
  "Hai vận tốc vuông góc. Theo Pythagore, vận tốc thực là $\\sqrt{700^2+100^2}\\approx707$ km/h."
 ],
 "0501-18": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Gợi ý",
  "Ta có: $A=\\left[-3;2\\right]$ và $B=\\left(0;+∞\\right)$. • $A∩B=(0;2]$.\n• $A∪B=[-3;+∞)$.\n• $A\\setminus B=\\left[-3;0\\right]$.\n• $C_{ℝ}B=ℝ\\setminus B=(-∞;0]$."
 ],
 "0501-19": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Gọi $x,y$ ($x,y∈ℕ$) lần lượt là số chiếc bình gốm và số chiếc đĩa trang trí xưởng sản xuất trong một ngày. Tổng lợi nhuận thu được (đơn vị: nghìn đồng) là: $F\\left(x;y\\right)=80x+50y$. Theo đề bài, ta có hệ bất phương trình ràng buộc: $\\left\\{\\begin{gathered}2x+y≤40\\\\3x+2y≤70\\\\x≥0\\\\y≥0\\end{gathered}\\right.$\nBiểu diễn miền nghiệm của hệ bất phương trình trên mặt phẳng tọa độ $Oxy$: Miền nghiệm là miền tứ giác $OABC$ (kể cả biên) với các đỉnh: $O\\left(0;0\\right)$, $A\\left(0;35\\right)$, $B\\left(10;20\\right)$, $C\\left(20;0\\right)$.\nTính giá trị của biểu thức $F\\left(x;y\\right)=80x+50y$ tại các đỉnh của tứ giác: • Tại $O\\left(0;0\\right)$: $F\\left(0;0\\right)=0$. • Tại $A\\left(0;35\\right)$: $F\\left(0;35\\right)=80⋅0+50⋅35=1750$. • Tại $B\\left(10;20\\right)$: $F\\left(10;20\\right)=80⋅10+50⋅20=1800$. • Tại $C\\left(20;0\\right)$: $F\\left(20;0\\right)=80⋅20+50⋅0=1600$.\nSo sánh các giá trị trên, $F\\left(x;y\\right)$ đạt giá trị lớn nhất bằng $1800$ (nghìn đồng) tại $x=10,y=20$. Vậy mỗi ngày xưởng nên sản xuất $10$ chiếc bình gốm và $20$ chiếc đĩa trang trí để thu được tổng lợi nhuận cao nhất."
 ],
 "0501-20": [
  9,
  "Trung điểm và trọng tâm",
  "VD",
  "Gợi ý",
  "a) Vì $M$ là trung điểm của $BC$ nên $\\overrightarrow{AM}=\\frac{1}{2}\\left(\\overrightarrow{AB}+\\overrightarrow{AC}\\right)$. Vì $G$ là trọng tâm tam giác $ABC$ nên $\\overrightarrow{AG}=\\frac{2}{3}\\overrightarrow{AM}=\\frac{1}{3}\\overrightarrow{AB}+\\frac{1}{3}\\overrightarrow{AC}$.\nVì $N$ thuộc cạnh $AC$ sao cho $AN=2NC$ nên $\\overrightarrow{AN}=\\frac{2}{3}\\overrightarrow{AC}=0⋅\\overrightarrow{AB}+\\frac{2}{3}\\overrightarrow{AC}$.\nb) Theo quy tắc hiệu hai vectơ, ta có: $\\overrightarrow{BN}=\\overrightarrow{AN}-\\overrightarrow{AB}$.\nThay $\\overrightarrow{AN}=\\frac{2}{3}\\overrightarrow{AC}$ vào hệ thức trên, ta được: $\\overrightarrow{BN}=\\frac{2}{3}\\overrightarrow{AC}-\\overrightarrow{AB}=-\\overrightarrow{AB}+\\frac{2}{3}\\overrightarrow{AC}$."
 ],
 "0601-01": [
  2,
  "Biểu diễn tập hợp",
  "NB",
  "Bản đặc tả",
  "Phân tích thành (2x − 1)(x − 1) = 0, suy ra x = 1/2 hoặc 1."
 ],
 "0601-02": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Bản đặc tả",
  "Chỉ các số lớn hơn 2 và nhỏ hơn 3 thuộc cả hai tập."
 ],
 "0601-03": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Chữ số hàng phần nghìn là 5 nên tăng chữ số hàng phần trăm lên 4."
 ],
 "0601-04": [
  12,
  "Độ chính xác",
  "NB",
  "Bản đặc tả",
  "Chiều cao thật nằm từ 34 − 0,2 đến 34 + 0,2 mét."
 ],
 "0601-05": [
  8,
  "Độ dài tổng vectơ",
  "TH",
  "Bản đặc tả",
  "Theo hình bình hành tổng là vectơ AC, có độ dài √(9 + 16) = 5."
 ],
 "0601-06": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "MN là đường trung bình, cùng hướng và bằng nửa BC, cũng chính là BP."
 ],
 "0601-07": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Bản đặc tả",
  "Tích vô hướng bằng 5·8·cos60° = 20."
 ],
 "0601-08": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Bản đặc tả",
  "Câu hỏi không có giá trị đúng hoặc sai."
 ],
 "0601-09": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Bản đặc tả",
  "Thay N vào vế trái được 2 + 6 = 8 ≥ 7."
 ],
 "0601-10": [
  9,
  "Trung điểm và trọng tâm",
  "TH",
  "Bản đặc tả",
  "AM và MB cùng hướng, độ dài AM gấp đôi MB nên hệ số phải là +2."
 ],
 "0601-11": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Cộng riêng các hoành độ và tung độ, được (3;8)."
 ],
 "0601-12": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "Cạnh c đối diện góc C nên dùng định lí côsin với hai cạnh a, b."
 ],
 "0601-13": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hệ tuyến tính. Điểm (2;−3) vi phạm y ≥ 0. Các đỉnh (−1;0), (1;0), (0;1) cho F lần lượt −5, 5, 6. Nhỏ nhất tại (−1;0)."
 ],
 "0601-14": [
  11,
  "Tích vô hướng và vuông góc",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "AB và DC cùng hướng. Ghép AB với BC được AC. Hiệu AB trừ AC là CB có độ dài 2. Tích AB với AC bằng AB² = 4."
 ],
 "0601-15": [
  5,
  "Biến đổi lượng giác",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Góc nhọn có cos bằng 1/2 là 60°. Do đó sin bằng √3/2, cot dương, tổng bình phương bằng 1. Thay vào biểu thức rồi khai triển bình phương."
 ],
 "0601-16": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Áp dụng định lí sin cho IKA và IKB. Lấy hiệu hai khoảng cách từ I, được $380(\\sin65^\\circ/\\sin55^\\circ-\\sin50^\\circ/\\sin70^\\circ)\\approx111$ m."
 ],
 "0601-17": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Viết đẳng thức vectơ theo tọa độ được M = B + C − A = (8;0), nên a + b = 8."
 ],
 "0601-18": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "$A∩B=\\left\\{2 ; 7 ; d\\right\\}$\n$A∪B=\\left\\{1 ; 2 ; 3 ; 4 ; 6 ; 7 ; 8 ; a ; b ; c ; d ; e\\right\\}$"
 ],
 "0601-19": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Gọi x là số nồi sâm cần nấu Gọi y là số nồi sữa bắp cần nấu Theo bài ra ta có hệ $\\left\\{\\begin{gathered}200x+400y≥2000\\\\0≤x≤8\\\\0≤y≤4\\end{gathered}\\right.⇔\\left\\{\\begin{gathered}x+2y≥10\\\\0≤x≤8\\\\0≤y≤4\\end{gathered}\\right.$\nHàm mục tiêu $F(x;y)=4x+6y$ Xác định các toạ độ giao điểm $M(2;4)⇒F(2;4)=4.2+6.4=32$ $N(8;4)⇒F(8;4)=4.8+6.4=56$ $P(8;1)⇒F(8;1)=4.8+6.1=38$\nVậy tổng số giờ tối thiểu cần dùng là 32 giờ khi nấu 2 nồi sâm và 4 nồi sữa bắp."
 ],
 "0601-20": [
  14,
  "Phương sai và độ lệch chuẩn",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Ta sắp xếp mẫu số liệu theo chiều không giảm 154; 155; 155; 160; 160; 162; 162; 162; 165; 165; 170; 180 Ta có: $\\overline{x}=\\frac{154+155.2+160.2+162.3+165.2+170+180}{12}$ $=162,5$\nTa có: $Q_{2}=\\frac{162+162}{2}=162$ Ta tìm $Q_{1}$ là trung vị của nửa số liệu bên trái $Q_{2}$ 154; 155; 155; 160; 160; 162 Khi đó $Q_{1}=\\frac{155+160}{2}=157,5$ Ta tìm $Q_{3}$ là trung vị của nửa số liệu bên phải $Q_{2}$ 162; 162; 165; 165; 170; 180 Khi đó: $Q_{3}=\\frac{165+165}{2}=165$\nPhương sai: $s^{2}=\\frac{1}{12}[\\left(154-162,5\\right)^{2}+\\left(155-162,5\\right)^{2}.2+\\left(160-162,5\\right)^{2}.2$ $+\\left(162-162,5\\right)^{2}.3+\\left(165-162,5\\right)^{2}.2+\\left(170-162,5\\right)^{2}+\\left(180-162,5\\right)^{2}]$ $=47,75$\nĐộ lệch chuẩn:$s≈\\sqrt{47,75}≈6,9$"
 ],
 "0602-01": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Bản đặc tả",
  "Đổi mọi thành tồn tại, phủ định > bằng ≤. Chỉ cần một phản ví dụ."
 ],
 "0602-02": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Hai cạnh đối AB và DC song song, cùng chiều và bằng nhau."
 ],
 "0602-03": [
  2,
  "Đếm phần tử",
  "NB",
  "Bản đặc tả",
  "Mỗi phần tử có hai lựa chọn, lấy hoặc không lấy. Ba phần tử cho 2³ = 8 tập con."
 ],
 "0602-04": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Bản đặc tả",
  "Phần chung gồm các số lớn hơn 1 và không vượt quá 3."
 ],
 "0602-05": [
  3,
  "Nhận diện bất phương trình",
  "NB",
  "Bản đặc tả",
  "Hai hệ số 2 và −3 không cùng bằng 0, cả hai ẩn đều bậc nhất."
 ],
 "0602-06": [
  4,
  "Nghiệm của hệ",
  "NB",
  "Bản đặc tả",
  "Thay (1;2) được 3 > 1 và 0 ≤ 4."
 ],
 "0602-07": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Bản đặc tả",
  "Hai góc bù nhau có cùng giá trị sin."
 ],
 "0602-08": [
  6,
  "Định lí sin",
  "NB",
  "Bản đặc tả",
  "Định lí sin cho R = 6/(2sin30°) = 6."
 ],
 "0602-09": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Nhân cả hai tọa độ (2;−3) với −2."
 ],
 "0602-10": [
  9,
  "Trung điểm và trọng tâm",
  "TH",
  "Bản đặc tả",
  "M là trung điểm BC nên tổng hai vectơ xuất phát từ A bằng hai lần vectơ AM."
 ],
 "0602-11": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Quy tròn đến hàng nghìn theo độ chính xác 100, được 23 749 000."
 ],
 "0602-12": [
  13,
  "Trung bình cộng",
  "NB",
  "Bản đặc tả",
  "Tổng giá 8 túi là 3120 nghìn đồng, chia 8 được 390 nghìn đồng."
 ],
 "0602-13": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Gợi ý",
  "Cần 2x + y ≤ 80 và x + 2y ≤ 100. Phương án (25;35) cần 85 giờ tạo hình. Lợi nhuận 150x + 200y tại các đỉnh (0;0), (40;0), (20;40), (0;50) là 0, 6000, 11000, 10000 nghìn đồng."
 ],
 "0602-14": [
  6,
  "Giải tam giác",
  "TH",
  "Gợi ý",
  "A = 180° − 105° − 30° = 45°. Định lí sin cho AB = 3√2 và AC = 3(1 + √3). Do đó CK = 2(1 + √3). Trong tam giác CKM, áp dụng côsin với CM = 3 được KM² = 7 + 2√3."
 ],
 "0602-15": [
  14,
  "Phương sai và độ lệch chuẩn",
  "TH",
  "Gợi ý",
  "Khoảng biến thiên 6,5 − 3,4 = 3,1. Trung bình 28,2/6 = 4,7. Tổng bình phương độ lệch chia 6 bằng 1,3467 (xấp xỉ). Cộng hằng số không làm đổi các độ lệch."
 ],
 "0602-16": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "M(x;0) cho vectơ (20 − 5x;−5). Bình phương độ dài nhỏ nhất khi 20 − 5x = 0, tức x = 4. S = 8."
 ],
 "0602-17": [
  14,
  "Khoảng tứ phân vị",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Sắp tăng dần rồi lấy số thứ 3 và thứ 8, được 6,2 và 7,8. Hiệu bằng 1,6 giờ."
 ],
 "0602-18": [
  11,
  "Hợp lực và vận tốc",
  "VD",
  "Gợi ý",
  "Áp dụng công thức định nghĩa tích vô hướng của hai vectơ $\\vec{a}$ và $\\vec{b}$: $\\vec{a}⋅\\vec{b}=|\\vec{a}|.|\\vec{b}|.\\cos (\\vec{a},\\vec{b})=3.4.\\cos 120°$\nTính được giá trị tích vô hướng: $\\vec{a}⋅\\vec{b}=12⋅\\left(-\\frac{1}{2}\\right)=-6$.\nXét bình phương vô hướng của vectơ tổng $\\vec{a}+\\vec{b}$: $|\\vec{a}+\\vec{b}|^{2}=(\\vec{a}+\\vec{b})^{2}=\\vec{a}^{2}+2\\vec{a}⋅\\vec{b}+\\vec{b}^{2}=|\\vec{a}|^{2}+2\\vec{a}⋅\\vec{b}+|\\vec{b}|^{2}$ Thay số ta được: $|\\vec{a}+\\vec{b}|^{2}=3^{2}+2(-6)+4^{2}=9-12+16=13$.\nSuy ra độ dài của vectơ tổng cần tìm là: $|\\vec{a}+\\vec{b}|=\\sqrt{13}$."
 ],
 "0602-19": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Gọi $B(x_{B};y_{B})$ là tọa độ vị trí tàu thủy sau 1,5 giờ. Quãng đường tàu thủy di chuyển được sau 1,5 giờ là$s=v.t=30.1,5=45$km suy ra $AB=45$.\nĐộ dài vectơ $\\vec{u}$ là $\\left|\\vec{u}\\right|=\\sqrt{3^{2}+4^{2}}=5$\nDo $\\overrightarrow{AB}$ cùng hướng với $\\vec{u}$ nên $\\overrightarrow{AB}=\\frac{AB}{\\left|\\vec{u}\\right|}.\\vec{u}=\\frac{45}{5}.\\vec{u}=9\\vec{u}$ Theo quy tắc ba điểm: $\\overrightarrow{OB}=\\overrightarrow{OA}+\\overrightarrow{AB}=\\overrightarrow{OA}+9\\vec{u}$\nSuy ra $\\left\\{\\begin{gathered}x_{B}=1+9.3\\\\y_{B}=2+9.4\\end{gathered}\\right.$ hay $\\left\\{\\begin{gathered}x_{B}=28\\\\y_{B}=38\\end{gathered}\\right.$. Vậy $B\\left(28;38\\right)$."
 ],
 "0602-20": [
  6,
  "Diện tích tam giác",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Đường chéo $BD$ chia mảnh đất tứ giác $ABCD$ thành hai tam giác $ΔBCD$ và $ΔABD$. Trong tam giác $BCD$ có $BC=CD=4 m,\\widehat{BCD}=120°$. Diện tích tam giác $BCD$ là: $S_{1}=S_{ΔBCD}=\\frac{1}{2}BC.CD.\\sin 120°=\\frac{1}{2}⋅4⋅4⋅\\frac{\\sqrt{3}}{2}=4\\sqrt{3} (m^{2})$\nÁp dụng định lí côsin trong tam giác $BCD$: $BD^{2}=BC^{2}+CD^{2}-2BC.CD.\\cos 120°=48$ $⇒BD=\\sqrt{48}=4\\sqrt{3} (m)$. Vì tam giác $BCD$ cân tại $C$ nên $\\widehat{CBD}=\\frac{180°-120°}{2}=30°$.\nTrong tam giác $ABD$, do đường chéo $BD$ nằm bên trong tứ giác nên: $\\widehat{ABD}=\\widehat{ABC}-\\widehat{CBD}=100°-30°=70°$. Diện tích tam giác $ABD$ là: $S_{2}=S_{ΔABD}=\\frac{1}{2}AB.BD.\\sin 70°=\\frac{1}{2}.6.4\\sqrt{3}.\\sin 70°=12\\sqrt{3}.\\sin 70°(m^{2})$ Diện tích cả mảnh đất tứ giác $ABCD$ là: $S=S_{1}+S_{2}=4\\sqrt{3}+12\\sqrt{3}\\sin 70°(m^{2})$.\nĐơn giá lát gạch là $250 nghìn$ đồng $/m^{2}$ $=250 000$ đồng $/m^{2}$. Tổng số tiền cần trả để lát gạch toàn bộ mảnh đất là: $T=S×250 000=\\left(4\\sqrt{3}+12\\sqrt{3}\\sin 70°\\right)×250 000≈6 614 837$ đồng. Làm tròn kết quả đến hàng nghìn: $6 615 000$ đồng."
 ],
 "0701-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Bản đặc tả",
  "Câu hỏi không có giá trị đúng hoặc sai."
 ],
 "0701-02": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Bản đặc tả",
  "Thay (−1;2) được −1 + 4 = 3 > 0."
 ],
 "0701-03": [
  9,
  "Trung điểm và trọng tâm",
  "NB",
  "Bản đặc tả",
  "G chia trung tuyến AM theo tỉ số 2:1 kể từ A. Đảo hướng AG thành GA phải đổi dấu."
 ],
 "0701-04": [
  4,
  "Nhận diện hệ",
  "NB",
  "Bản đặc tả",
  "Hệ đã chọn chứa dấu bằng, là hệ phương trình."
 ],
 "0701-05": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Bản đặc tả",
  "Phần bù gồm các số không vượt quá 2, kể cả 2."
 ],
 "0701-06": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Giữ ba chữ số sau dấu phẩy, chữ số kế tiếp làm tăng hàng phần nghìn."
 ],
 "0701-07": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Bản đặc tả",
  "Góc tù có sin dương, cos âm nên cot âm."
 ],
 "0701-08": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "Thay cos120° = −1/2 vào định lí côsin. Số hạng cuối trở thành +bc."
 ],
 "0701-09": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Đổi thứ tự và ghép AC với CB được AB, trái hướng với BA."
 ],
 "0701-10": [
  11,
  "Góc giữa hai vectơ",
  "NB",
  "Bản đặc tả",
  "Chia tích vô hướng cho tích hai độ dài, được cos góc bằng −1 nên góc là 180°."
 ],
 "0701-11": [
  13,
  "Trung bình cộng",
  "NB",
  "Bản đặc tả",
  "Tổng tần số là 49. Tổng thời gian 459,6 giây, chia 49 rồi làm tròn được 9,4 giây."
 ],
 "0701-12": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "AB và CD là hai cạnh đối song song, nên hai vectơ cùng phương dù ngược hướng."
 ],
 "0701-13": [
  14,
  "Khoảng biến thiên và phân tán",
  "NB",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Dãy tăng là 149, 152, 154, 157, 160, 165, 166, 169, 177. Khoảng biến thiên 28, trung vị 160, hai tứ phân vị ngoài 153 và 167,5. Trung bình 161."
 ],
 "0701-14": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "AB và AC có tọa độ (−2;−1), (−5;1), không cùng phương. Trung điểm AB là (3;1,5). D = A + C − B = (1;4). Đoạn AC cắt Oy tại (0;2,8), cho tổng khoảng cách nhỏ nhất."
 ],
 "0701-15": [
  6,
  "Giải tam giác",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "A = 40°. Định lí sin cho tỉ số chung 2R = 137,5/sin40°. Suy ra R ≈ 106,96 cm và b = 2Rsin83° ≈ 212,3 cm."
 ],
 "0701-16": [
  2,
  "Đếm phần tử",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Có 45 − 4 = 41 bạn tham gia. Tổng hai nhóm đếm trùng 35 + 16 − 41 = 10 bạn."
 ],
 "0701-17": [
  13,
  "Trung vị và tứ phân vị",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hai giá trị giữa cho x + x² + 1 = 21. Giải (x − 4)(x + 5) = 0, chọn x = 4 và kiểm tra thứ tự."
 ],
 "0701-18": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Các phần tử chung phải lớn hơn 2 và không lớn hơn 4. Vậy $A\\cap B=(2;4]$."
 ],
 "0701-19": [
  6,
  "Giải tam giác",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Áp dụng định lí côsin, $\\cos A=(4^2+9^2-7^2)/(2\\cdot4\\cdot9)=2/3$. Suy ra $A\\approx48^\\circ$."
 ],
 "0701-20": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Gọi x, y lần lượt là số tạ bánh chưng và bánh tét. Ta có x, y không âm, x + y ≤ 8 và 2x + 3y ≤ 18. Lợi nhuận F = 2x + 2,5y tại (0;0), (8;0), (6;2), (0;6) là 0, 16, 17, 15 triệu đồng. Chọn 6 tạ bánh chưng và 2 tạ bánh tét để thu 17 triệu đồng."
 ],
 "0701-21": [
  11,
  "Hợp lực và vận tốc",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hai vectơ vận tốc tạo góc 45°. Cộng vận tốc theo quy tắc hình bình hành. Bình phương tốc độ là $650^2+35^2+2\\cdot650\\cdot35\\cos45^\\circ$. Lấy căn rồi làm tròn đến phần trăm, được 675,20 km/h."
 ],
 "0702-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Bản đặc tả",
  "3 là một khẳng định cụ thể về số nguyên tố lẻ nhỏ nhất, có thể xác định đúng sai."
 ],
 "0702-02": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Bản đặc tả",
  "Gom phần tử của hai tập, mỗi phần tử ghi một lần."
 ],
 "0702-03": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Bản đặc tả",
  "Đổi mọi thành tồn tại, dấu bằng thành khác."
 ],
 "0702-04": [
  4,
  "Nghiệm của hệ",
  "TH",
  "Bản đặc tả",
  "Thay (1;−2) được 7 > 5 và 0 < 3."
 ],
 "0702-05": [
  4,
  "Nhận diện hệ",
  "NB",
  "Bản đặc tả",
  "Cả hai bất phương trình đều tuyến tính theo x và y."
 ],
 "0702-06": [
  6,
  "Diện tích tam giác",
  "NB",
  "Bản đặc tả",
  "Diện tích bằng nửa tích hai cạnh 5, 7 và sin góc xen giữa."
 ],
 "0702-07": [
  5,
  "Góc đặc biệt và góc bù",
  "TH",
  "Bản đặc tả",
  "Sin150° bằng sin30° vì hai góc bù nhau."
 ],
 "0702-08": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "O là trung điểm EB, nên EO và OB cùng hướng và cùng độ dài."
 ],
 "0702-09": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Thay vectơ đối của AC bằng CA rồi ghép CA với AB được CB."
 ],
 "0702-10": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Đọc hệ số theo thứ tự hai vectơ đơn vị, được (5;3)."
 ],
 "0702-11": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Hàng phần trăm là 4 nên khi làm tròn đến phần mười giữ nguyên chữ số 3."
 ],
 "0702-12": [
  13,
  "Mốt",
  "NB",
  "Bản đặc tả",
  "Giá trị 300 xuất hiện nhiều nhất nên là mốt."
 ],
 "0702-13": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Gợi ý",
  "AB có tọa độ (5;−4), BC là (−4;5). Cả hai có bình phương độ dài 41. Tích vô hướng −40 khác 0 nên không vuông tại B."
 ],
 "0702-14": [
  6,
  "Giải tam giác",
  "TH",
  "Gợi ý",
  "BC² = 2500 + 6400 − 2·50·80·cos60° = 4900. Diện tích 1000√3. Bán kính ngoại tiếp R = 70/(2sin60°) = 70√3/3."
 ],
 "0702-15": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Gợi ý",
  "(0;1) thỏa hệ, (4;1) vi phạm 2x + y ≤ 4. Các đỉnh là (0;0), (2;0), (4/3;4/3), (0;2). F lớn nhất bằng 49/3 tại (4/3;4/3)."
 ],
 "0702-16": [
  2,
  "Đếm phần tử",
  "VD",
  "Gợi ý",
  "Số bạn bị đếm hai lần bằng 25 + 20 − 40 = 5 nếu 40 bạn thuộc hợp của hai câu lạc bộ."
 ],
 "0702-17": [
  3,
  "Thử cặp nghiệm",
  "VD",
  "Gợi ý",
  "Còn 600 − 30·8 = 360 nghìn đồng. Chia cho 12 được tối đa 30 quyển."
 ],
 "0702-18": [
  11,
  "Góc giữa hai vectơ",
  "VD",
  "Gợi ý",
  "$\\cos \\left(\\overrightarrow{u},\\overrightarrow{v}\\right)=\\frac{\\overrightarrow{u}.\\overrightarrow{v}}{\\left|\\overrightarrow{u}\\right|.\\left|\\overrightarrow{v}\\right|}$\n$\\cos \\left(\\overrightarrow{u},\\overrightarrow{v}\\right)=\\frac{6}{3.4}=\\frac{1}{2}$"
 ],
 "0702-19": [
  14,
  "Khoảng biến thiên và phân tán",
  "VD",
  "Gợi ý",
  "a) Giá trị có tần số lớn nhất là 8 (tần số bằng 8) nên mốt của mẫu số liệu là $M_{o}=8$\nKhoảng biến thiên của mẫu số liệu là: R = 10 - 6 = 4.\nb) Số điểm trung bình của 20 học sinh trên là: $\\overline{x}=\\frac{6.2+7.5+8.8+9.3+10.2}{20}$\n$\\overline{x}=\\frac{158}{20}=7,9$"
 ],
 "0702-20": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Gợi ý",
  "a) Ta có: $\\overrightarrow{AB}=\\left(3;2\\right),\\overrightarrow{AC}=\\left(6;-1\\right)⇒2\\overrightarrow{AB}=\\left(6;4\\right)$\nSuy ra $\\overrightarrow{u}=2\\overrightarrow{AB}-\\overrightarrow{AC}=\\left(6-6;4-(-1)\\right)=\\left(0;5\\right)$\nb) Gọi D(x; y). Ta có$\\overrightarrow{DC}=\\left(5-x;-y\\right)$. Tứ giác ABCD là hình bình hành ⇔$\\overrightarrow{AB}=\\overrightarrow{DC}$\n⇔$\\left\\{\\begin{gathered}5-x=3\\\\-y=2\\end{gathered}\\right.⇔\\left\\{\\begin{gathered}x=2\\\\y=-2\\end{gathered}\\right.$ Vậy D(2; -2)."
 ],
 "0702-21": [
  11,
  "Hợp lực và vận tốc",
  "VD",
  "Gợi ý",
  "Trọng lượng của vật: $P=m.g=40\\sqrt{3}.10=400\\sqrt{3}$(N) Vật ở trạng thái cân bằng nên $\\overrightarrow{T_{1}}+\\overrightarrow{T_{2}}+\\overrightarrow{P}=\\overrightarrow{0}⇔\\overrightarrow{T_{1}}+\\overrightarrow{T}_{2}=-\\overrightarrow{P}$ Độ lớn của lực $\\left|\\overrightarrow{T}_{1}+\\overrightarrow{T_{2}}\\right|=\\left|\\overrightarrow{P}\\right|=P=400\\sqrt{3}$(N)\nVì $\\left|\\overrightarrow{T_{1}}\\right|=\\overrightarrow{\\left|T_{2}\\right|}=\\overrightarrow{\\left|T\\right|}=T$ và $\\left(\\overrightarrow{T}_{1},\\overrightarrow{T_{2}}\\right)=60^{\\circ}$ nên $\\left|\\overrightarrow{T_{1}}+\\overrightarrow{T_{2}}\\right|=\\sqrt{T^{2}+T^{2}+2.T.T.\\cos 60^{\\circ}}=T\\sqrt{3}$ Suy ra $T\\sqrt{3}=400\\sqrt{3}⇔T=400$(N)."
 ],
 "0703-01": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Gợi ý",
  "Phủ định mệnh đề với mọi bằng tồn tại, phủ định ≥ 0 là < 0."
 ],
 "0703-02": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Gợi ý",
  "Các phần tử chung chạy từ 3 đến 7, lấy cả hai đầu."
 ],
 "0703-03": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Gợi ý",
  "Vế trái tại (0;2) bằng 0 − 4 + 5 = 1 > 0."
 ],
 "0703-04": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Gợi ý",
  "Hai góc 120° và 60° bù nhau, nên cos120° = −cos60° = −1/2."
 ],
 "0703-05": [
  6,
  "Định lí côsin",
  "TH",
  "Gợi ý",
  "BC² = 25 + 64 − 2·5·8·cos60° = 49. Lấy căn dương được 7."
 ],
 "0703-06": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Gợi ý",
  "Viết điểm đầu M trước, điểm cuối N sau, đặt mũi tên trên MN."
 ],
 "0703-07": [
  9,
  "Trung điểm và trọng tâm",
  "NB",
  "Gợi ý",
  "Hai vectơ từ trung điểm tới hai đầu mút đối nhau nên có tổng bằng vectơ không. Chiều ngược lại cũng đúng."
 ],
 "0703-08": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "Trừ tọa độ điểm đầu khỏi điểm cuối, được (5 − 2;−1 + 3) = (3;2)."
 ],
 "0703-09": [
  11,
  "Hợp lực và vận tốc",
  "VD",
  "Gợi ý",
  "Hai lực vuông góc. Theo Pythagore, $F=\\sqrt{60^2+80^2}=100$ N. Tổng 140 N chỉ đúng khi hai lực cùng hướng."
 ],
 "0703-10": [
  12,
  "Quy tròn",
  "NB",
  "Gợi ý",
  "Quy tròn đến hàng nghìn. Ba chữ số cuối là 275 nên làm tròn xuống."
 ],
 "0703-11": [
  13,
  "Mốt",
  "NB",
  "Gợi ý",
  "Tần số lớn nhất 126 ứng với cỡ áo 38. Mốt là cỡ áo, không phải tần số."
 ],
 "0703-12": [
  13,
  "Trung bình cộng",
  "TH",
  "Gợi ý",
  "Tổng 53 chia cho 9 bằng 5,888… nên chọn 5,9."
 ],
 "0703-13": [
  6,
  "Giải tam giác",
  "TH",
  "Gợi ý",
  "AC² = 64 + 25 − 40 = 49. Vì 8² < 7² + 5² nên A nhọn. R = 7/(2sin60°) = 7√3/3. Theo định lí sin, T = (8 − 14 + 5)/(2R) khác 0."
 ],
 "0703-14": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "AB có tọa độ (2;3), trung điểm là (3;−0,5), trọng tâm là (2;−2/3). Lấy AB − 2AC được (6;1), cộng với tọa độ A được M(8;−1)."
 ],
 "0703-15": [
  14,
  "Phương sai và độ lệch chuẩn",
  "TH",
  "Gợi ý",
  "Có 10 số, tổng 396 nên trung bình 39,6. Nửa trên gồm 43, 55, 59, 72, 74 nên Q₃ = 59. Phương sai bằng 549,64."
 ],
 "0703-16": [
  11,
  "Tích vô hướng và vuông góc",
  "VD",
  "Gợi ý",
  "AB có tọa độ (−3;1), AC có tọa độ (1;−4). Tích vô hướng là −3 − 4 = −7."
 ],
 "0703-17": [
  14,
  "Phương sai và độ lệch chuẩn",
  "VD",
  "Gợi ý",
  "Tính trung bình và phương sai bằng trung bình bình phương trừ bình phương trung bình. Lấy căn phương sai 47,75 được xấp xỉ 6,9 cm."
 ],
 "0703-18": [
  13,
  "Trung bình cộng",
  "TH",
  "Gợi ý",
  "Ta có sản lượng trung bình của 40 thửa ruộng là: $\\overline{x}=\\frac{1}{40}\\left(5.20+8.21+11.22+10.23+6.24\\right)=22,1$(tấn)."
 ],
 "0703-19": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Gợi ý",
  "Từ hình vẽ, suy ra $\\widehat{BAC}=10^{\\circ}$ và $\\widehat{ABD}=180^{\\circ}-\\left(\\widehat{BAD}+\\widehat{ADB}\\right)=180^{\\circ}-\\left(50^{\\circ}+90^{\\circ}\\right)=40^{\\circ}$\nÁp dụng định lí sin trong tam giác $ABC$, ta có $\\frac{BC}{\\sin \\widehat{BAC}}=\\frac{AC}{\\sin \\widehat{ABC}}\\overline{→}AC=\\frac{BC.\\sin \\widehat{ABC}}{\\sin \\widehat{BAC}}=\\frac{6.\\sin 40^{\\circ}}{\\sin 10^{\\circ}}≈22,2 m$\nTrong tam giác vuông $ADC$, ta có $\\sin \\widehat{CAD}=\\frac{CD}{AC}\\overline{→}CD=AC.\\sin \\widehat{CAD}=14,3 m.$\nChiều cao của tòa nhà là $CH=CD+DH=14,3+7=21,3 m.$"
 ],
 "0703-20": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Gợi ý",
  "Ta có $\\overrightarrow{AK}=(1;-1)$; $I$ là trung điểm $AC ⇒ C(4;-1)$ Gọi $B(x;y)$, $D(2t;t)$ là điểm cần tìm $⇒ \\overrightarrow{AB}=(x+2;y-3), \\overrightarrow{DC}=(4-2t;-1-t)$\nVectơ $\\overrightarrow{AB}, \\overrightarrow{AK}$ cùng phương nên $\\frac{x+2}{1}=\\frac{y-3}{-1}⇔x+2=3-y⇔y=1-x ⇒ B(x;1-x) ⇒ \\overrightarrow{AB}=(x+2;-x-2)$\n$ABCD$ là hình bình hành $⇒ \\overrightarrow{AB}=\\overrightarrow{DC}$ $⇔\\left\\{\\begin{matrix}x+2=4-2t\\\\-x-2=-1-t\\end{matrix}⇔\\right.\\left\\{\\begin{matrix}x+2t=2\\\\-x+t=1\\end{matrix}⇔\\left\\{\\begin{matrix}x=0\\\\t=1\\end{matrix}\\right.\\right.$ Vậy $B(0;1)$, $D(2;1)$"
 ],
 "0704-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Gợi ý",
  "15 = 3·5. Đây là một khẳng định sai nhưng vẫn là mệnh đề vì có giá trị chân lí."
 ],
 "0704-02": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Gợi ý",
  "Lọc các phần tử thuộc đồng thời hai tập, được 2, 3 và 5."
 ],
 "0704-03": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Gợi ý",
  "Thay (3;2) được 6 − 2 = 4 > 3."
 ],
 "0704-04": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Gợi ý",
  "Hai góc bù có cùng sin, cos đối nhau. Vì vậy cot cũng phải đổi dấu khi xác định."
 ],
 "0704-05": [
  6,
  "Định lí côsin",
  "TH",
  "Gợi ý",
  "BC² = 25 + 36 − 2·5·6·cos60° = 31. Lấy căn dương."
 ],
 "0704-06": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Gợi ý",
  "Đi từ A tới B rồi tới C tương đương đi thẳng từ A tới C."
 ],
 "0704-07": [
  9,
  "Trung điểm và trọng tâm",
  "NB",
  "Gợi ý",
  "Tách MA và MB qua I. Hai vectơ IA, IB đối nhau nên chỉ còn hai lần MI."
 ],
 "0704-08": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "Bình phương khoảng cách là tổng bình phương hai hiệu tọa độ, bằng 25."
 ],
 "0704-09": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Gợi ý",
  "Nhân các tọa độ tương ứng rồi cộng, hai tích triệt tiêu."
 ],
 "0704-10": [
  12,
  "Quy tròn",
  "NB",
  "Gợi ý",
  "Sai số 0,005 ứng với nửa đơn vị hàng phần trăm. Chữ số phần nghìn là 1, giữ 3,14."
 ],
 "0704-11": [
  13,
  "Mốt",
  "NB",
  "Gợi ý",
  "Đếm số lần xuất hiện, 8 có tần số cao nhất."
 ],
 "0704-12": [
  14,
  "Khoảng biến thiên và phân tán",
  "NB",
  "Gợi ý",
  "Lấy chiều cao lớn nhất trừ nhỏ nhất, 171 − 158 = 13 cm."
 ],
 "0704-13": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Gợi ý",
  "Hệ tuyến tính, M cho 7 ≤ 10 và 9 ≤ 16. Giao hai đường biên xiên là (6;4). Tại bốn đỉnh O, A, B, C thu được 0, 24, 26, 20 nên cực đại là 26."
 ],
 "0704-14": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "AB và AC có tọa độ (3;4) và (−4;3), vuông góc và cùng dài 5. Trung điểm AC là (−1;2,5). BC dài 5√2. D = B + C − A = (0;8)."
 ],
 "0704-15": [
  14,
  "Phương sai và độ lệch chuẩn",
  "TH",
  "Gợi ý",
  "Tổng bằng 82. Hai giá trị giữa đều là 8. Q₁ = 7, Q₃ = 9. Độ lệch chuẩn √1,56 ≈ 1,25 lớn hơn 0,85 nên nhóm B đồng đều hơn."
 ],
 "0704-16": [
  6,
  "Định lí sin",
  "VD",
  "Gợi ý",
  "Định lí sin cho AB = 8sin45°/sin60° ≈ 6,53."
 ],
 "0704-17": [
  11,
  "Công của lực",
  "VD",
  "Gợi ý",
  "Công bằng 100·20·cos30° = 1000√3 ≈ 1732 J."
 ],
 "0704-18": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Gợi ý",
  "• $A ∩ B = \\left[1; 5\\right]$.\n• $A ∪ B = \\left(-3; 8\\right)$.\n• $A \\setminus B = \\left(-3; 1\\right)$.\n• $C_{ℝ}A = ℝ \\setminus A = \\left(-∞; -3\\right] ∪ \\left(5; +∞\\right)$."
 ],
 "0704-19": [
  9,
  "Trung điểm và trọng tâm",
  "VD",
  "Gợi ý",
  "a) Vì $O$ là tâm hình bình hành $ABCD$ nên $O$ là trung điểm của $AC$ và $BD$.\nVới điểm $M$ bất kì, ta có: $\\overrightarrow{MA} + \\overrightarrow{MC} = 2\\overrightarrow{MO}$ và $\\overrightarrow{MB} + \\overrightarrow{MD} = 2\\overrightarrow{MO}$. Vậy $\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB} + \\overrightarrow{MD}$.\n2b) Vì $G$ là trọng tâm $ΔABC$ nên $\\overrightarrow{DG} = \\frac{1}{3}\\left(\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC}\\right)$.\nThay $\\overrightarrow{DA} = -\\overrightarrow{AD}$, $\\overrightarrow{DB} = \\overrightarrow{AB} - \\overrightarrow{AD}$ và $\\overrightarrow{DC} = \\overrightarrow{AB}$ vào ta được: $\\overrightarrow{DG} = \\frac{1}{3}\\left(-\\overrightarrow{AD} + \\overrightarrow{AB} - \\overrightarrow{AD} + \\overrightarrow{AB}\\right) = \\frac{2}{3}\\overrightarrow{AB} - \\frac{2}{3}\\overrightarrow{AD}$."
 ],
 "0704-20": [
  6,
  "Đo khoảng cách và chiều cao",
  "VD",
  "Gợi ý",
  "Vì ba điểm $A, B, C$ thẳng hàng và $B$ nằm giữa $A, C$ nên $\\widehat{ABD} = 180^{\\circ} - \\widehat{CBD} = 180^{\\circ} - 58^{\\circ}= 122^{\\circ}$. Suy ra $\\widehat{ADB} = 180^{\\circ} - \\left(\\widehat{DAB} + \\widehat{ABD}\\right) = 180^{\\circ}- \\left(42^{\\circ}+ 122^{\\circ}\\right) = 16^{\\circ}$.\nXét $ΔABD$, áp dụng định lí sin ta có: $\\frac{BD}{\\sin \\widehat{DAB}} = \\frac{AB}{\\sin \\widehat{ADB}} ⇒ BD = \\frac{AB ⋅ \\sin 42^{\\circ}}{\\sin 16^{\\circ}} = \\frac{35 ⋅ \\sin 42^{\\circ}}{\\sin 16^{\\circ}} ≈ 84,97 \\left(m\\right)$.\nXét $ΔBCD$ vuông tại $C$, ta có: $CD = BD ⋅ \\sin \\widehat{CBD} = \\frac{35 ⋅ \\sin 42^{\\circ} ⋅ \\sin 58^{\\circ}}{\\sin 16^{\\circ}}$ $≈ 72,0545 \\left(m\\right)$\nVậy chiều cao của tháp phát sóng là $72,1 m$"
 ],
 "0801-01": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Bản đặc tả",
  "Đổi mọi thành tồn tại và > thành ≤. Phủ định sai vì bình phương một số thực cộng 1 luôn dương."
 ],
 "0801-02": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Bản đặc tả",
  "Loại khỏi A các phần tử có trong B, còn 1 và 2."
 ],
 "0801-03": [
  3,
  "Nhận diện bất phương trình",
  "NB",
  "Bản đặc tả",
  "Chi phí là 3x + 2y theo đơn vị đề dùng, không được vượt quá 30."
 ],
 "0801-04": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "c² = 64 + 100 − 2·8·10·cos60° = 84 nên c = 2√21."
 ],
 "0801-05": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Đổi −AD thành DA rồi ghép DA với AB được DB."
 ],
 "0801-06": [
  9,
  "Trung điểm và trọng tâm",
  "TH",
  "Bản đặc tả",
  "Tổng GB và GC bằng GA đổi hướng. Trung tuyến từ A dài 12/2 = 6 nên AG dài 2·6/3 = 4."
 ],
 "0801-07": [
  9,
  "Trung điểm và trọng tâm",
  "NB",
  "Bản đặc tả",
  "I là trung điểm nên IA và IB đối nhau, tổng bằng vectơ không."
 ],
 "0801-08": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Nhân từng tọa độ của a với 2 rồi cộng với tọa độ tương ứng của b, được (1;2)."
 ],
 "0801-09": [
  11,
  "Góc giữa hai vectơ",
  "TH",
  "Bản đặc tả",
  "Tích vô hướng là −1 + 3 = 2. Hai độ dài đều bằng 2 nên cos góc bằng 1/2."
 ],
 "0801-10": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Với độ chính xác 0,01 m, quy tròn đến hàng phần mười."
 ],
 "0801-11": [
  13,
  "Trung bình cộng",
  "NB",
  "Bản đặc tả",
  "Tổng có trọng số là 25·2 + 26·3 + 27·4 + 29·3 + 30·3 + 31 = 444. Chia cho 16 được 27,75."
 ],
 "0801-12": [
  14,
  "Phương sai và độ lệch chuẩn",
  "NB",
  "Bản đặc tả",
  "Tính trung bình các bình phương rồi trừ bình phương của trung bình, kết quả bằng 8."
 ],
 "0801-13": [
  2,
  "Phép toán tập hợp",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Khoảng mở không lấy hai đầu. Giao là [1;4], hợp là (−3;6). Phần B ngoài A là (4;6), chỉ chứa số nguyên 5."
 ],
 "0801-14": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hai cặp (2;−3) và (−4;1) không tỉ lệ. Giải 2m − 4n = 0, −3m + n = −10 được (4;2). Tích của (2;−3) và (10;−5) là 35."
 ],
 "0801-15": [
  14,
  "Giá trị ngoại lệ",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Tổng 5904 chia 12 bằng 492, mốt 450, trung vị 440. Q₁ = 398 và Q₃ = 535 cho hai ngưỡng 192,5 và 740,5. Chỉ 1002 là ngoại lệ."
 ],
 "0801-16": [
  6,
  "Đo khoảng cách và chiều cao",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Đặt x = AC. Theo định lí côsin, x² − 10x cos37° + 25 − 144 = 0. Chọn nghiệm dương x ≈ 15,6 km."
 ],
 "0801-17": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Với x, y là hai diện tích, ta có x + y ≤ 10 và 2x + 3y ≤ 24. Lợi nhuận 30x + 40y tại (0;0), (10;0), (6;4), (0;8) là 0, 300, 340, 320 triệu đồng."
 ],
 "0801-18": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "a) Ta có $\\overrightarrow{AB} = \\left( 3 - 1;2 - ( - 2) \\right) = (2;4)$ và $\\overrightarrow{AC} = \\left( - 1 - 1;4 - ( - 2) \\right) = ( - 2;6)$.\nb) Gọi $E(x;0) \\in Ox \\Rightarrow \\overrightarrow{AE} = (x - 1;2)$. Để $A,B,E$ thẳng hàng thì $\\overrightarrow{AE},\\overrightarrow{AB}$ cùng phương:\n$\\frac{x - 1}{2} = \\frac{2}{4} \\Leftrightarrow x - 1 = 1 \\Leftrightarrow x = 2$. Vậy $E(2;0)$.\nc) Ta có $\\overrightarrow{BC} = ( - 4;2) \\Rightarrow 2\\overrightarrow{AB} - \\overrightarrow{BC} = (8;6)$. Gọi $D\\left( x_{D};y_{D} \\right) \\Rightarrow \\overrightarrow{AD} = \\left( x_{D} - 1;y_{D} + 2 \\right) = (8;6) \\Leftrightarrow x_{D} = 9,y_{D} = 4$. Vậy $D(9;4)$."
 ],
 "0801-19": [
  11,
  "Công của lực",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Xe dịch chuyển thẳng từ $A$ đến $B$ nên $\\left| \\overrightarrow{AB} \\right| = 150\\text{ m}$. Công $m$ của lực kéo $\\overrightarrow{F}$ là: $m = \\overrightarrow{F} \\cdot \\overrightarrow{AB} = \\left| \\overrightarrow{F} \\right| \\cdot \\left| \\overrightarrow{AB} \\right| \\cdot \\cos 60^{\\circ} = 80 \\cdot 150 \\cdot \\frac{1}{2} = 6000\\text{ (J)}$.\nVì ${\\overrightarrow{F}}_{1}$ hướng thẳng đứng và $\\overrightarrow{AB}$ nằm ngang nên ${\\overrightarrow{F}}_{1}\\bot\\overrightarrow{AB} \\Rightarrow {\\overrightarrow{F}}_{1} \\cdot \\overrightarrow{AB} = 0$. Vậy công $n = 0\\text{ (J)}$.\nCông $k$ của lực ${\\overrightarrow{F}}_{2}$ là: $k = {\\overrightarrow{F}}_{2} \\cdot \\overrightarrow{AB} = \\left( \\overrightarrow{F} - {\\overrightarrow{F}}_{1} \\right) \\cdot \\overrightarrow{AB} = \\overrightarrow{F} \\cdot \\overrightarrow{AB} - {\\overrightarrow{F}}_{1} \\cdot \\overrightarrow{AB} = 6000 - 0 = 6000\\text{ (J)}$.\nGiá trị biểu thức $S = m - n + 2k = 6000 - 0 + 2 \\cdot 6000 = 18\\, 000$."
 ],
 "0801-20": [
  14,
  "Phương sai và độ lệch chuẩn",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "a) Số bài tập hoàn thành trung bình của hai lớp: Lớp 10A: ${\\overline{x}}_{A} = \\frac{12 + 14 + 15 + 16 + 18}{5} = \\frac{75}{5} = 15$ (bài); Lớp 10B: ${\\overline{x}}_{B} = \\frac{10 + 13 + 15 + 17 + 20}{5} = \\frac{75}{5} = 15$ (bài).\nb) Phương sai và độ lệch chuẩn của Lớp 10A: $s_{A}^{2} = \\frac{(12 - 15)^{2} + (14 - 15)^{2} + (15 - 15)^{2} + (16 - 15)^{2} + (18 - 15)^{2}}{5} = \\frac{20}{5} = 4 \\Rightarrow s_{A} = \\sqrt{4} = 2$ (bài).\nPhương sai và độ lệch chuẩn của Lớp 10B: $s_{B}^{2} = \\frac{(10 - 15)^{2} + (13 - 15)^{2} + (15 - 15)^{2} + (17 - 15)^{2} + (20 - 15)^{2}}{5} = \\frac{58}{5} = 11,6 \\Rightarrow s_{B} = \\sqrt{11,6} \\approx 3,41$ (bài).\nKết luận: Vì $s_{A} = 2 < s_{B} \\approx 3,41$ (hay $s_{A}^{2} < s_{B}^{2}$) nên học sinh Lớp 10A có mức độ rèn luyện bài tập đồng đều hơn Lớp 10B."
 ],
 "0901-01": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Bản đặc tả",
  "Đổi mọi thành tồn tại, phủ định > bằng ≤. Chỉ cần một phản ví dụ."
 ],
 "0901-02": [
  4,
  "Nhận diện hệ",
  "NB",
  "Bản đặc tả",
  "Cả hai điều kiện đều là bất phương trình bậc nhất theo x và y."
 ],
 "0901-03": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "c² = 36 + 100 − 120cos120° = 196 nên c = 14."
 ],
 "0901-04": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Chữ số hàng phần nghìn là 6, tăng hàng phần trăm lên 8."
 ],
 "0901-05": [
  14,
  "Khoảng biến thiên và phân tán",
  "NB",
  "Bản đặc tả",
  "Giá trị lớn nhất là 5 và nhỏ nhất là 0, hiệu bằng 5."
 ],
 "0901-06": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Viết điểm đầu M trước, điểm cuối N sau, đặt mũi tên trên MN."
 ],
 "0901-07": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Cạnh AD và BC cùng chiều và có độ dài bằng nhau."
 ],
 "0901-08": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Ghép hai vectơ tại K, đi từ I qua K tới J."
 ],
 "0901-09": [
  11,
  "Tích vô hướng và vuông góc",
  "NB",
  "Bản đặc tả",
  "Nhân hai độ dài với cos45° = √2/2, được 4."
 ],
 "0901-10": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Đọc hai hệ số theo thứ tự trục Ox, Oy là 2 và −7."
 ],
 "0901-11": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Lấy trung bình hai hoành độ và hai tung độ, được (3;2)."
 ],
 "0901-12": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Lấy từng tọa độ của a trừ hai lần tọa độ tương ứng của b, được (−7;1)."
 ],
 "0901-13": [
  14,
  "Phương sai và độ lệch chuẩn",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Sắp tăng được 180,182,185,185,188,190,192,198. Trung bình 187,5, trung vị 186,5. Hai tứ phân vị ngoài 183,5 và 191. Phương sai 29,5."
 ],
 "0901-14": [
  11,
  "Tích vô hướng và vuông góc",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hai cạnh đối song song. O là trung điểm AC nên AC bằng 2AO, cùng hướng. Góc giữa AC và AB là 45°. Tổng AB và BC là AC dài 4√2."
 ],
 "0901-15": [
  11,
  "Tích vô hướng và vuông góc",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "AB và AC có tọa độ (3;4), (7;1), tích vô hướng bằng 25. Cos góc bằng 25/(5√50) = √2/2 nên góc là 45°."
 ],
 "0901-16": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Ràng buộc 3x + 2y ≤ 180, x + 2y ≤ 100. Đỉnh giao là (40;30). Lợi nhuận tại đây là 32 triệu đồng, lớn hơn 30 triệu tại (60;0) và 20 triệu tại (0;50). Chọn x = 40."
 ],
 "0901-17": [
  11,
  "Hợp lực và vận tốc",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hợp lực có bình phương độ lớn 50² + 65² + 2·50·65·cos60° = 9975. Lấy căn được khoảng 99,9 N."
 ],
 "0901-18": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "$\\left(-5;7\\right]∩\\left[4;9\\right)=\\left[4;7\\right]$"
 ],
 "0901-19": [
  13,
  "Mốt",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Lập bảng tần số. Giá trị 34°C xuất hiện nhiều nhất nên mốt là 34°C."
 ],
 "0901-20": [
  6,
  "Diện tích tam giác",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "$S=\\frac{1}{2}ac\\sin \\widehat{B}=\\frac{1}{2}.5.4.\\sin 135°=5\\sqrt{2}$"
 ],
 "0901-21": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Đặt H(x;y). Điều kiện AH vuông góc BC và BH vuông góc AC cho $-3(x+3)+6y=0$ và $5(x-5)+6y=0$. Trừ hai phương trình được 8x = 16. Suy ra H(2;2,5)."
 ],
 "0901-22": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Miền tứ giác $OABC$ với các đỉnh $O\\left(0;0\\right),A\\left(0;2\\right),B\\left(2;1\\right),C\\left(1;0\\right)$ Ta có: $F=x-4y+2025$. Khi đó: $F\\left(0;0\\right)=2025$ $F\\left(0;2\\right)=2017$ $F\\left(2;1\\right)=2023$ $F\\left(1;0\\right)=2026$ Vậy $F_{max}=2026$"
 ],
 "0902-01": [
  1,
  "Phủ định và lượng từ",
  "NB",
  "Bản đặc tả",
  "Đổi mọi thành tồn tại, phủ định > bằng ≤. Chỉ cần một phản ví dụ."
 ],
 "0902-02": [
  2,
  "Phép toán tập hợp",
  "NB",
  "Bản đặc tả",
  "Chỉ 2 và 5 cùng thuộc cả hai tập."
 ],
 "0902-03": [
  3,
  "Thử cặp nghiệm",
  "NB",
  "Bản đặc tả",
  "Thay (2;1) được 4 − 3 = 1 ≤ 5."
 ],
 "0902-04": [
  6,
  "Định lí côsin",
  "NB",
  "Bản đặc tả",
  "Cạnh a đối diện góc A, nên trong định lí côsin phải trừ $2bc\\cos A$."
 ],
 "0902-05": [
  7,
  "Hướng và hai vectơ bằng nhau",
  "NB",
  "Bản đặc tả",
  "Chọn 1 trong 3 điểm làm đầu và 1 trong 2 điểm còn lại làm cuối. Có 3·2 = 6 vectơ."
 ],
 "0902-06": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Bản đặc tả",
  "Áp dụng quy tắc hình bình hành tại A, tổng hai vectơ cạnh là vectơ đường chéo AC."
 ],
 "0902-07": [
  10,
  "Tọa độ điểm và vectơ",
  "NB",
  "Bản đặc tả",
  "Hiệu tọa độ là (5 − 2;1 + 3) = (3;4)."
 ],
 "0902-08": [
  9,
  "Trung điểm và trọng tâm",
  "TH",
  "Bản đặc tả",
  "Trọng tâm chia trung tuyến theo tỉ số 2:1 kể từ đỉnh. AG cùng hướng và bằng 2/3 AM."
 ],
 "0902-09": [
  11,
  "Hợp lực và vận tốc",
  "TH",
  "Bản đặc tả",
  "Bình phương hợp lực là 30² + 50² + 2·30·50·cos60° = 4900 nên độ lớn là 70 N."
 ],
 "0902-10": [
  12,
  "Quy tròn",
  "NB",
  "Bản đặc tả",
  "Với độ chính xác 500, quy tròn đến hàng nghìn, được 3 457 000."
 ],
 "0902-11": [
  13,
  "Mốt",
  "NB",
  "Bản đặc tả",
  "Tần số lớn nhất 62 ứng với cỡ giày 40."
 ],
 "0902-12": [
  14,
  "Khoảng biến thiên và phân tán",
  "NB",
  "Bản đặc tả",
  "Lấy giá trị lớn nhất trừ nhỏ nhất, 10 − 5 = 5."
 ],
 "0902-13": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Gợi ý",
  "Số nhỏ nhất của A là −2. Giao là (1;4), hợp là [−2;6]. Hiệu [−2;1] chứa 4 số nguyên. Điều kiện −2 ≤ m < 1 cho 3 số nguyên."
 ],
 "0902-14": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "AB là (3;−3), AC là (1;3), trung điểm BC là (3;2). Tích vô hướng −6. Đặt D(x;0), điều kiện vuông góc cho 3(x − 1) + 6 = 0 nên x = −1."
 ],
 "0902-15": [
  14,
  "Khoảng tứ phân vị",
  "TH",
  "Gợi ý",
  "Có 10 số, mốt 2 xuất hiện 3 lần. Trung bình 24/10 = 2,4. Hai tứ phân vị ngoài 2 và 3 nên khoảng tứ phân vị bằng 1."
 ],
 "0902-16": [
  6,
  "Đo khoảng cách và chiều cao",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "BC² = 80² + 100² − 2·80·100·cos60° = 8400. Suy ra BC ≈ 91,7 m."
 ],
 "0902-17": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Hai điều kiện 2x + y ≤ 80 và x + 2y ≤ 100 có giao điểm (20;40) trên hai biên. Lợi nhuận tại đây 8 + 20 = 28 triệu, cao hơn tại (40;0), (0;50) và gốc tọa độ."
 ],
 "0902-18": [
  14,
  "Phương sai và độ lệch chuẩn",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Số trung bình cộng của mẫu số liệu là: $\\overline{x} = \\frac{2 \\cdot 2 + 3 \\cdot 5 + 4 \\cdot 6 + 5 \\cdot 5 + 6 \\cdot 2}{20} = \\frac{80}{20} = 4$ (quyển sách).\nPhương sai của mẫu số liệu là: $s^{2} = \\frac{2(2 - 4)^{2} + 5(3 - 4)^{2} + 6(4 - 4)^{2} + 5(5 - 4)^{2} + 2(6 - 4)^{2}}{20} = \\frac{26}{20} = 1,3$.\nĐộ lệch chuẩn của mẫu số liệu là: $s = \\sqrt{1,3} \\approx 1,14$."
 ],
 "0902-19": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "a) Ta có: $\\overrightarrow{AB} = (5 - 1;3 - 1) = (4;2)$ và $\\overrightarrow{BC} = (3 - 5;7 - 3) = ( - 2;4)$.\nTa có $\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = 4 \\cdot ( - 2) + 2 \\cdot 4 = - 8 + 8 = 0 \\Rightarrow AB\\bot BC$. Vậy tam giác $ABC$ vuông tại $B$.\nb) Gọi $D(x;y)$. Vì $\\bigtriangleup ABC$ vuông tại $B$, tứ giác $ABCD$ là hình chữ nhật khi và chỉ khi $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC}$.\nTa có $\\overrightarrow{AD} = (x - 1;y - 1)$. Suy ra $\\left\\{ \\begin{matrix} x - 1 = - 2 \\\\ y - 1 = 4 \\end{matrix} \\right.\\ \\Leftrightarrow \\left\\{ \\begin{matrix} x = - 1 \\\\ y = 5 \\end{matrix} \\right.$. Vậy $D( - 1;5)$."
 ],
 "0902-20": [
  10,
  "Tọa độ điểm và vectơ",
  "VD",
  "Cao nhất trong các ý đã nhận diện ở bản đặc tả",
  "Vì trạm $B$ có tung độ gấp đôi hoành độ nên gọi $B(t;2t)$. Ta có $\\overrightarrow{AK} = (0 - 1; - 4 - 0) = ( - 1; - 4)$ và $\\overrightarrow{AB} = (t - 1;2t)$.\nVì ba điểm $K,A,B$ thẳng hàng nên hai vectơ $\\overrightarrow{AK}$ và $\\overrightarrow{AB}$ cùng phương: $( - 1) \\cdot 2t - ( - 4)(t - 1) = 0 \\Leftrightarrow - 2t + 4t - 4 = 0 \\Leftrightarrow 2t = 4 \\Leftrightarrow t = 2$. Suy ra $B(2;4)$.\nVì $ABCD$ là hình bình hành tâm $I(4;3)$ nên $I$ là trung điểm của đoạn thẳng $BD$. Suy ra $\\left\\{ \\begin{matrix} x_{D} = 2x_{I} - x_{B} = 2 \\cdot 4 - 2 = 6 \\\\ y_{D} = 2y_{I} - y_{B} = 2 \\cdot 3 - 4 = 2 \\end{matrix} \\right.\\ \\Rightarrow D(6;2)$. Vậy tọa độ hai trạm đèn cần tìm là $B(2;4)$ và $D(6;2)$."
 ],
 "1001-01": [
  1,
  "Nhận diện mệnh đề",
  "NB",
  "Gợi ý",
  "5 chỉ có hai ước dương 1 và 5. Đây là khẳng định xác định được đúng sai."
 ],
 "1001-02": [
  3,
  "Nhận diện bất phương trình",
  "NB",
  "Gợi ý",
  "Hai hệ số 5 và −6 không đồng thời bằng 0 và cả hai ẩn đều bậc nhất."
 ],
 "1001-03": [
  4,
  "Nhận diện hệ",
  "NB",
  "Gợi ý",
  "Mỗi dòng là một bất phương trình tuyến tính theo x, y."
 ],
 "1001-04": [
  5,
  "Góc đặc biệt và góc bù",
  "NB",
  "Gợi ý",
  "Hai góc bù nhau có tang đối nhau khi xác định, vì cos đổi dấu còn sin giữ nguyên."
 ],
 "1001-05": [
  6,
  "Diện tích tam giác",
  "TH",
  "Gợi ý",
  "Hai cạnh b và c xen góc A. Đường cao ứng với c bằng b sin A, nên diện tích là bc sin A/2."
 ],
 "1001-06": [
  6,
  "Định lí sin",
  "NB",
  "Gợi ý",
  "Định lí sin cho tỉ số giữa cạnh và sin góc đối diện bằng đường kính ngoại tiếp."
 ],
 "1001-07": [
  6,
  "Định lí côsin",
  "TH",
  "Gợi ý",
  "Định lí côsin có số hạng −2ac cos B. Công thức đã thiếu hệ số 2."
 ],
 "1001-08": [
  8,
  "Cộng và trừ vectơ",
  "NB",
  "Gợi ý",
  "Hiệu EF và EG là tổng GE với EF, bằng GF chứ không phải FG."
 ],
 "1001-09": [
  9,
  "Trung điểm và trọng tâm",
  "NB",
  "Gợi ý",
  "I là trung điểm AB nên AI cùng hướng và dài bằng một nửa AB."
 ],
 "1001-10": [
  11,
  "Tích vô hướng và vuông góc",
  "TH",
  "Gợi ý",
  "Trong hệ trục trực chuẩn, nhân hai hoành độ, nhân hai tung độ rồi cộng hai kết quả."
 ],
 "1001-11": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "Đọc hệ số theo hai trục tọa độ, được (2;−3)."
 ],
 "1001-12": [
  12,
  "Quy tròn",
  "NB",
  "Gợi ý",
  "Độ chính xác 0,07 nhỏ hơn 0,1 nên quy tròn đến hàng phần mười. Chữ số hàng phần trăm là 3."
 ],
 "1001-13": [
  2,
  "Phép toán tập hợp",
  "TH",
  "Gợi ý",
  "−2 thuộc A nhưng 7 không thuộc A. B gồm 0, 1, 2, 3, 4 nên có 5 phần tử và không có 5."
 ],
 "1001-14": [
  10,
  "Tọa độ điểm và vectơ",
  "TH",
  "Gợi ý",
  "Trung điểm AB là (3;−1). Trọng tâm có tọa độ (14/3;7/3). AB có tọa độ (−2;−4), độ dài √20 = 2√5."
 ],
 "1001-15": [
  13,
  "Trung bình cộng",
  "TH",
  "Gợi ý",
  "Tổng tần số là 55. Tổng số thiệp 394, trung bình xấp xỉ 7 thiệp. Cột cao nhất là 15 lớp ứng với 8 thiệp. Khoảng biến thiên 10 − 5 = 5."
 ],
 "1001-16": [
  2,
  "Đếm phần tử",
  "VD",
  "Gợi ý",
  "Áp dụng công thức đếm hợp, 16 + 20 − 8 = 28 học sinh."
 ],
 "1001-17": [
  4,
  "Tối ưu tuyến tính",
  "VD",
  "Gợi ý",
  "Từ 5x + y ≤ 150 và y ≤ 50 suy ra 5(x + y) ≤ 150 + 4·50 = 350. Chọn x = 20 và y = 50 thỏa mọi điều kiện nên tối đa 70 lượt."
 ],
 "1001-18": [
  6,
  "Giải tam giác",
  "VD",
  "Gợi ý",
  "Theo định lí côsin, $a^2=7^2+8^2-2\\cdot7\\cdot8\\cos120^\\circ=169$ nên a = 13.\nDiện tích $S=\\frac12\\cdot7\\cdot8\\sin120^\\circ=14\\sqrt3$."
 ],
 "1001-19": [
  11,
  "Hợp lực và vận tốc",
  "VD",
  "Gợi ý",
  "Vì $\\overrightarrow{T_{1}}+\\overrightarrow{T_{2}}+\\overrightarrow{P}=\\overrightarrow{0}$ nên $\\left|\\overrightarrow{T_{1}}+\\overrightarrow{T_{2}}\\right|=\\left|\\overrightarrow{P}\\right|=700$.\nDo nhánh dây đối xứng nên$\\left|\\overrightarrow{T_{1}}\\right|=\\left|\\overrightarrow{T_{2}}\\right|=T$ và góc giữa hai lực $\\overrightarrow{T_{1}}$, $\\overrightarrow{T_{2}}$ là $140°$.\nTa có: $\\left|\\overrightarrow{T_{1}}+\\overrightarrow{T_{2}}\\right|^{2}=T^{2}+T^{2}+2T^{2}.\\cos 140°=2T^{2}\\left(1+\\cos 140°\\right)$\n$T=\\frac{\\left|\\overrightarrow{T_{1}}+\\overrightarrow{T}_{2}\\right|}{\\sqrt{2\\left(1+\\cos 140°\\right)}}=\\frac{700}{\\sqrt{2\\left(1+\\cos 140°\\right)}}≈1023$ Vậy lực căng của dây treo là 1023 N."
 ],
 "1001-20": [
  13,
  "Trung vị và tứ phân vị",
  "TH",
  "Gợi ý",
  "a) Sắp xếp theo thứ tự không giảm: 12,02 19,08 25,95 81,26 338,28 339,98 340,82 362,24 501,89 1059,64 Cỡ mẫu $n=10$ (chẵn) nên $Q_{2}=\\frac{338,28+339,98}{2}=339,13$. Nửa số liệu bên trái: 12,02 19,08 25,95 81,26 338,28 có trung vị $Q_{1}=25,95$. Nửa số liệu bên phải: 339,98 340,82 362,24 501,89 1059,64 có trung vị $Q_{3}=362,24$ Vậy $Q_{1}=25,95$, $Q_{2}=339,13$, $Q_{3}=362,24$.\nb) Ý nghĩa: $Q_{1}=25,95$: khoảng $25\\%$ số nước có GDP không vượt quá 25,95 tỉ đô la Mỹ. $Q_{2}=339,13$: một nừa số nước có GDP thấp hơn 339,13 tỉ đô la Mỹ, một nửa số nước cao hơn 339,13 tỉ đô la Mỹ. $Q_{3}=362,24$: khoảng $25\\%$ số nước có GDP cao hơn 362,24 tỉ đô la Mỹ. Nhóm 25% quốc gia có GDP cao nhất là các nước có GDP lớn hơn $Q_{3}=362,24$. Việt Nam có GDP là 340,82 < 362,24 nên Việt Nam không thuộc nhóm này."
 ]
};
const content:Record<string,string[]> = {
 "0101-01": [
  "Trong các câu sau, câu nào là mệnh đề toán học?",
  "Hãy cố gắng học tập thật tốt!",
  "Hôm nay là thứ mấy?",
  "Tổng ba góc trong một tam giác bằng $180^{\\circ}$.",
  "$x+5>2$."
 ],
 "0101-02": [
  "Mệnh đề phủ định của mệnh đề $P: \\forall x\\in \\mathbb{R} , x^{2}+2x+3>0$ là",
  "$\\overline{P}: \\forall x\\in \\mathbb{R} , x^{2}+2x+3\\le 0$.",
  "$\\overline{P}: \\exists x\\in \\mathbb{R} , x^{2}+2x+3\\le 0$.",
  "$\\overline{P}: \\exists x\\in \\mathbb{R} , x^{2}+2x+3<0$.",
  "$\\overline{P}: \\forall x\\in \\mathbb{R} , x^{2}+2x+3<0$."
 ],
 "0101-03": [
  "Tập hợp $A=\\{x\\in \\mathbb{R} | -3<x\\le 5\\}$ được viết dưới dạng khoảng, đoạn, nửa khoảng là",
  "$[-3;5]$.",
  "$(-3;5)$.",
  "$(-3;5]$.",
  "$[-3;5)$."
 ],
 "0101-04": [
  "Cặp số $(x;y)$ nào sau đây là một nghiệm của bất phương trình $2x-3y+1\\le 0$?",
  "$(1;0)$.",
  "$(2;1)$.",
  "$(-1;1)$.",
  "$(0;-1)$."
 ],
 "0101-05": [
  "Phần không bị gạch chéo (kể cả bờ là đường thẳng $d$) trong hình vẽ bên là miền nghiệm của bất phương trình nào sau đây?",
  "$2x+y\\ge 4$.",
  "$2x+y\\le 4$.",
  "$x+2y\\le 4$.",
  "$x+2y\\ge 4$."
 ],
 "0101-06": [
  "Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình $\\left\\{\\begin{matrix}x+2y-3>0\\\\2x-y+1\\le 0\\end{matrix}\\right.$?",
  "$(2;1)$.",
  "$(0;2)$.",
  "$(1;1)$.",
  "$(-1;1)$."
 ],
 "0101-07": [
  "Giá trị của $\\cos 120^{\\circ}$ bằng",
  "$\\frac{1}{2}$.",
  "$-\\frac{1}{2}$.",
  "$\\frac{\\sqrt{3}}{2}$.",
  "$-\\frac{\\sqrt{3}}{2}$."
 ],
 "0101-08": [
  "Cho góc $\\alpha$ thỏa mãn $\\tan \\alpha =2$. Giá trị của biểu thức $P=\\frac{3\\sin \\alpha -\\cos \\alpha }{\\sin \\alpha +\\cos \\alpha }$ bằng",
  "$\\frac{7}{3}$.",
  "$\\frac{5}{3}$.",
  "$1$.",
  "$\\frac{1}{3}$."
 ],
 "0101-09": [
  "Cho ba điểm phân biệt $A$, $B$, $C$. Đẳng thức nào sau đây đúng?",
  "$\\overrightarrow{AB}+\\overrightarrow{AC}=\\overrightarrow{BC}$.",
  "$\\overrightarrow{AB}-\\overrightarrow{AC}=\\overrightarrow{BC}$.",
  "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$\\overrightarrow{CA}-\\overrightarrow{CB}=\\overrightarrow{AB}$."
 ],
 "0101-10": [
  "Cho tam giác đều $ABC$ có cạnh bằng $a$. Độ dài của vectơ $\\overrightarrow{AB}+\\overrightarrow{AC}$ bằng",
  "$a$.",
  "$2a$.",
  "$a\\sqrt{3}$.",
  "$\\frac{a\\sqrt{3}}{2}$."
 ],
 "0101-11": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(1;-2)$, $B(3;5)$, $C(-1;3)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là",
  "$(1;2)$.",
  "$(3;6)$.",
  "$\\left(\\frac{3}{2};3\\right)$.",
  "$(1;-2)$."
 ],
 "0101-12": [
  "Cho số gần đúng $a=23 456,78$ với độ chính xác $d=50$. Số quy tròn của số $a$ là",
  "$23 400$.",
  "$23 500$.",
  "$23 460$.",
  "$23 457$."
 ],
 "0101-13": [
  "Cho hai tập hợp $A=[-2;4)$ và $B=(1;6]$ trên trục số thực $\\mathbb{R}$.",
  "Tập hợp $A$ được viết dưới dạng chỉ ra tính chất đặc trưng là $A=\\{x\\in \\mathbb{R} | -2\\le x<4\\}$.",
  "Giao của hai tập hợp $A$ và $B$ là $A\\cap B=(1;4)$.",
  "Hiệu của hai tập hợp $A$ và $B$ là $A\\setminus B=[-2;1)$.",
  "Trong một đợt khảo sát ở lớp $10A$ gồm $45$ học sinh, có $25$ học sinh thích môn Toán, $20$ học sinh thích môn Ngữ văn và $8$ học sinh không thích cả hai môn này. Khi đó số học sinh thích cả hai môn Toán và Ngữ văn là $8$ học sinh."
 ],
 "0101-14": [
  "Cho tam giác $ABC$ có $AB=5$, $AC=8$ và góc $\\alpha =\\widehat{BAC}$ tù ($90^{\\circ}<\\alpha <180^{\\circ}$) thỏa mãn $\\sin \\alpha =\\frac{3}{5}$.",
  "$\\sin (180^{\\circ}-\\alpha )=\\frac{3}{5}$.",
  "$\\cos \\alpha =\\frac{4}{5}$.",
  "Giá trị của biểu thức $M=\\tan \\alpha +\\cot \\alpha$ bằng $-\\frac{25}{12}$.",
  "Diện tích tam giác $ABC$ bằng $12$ và độ dài cạnh $BC$ bằng $\\sqrt{153}$."
 ],
 "0101-15": [
  "Cho hình chữ nhật $ABCD$ tâm $O$ có $AB=4$, $AD=3$. Gọi $M$ là trung điểm của cạnh $BC$.",
  "$\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$.",
  "$\\left|\\overrightarrow{AB}-\\overrightarrow{AD}\\right|=7$.",
  "$\\overrightarrow{AM}=\\overrightarrow{AB}+\\frac{1}{2}\\overrightarrow{AD}$.",
  "Tích vô hướng $\\overrightarrow{AM}\\cdot \\overrightarrow{BD}=-\\frac{23}{2}$."
 ],
 "0101-16": [
  "Miền nghiệm của hệ bất phương trình $\\left\\{\\begin{matrix}x\\ge 0\\\\y\\ge 0\\\\x+y\\le 6\\\\2x+y\\le 8\\end{matrix}\\right.$ là một miền tứ giác $OABC$ (kể cả biên) trong mặt phẳng tọa độ $Oxy$, trong đó $O$ là gốc tọa độ. Tính diện tích của miền tứ giác $OABC$."
 ],
 "0101-17": [
  "Một người kéo một thùng hàng chuyển động thẳng đều trên mặt sàn nằm ngang một quãng đường dài $15$ m bằng một sợi dây hợp với phương ngang một góc $60^{\\circ}$. Biết lực kéo của sợi dây có độ lớn không đổi bằng $80$ N. Tính công cơ học (đơn vị: Jun) mà lực kéo thực hiện được trên quãng đường đó."
 ],
 "0101-18": [
  "Một xưởng thủ công mỹ nghệ dự định sản xuất hai loại sản phẩm: giỏ mây và đèn tre. Định mức nguyên liệu, thời gian gia công cho mỗi sản phẩm, trữ lượng hiện có và lợi nhuận thu được cho ở bảng sau:\n|Định mức|Giỏ mây|Đèn tre|Trữ lượng tối đa|\n|Mây tre (kg/sản phẩm)|2|1|100|\n|Thời gian (giờ/sản phẩm)|1|2|110|\n|Lợi nhuận (nghìn đồng/sản phẩm)|40|30|–|\nHỏi xưởng nên sản xuất mỗi loại bao nhiêu sản phẩm để thu được tổng lợi nhuận lớn nhất?"
 ],
 "0101-19": [
  "Để đo chiều cao $CD$ của một ngọn tháp cổ (với $D$ là chân tháp không thể đến trực tiếp), người ta chọn hai điểm $A$, $B$ thẳng hàng với $D$ trên mặt đất nằm ngang sao cho $AB=40$ m (như hình vẽ). Tại $A$ và $B$, người ta đo được các góc nâng lên đỉnh $C$ lần lượt là $\\widehat{CAD}=30^{\\circ}$ và $\\widehat{CBD}=45^{\\circ}$. Tính chiều cao $CD$ của ngọn tháp (kết quả làm tròn đến hàng phần mười của mét)."
 ],
 "0101-20": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có các đỉnh $A(2;6)$, $B(-1;-3)$ và $C(6;-2).$ Tìm tọa độ tâm $I$ của đường tròn ngoại tiếp tam giác $ABC$ và tính bán kính $R$ của đường tròn đó."
 ],
 "0102-01": [
  "Mệnh đề nào sau đây là mệnh đề phủ định của mệnh đề $P$: \"$\\forall x\\in\\mathbb{R},x^{2} + 1 > 0$\"?",
  "$\\exists x\\in\\mathbb{R},x^{2} + 1 \\leq 0$.",
  "$\\forall x\\in\\mathbb{R},x^{2} + 1 \\leq 0$.",
  "$\\exists x\\in\\mathbb{R},x^{2} + 1 < 0$.",
  "$\\forall x\\in\\mathbb{R},x^{2} + 1 < 0$."
 ],
 "0102-02": [
  "Cho hai tập hợp $\\left. \\ A = ( - 3;2 \\right\\rbrack$ và $\\left. \\ B = \\lbrack 0;5 \\right)$. Khẳng định nào sau đây là đúng?",
  "$\\left. \\ A \\cap B = \\lbrack - 3;5 \\right)$.",
  "$A \\cap B = ( - 3;0)$.",
  "$A \\cap B = (2;5)$.",
  "$A \\cap B = \\lbrack 0;2\\rbrack$."
 ],
 "0102-03": [
  "Điểm nào sau đây thuộc miền nghiệm của bất phương trình $2x - y + 3 > 0$?",
  "$B(1;6)$",
  "$A( - 2;0)$.",
  "$O(0;0)$..",
  "$C(0;4)$."
 ],
 "0102-04": [
  "Điểm $M(1;2)$ thuộc miền nghiệm của hệ bất phương trình nào sau đây?",
  "$\\left\\{ \\begin{array}{r} x - y > 0 \\\\ x + 2y - 1 < 0 \\end{array} \\right.$",
  "$\\left\\{ \\begin{array}{r} x + y - 2 < 0 \\\\ x - y + 2 \\geq 0 \\end{array} \\right.$",
  "$\\left\\{ \\begin{array}{r} x + y - 4 \\geq 0 \\\\ 2x - y > 0 \\end{array} \\right.$",
  "$\\left\\{ \\begin{array}{r} x + y - 2 \\geq 0 \\\\ x - y + 2 \\geq 0 \\end{array} \\right.$"
 ],
 "0102-05": [
  "Giá trị của $\\cos 150^{\\circ}$ bằng bao nhiêu?",
  "$\\frac{\\sqrt{3}}{2}$.",
  "$- \\frac{\\sqrt{3}}{2}$.",
  "$\\frac{1}{2}$.",
  "$- \\frac{1}{2}$."
 ],
 "0102-06": [
  "Cho tam giác $ABC$ có $AB = 6,AC = 8$ và $\\widehat{A} = 60^{\\circ}$. Độ dài cạnh $BC$ bằng:",
  "$BC = 2\\sqrt{13}$.",
  "$BC = 10$.",
  "$BC = 2\\sqrt{37}$.",
  "$BC = \\sqrt{149}$."
 ],
 "0102-07": [
  "Cho hình bình hành $ABCD$ tâm $O$. Vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?",
  "$\\overrightarrow{CD}$.",
  "$\\overrightarrow{BA}$.",
  "$\\overrightarrow{DC}$.",
  "$\\overrightarrow{BC}$."
 ],
 "0102-08": [
  "Trong mặt phẳng toạ độ $Oxy$, cho vectơ $\\overrightarrow{u} = 3\\overrightarrow{i} - 4\\overrightarrow{j}$. Toạ độ của vectơ $\\overrightarrow{u}$ là:",
  "$\\overrightarrow{u} = ( - 4;3)$.",
  "$\\overrightarrow{u} = (3; - 4)$.",
  "$\\overrightarrow{u} = (3;4)$.",
  "$\\overrightarrow{u} = ( - 3; - 4)$."
 ],
 "0102-09": [
  "Cho tam giác $ABC$ đều cạnh $a$. Độ dài của vectơ tổng $\\overrightarrow{AB} + \\overrightarrow{AC}$ bằng:",
  "$a\\sqrt{3}$.",
  "$\\frac{a\\sqrt{3}}{2}$.",
  "$2a$.",
  "$a$."
 ],
 "0102-10": [
  "Trong mặt phẳng toạ độ $Oxy$, cho hai vectơ $\\overrightarrow{a} = (2; - 1)$ và $\\overrightarrow{b} = (3;4)$. Tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b}$ bằng:",
  "$10$.",
  "$\\sqrt{5}$.",
  "$- 2$.",
  "$2$"
 ],
 "0102-11": [
  "Cho số gần đúng $a = 2374802$ với độ chính xác $d = 100$. Số quy tròn của số $a$ là:",
  "$2374800$.",
  "$2375000$.",
  "$2374000$.",
  "$2380000$."
 ],
 "0102-12": [
  "Điểm kiểm tra thường xuyên môn Toán của một học sinh lớp 10 trường PT Thực hành Sư phạm gồm các điểm: $7;8;9;6;8;10;8$. Số trung bình cộng của mẫu số liệu trên bằng:",
  "$8,2$.",
  "$7,8$.",
  "$8,0$.",
  "$8,5$."
 ],
 "0102-13": [
  "Cho hai tập hợp $\\left. \\ A = \\lbrack - 2;4 \\right)$ và $\\left. \\ B = (m;m + 3 \\right\\rbrack$ với $m$ là tham số thực. Xét tính đúng hoặc sai của các mệnh đề sau:",
  "Khi $m = 1$, tập hợp $B$ là nửa khoảng $(1;4\\rbrack$.",
  "Khi $m = 1$, ta có $A \\cap B = (1;4)$.",
  "Khi $m = - 1$, tập hợp $A \\cup B$ có đúng 5 phần tử là các số nguyên.",
  "Tất cả các giá trị của tham số $m$ để tập hợp $B$ là tập con của tập hợp $A$ ($B \\subset A$) là $- 2 \\leq m < 1$."
 ],
 "0102-14": [
  "Cho tam giác $ABC$ có độ dài các cạnh là $a = BC = 7$, $b = CA = 8$ và $c = AB = 5$. Xét tính đúng hoặc sai của các mệnh đề sau:",
  "Nửa chu vi của tam giác $ABC$ là $p = 10$.",
  "Góc $\\widehat{A}$ của tam giác $ABC$ có số đo bằng $60^{\\circ}$.",
  "Diện tích của tam giác $ABC$ là $S = 10\\sqrt{3}$.",
  "Bán kính đường tròn ngoại tiếp $R$ của tam giác $ABC$ là $R = \\frac{7\\sqrt{3}}{6}$."
 ],
 "0102-15": [
  "Trong mặt phẳng toạ độ $Oxy$, cho tam giác $ABC$ có toạ độ ba đỉnh là $A(1;3)$, $B( - 2; - 1)$ và $C(5;0)$. Xét tính đúng hoặc sai của các mệnh đề sau:",
  "Toạ độ trọng tâm $G$ của tam giác $ABC$ là $G\\left( \\frac{4}{3};\\frac{2}{3} \\right)$.",
  "Vectơ $\\overrightarrow{AB} = ( - 3; - 4)$ và độ dài cạnh $AB = 5$.",
  "Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$, suy ra tam giác $ABC$ vuông tại $A$.",
  "Toạ độ điểm $D$ để tứ giác $ABCD$ là hình bình hành là $D(2; - 4)$."
 ],
 "0102-16": [
  "Trong mặt phẳng toạ độ $Oxy$, cho tam giác $ABC$ có toạ độ các đỉnh là $A(1;2)$, $B(5;3)$ và $C(0;7)$. Tính diện tích $S$ của tam giác $ABC$ (kết quả viết dưới dạng số thập phân)."
 ],
 "0102-17": [
  "Để theo dõi tiến độ tự học của học sinh, giáo viên ghi nhận thời gian (tính bằng phút) hoàn thành một bài luyện tập trực tuyến của 8 học sinh câu lạc bộ Toán trường PT Thực hành Sư phạm như sau: $15;25;25;28;30;35;40;45$. Tính khoảng tứ phân vị $\\Delta_{Q} = Q_{3} - Q_{1}$ của mẫu số liệu trên (kết quả viết dưới dạng số thập phân)."
 ],
 "0102-18": [
  "(1,0 điểm). Một phân xưởng thủ công mỹ nghệ của nhóm cựu học sinh trường PT Thực hành Sư Phạm dự kiến sản xuất hai loại sản phẩm lưu niệm: loại I và loại II để gây quỹ khuyến học (số lượng mỗi loại sản phẩm là số tự nhiên). Để sản xuất một sản phẩm loại I cần 2 kg nguyên liệu và 1 giờ công lao động, đem lại tiền lãi 40 nghìn đồng. Để sản xuất một sản phẩm loại II cần 1 kg nguyên liệu và 2 giờ công lao động, đem lại tiền lãi 30 nghìn đồng. Hiện phân xưởng có tối đa 80 kg nguyên liệu và tổng thời gian công không quá 100 giờ. Hỏi phân xưởng cần sản xuất bao nhiêu sản phẩm mỗi loại để thu được tổng số tiền lãi lớn nhất?"
 ],
 "0102-19": [
  "(1,0 điểm). Để đo khoảng cách giữa hai vị trí $A$ và $B$ nằm ở hai bên bờ một khúc sông Tiền (thuộc tỉnh An Giang) mà không thể đo trực tiếp, nhóm học sinh chọn một vị trí quan sát $C$ ở cùng bờ sông với $A$. Từ $C$, nhóm đo được khoảng cách $AC = 120\\text{~m}$, các góc ngắm $\\widehat{CAB} = 65^{\\circ}$ và $\\widehat{ACB} = 75^{\\circ}$ (như hình vẽ bên dưới). Tính khoảng cách giữa hai vị trí $A$ và $B$ (kết quả làm tròn đến hàng đơn vị theo mét)."
 ],
 "0102-20": [
  "(1,0 điểm). Trong mặt phẳng toạ độ $Oxy$, cho tam giác $ABC$ có toạ độ ba đỉnh là $A( - 1;2)$, $B(3;0)$ và $C(1;4)$. a) (0,75 điểm) Tìm toạ độ điểm $M$ trên cạnh $BC$ sao cho $MB = 2MC$. b) (0,25 điểm) Tìm toạ độ điểm $N$ thuộc trục hoành $Ox$ sao cho độ dài của vectơ $\\overrightarrow{NA} + \\overrightarrow{NB} + \\overrightarrow{NC}$ đạt giá trị nhỏ nhất."
 ],
 "0201-01": [
  "Câu nào sau đây không phải là mệnh đề?",
  "$8$ là số chính phương.",
  "Buồn ngủ quá!",
  "Băng Cốc là thủ đô của Mianma.",
  "Hình thoi có hai đường chéo vuông góc với nhau."
 ],
 "0201-02": [
  "Cho tập hợp $A = \\left\\{ \\left. \\ x\\mathbb{\\in N} \\right|x \\leq 3 \\right\\}$. Hãy viết lại tập hợp $A$ bằng cách liệt kê các phần tử.",
  "$A=\\left\\{1 ;2\\right\\}$.",
  "$A=\\left\\{0;1;2;3 \\right\\}$.",
  "$A=\\varnothing$.",
  "$A=\\left\\{0;1;2 \\right\\}$."
 ],
 "0201-03": [
  "Trong hệ trục tọa độ $Oxy$, điểm $M\\left(-2;3\\right)$ thuộc miền nghiệm của bất phương trình nào sau đây?",
  "$x+y>1$.",
  "$2x+y>-1$.",
  "$x+2y\\le 2$.",
  "$x-y<0$."
 ],
 "0201-04": [
  "Hệ bất phương trình nào dưới đây không phải là hệ bất phương trình bậc nhất hai ẩn $x$ và $y$?",
  "$\\left\\{\\begin{gathered}-3x+2y>0\\\\x-y>1\\end{gathered}\\right..$",
  "$\\left\\{\\begin{gathered}x+y>0\\\\x-5y>1\\end{gathered}\\right..$",
  "$\\left\\{\\begin{gathered}2x+3y>10\\\\x-4y<1\\end{gathered}\\right..$",
  "$\\left\\{\\begin{gathered}x^{2}+y>-2\\\\x-y<5\\end{gathered}\\right..$"
 ],
 "0201-05": [
  "Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{a}=-2\\vec{j}$. Khi đó tọa độ vectơ $\\vec{a}$ là",
  "$\\vec{a}=\\left(-2;0\\right)$.",
  "$\\vec{a}=\\left(2;0\\right)$.",
  "$\\vec{a}=\\left(-2;-2\\right)$.",
  "$\\vec{a}=\\left(0;-2\\right)$."
 ],
 "0201-06": [
  "Trong mặt phẳng tọa độ $Oxy$, cho điểm $M\\left(1;3\\right)$. Tọa độ của vectơ $\\overrightarrow{OM}$ là",
  "$\\overrightarrow{OM}=\\left(1;3\\right)$.",
  "$\\overrightarrow{OM}=\\left(-1;-3\\right)$.",
  "$\\overrightarrow{OM}=\\left(1;-3\\right)$.",
  "$\\overrightarrow{OM}=\\left(-1;3\\right)$."
 ],
 "0201-07": [
  "Giá trị $\\cos 45^{\\circ}+\\sin 45^{\\circ}$ bằng bao nhiêu?",
  "$\\sqrt{2}$.",
  "$\\sqrt{3}$.",
  "$0$.",
  "$1$."
 ],
 "0201-08": [
  "Cho tam giác $ABC$, $BC=a,CA=b,AB=c$. Chọn khẳng định sai trong các khẳng định sau:",
  "$a^{2}=b^{2}+c^{2}-2bc.\\cos A$.",
  "$b^{2}=a^{2}+c^{2}-2ac.\\cos B$.",
  "$a^{2}-b^{2}-c^{2}=2bc.\\cos A$.",
  "$\\cos A=\\frac{b^{2}+c^{2}-a^{2}}{2bc}$."
 ],
 "0201-09": [
  "Cho hình thoi $ABCD$. Vectơ nào sau đây bằng $\\overrightarrow{DA}$?",
  "$\\overrightarrow{DC}$.",
  "$\\overrightarrow{AB}$.",
  "$\\overrightarrow{CB}$.",
  "$\\overrightarrow{BC}$."
 ],
 "0201-10": [
  "Cho bốn điểm $A, B, C, D$. Tính tổng $\\overrightarrow{AB}+\\overrightarrow{CD}+\\overrightarrow{BC}$",
  "$\\overrightarrow{DA}.$",
  "$\\overrightarrow{AB}.$",
  "$\\overrightarrow{AC}.$",
  "$\\overrightarrow{AD}.$"
 ],
 "0201-11": [
  "Cho hai điểm $A(1;2)$ và $B(3;4)$. Tọa độ trung điểm $M$ của đoạn $AB$ là:",
  "$M(2;3)$.",
  "$M(2;-3)$.",
  "$M(-2;3)$.",
  "$M(-3;2)$."
 ],
 "0201-12": [
  "Cho hình vuông $ABCD$ cạnh bằng $a$. Giá trị $\\overrightarrow{AB}.\\overrightarrow{BC}$ bằng",
  "$a^{2}$.",
  "$-a^{2}$.",
  "$0$.",
  "$2a^{2}$."
 ],
 "0201-13": [
  "Một xưởng sơn dự định sản xuất hai loại sơn là sơn nội thất và sơn ngoài trời. Nguyên liệu để sản xuất gồm hai loại A và B với trữ lượng lần lượt là $6$ tấn và $8$ tấn. Để sản xuất một tấn sơn nội thất cần $2$ tấn nguyên liệu A và $1$ tấn nguyên liệu B. Để sản xuất một tấn sơn ngoài trời cần $1$ tấn nguyên liệu A và $2$ tấn nguyên liệu B. Kết quả nghiên cứu thị trường cho thấy nhu cầu sơn nội thất không quá $2$ tấn và không nhiều hơn nhu cầu sơn ngoài trời $1$ tấn. Giá bán một tấn sơn nội thất là $60$ triệu đồng, một tấn sơn ngoài trời là $30$ triệu đồng (giả sử rằng số sơn sản xuất ra đều được bán hết).",
  "Gọi $x;y$ lần lượt là số tấn sơn nội thất và sơn ngoài trời cần sản xuất. Khi đó $x\\ge 0,y\\ge 0$.",
  "Biểu thức doanh thu $F\\left(x,y\\right)=30x+60y$ (triệu đồng).",
  "Doanh thu lớn nhất của xưởng là $180$ triệu đồng.",
  "Trong các phương án sản xuất đem lại doanh thu lớn nhất, biết rằng tổng số lượng sơn cả hai loại dự định sản xuất không quá $4,5$ tấn. Khi đó lượng sơn nội thất cần sản xuất ít nhất là $1,4$ tấn."
 ],
 "0201-14": [
  "Ông An có một hồ nước hình chữ nhật $ABCD$ với độ dài $AB = 140\\text{~m}$, $AD = 50\\text{~m}$. Trên bờ $AB$, ông đặt một trạm bơm nước tại điểm $E$ cách đỉnh $A$ một khoảng $10\\text{~m}$; trên bờ $CD$, ông đặt một van xả nước tại điểm $F$ cách đỉnh $C$ một khoảng $30\\text{~m}$. Để thuận tiện cho việc theo dõi, người ta gắn hệ trục tọa độ $Oxy$ sao cho gốc $O$ trùng với đỉnh $A$, tia $Ox$ trùng với tia $AB$, tia $Oy$ trùng với tia $AD$ (đơn vị trên mỗi trục là mét). Hãy cho biết tính đúng sai của các khẳng định sau:",
  "Tọa độ của điểm $B(140;0)$ và $D(0;50)$.",
  "Tọa độ vectơ $\\overrightarrow{AE} = (10;0)$ và $\\overrightarrow{AF} = (110;50)$.",
  "Chiều dài đường ống dẫn nước nối thẳng từ trạm bơm $E$ đến van xả $F$ bằng $110\\text{~m}$.",
  "Ông An muốn đặt thêm một cảm biến cảnh báo mực nước tại vị trí $M$ trên mặt hồ (cách bờ $AB$ một khoảng $20\\text{~m}$) sao cho ba điểm $E,M,F$ thẳng hàng để thuận tiện đi dây cáp dọc theo đường ống. Khi đó, khoảng cách từ cảm biến $M$ đến bờ $AD$ bằng $50\\text{~m}$."
 ],
 "0201-15": [
  "Mẫu số liệu sau ghi rõ số bàn thắng của hai đội tuyển Việt Nam và Thái Lan trong một năm dương lịch khi thi đấu với các đội bóng khác ở khu vực. Số bàn thắng đội tuyển Việt Nam: $\\begin{matrix}4&3&2&1&6&2&3&3&2&2&3&5\\end{matrix}$. Số bàn thắng đội tuyển Thái Lan: $\\begin{matrix}6&8&0&0&3&4&3&2&3&1&1&5\\end{matrix}$. Khi đó:",
  "Cỡ mẫu số liệu về số bàn thắng của đội tuyển Việt Nam là 12.",
  "Khoảng biến thiên của mẫu số liệu về số bàn thắng của đội tuyển Việt Nam là 5.",
  "Số bàn thắng trung bình trong mỗi trận đấu của đội tuyển Việt Nam nhiều hơn số bàn thắng trung bình trong mỗi trận đấu của đội tuyển Thái Lan.",
  "Tứ phân vị thứ nhất của mẫu số liệu về số bàn thắng của đội tuyển Việt Nam là 2."
 ],
 "0201-16": [
  "Một con tàu đang di chuyển trên biển từ cảng $A$ đến cảng $B$ với vận tốc được biểu diễn bởi véc tơ $\\vec{u}=\\left(10 ; 12\\right)$. Đồng thời trên biển có một cơn gió đang thổi với vận tốc được biểu diễn bởi véc tơ $\\vec{v}=\\left(8 ; -6\\right)$. Góc giữa hướng di chuyển của con tàu và hướng gió là bao nhiêu độ (kết quả làm tròn đến hàng đơn vị)."
 ],
 "0201-17": [
  "Một con tàu chở hàng $A$ đang đi từ hướng đông sang hướng tây với tốc độ $20$ hải lí/giờ. Cùng lúc đó, một con tàu chở khách $B$ đang đi từ hướng tây sang hướng đông với tốc độ $80$ hải lí/giờ. Gọi $\\vec{a}$, $\\vec{b}$ lần lượt là các vectơ vận tốc của tàu $A$ và tàu $B$. Biết rằng $\\vec{b}=k\\cdot \\vec{a}$, tính giá trị của $k$."
 ],
 "0201-18": [
  "Lớp 10A có $31$ học sinh, học sinh nào cũng tham gia ít nhất một trong hai đội bóng đá hoặc bóng chuyền. Số học sinh tham gia đội bóng đá là $19$, số học sinh tham gia đội bóng chuyền là $16$. Hỏi có bao nhiêu học sinh tham gia đồng thời cả hai đội bóng đá và bóng chuyền?"
 ],
 "0201-19": [
  "Thời gian chạy 50m của một nhóm học sinh được ghi lại trong bảng dưới đây:\n|Thời gian (giây)|8,3|8,4|8,5|8,7|8,8|\n|Số học sinh|2|3|9|5|1|\na) Số học sinh được khảo sát là bao nhiêu? b) Hỏi trung bình mỗi học sinh chạy 50m hết bao lâu?"
 ],
 "0201-20": [
  "Di tích danh thắng Núi Đá Dựng - Hà Tiên, Kiên Giang (An Giang hiện nay) có chiều cao AH = h(m) (Tham khảo hình sau). Để đo chiều cao của Núi người ta chọn hai điểm B,C thẳng hàng với chân H của Núi, B và C cách nhau 118 (m). Sử dụng giác kế, từ C và B tương ứng nhìn thấy đỉnh A của Núi dưới các góc $\\alpha = 30^{\\circ};\\beta = 60^{\\circ}$ so với phương nằm ngang. Tính chiều cao h của Núi Đá Dựng."
 ],
 "0301-01": [
  "Cho góc $\\alpha$. Khẳng định nào sau đây là đúng?",
  "$\\sin \\left(180^{\\circ}-\\alpha \\right)=\\sin \\alpha$.",
  "$\\tan \\left(180^{\\circ}-\\alpha \\right)=\\tan \\alpha$",
  "$\\cot \\left(180^{\\circ}-\\alpha \\right)=\\cot \\alpha$",
  "$\\cos \\left(180^{\\circ}-\\alpha \\right)=\\cos \\alpha$"
 ],
 "0301-02": [
  "Cho ba điểm phân biệt $A,B,C$. Trong các khẳng định sau, khẳng định nào sai?",
  "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$\\overrightarrow{AC}+\\overrightarrow{CB}=\\overrightarrow{AB}$.",
  "$\\overrightarrow{BC}+\\overrightarrow{CA}=\\overrightarrow{BA}$.",
  "$\\overrightarrow{CB}+\\overrightarrow{AC}=\\overrightarrow{BA}$."
 ],
 "0301-03": [
  "Cho $A=\\{1;5;8\\},B=\\{0;5;9\\}$. Tập $A\\cap B$ bằng:",
  "$\\{0;1;5;8;9\\}$.",
  "$\\{1;8\\}$.",
  "$\\{0;9\\}$.",
  "$\\{5\\}$."
 ],
 "0301-04": [
  "Trong các đẳng thức sau đây, đẳng thức nào đúng?",
  "$\\sin 60^{\\circ}=\\frac{\\sqrt{3}}{3}$.",
  "$\\cos 60^{\\circ}=\\frac{1}{2}$.",
  "$\\tan 60^{\\circ}=\\frac{1}{\\sqrt{3}}$.",
  "$\\cot 60^{\\circ}=-\\sqrt{3}$."
 ],
 "0301-05": [
  "Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A\\left(1;2\\right)$, $B\\left(3;m\\right)$ và $C\\left(5;8\\right)$. Để ba điểm $A$, $B$, $C$ thẳng hàng thì giá trị của $m$ là:",
  "$m=4$",
  "$m=5$",
  "$m=6$",
  "$m=7$"
 ],
 "0301-06": [
  "Cho tam giác $ABC$, mệnh đề nào sau đây đúng?",
  "$a^{2}=b^{2}+c^{2}-2bc\\cos C$.",
  "$a^{2}=b^{2}+c^{2}+2bc\\cos A$.",
  "$a^{2}=b^{2}+c^{2}-2bc\\cos A$.",
  "$a^{2}=b^{2}+c^{2}-2bc\\cos B$."
 ],
 "0301-07": [
  "Cho bất phương trình bậc nhất hai ẩn $x-2y\\ge 5$. Cặp $\\left(x;y\\right)$ nào sau đây là một nghiệm của bất phương trình trên ?",
  "$\\left(x;y\\right)=\\left(1;1\\right).$",
  "$\\left(x;y\\right)=\\left(1;-6\\right).$",
  "$\\left(x;y\\right)=\\left(0;-1\\right).$",
  "$\\left(x;y\\right)=\\left(-1;1\\right).$"
 ],
 "0301-08": [
  "Số quy tròn đến hàng phần nghìn của số $\\sqrt{13}$ là",
  "$3,606$.",
  "$3,605$.",
  "$3,6056$.",
  "$3,6055$."
 ],
 "0301-09": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ với các đỉnh $A\\left(0;0\\right)$, $B\\left(4;0\\right)$ và $C\\left(2;2\\sqrt{3}\\right)$. Tính số đo góc $B$ của tam giác $ABC$.",
  "$30^{\\circ}$.",
  "$45^{\\circ}$.",
  "$60^{\\circ}$.",
  "$90^{\\circ}$."
 ],
 "0301-10": [
  "Phương sai của mẫu số liệu $2, 4, 6, 8, 10$ là",
  "$3,8$",
  "$8$",
  "$20$",
  "$40$"
 ],
 "0301-11": [
  "Cho $A=\\left(-1;5\\right],B=\\left(2;7\\right)$. Tìm $A\\cup B$.",
  "$\\left(-1;2\\right]$.",
  "$\\left(2;5\\right]$.",
  "$\\left(-1;7\\right)$.",
  "$\\left(-1;2\\right)$."
 ],
 "0301-12": [
  "Thời gian làm một bài toán của một số học sinh được giáo viên ghi lại ở bảng sau:\n|Thời gian (phút)|8|9|10|11|12|\n|Tần số|2|5|7|5|1|\nTính thời gian làm bài trung bình của mỗi học sinh.",
  "$10$ phút.",
  "$9,8$ phút.",
  "$9,9$ phút.",
  "$10,1$ phút."
 ],
 "0301-13": [
  "Trong mặt phẳng toạ độ $Oxy$, cho hình bình hành $ABCD$ có $A(2;-3);B(5;-2)$ và $\\overrightarrow{OC}=4\\overrightarrow{i}+\\overrightarrow{j}$.",
  "Toạ độ điểm $C(4;1)$.",
  "Toạ độ vectơ $\\overrightarrow{AB}=\\left(3;-5\\right).$",
  "Toạ độ điểm $D\\left(1;-4\\right).$",
  "Có hai điểm $M$ thuộc tia $Ox$ để tam giác $ABM$ là tam giác vuông."
 ],
 "0301-14": [
  "Một cửa hàng bán gạo, thống kê số kilôgam gạo mà cửa hàng bán mỗi ngày, được bảng sau đây:\n|Số kg gạo|100|120|130|160|180|200|250|\n|Tần số|7|4|2|8|3|2|4|",
  "Số ngày được thống kê là 30.",
  "Số kg gạo bán được nhiều ngày nhất là 160.",
  "Trung bình mỗi ngày cửa hàng đó bán được ít hơn 155 kg.",
  "Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) là 48,14."
 ],
 "0301-15": [
  "Cho bất phương trình $3x-2y\\ge -6$ (1).",
  "Đường thẳng $3x-2y=-6$ đi qua hai điểm $\\left(0;3\\right)$ và $\\left(0;-2\\right)$.",
  "Cặp số $\\left(0;0\\right)$ là một nghiệm của bất phương trình (1).",
  "Phần không bị gạch chéo (kể cả bờ) trong hình vẽ bên dưới là miền nghiệm của bất phương trình (1)",
  "Hệ bất phương trình $\\left\\{\\begin{gathered}3x-2y\\ge -6\\\\x\\le 0\\\\y\\ge 0\\end{gathered}\\right.$ có miền nghiệm là một tam giác."
 ],
 "0301-16": [
  "Cho hai lực $\\overrightarrow{F_{1}}=\\overrightarrow{ME}, \\overrightarrow{F_{2}}=\\overrightarrow{MF}$ cùng tác dụng vào một vật tại điểm M. Biết cường độ hai lực $\\overrightarrow{F_{1}}, \\overrightarrow{F_{2}}$ tương ứng là 150 N và 190 N và góc hợp bởi $\\overrightarrow{F_{1}}$ và $\\overrightarrow{F_{2}}$ bằng $60^{\\circ}$. Khi đó cường độ lực tổng hợp tác động vào vật là bao nhiêu ? Kết quả được làm tròn đến chữ số hàng đơn vị."
 ],
 "0301-17": [
  "Thiết kế mặt cắt của lề đường dành cho xe buýt không người lái được thể hiện trong hình bên. Mảnh kim loại CD được đặt vào bê tông và được sử dụng để điều khiển hướng và tốc độ của xe buýt. Tính chiều rộng của thanh kim loại (Kết quả làm tròn đến hàng đơn vị)."
 ],
 "0301-18": [
  "Cho hai tập hợp $A=\\left\\{0;1;2;3;4\\right\\}$ và $B=\\left\\{x\\in \\mathbb{Z} \\left|-2<x\\le 2\\right.\\right\\}$. Tìm $A\\cap B$, $A\\cup B$ và $A\\setminus B$."
 ],
 "0301-19": [
  "Trong mặt phẳng toạ độ $Oxy$, cho hai điểm $A\\left(-1;3\\right)$ và $B\\left(2;5\\right)$. a) Tìm toạ độ của vectơ $\\overrightarrow{BA}$. b) Tìm toạ độ trung điểm của đoạn thẳng $OB$."
 ],
 "0301-20": [
  "Cho tam giác $ABC$ có cạnh $AB=6 cm$; $AC=8 cm$ và $\\widehat{BAC}=60^{\\circ}$. Tính độ dài cạnh còn lại của tam giác $ABC.$"
 ],
 "0401-01": [
  "Phát biểu nào sau đây là một mệnh đề toán học?",
  "Hôm nay trời đẹp quá!",
  "Bạn có thích học môn Toán không?",
  "Số $15$ là một số nguyên tố.",
  "Hãy giải phương trình $x^{2}\\ - \\ 4\\ = \\ 0$."
 ],
 "0401-02": [
  "Cho hai tập hợp $A\\ = \\ \\lbrack - 2;\\ 4)$ và $B\\ = \\ (1;\\ 6\\rbrack$. Tập hợp $A\\ \\backslash\\ B$ bằng tập hợp nào sau đây?",
  "$\\lbrack - 2;\\ 1\\rbrack$",
  "$\\lbrack - 2;\\ 1)$",
  "$(1;\\ 4)$",
  "$\\lbrack 4;\\ 6\\rbrack$"
 ],
 "0401-03": [
  "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
  "$x^{2}\\ + \\ 2y\\ > \\ 3$",
  "$3x\\ - \\ 5y\\ \\leq \\ 10$",
  "$2x\\ + \\ 3y\\ - \\ z\\ < \\ 1$",
  "$xy\\ - \\ y\\ \\geq \\ 4$"
 ],
 "0401-04": [
  "Cho góc $\\alpha$ thỏa mãn $90{^\\circ}\\ < \\ \\alpha\\ < \\ 180{^\\circ}$. Khẳng định nào sau đây đúng?",
  "$\\sin \\ \\alpha\\ < \\ 0$",
  "$\\cos \\ \\alpha\\ > \\ 0$",
  "$\\tan \\ \\alpha\\ > \\ 0$",
  "$\\cot \\ \\alpha\\ < \\ 0$"
 ],
 "0401-05": [
  "Cho tam giác $ABC$ có $BC\\ = \\ a,\\ AC\\ = \\ b,\\ AB\\ = \\ c$. Mệnh đề nào sau đây đúng?",
  "$a^{2}\\ = \\ b^{2}\\ + \\ c^{2}\\ + \\ 2bc\\ \\cos \\ A$",
  "$a^{2}\\ = \\ b^{2}\\ + \\ c^{2}\\ - \\ 2bc\\ \\cos \\ A$",
  "$a^{2}\\ = \\ b^{2}\\ + \\ c^{2}\\ - \\ bc\\ \\cos \\ A$",
  "$a^{2}\\ = \\ b^{2}\\ - \\ c^{2}\\ - \\ 2bc\\ \\cos \\ A$"
 ],
 "0401-06": [
  "Cho hình bình hành $ABCD$. Vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?",
  "$\\overrightarrow{CD}$",
  "$\\overrightarrow{DC}$",
  "$\\overrightarrow{AD}$",
  "$\\overrightarrow{BC}$"
 ],
 "0401-07": [
  "Cho ba điểm phân biệt $A,\\ B,\\ C$ tùy ý. Đẳng thức nào sau đây đúng?",
  "$\\overrightarrow{AB}\\ + \\ \\overrightarrow{BC}\\ = \\ \\overrightarrow{CA}$",
  "$\\overrightarrow{AB}\\ - \\ \\overrightarrow{AC}\\ = \\ \\overrightarrow{BC}$",
  "$\\overrightarrow{AB}\\ + \\ \\overrightarrow{BC}\\ = \\ \\overrightarrow{AC}$",
  "$\\overrightarrow{AC}\\ + \\ \\overrightarrow{BC}\\ = \\ \\overrightarrow{AB}$"
 ],
 "0401-08": [
  "Cho đoạn thẳng $AB$ có trung điểm là $I$. Khẳng định nào sau đây đúng?",
  "$\\overrightarrow{IA}\\ = \\ \\overrightarrow{IB}$",
  "$\\overrightarrow{AB}\\ = \\ 2\\overrightarrow{IA}$",
  "$\\overrightarrow{AI}\\ = \\ - \\frac{1}{2}\\overrightarrow{AB}$",
  "$\\overrightarrow{AB}\\ = \\ 2\\overrightarrow{AI}$"
 ],
 "0401-09": [
  "Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(2;\\ - 3)$ và $B( - 1;\\ 4)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là",
  "$( - 3;\\ 7)$",
  "$(3;\\ - 7)$",
  "$(1;\\ 1)$",
  "$( - 3;\\ 1)$"
 ],
 "0401-10": [
  "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\overrightarrow{u}\\ = \\ (2;\\ - 1)$ và $\\overrightarrow{v}\\ = \\ (3;\\ 4)$. Giá trị của tích vô hướng $\\overrightarrow{u}\\ \\cdot \\ \\overrightarrow{v}$ bằng",
  "$10$",
  "$2$",
  "$- 2$",
  "$5$"
 ],
 "0401-11": [
  "Điểm kiểm tra $15$ phút môn Toán của một nhóm $8$ học sinh được ghi lại như sau: $7;\\ 8;\\ 6;\\ 9;\\ 8;\\ 10;\\ 7;\\ 9$. Số trung bình cộng của mẫu số liệu trên là",
  "$7,5$",
  "$8,0$",
  "$8,5$",
  "$7,8$"
 ],
 "0401-12": [
  "Cho mẫu số liệu thống kê gồm $7$ số liệu đã sắp xếp theo thứ tự không giảm: $12;\\ 15;\\ 18;\\ 20;\\ 24;\\ 27;\\ 35$. Tứ phân vị thứ nhất của mẫu số liệu trên bằng",
  "$23$",
  "$15$",
  "$12$",
  "$9$"
 ],
 "0401-13": [
  "Tam giác $ABC$ có $b=8,c=5,\\widehat{A}=60^{\\circ}$.",
  "Độ dài cạnh a bằng $49$",
  "Diện tích tam giác $ABC$ bằng $10\\sqrt{3}$",
  "Độ dài đường cao kẻ từ đỉnh B là $h_{b}=\\frac{5\\sqrt{3}}{2}$",
  "Bán kính đường tròn nội tiếp tam giác $ABC$ là $r=\\frac{\\sqrt{3}}{3}$"
 ],
 "0401-14": [
  "Cho tam giác $ABC$ có ba đỉnh $A\\left(1 ; 2\\right), B\\left(-2 ; 6\\right), C\\left(9 ; 8\\right)$. Khi đó:",
  "Tam giác $ABC$ vuông tại $A$.",
  "Tam giác $ABC$ có diện tích bằng 25 (đơn vị diện tích).",
  "Tâm đường tròn ngoại tiếp của tam giác $ABC$ có tọa độ là $\\left(\\frac{11}{2} ; 1\\right)$",
  "Điểm H thuộc $BC$ sao cho $AH$ ngắn nhất có tọa độ là $\\left(\\frac{1}{5} ; \\frac{3}{5}\\right)$"
 ],
 "0401-15": [
  "Bảng số liệu sau cho biết mức lương hàng năm của các cán bộ và nhân viên trong một công ty (đơn vị: nghìn đồng).\n|20910|76000|20350|20060|\n|21410|20110|21410|21360|\n|20350|21130|20960|125000|",
  "Mức lương lớn nhất là $76000$",
  "Mức lương trung bình các cán bộ nhân viên là: $\\overline{x}=34087,5$ (nghìn đồng).",
  "Số trung vị là: $21045$ (nghìn đồng).",
  "Có thể lấy mức lương bình quân làm giá trị đại diện."
 ],
 "0401-16": [
  "Cho hai tập hợp $A=\\left\\{1;2;4;5;7;9\\right\\}$ và $B=\\left\\{0;2;4;5;6;8\\right\\}$. Tập hợp $A\\cap B$ có bao nhiêu phần tử ?"
 ],
 "0401-17": [
  "Một người dùng một lực $\\vec{F}$ có độ lớn $90 N$ làm một vật dịch chuyển một đoạn $100 m$. Biết lực $\\vec{F}$ hợp với hướng dịch chuyển một góc $60^{\\circ}$. Tính công sinh ra bởi lực $\\vec{F}$ bằng $x (J)$. Số $x$ bằng bao nhiêu ? (Kết quả làm tròn đến hàng đơn vị)"
 ],
 "0401-18": [
  "(0,5 điểm). Cho hai tập hợp $A = \\lbrack - 2;5)$ và $B = (1;7\\rbrack$. Xác định các tập hợp $A \\cap B$ và $A\\setminus B$."
 ],
 "0401-19": [
  "(1,0 điểm). Cho hình bình hành $ABCD$. a) Chứng minh rằng với điểm $M$ bất kì, ta có: $\\overrightarrow{MA}+\\overrightarrow{MC}=\\overrightarrow{MB}+\\overrightarrow{MD}$. b) Biết $ABCD$ là hình chữ nhật có $AB = 3$, $AD = 4$. Tính độ dài các vectơ $\\overrightarrow{AB}+\\overrightarrow{AD}$."
 ],
 "0401-20": [
  "(0,5 điểm). Trên bản đồ quy hoạch một khu đô thị gắn hệ trục tọa độ $Oxy$ (đơn vị trên mỗi trục là $1km$), bốn trường học $A,B,C,\\ D$ được đặt tại các vị trí có tọa độ $A(1;2)$, $B(4;6)$ và $C(5; - 1)$. Tìm tọa độ điểm D để ABCD là hình bình hành."
 ],
 "0401-21": [
  "(1,0 điểm). Hai người ở cùng một bờ kênh dùng dây thừng kéo một chiếc thuyền nhỏ di chuyển thẳng dọc theo bờ kênh từ vị trí $A$ đến vị trí $B$ dài $50m$ bằng hai lực không đổi $\\overrightarrow{F_{1}}$ và $\\overrightarrow{F_{2}}$. Biết độ lớn hai lực lần lượt là $\\left|\\overrightarrow{F_{1}}\\right|=60 N$, $\\left|\\overrightarrow{F_{2}}\\right|=80 N$; phương của $\\overrightarrow{F_{1}}$ hợp với hướng dịch chuyển $\\overrightarrow{AB}$ một góc $30^{\\circ}$ và phương của $\\overrightarrow{F_{2}}$ hợp với hướng dịch chuyển $\\overrightarrow{AB}$ một góc $60^{\\circ}$. Tính tổng công do hai người sinh ra khi kéo thuyền từ $A$ đến $B$ và cho biết người nào đã sinh công lớn hơn, lớn hơn khoảng bao nhiêu Jun (làm tròn đến hàng đơn vị)?"
 ],
 "0402-01": [
  "(NB) Cho mệnh đề: “Nếu tam giác $ABC$ là tam giác đều thì tam giác $ABC$ là tam giác cân”. Mệnh đề đảo của mệnh đề trên là",
  "Nếu tam giác $ABC$ không là tam giác đều thì tam giác $ABC$ không là tam giác cân.",
  "Nếu tam giác $ABC$ không là tam giác cân thì tam giác $ABC$ không là tam giác đều.",
  "Tam giác $ABC$ là tam giác đều và tam giác $ABC$ là tam giác cân.",
  "Nếu tam giác $ABC$ là tam giác cân thì tam giác $ABC$ là tam giác đều."
 ],
 "0402-02": [
  "(TH) Mệnh đề phủ định của mệnh đề “$\\forall x\\in\\mathbb{R},\\ x^{2} + x + 1 > 0$” là",
  "$\\exists x\\in\\mathbb{R},\\ x^{2} + x + 1 < 0$.",
  "$\\exists x\\in\\mathbb{R},\\ x^{2} + x + 1 \\leq 0$.",
  "$\\forall x\\in\\mathbb{R},\\ x^{2} + x + 1 \\leq 0$.",
  "$\\exists x\\in\\mathbb{R},\\ x^{2} + x + 1 > 0$."
 ],
 "0402-03": [
  "(NB) Cho hai tập hợp $A = \\{ 1;2;3;4;5\\}$ và $B = \\{ 2;4;6;8\\}$. Tập hợp $A \\smallsetminus B$ là",
  "$\\{ 1;3;5\\}$.",
  "$\\{ 2;4\\}$.",
  "$\\{ 6;8\\}$.",
  "$\\{ 1;2;3;4;5;6;8\\}$."
 ],
 "0402-04": [
  "(NB) Điểm nào sau đây thuộc miền nghiệm của bất phương trình $x + 2y \\geq 4$?",
  "$(0;0)$.",
  "$(2;1)$.",
  "$(1;1)$.",
  "$(3;0)$."
 ],
 "0402-05": [
  "(NB) Miền tô màu (kể cả bờ) trong hình vẽ dưới đây là miền nghiệm của hệ bất phương trình nào?",
  "$\\left\\{ \\begin{matrix} x \\geq 0 \\\\ y \\geq 1 \\\\ 2x + y \\leq 5 \\end{matrix} \\right.$",
  "$\\left\\{ \\begin{matrix} x \\geq 0 \\\\ y \\leq 1 \\\\ 2x + y \\leq 5 \\end{matrix} \\right.$",
  "$\\left\\{ \\begin{matrix} x \\geq 0 \\\\ y \\geq 1 \\\\ 2x + y \\geq 5 \\end{matrix} \\right.$",
  "$\\left\\{ \\begin{matrix} x \\leq 0 \\\\ y \\geq 1 \\\\ 2x + y \\leq 5 \\end{matrix} \\right.$"
 ],
 "0402-06": [
  "(NB) Cho góc $\\alpha$ với $0^{\\circ} < \\alpha < 90^{\\circ}$. Khi đó $\\sin\\left( 90^{\\circ} - \\alpha \\right)$ bằng",
  "$\\sin\\alpha$.",
  "$- \\cos \\alpha$.",
  "$\\tan\\alpha$.",
  "$\\cos\\alpha$."
 ],
 "0402-07": [
  "(TH) Cho tam giác $ABC$ có $AB = 5$, $AC = 8$ và $\\widehat{BAC} = 60^{\\circ}$. Độ dài cạnh $BC$ bằng",
  "$49$.",
  "$7$.",
  "$\\sqrt{129}$.",
  "$6$."
 ],
 "0402-08": [
  "(NB) Cho hình vuông $ABCD$ cạnh $a$ (hình vẽ). Độ dài của vectơ $\\overrightarrow{AC}$ bằng",
  "$2a$.",
  "$a$.",
  "$\\frac{a\\sqrt{2}}{2}$.",
  "$a\\sqrt{2}$."
 ],
 "0402-09": [
  "(TH) Trong mặt phẳng $Oxy$, cho $\\overrightarrow{a} = (2;3)$ và $\\overrightarrow{b} = ( - 1;4)$. Tọa độ của vectơ $\\overrightarrow{u} = 2\\overrightarrow{a} - \\overrightarrow{b}$ là",
  "$(3;10)$.",
  "$(5; - 2)$.",
  "$(5;2)$.",
  "$(1;7)$."
 ],
 "0402-10": [
  "(NB) Trong mặt phẳng $Oxy$, cho $\\overrightarrow{a} = (2; - 1)$ và $\\overrightarrow{b} = (3;4)$. Tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b}$ bằng",
  "$10$.",
  "$- 2$.",
  "$2$.",
  "$5$."
 ],
 "0402-11": [
  "(NB) Cho số gần đúng $a = 17,658$ với độ chính xác $d = 0,016$. Số quy tròn của $a$ là",
  "17,7.",
  "17,6.",
  "17,66.",
  "17,67."
 ],
 "0402-12": [
  "(TH) Điểm kiểm tra môn Toán của một lớp có số trung bình là 6,5 và trung vị là 7,5. Khẳng định nào sau đây đúng?",
  "Tất cả học sinh trong lớp đều đạt trên 6,5 điểm.",
  "Có đúng một nửa số học sinh trong lớp đạt 6,5 điểm.",
  "Có ít nhất một nửa số học sinh trong lớp đạt từ 7,5 điểm trở lên.",
  "Không có học sinh nào đạt dưới 6,5 điểm."
 ],
 "0402-13": [
  "Cho hai tập hợp $A = ( - \\infty;3\\rbrack$ và $B = ( - 1;5\\rbrack$.",
  "$A \\cap B = ( - 1;3\\rbrack$. (NB)",
  "$A \\cup B = ( - \\infty;5\\rbrack$. (NB)",
  "$B \\smallsetminus A = \\lbrack 3;5\\rbrack$. (TH)",
  "Khảo sát 50 khách hàng thấy có 32 người dùng sản phẩm X, 25 người dùng sản phẩm Y và 12 người dùng cả hai sản phẩm. Số khách hàng không dùng sản phẩm nào trong hai sản phẩm trên là 5. (VD)"
 ],
 "0402-14": [
  "Từ vị trí $A$, người ta đo được khoảng cách đến hai điểm $B$, $C$ ở hai đầu một hồ nước là $AB = 60$ m, $AC = 100$ m và $\\widehat{BAC} = 120^{\\circ}$ (hình vẽ).",
  "Diện tích tam giác $ABC$ bằng $750\\sqrt{3}$ m². (NB)",
  "$BC^{2} = AB^{2} + AC^{2} - 2 \\cdot AB \\cdot AC \\cdot \\cos \\widehat{BAC}$. (NB)",
  "Khoảng cách giữa hai điểm $B$ và $C$ là $140$ m. (TH)",
  "Khoảng cách từ $A$ đến đường thẳng $BC$ xấp xỉ 37,1 m. (VD)"
 ],
 "0402-15": [
  "Nhiệt độ cao nhất (°C) trong 7 ngày liên tiếp ở thành phố X được ghi lại như sau: $28;\\ 30;\\ 31;\\ 29;\\ 32;\\ 30;\\ 30$.",
  "Nhiệt độ trung bình trong 7 ngày là $30$°C. (NB)",
  "Trung vị của mẫu số liệu là $31$. (NB)",
  "Độ lệch chuẩn của mẫu số liệu xấp xỉ 1,20. (TH)",
  "Trong cùng 7 ngày đó, nhiệt độ ở thành phố Y có cùng nhiệt độ trung bình và có độ lệch chuẩn là 2,5. Khi đó nhiệt độ ở thành phố X ổn định hơn ở thành phố Y. (VD)"
 ],
 "0402-16": [
  "(TH) Tìm giá trị lớn nhất của biểu thức $F(x;y) = 3x + 2y$ với $(x;y)$ thuộc miền nghiệm của hệ bất phương trình $\\left\\{ \\begin{matrix} x \\geq 0 \\\\ y \\geq 0 \\\\ x + y \\leq 6 \\\\ 2x + y \\leq 8 \\end{matrix} \\right.$."
 ],
 "0402-17": [
  "(VD) Một con dốc thẳng $AB$ dài $200$ m, nghiêng một góc $8^{\\circ}$ so với phương nằm ngang (hình vẽ). Một người đi từ chân dốc $A$ lên đỉnh dốc $B$. Hỏi người đó đã lên cao thêm bao nhiêu mét so với chân dốc (làm tròn kết quả đến hàng phần mười)?"
 ],
 "0402-18": [
  "(0,5 điểm) (NB). Cho tam giác $ABC$ có $BC = 12$, $\\widehat{B} = 60^{\\circ}$ và $\\widehat{C} = 75^{\\circ}$. Tính độ dài cạnh $AC$."
 ],
 "0402-19": [
  "(0,75 điểm) (TH). Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là một điểm bất kì. Chứng minh rằng $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$."
 ],
 "0402-20": [
  "(1,75 điểm) (VD). Cho tam giác $ABC$. Gọi $M$ là trung điểm của $AB$, $N$ là điểm thuộc cạnh $AC$ sao cho $AN = 2NC$ và $P$ là điểm sao cho $C$ là trung điểm của $BP$. a) Biểu thị các vectơ $\\overrightarrow{MN}$, $\\overrightarrow{MP}$ theo hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{AC}$. b) Chứng minh ba điểm $M$, $N$, $P$ thẳng hàng."
 ],
 "0501-01": [
  "Trong các câu sau, câu nào là một mệnh đề toán học?",
  "Hôm nay trời đẹp quá!",
  "Số $15$ là một số nguyên tố.",
  "$x+3=5$.",
  "Bạn đã làm bài tập về nhà chưa?"
 ],
 "0501-02": [
  "Cho hai tập hợp $A=\\{x\\in \\mathbb{R} |-2<x\\le 3\\}$ và $B=\\{x\\in \\mathbb{R} |0\\le x<5\\}$. Tập hợp $A\\cap B$ là:",
  "$\\left[0;3\\right]$.",
  "$\\left(-2;5\\right)$.",
  "$\\left(-2;0\\right)$.",
  "$\\left(3;5\\right)$."
 ],
 "0501-03": [
  "Cho hai tập hợp $X=\\{1;2;3;4;5\\}$ và $Y=\\{2;4;6;8\\}$. Tập hợp $X\\setminus Y$ bằng:",
  "$\\{6;8\\}$.",
  "$\\{2;4\\}$.",
  "$\\{1;3;5\\}$.",
  "$\\{1;2;3;4;5;6;8\\}$."
 ],
 "0501-04": [
  "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
  "$x^{2}+y\\le 4$.",
  "$2x-y^{2}\\ge 0$.",
  "$x+y+z<1$.",
  "$2x-3y+1>0$."
 ],
 "0501-05": [
  "Cặp số $\\left(x;y\\right)$ nào sau đây là một nghiệm của hệ bất phương trình $\\left\\{\\begin{gathered}2x+y>3\\\\x-y\\le 1\\end{gathered}\\right.$?",
  "$\\left(0;0\\right)$.",
  "$\\left(2;1\\right)$.",
  "$\\left(1;-2\\right)$.",
  "$\\left(-1;4\\right)$."
 ],
 "0501-06": [
  "Khi đo chiều dài của một chiếc bàn học, người ta thu được kết quả gần đúng là $\\overline{a}=120 cm$ với độ chính xác $d=0,5 cm$. Khi đó, chiều dài thực $a$ của chiếc bàn nằm trong đoạn nào sau đây?",
  "$\\left[119,5;120,5\\right]$.",
  "$\\left[120;120,5\\right]$.",
  "$\\left[119,5;120\\right]$.",
  "$\\left[119;121\\right]$."
 ],
 "0501-07": [
  "Cho góc $\\alpha$ thỏa mãn $0^{\\circ}<\\alpha <180^{\\circ}$. Khẳng định nào sau đây là đúng?",
  "$\\cos \\left(180^{\\circ}-\\alpha \\right)=\\cos \\alpha$.",
  "$\\tan \\left(180^{\\circ}-\\alpha \\right)=\\tan \\alpha$.",
  "$\\sin \\left(180^{\\circ}-\\alpha \\right)=\\sin \\alpha$.",
  "$\\cot \\left(180^{\\circ}-\\alpha \\right)=\\cot \\alpha$."
 ],
 "0501-08": [
  "Cho tam giác $ABC$ có $BC=a$, $AC=b$, $AB=c$. Mệnh đề nào sau đây đúng?",
  "$a^{2}=b^{2}+c^{2}+2bc\\cos A$.",
  "$a^{2}=b^{2}+c^{2}-bc\\cos A$.",
  "$a^{2}=b^{2}+c^{2}+bc\\cos A$.",
  "$a^{2}=b^{2}+c^{2}-2bc\\cos A$."
 ],
 "0501-09": [
  "Cho tam giác $ABC$ có $BC=a$, $AC=b$, $AB=c$ và $R$ là bán kính đường tròn ngoại tiếp tam giác $ABC$. Hệ thức nào sau đây đúng?",
  "$\\frac{a}{\\sin A}=R$.",
  "$\\frac{a}{\\sin A}=2R$.",
  "$a\\sin A=2R$.",
  "$\\frac{a}{\\cos A}=2R$."
 ],
 "0501-10": [
  "Cho tam giác $ABC$ có $AC=6$, $AB=8$ và $\\hat{A}=60^{\\circ}$. Diện tích $S$ của tam giác $ABC$ bằng:",
  "$12\\sqrt{3}$.",
  "$24\\sqrt{3}$.",
  "$12$.",
  "$24$."
 ],
 "0501-11": [
  "Cho hình bình hành $ABCD$. Vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?",
  "$\\overrightarrow{CD}$.",
  "$\\overrightarrow{BA}$.",
  "$\\overrightarrow{DC}$.",
  "$\\overrightarrow{AD}$."
 ],
 "0501-12": [
  "Cho ba điểm phân biệt $A,B,C$. Đẳng thức vectơ nào sau đây là đúng?",
  "$\\overrightarrow{AB}-\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$\\overrightarrow{AB}+\\overrightarrow{AC}=\\overrightarrow{BC}$.",
  "$\\overrightarrow{BA}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$."
 ],
 "0501-13": [
  "Cho hai tập hợp $A=[-2;4)$ và $B=[m;5)$, với $m$ là tham số thực thỏa mãn $m<5$.",
  "Tập hợp $A$ được viết dưới dạng chỉ ra tính chất đặc trưng là $A=\\{x\\in \\mathbb{R} |-2\\le x<4\\}$.",
  "Tập hợp $A$ có tất cả $6$ phần tử là số nguyên.",
  "Với $m=1$, hợp của hai tập hợp $A$ và $B$ là nửa khoảng $[-2;5)$.",
  "Tập hợp $A$ là tập con của tập hợp $B$ khi và chỉ khi $m<-2$."
 ],
 "0501-14": [
  "Điểm kiểm tra giữa kì môn Toán của tổ $1$ gồm $9$ học sinh được ghi lại như sau: $6;7;7;8;8;8;9;9;10$.",
  "Số trung bình cộng của mẫu số liệu trên là $8$.",
  "Mốt của mẫu số liệu trên là $M_{0}=8$.",
  "Tứ phân vị thứ nhất của mẫu số liệu trên là $Q_{1}=7,5$.",
  "Khoảng biến thiên của mẫu số liệu trên là $R=4$, điều này cho thấy sự chênh lệch điểm giữa học sinh cao nhất và thấp nhất là $4$ điểm."
 ],
 "0501-15": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A\\left(1;2\\right)$, $B\\left(3;-2\\right)$ và $C\\left(5;4\\right)$.",
  "Tọa độ của vectơ $\\overrightarrow{AB}$ là $\\left(2;-4\\right)$.",
  "Độ dài đoạn thẳng $AB$ bằng $2\\sqrt{5}$.",
  "Ba điểm $A,B,C$ thẳng hàng.",
  "Tam giác $ABC$ là một tam giác vuông."
 ],
 "0501-16": [
  "Lớp 10A có $45$ học sinh, trong đó có $25$ học sinh thích môn Toán, $20$ học sinh thích môn Văn và $12$ học sinh thích cả hai môn Toán và Văn. Hỏi lớp 10A có bao nhiêu học sinh không thích cả hai môn Toán và Văn?"
 ],
 "0501-17": [
  "Một chiếc máy bay đang bay từ hướng Tây sang hướng Đông với vận tốc $700 km/h$ thì gặp luồng gió thổi từ hướng Bắc xuống hướng Nam với vận tốc $100 km/h$. Tính độ lớn vận tốc thực tế của máy bay (đơn vị: $km/h$, làm tròn kết quả đến hàng đơn vị)."
 ],
 "0501-18": [
  "(1,0 điểm) Cho hai tập hợp $A=\\{x\\in \\mathbb{R} |-3\\le x\\le 2\\}$ và $B=\\{x\\in \\mathbb{R} |x>0\\}$. Hãy tìm các tập hợp sau: $A\\cap B$, $A\\cup B$, $A\\setminus B$ và $C_{\\mathbb{R} }B$."
 ],
 "0501-19": [
  "(1,0 điểm) Một xưởng sản xuất thủ công mỹ nghệ dự định sản xuất hai loại sản phẩm là bình gốm và đĩa trang trí. Để làm mỗi chiếc bình gốm cần $2 kg$ đất sét và $3$ giờ lao động, thu được lợi nhuận $80$ nghìn đồng. Để làm mỗi chiếc đĩa trang trí cần $1 kg$ đất sét và $2$ giờ lao động, thu được lợi nhuận $50$ nghìn đồng. Biết rằng mỗi ngày xưởng có tối đa $40 kg$ đất sét và $70$ giờ lao động. Hỏi mỗi ngày xưởng nên sản xuất bao nhiêu chiếc bình gốm và bao nhiêu chiếc đĩa trang trí để thu được tổng lợi nhuận cao nhất?"
 ],
 "0501-20": [
  "(1,0 điểm) Cho tam giác $ABC$ có trọng tâm $G$. Gọi $M$ là trung điểm của cạnh $BC$ và $N$ là điểm thuộc cạnh $AC$ sao cho $AN=2NC$. a) Hãy biểu thị vectơ $\\overrightarrow{AG}$ và vectơ $\\overrightarrow{AN}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$. b) Từ đó, hãy biểu thị vectơ $\\overrightarrow{BN}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$."
 ],
 "0601-01": [
  "Hãy liệt kê các phần tử của tập hợp $X={x\\in \\mathbb{R} |2x^{2}-3x+1=0}$.",
  "$X=\\left\\{1;\\frac{1}{2}\\right\\}$.",
  "$X=\\left\\{\\frac{1}{2}\\right\\}$.",
  "$X=\\{1;2\\}$.",
  "$X=\\{1\\}$."
 ],
 "0601-02": [
  "Cho hai tập hợp $A=[-4;3)$, $B=(2;+\\infty )$. Khi đó $A\\cap B$ là tập nào sau đây?",
  "$(2;3]$.",
  "$[-4;2]$.",
  "$(2;3)$.",
  "$[-4;+\\infty )$."
 ],
 "0601-03": [
  "Làm tròn số $12,0356$ đến hàng phần trăm ta được số:",
  "$12,035$.",
  "$12,04$.",
  "$12,036$.",
  "$12,03$."
 ],
 "0601-04": [
  "Kết quả đo chiều cao của một tòa nhà cao tầng được ghi là $34 m\\pm 0,2 m$. Điều đó nghĩa là gì?",
  "Chiều cao đúng của tòa nhà là một số nằm trong đoạn từ $33,8 m$ đến $34,2 m$.",
  "Chiều cao đúng của tòa nhà là $33,8 m$ hoặc $34,2 m$.",
  "Chiều cao đúng của tòa nhà là một số nhỏ hơn $34,2 m$.",
  "Chiều cao đúng của tòa nhà là một số lớn hơn $34,2 m$."
 ],
 "0601-05": [
  "Cho hình chữ nhật $ABCD$ có $AB=3$, $AD=4$. Tính $|\\overrightarrow{AB}+\\overrightarrow{AD}|$.",
  "$7$.",
  "$12$.",
  "$1$.",
  "$5$."
 ],
 "0601-06": [
  "Cho tam giác $ABC$ có $M,N,P$ lần lượt là trung điểm của các cạnh $AB,AC,BC$. Vectơ nào sau đây bằng vectơ $\\overrightarrow{MN}$?",
  "$\\overrightarrow{BP}$.",
  "$\\overrightarrow{MP}$.",
  "$\\overrightarrow{PB}$.",
  "$\\overrightarrow{CP}$."
 ],
 "0601-07": [
  "Cho tam giác $ABC$ có $AB=5$, $AC=8$, $\\hat{A}=60^{\\circ}$. Khi đó tích vô hướng $\\overrightarrow{AB}\\cdot \\overrightarrow{AC}$ bằng:",
  "$40\\sqrt{3}$.",
  "$20$.",
  "$40$.",
  "$20\\sqrt{3}$."
 ],
 "0601-08": [
  "Trong các câu sau, câu nào không phải là mệnh đề?",
  "$\\sqrt{2}$ là số vô tỉ.",
  "$3^{2}+4^{2}=5^{2}$.",
  "$\\exists x\\in \\mathbb{N} ,x+1=0$.",
  "Mấy giờ rồi?"
 ],
 "0601-09": [
  "Điểm nào dưới đây thuộc miền nghiệm của bất phương trình $2x-3y\\ge 7$?",
  "$P(4;1)$.",
  "$M(-2;2)$.",
  "$N(1;-2)$.",
  "$O(0;0)$."
 ],
 "0601-10": [
  "Cho điểm $M$ nằm trên đoạn thẳng $AB$ sao cho $MA=2MB$. Mệnh đề nào sau đây là sai?",
  "$\\overrightarrow{MA}=-2\\overrightarrow{MB}$.",
  "$\\overrightarrow{AM}=\\frac{2}{3}\\overrightarrow{AB}$.",
  "$\\overrightarrow{AM}=-2\\overrightarrow{MB}$.",
  "$\\overrightarrow{AB}=3\\overrightarrow{MB}$."
 ],
 "0601-11": [
  "Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{u}=(1;3)$ và $\\vec{v}=(2;5)$. Vectơ $\\vec{u}+\\vec{v}$ có tọa độ là:",
  "$(6;5)$.",
  "$(8;3)$.",
  "$(4;7)$.",
  "$(3;8)$."
 ],
 "0601-12": [
  "Cho tam giác $ABC$. Đặt $AB=c$, $AC=b$, $BC=a$. Đẳng thức nào sau đây đúng?",
  "$c^{2}=b^{2}+a^{2}-2ab\\sin C$.",
  "$c^{2}=b^{2}+a^{2}+2ab\\cos C$.",
  "$c^{2}=b^{2}+a^{2}-2ab\\cot C$.",
  "$c^{2}=b^{2}+a^{2}-2ab\\cos C$."
 ],
 "0601-13": [
  "Cho hệ bất phương trình $\\left\\{\\begin{matrix}y\\ge 0\\\\x+y\\le 1\\\\x-y\\ge -1\\end{matrix}\\right.$.",
  "Hệ bất phương trình trên là hệ bất phương trình bậc nhất hai ẩn.",
  "$(2;-3)$ là một nghiệm của hệ bất phương trình trên.",
  "Miền nghiệm của hệ bất phương trình trên là một miền tam giác.",
  "Biểu thức $F(x;y)=5x+6y$ đạt giá trị nhỏ nhất tại $x=1;y=0$."
 ],
 "0601-14": [
  "Cho hình vuông $ABCD$ cạnh bằng $2$.",
  "$\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ là hai vectơ cùng phương.",
  "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$|\\overrightarrow{AB}-\\overrightarrow{AC}|=2\\sqrt{2}$.",
  "Tích vô hướng $\\overrightarrow{AB}\\cdot \\overrightarrow{AC}=4$."
 ],
 "0601-15": [
  "Cho góc $\\alpha$ ($0^{\\circ}<\\alpha <90^{\\circ}$) thỏa mãn $\\cos \\alpha =\\frac{1}{2}$.",
  "$\\sin ^{2}\\alpha +\\cos ^{2}\\alpha =1$.",
  "$\\sin \\alpha =-\\frac{\\sqrt{3}}{2}$.",
  "$\\cot \\alpha >0$.",
  "Giá trị biểu thức $A=(\\sin \\alpha -2\\cos \\alpha )^{2}=\\frac{7-4\\sqrt{3}}{4}$."
 ],
 "0601-16": [
  "Trong ngày hội văn hóa 24/11, cuộc đua thuyền ghe được tổ chức trên sông, có hai ghe $A$ và $B$ ở vị trí như hình vẽ. Điểm $K$ là vị trí khán giả đứng xem và quan sát thấy ghe $A$ và ghe $B$ theo các góc tạo với bờ $IK$ lần lượt là $50^{\\circ}$ và $65^{\\circ}$. Điểm $I$ là đích đến của cuộc đua. Lúc ghe $A$, ghe $B$ và đích $I$ thẳng hàng, từ điểm $I$ quan sát thấy ghe $A$ và ghe $B$ tạo với bờ một góc bằng $60^{\\circ}$. Tính khoảng cách giữa hai ghe thuyền (đơn vị: mét, làm tròn đến hàng đơn vị)."
 ],
 "0601-17": [
  "Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(-2;2)$, $B(2;4)$, $C(4;-2)$. Điểm $M(a;b)$ thỏa mãn $\\overrightarrow{MA}=\\overrightarrow{MB}+\\overrightarrow{MC}$. Tính giá trị $a+b$."
 ],
 "0601-18": [
  "(1,0 điểm) Cho các tập hợp $A=\\left\\{a ; b ; d ; 1 ; 2 ; 3 ; 7\\right\\}$, $B=\\left\\{2 ; 4 ; 6 ; 7 ; 8 ; c ; d ; e\\right\\}$. Hãy tìm các tập hợp $A\\cap B$ và $A\\cup B$."
 ],
 "0601-19": [
  "(1,0 điểm) Trong ngày lễ hội anh hùng dân tộc Nguyễn Trung Trực (ngày 26 đến 28/8 âm lịch), Đoàn trường Ngô Sĩ Liên tổ chức bán nước sâm và sữa bắp trước và sau lễ hội 1 tuần để gây quỹ hỗ trợ học sinh nghèo vượt khó. Mỗi nồi sâm nấu mất $4$ giờ, bán được $200$ nghìn đồng; mỗi nồi sữa bắp nấu mất $6$ giờ, bán được $400$ nghìn đồng. Mỗi tuần nấu không quá $8$ nồi sâm và $4$ nồi sữa bắp. Biết mỗi lần chỉ nấu được một nồi, tính tổng số giờ tối thiểu trong tuần Đoàn trường cần dùng để bán được ít nhất $2$ triệu đồng?"
 ],
 "0601-20": [
  "(1,0 điểm) Trong một buổi kiểm tra sức khỏe cho học sinh của trường THPT Ngô Sĩ Liên, người điều tra ghi lại chiều cao của $12$ học sinh khối 10 (đơn vị: $cm$). Kết quả được viết lại như sau: $154; 160; 155; 162; 165; 162; 155; 160; 165; 162; 180; 170$ a) Tính chiều cao trung bình của nhóm học sinh và các tứ phân vị (kết quả làm tròn đến hàng phần chục). b) Tính độ lệch chuẩn của mẫu số liệu (kết quả làm tròn đến hàng phần chục)."
 ],
 "0602-01": [
  "Mệnh đề phủ định của mệnh đề “$P: \\forall x\\in \\mathbb{R} ,x^{2}+1>0$” là",
  "$\\overline{P}: \\exists x\\in \\mathbb{R} ,x^{2}+1\\le 0$.",
  "$\\overline{P}: \\forall x\\in \\mathbb{R} ,x^{2}+1\\le 0$.",
  "$\\overline{P}: \\exists x\\in \\mathbb{R} ,x^{2}+1<0$.",
  "$\\overline{P}: \\forall x\\in \\mathbb{R} ,x^{2}+1<0$."
 ],
 "0602-02": [
  "Cho hình bình hành $ABCD$ (tham khảo hình vẽ). Mệnh đề nào sau đây đúng?",
  "$\\overrightarrow{AB}=\\overrightarrow{CD}$.",
  "$\\overrightarrow{AB}=\\overrightarrow{DC}$.",
  "$\\overrightarrow{AB}=\\overrightarrow{BA}$.",
  "$\\overrightarrow{AB}=\\overrightarrow{BC}$."
 ],
 "0602-03": [
  "Cho tập hợp $A=\\left\\{1;3;5\\right\\}$. Tập hợp $A$ có tất cả bao nhiêu tập con?",
  "$3$.",
  "$6$.",
  "$8$.",
  "$9$."
 ],
 "0602-04": [
  "Cho hai tập hợp $A=[-2;3]$ và $B=(1;5)$. Khi đó tập hợp $A\\cap B$ là",
  "$[-2;5)$.",
  "$(1;3]$.",
  "$[-2;1]$.",
  "$(3;5)$."
 ],
 "0602-05": [
  "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
  "$2x-3y\\le 6$.",
  "$2x^{2}+3y>5$.",
  "$xy+y<1$.",
  "$x+2y^{2}\\ge 4$."
 ],
 "0602-06": [
  "Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình $\\left\\{\\begin{matrix}x+y>1\\\\2x-y\\le 4\\end{matrix}\\right.$?",
  "$M(0;0)$.",
  "$N(1;2)$.",
  "$P(3;-1)$.",
  "$Q(-1;0)$."
 ],
 "0602-07": [
  "Khẳng định nào sau đây là đúng với mọi góc $0^{\\circ}<\\alpha <180^{\\circ}$ (với điều kiện các biểu thức đều có nghĩa)?",
  "$\\cot (180^{\\circ}-\\alpha )=\\cot \\alpha$.",
  "$\\cos (180^{\\circ}-\\alpha )=\\cos \\alpha$.",
  "$\\sin (180^{\\circ}-\\alpha )=\\sin \\alpha$.",
  "$\\tan (180^{\\circ}-\\alpha )=\\tan \\alpha$."
 ],
 "0602-08": [
  "Cho tam giác $ABC$ có cạnh $BC=6$, góc $\\widehat{A}=30^{\\circ}$. Bán kính đường tròn ngoại tiếp tam giác $ABC$ là",
  "$R=3$.",
  "$R=12$.",
  "$R=2\\sqrt{3}$.",
  "$R=6$."
 ],
 "0602-09": [
  "Trong mặt phẳng toạ độ $Oxy$, cho vectơ $\\vec{u}=2\\vec{i}-3\\vec{j}$ (với $\\vec{i},\\vec{j}$ lần lượt là các vectơ đơn vị của các trục $Ox,Oy$). Toạ độ của vectơ $-2\\vec{u}$ là",
  "$-2\\vec{u}=(2;-3)$.",
  "$-2\\vec{u}=(4;-6)$.",
  "$-2\\vec{u}=(-4;6)$.",
  "$-2\\vec{u}=\\left(-4;-6\\right)$."
 ],
 "0602-10": [
  "Cho tam giác $ABC$ có $M$ là trung điểm của cạnh $BC$. Khẳng định nào sau đây đúng?",
  "$\\overrightarrow{AB}+\\overrightarrow{AC}=\\overrightarrow{AM}$.",
  "$\\overrightarrow{AB}+\\overrightarrow{AC}=2\\overrightarrow{AM}$.",
  "$\\overrightarrow{AB}+\\overrightarrow{AC}=3\\overrightarrow{AM}$.",
  "$\\overrightarrow{AB}+\\overrightarrow{AC}=\\frac{1}{2}\\overrightarrow{AM}$."
 ],
 "0602-11": [
  "Cho số gần đúng $a=23748523$ với độ chính xác $d=100$. Hãy viết số quy tròn của số $a.$",
  "$23749000$.",
  "$23748500$.",
  "$2374800$.",
  "$23748100$."
 ],
 "0602-12": [
  "Giá tiền của một số loại túi xách (đơn vị nghìn đồng) được cho như sau: $350 300 650 300 450 500 300 270$ Tìm số trung bình của mẫu số liệu trên.",
  "$300$.",
  "$325$.",
  "$350$.",
  "$390$."
 ],
 "0602-13": [
  "Một cơ sở sản xuất đồ mỹ nghệ dự định sản xuất hai loại sản phẩm thủ công là đèn mây tre và khay gỗ sơn mài để phục vụ thị trường dịp lễ. Để làm ra một chiếc đèn mây tre cần $2$ giờ công đoạn tạo hình và $1$ giờ công đoạn hoàn thiện; để làm ra một chiếc khay gỗ sơn mài cần $1$ giờ công đoạn tạo hình và $2$ giờ công đoạn hoàn thiện. Trong một tuần, xưởng có tối đa $80$ giờ cho công đoạn tạo hình và $100$ giờ cho công đoạn hoàn thiện. Biết rằng lợi nhuận thu được từ mỗi chiếc đèn mây tre là $150$ nghìn đồng và từ mỗi chiếc khay gỗ sơn mài là $200$ nghìn đồng. Gọi $x,y$ lần lượt là số chiếc đèn mây tre và số chiếc khay gỗ sơn mài cơ sở đó sản xuất trong một tuần ($x,y\\in \\mathbb{N}$).",
  "Thời gian thực hiện công đoạn tạo hình là $2x+y$ (giờ) và thời gian thực hiện công đoạn hoàn thiện là $x+2y$ (giờ).",
  "Trong một tuần, cơ sở đó có thể sản xuất đồng thời 25 chiếc đèn mây tre và 35 chiếc khay gỗ sơn mài.",
  "Tổng lợi nhuận thu được khi cơ sở sản xuất $x$ chiếc đèn mây tre và $y$ chiếc khay gỗ sơn mài là $F\\left(x;y\\right)=150x+200y$ (nghìn đồng).",
  "Để thu được tổng lợi nhuận cao nhất trong một tuần, cơ sở đó cần sản xuất $40$ chiếc đèn mây tre và $20$ chiếc khay gỗ sơn mài, khi đó lợi nhuận tối đa đạt $10$ triệu đồng."
 ],
 "0602-14": [
  "Cho tam giác $ABC$ có $BC=6$, $\\hat{B}=105^{\\circ}$, $\\hat{C}=30^{\\circ}$. Gọi $M$ là trung điểm của $BC$ và $K$ là điểm thuộc đoạn thẳng $AC$ sao cho $CK=2AK$.",
  "Số đo góc $\\widehat{BAC}$ bằng $45^{\\circ}$.",
  "Đoạn thẳng $AB$ có độ dài bằng $3\\sqrt{2}$.",
  "Độ dài đoạn thẳng $CK$ bằng $1+\\sqrt{3}$.",
  "Đoạn thẳng $KM$ có độ dài bằng $\\sqrt{16+5\\sqrt{3}}$."
 ],
 "0602-15": [
  "Thu nhập bình quân đầu người một tháng (đơn vị: triệu đồng) năm 2023 của 6 vùng kinh tế - xã hội tại Việt Nam được cho trong bảng sau:\n|Vùng kinh tế – xã hội|Thu nhập (triệu đồng)|\n|Đồng bằng sông Hồng|6,0|\n|Trung du và miền núi phía Bắc|3,4|\n|Bắc Trung Bộ và Duyên hải miền Trung|4,3|\n|Tây Nguyên|3,6|\n|Đông Nam Bộ|6,5|\n|Đồng bằng sông Cửu Long|4,4|\n(Nguồn: Tổng cục Thống kê – Kết quả khảo sát mức sống dân cư năm 2023)",
  "Khoảng biến thiên của bảng số liệu trên là 3,1 triệu đồng.",
  "Trung bình cộng của các giá trị trong bảng số liệu trên là 4,7 triệu đồng.",
  "Phương sai của bảng số liệu trên nhỏ hơn 1,3.",
  "Nếu thu nhập bình quân đầu người một tháng ở tất cả các vùng đều tăng thêm 1 triệu đồng thì độ lệch chuẩn của bảng số liệu mới không thay đổi."
 ],
 "0602-16": [
  "(0,5 điểm) Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(1;-4)$ và $B(6;1)$. Biết điểm $M(x_{0};y_{0})$ thuộc trục hoành $Ox$ sao cho độ dài vectơ $\\vec{u}=2\\overrightarrow{MA}+3\\overrightarrow{MB}$ đạt giá trị nhỏ nhất. Tính giá trị của biểu thức $S=2x_{0}+y_{0}$."
 ],
 "0602-17": [
  "(0,5 điểm) Để khảo sát thực tế thời gian sử dụng Internet trung bình mỗi ngày của học sinh lớp 10A8, bạn lớp trưởng thống kê thời gian sử dụng Internet (đơn vị: giờ) trong một ngày của $10$ bạn học sinh trong lớp như sau: $6,2 5,5 7,0 6,5 8,0 6,5 5,0 6,5 9,0 7,8$ Hãy tìm khoảng tứ phân vị của mẫu số liệu trên."
 ],
 "0602-18": [
  "(1,0 điểm) Cho hai vectơ $\\vec{a}$ và $\\vec{b}$ có $|\\vec{a}|=3$, $|\\vec{b}|=4$ và góc giữa $\\vec{a}$ và $\\vec{b}$ bằng $120^{\\circ}$. Tính độ dài $\\vec{a}+\\vec{b}$."
 ],
 "0602-19": [
  "(1,0 điểm) Trên mặt phẳng tọa độ $Oxy$ (đơn vị trên mỗi trục là kilômét), chuyển động của một tàu thủy được mô hình hóa như sau: Tàu khởi hành từ điểm $A(1;2)$ và chuyển động thẳng đều theo hướng của vectơ $\\vec{u}=\\left(3;4\\right)$ với vận tốc không đổi $v=30$ km/giờ. Tìm tọa độ vị trí $B$ của tàu thủy sau 1,5 giờ."
 ],
 "0602-20": [
  "(1,0 điểm) Người ta định lát gạch tổ ong trên mảnh đất hình tứ giác $ABCD$ như hình vẽ. Biết rằng $AB=6$ mét, $BC=CD=4$ mét, $\\widehat{ABC}=100^{\\circ}, \\widehat{BCD}=120^{\\circ}$ và giá lát gạch là $250 000$ đồng trên một mét vuông bao gồm cả công thợ và nguyên vật liệu. Tính số tiền (đơn vị đồng) để lát gạch cả mảnh đất đó. Làm tròn đến hàng nghìn."
 ],
 "0701-01": [
  "Trong các câu sau, câu nào không phải là mệnh đề?",
  "$\\sqrt{2}$ là số vô tỉ.",
  "$3^{2}+4^{2}=5^{2}$.",
  "$\\exists x\\in \\mathbb{N} , x+1=0$.",
  "Mấy giờ rồi?."
 ],
 "0701-02": [
  "Cặp số nào sau đây là nghiệm của bất phương trình $x+2y>0$?",
  "$\\left(0;0\\right)$.",
  "$\\left(1;-1\\right)$.",
  "$\\left(-1;2\\right)$.",
  "$\\left(-2;1\\right)$."
 ],
 "0701-03": [
  "Cho tam giác $ABC$ có trung tuyến $AM$ và trọng tâm $G$. Khi đó, $\\overrightarrow{GA}$ bằng.",
  "$2\\overrightarrow{GM}.$",
  "$\\frac{2}{3}\\overrightarrow{GM}$.",
  "$-\\frac{2}{3}\\overrightarrow{AM}$.",
  "$-\\frac{1}{2}\\overrightarrow{AM}$."
 ],
 "0701-04": [
  "Trong các hệ sau, hệ nào không là hệ bất phương trình bậc nhất hai ẩn?",
  "$\\left\\{\\begin{gathered}x+2y-1\\le 0\\\\3x-y+5\\ge 0\\end{gathered}\\right.$.",
  "$\\left\\{\\begin{gathered}x+5y-9=0\\\\4x-7y+3=0\\end{gathered}\\right.$.",
  "$\\left\\{\\begin{gathered}y-5>0\\\\x+3\\le 0\\end{gathered}\\right.$.",
  "$\\left\\{\\begin{gathered}x+y-2\\ge 0\\\\-2x+y+3\\le 0\\end{gathered}\\right.$."
 ],
 "0701-05": [
  "Cho tập hợp $A=\\left(2;+\\infty \\right)$. Khi đó $C_{R}^{}A$ là",
  "$\\left[2;+\\infty \\right)$.",
  "$\\left(2;+\\infty \\right)$.",
  "$\\left(-\\infty ;2\\right]$.",
  "$\\left(-\\infty ;-2\\right]$."
 ],
 "0701-06": [
  "Viết số quy tròn của $\\pi$ đến hàng phần nghìn được kết quả là.",
  "$3$.",
  "$3,14$.",
  "$3,141$.",
  "$3,142$."
 ],
 "0701-07": [
  "Cho góc $\\alpha$ tù. Điều khẳng định nào sau đây là đúng?",
  "$\\sin \\alpha <0$.",
  "$\\cos \\alpha >0$.",
  "$\\tan \\alpha >0$.",
  "$\\cot \\alpha <0$."
 ],
 "0701-08": [
  "Tam giác $ABC$ có $AB=c,AC=b, BC=a$. Nếu $\\widehat{A}=120^{\\circ}$ thì câu nào sau đây đúng?",
  "$a^{2}=b^{2}+c^{2}-3bc$.",
  "$a^{2}=b^{2}+c^{2}+bc$.",
  "$a^{2}=b^{2}+c^{2}+3bc$.",
  "$a^{2}=b^{2}+c^{2}-bc$."
 ],
 "0701-09": [
  "Cho ba điểm phân biệt $A,B,C$. Trong các khẳng định sau, khẳng định nào sai?",
  "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$ .",
  "$\\overrightarrow{AC}+\\overrightarrow{CB}=\\overrightarrow{AB}$.",
  "$\\overrightarrow{CA}+\\overrightarrow{BC}=\\overrightarrow{BA}$ .",
  "$\\overrightarrow{CB}+\\overrightarrow{AC}=\\overrightarrow{BA}$."
 ],
 "0701-10": [
  "Cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ khác $\\overrightarrow{0}$. Xác định góc $\\alpha$ giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ biết $\\overrightarrow{a}.\\overrightarrow{b}=-\\left|\\overrightarrow{a}\\right|.\\left|\\overrightarrow{b}\\right|$",
  "$\\alpha =90^{\\circ}$.",
  "$\\alpha =0^{\\circ}$.",
  "$\\alpha =45^{\\circ}$.",
  "$\\alpha =180^{\\circ}$."
 ],
 "0701-11": [
  "Thời gian chạy trung bình cự li $100m$ của các bạn trong lớp được ghi lại trong bảng dưới đây:\n|Thời gian (giây)|9,1|9,3|9,5|9,6|9,8|\n|Tần số|15|12|7|10|5|\nThời gian chạy trung bình cự li $100m$ của các bạn trong lớp (làm tròn kết quả đến hàng phần mười) là",
  "$9,5$.",
  "$9,4$.",
  "$9,3$.",
  "$9,6$."
 ],
 "0701-12": [
  "Cho hình vuông $ABCD$, vectơ cùng phương với vectơ $\\overrightarrow{AB}$ là",
  "$\\overrightarrow{BC}$.",
  "$\\overrightarrow{CD}$.",
  "$\\overrightarrow{AD}$.",
  "$\\overrightarrow{AC}$."
 ],
 "0701-13": [
  "Các số liệu dưới đây là chiều cao (đơn vị: cm) của các học sinh trong tổ 2 của trường THPT A 165 177 160 169 166 152 149 157 154 Các khẳng định dưới đây đúng hay sai?",
  "Khoảng biến thiên của mẫu số liệu trên là 28.",
  "Trung vị của mẫu số liệu trên là 166.",
  "Khoảng tứ phân vị của mẫu số liệu trên là 14,5.",
  "Chiều cao trung bình của học sinh trong tổ là 162."
 ],
 "0701-14": [
  "Trong mặt phẳng $Oxy$, cho ba điểm $A\\left(4;2\\right)$, $B\\left(2;1\\right)$, $C\\left(-1;3\\right)$.",
  "Ba điểm $A,B,C$ không thẳng hàng.",
  "Tọa độ trung điểm $I$ của đoạn $AB$ là: $\\left(\\frac{5}{3};2\\right).$",
  "Tứ giác $ABCD$ là hình bình hành thì tọa độ điểm $D\\left(1;4\\right).$",
  "Điểm $M\\left(0; b\\right)$ thì tổng $MA+MC$ nhỏ nhất thì $b=2,8$."
 ],
 "0701-15": [
  "Cho tam giác $ABC$ biết cạnh $a=137,5 cm,\\hat{B}=83^{\\circ},\\hat{C}=57^{\\circ}$. Các mệnh đề sau đúng hay sai?",
  "$\\hat{A}=40^{\\circ}$.",
  "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=R$.",
  "$R\\approx 106,96 cm$.",
  "$b\\approx 179,4 cm$."
 ],
 "0701-16": [
  "Lớp 10A có 45 học sinh chuẩn bị cho hội diễn văn nghệ chào mừng ngày nhà giáo Việt Nam 20/11. Trong danh sách có 35 học sinh tham gia tiết mục nhảy, 16 bạn tham gia múa. Hỏi có bao nhiêu bạn học sinh tham gia cả hai tiết mục? Biết rằng lớp 10A có 4 bạn không tham gia tiết mục nào."
 ],
 "0701-17": [
  "Cho dãy số liệu thống kê $1; 3; x; x^{2}+1;18;30$. Biết rằng dãy số trên đã được sắp xếp theo thứ tự không giảm. Trung vị của mẫu số liệu bằng $10,5$. Tìm số nguyên dương $x$."
 ],
 "0701-18": [
  "Cho 2 tập hợp $A=\\left[1;4\\right];B=\\left(2;6\\right)$. Tìm $A\\cap B$."
 ],
 "0701-19": [
  "Cho tam giác $ABC$ có $AB=4$ cm, $BC=7$ cm, $AC=9$ cm. Tính góc A (làm tròn kết quả đến độ)?"
 ],
 "0701-20": [
  "Bác Bình dự định gói bánh chưng và bánh tét bán trong dịp tết Nguyên đán với số lượng không quá $8$ tạ. Nếu gói 1 tạ bánh chưng thì cần $10$ giờ công và $1$ tạ bánh tét cần $15$ giờ công. Từ $1$ tạ bánh chưng khi bán thu được $2$ triệu đồng tiền lời, $1$ tạ bánh tét khi bán thu được $2,5$ triệu đồng tiền lời. Biết rằng, bác Bình chỉ có thể sử dụng được không quá $90$ giờ công cho việc gói hai loại bánh. Hỏi bác Bình có thể thu được nhiều nhất là bao nhiêu triệu đồng tiền lời khi bán hai loại bánh trên?"
 ],
 "0701-21": [
  "Một máy bay đang bay từ hướng tây sang hướng đông với tốc độ $650 km/h$ thì gặp luồng gió thổi từ hướng tây bắc sang hướng đông nam với tốc độ $35 km/h$ (như hình vẽ). Máy bay bị thay đổi vận tốc sau khi gặp gió thổi. Tìm tốc độ mới của máy bay (làm tròn kết quả đến hàng phần trăm theo đơn vị $km/h$)?"
 ],
 "0702-01": [
  "Trong các phát biểu sau, phát biểu nào là mệnh đề?",
  "Đề thi hôm nay khó quá!",
  "3 là số nguyên tố lẻ nhỏ nhất.",
  "Một tam giác cân thì mỗi góc đều bằng $60^{\\circ}$ phải không?",
  "$5x+2>0$."
 ],
 "0702-02": [
  "Cho hai tập hợp $A=\\left\\{1; 2; 3\\right\\}$ và $B=\\left\\{2; 3; 4\\right\\}$. Hợp của hai tập hợp $A$ và $B$ là:",
  "$A\\cup B=\\left\\{2\\right\\}.$",
  "$A\\cup B=\\left\\{2; 3\\right\\}.$",
  "$A\\cup B=\\left\\{3\\right\\}.$",
  "$A\\cup B=\\left\\{1; 2; 3; 4\\right\\}.$"
 ],
 "0702-03": [
  "Mệnh đề $\"\\forall x\\in \\mathbb{R} , 3x^{2}-x+5=0\"$ có mệnh đề phủ định là",
  "$\"\\exists x\\notin \\mathbb{R} , 3x^{2}-x+5=0\"$.",
  "$\"\\forall x\\in \\mathbb{R} , 3x^{2}-x+5\\ge 0\"$.",
  "$\"\\exists x\\in \\mathbb{R} , 3x^{2}-x+5=0\"$.",
  "$\"\\exists x\\in \\mathbb{R} , 3x^{2}-x+5\\ne 0\"$."
 ],
 "0702-04": [
  "Cho hệ bất phương trình $\\left\\{\\begin{matrix}x-3y>5\\\\2x+y<3\\end{matrix}\\right.$. Cặp số $\\left(x ; y\\right)$ nào sau đây là nghiệm của hệ bất phương trình trên.",
  "$\\left(3; 1\\right)$.",
  "$\\left(1; -2\\right)$.",
  "$\\left(3; -1\\right)$.",
  "$\\left(1; 2\\right)$."
 ],
 "0702-05": [
  "Hệ bất phương trình nào sau đây là hệ bất phương trình bậc nhất hai ẩn?",
  "$\\left\\{\\begin{matrix}3xy+5y\\ge 8\\\\x-4y\\le 2\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}3x+y\\le 9\\\\\\frac{3}{x}-2y>1\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}2x+y\\le -3\\\\4x-3y>5\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}2x^{2}+3y>5\\\\3x-5y\\le -6\\end{matrix}\\right.$."
 ],
 "0702-06": [
  "Cho $\\Delta ABC$ có $a=5; b=7; \\widehat{C}=60^{\\circ}$. Gọi $S$ là diện tích của $\\Delta ABC$. Mệnh đề nào sau đây đúng?",
  "$S=5 \\cdot 7 \\cdot \\sin 60^{\\circ}$.",
  "$S=\\frac{1}{2} \\cdot 5 \\cdot 7 \\cdot \\cos 60^{\\circ}$.",
  "$S=\\frac{1}{2} \\cdot 5 \\cdot 7 \\cdot \\sin 60^{\\circ}$.",
  "$S=5 \\cdot 7 \\cdot \\cos 60^{\\circ}$."
 ],
 "0702-07": [
  "Trong các hệ thức sau, hệ thức nào đúng?",
  "$\\sin 150^{\\circ}=-\\frac{1}{2}.$",
  "$\\cos 150^{\\circ}=-\\frac{1}{2}.$",
  "$\\tan 150^{\\circ}=-\\sqrt{3}.$",
  "$\\sin 150^{\\circ}=\\frac{1}{2}.$"
 ],
 "0702-08": [
  "Cho lục giác đều $ABCDEF$ tâm $O$. Vectơ $\\overrightarrow{OB}$ bằng với vectơ nào sau đây?",
  "$\\overrightarrow{CD}$.",
  "$\\overrightarrow{OC}$.",
  "$\\overrightarrow{EO}$.",
  "$\\overrightarrow{EB}$."
 ],
 "0702-09": [
  "Cho ba điểm $A, B, C$ Đẳng thức nào sau đây đúng?",
  "$\\overrightarrow{AB}-\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$\\overrightarrow{BA}-\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$\\overrightarrow{CA}-\\overrightarrow{CB}=\\overrightarrow{AB}$.",
  "$\\overrightarrow{AB}-\\overrightarrow{AC}=\\overrightarrow{CB}$."
 ],
 "0702-10": [
  "Trong mặt phẳng tọa độ $Oxy$, tọa độ $\\overrightarrow{a}=5\\overrightarrow{i}+3\\overrightarrow{j}$ là",
  "$\\overrightarrow{a}=\\left(2; 5\\right)$.",
  "$\\overrightarrow{a}=\\left(5; 3\\right)$.",
  "$\\overrightarrow{a}=\\left(3; 5 \\right)$.",
  "$\\overrightarrow{a}=\\left(-2; -2\\right)$."
 ],
 "0702-11": [
  "Chiều dài của một mảnh đất hình chữ nhật là $\\overline{a}=156,34m\\pm 0,01m$. Tìm quy tròn của số gần đúng $156,34$?",
  "$156,3$.",
  "$156,34$.",
  "$156$.",
  "$156,4$."
 ],
 "0702-12": [
  "Mốt của mẫu số liệu $300 250 300 360 350 650 450 500 300$ là?",
  "$250$.",
  "$300$.",
  "$350$.",
  "$450$."
 ],
 "0702-13": [
  "Trong hệ tọa độ $Oxy$, cho ba điểm $A\\left(-2;6\\right),B\\left(3;2\\right)$ và $C\\left(-1;7\\right)$. Xét tính đúng sai các mệnh đề sau",
  "$\\overrightarrow{AB}=\\left(-5;4\\right)$.",
  "$\\left|\\overrightarrow{BC}\\right|=\\left|\\overrightarrow{AB}\\right|$.",
  "$\\overrightarrow{AB}.\\overrightarrow{BC}=0$",
  "Tam giác $ABC$ vuông tại $B$."
 ],
 "0702-14": [
  "Để đo khoảng cách giữa hai địa điểm $B$ và $C$ bị ngăn cách bởi một hồ nước, người ta chọn một điểm $A$ trên bờ sao cho đo được $AB=50m,AC=80m$ và góc $\\widehat{BAC}=60^{\\circ}$. Các mệnh đề sau đúng hay sai?",
  "Khoảng cách $BC$ được tính theo công thức $BC^{2}=AB^{2}+AC^{2}-2AB.AC.\\cos 60^{\\circ}$.",
  "Khoảng cách thực tế giữa hai địa điểm $B$ và $C$ là $70m$.",
  "Diện tích tam giác $ABC$ bằng $1000\\sqrt{3}m^{2}$.",
  "Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $70\\sqrt{2}m$."
 ],
 "0702-15": [
  "Cho hệ bất phương trình bậc nhất hai ẩn $\\left\\{\\begin{gathered}2x+y\\le 4\\\\x+2y\\le 4\\\\x\\ge 0\\\\y\\ge 0\\end{gathered}\\right. \\left(I\\right)$. Các mệnh đề sau đúng hay sai?",
  "Cặp $\\left(0;1\\right)$ không thuộc miền nghiệm của hệ.",
  "Cặp $\\left(4;1\\right)$ thuộc miền nghiệm của hệ.",
  "Biểu diễn miền nghiệm của hệ là",
  "Gọi $\\left(x;y\\right)$ thỏa mãn hệ $\\left(I\\right)$. Biểu thức $F\\left(x;y\\right)=3x+4y+7$ đạt giá trị lớn nhất là tại $\\left(0;2\\right)$."
 ],
 "0702-16": [
  "Lớp 10B có 40 bạn tham gia ít nhất một câu lạc bộ của trường, trong đó có 25 bạn tham gia Câu lạc bộ Tiếng Anh và 20 bạn tham gia Câu lạc bộ Toán học. Giả sử lịch sinh hoạt của hai câu lạc bộ được xếp vào các buổi khác nhau. Hỏi có bao nhiêu bạn tham gia cả hai câu lạc bộ?"
 ],
 "0702-17": [
  "Một cửa hàng nhập về hai loại vở: loại I giá 8 nghìn đồng/quyển và loại II giá 12 nghìn đồng/quyển với tổng số vốn tối đa là 600 nghìn đồng. Nếu cửa hàng đã nhập 30 quyển vở loại I thì có thể nhập được nhiều nhất bao nhiêu quyển vở loại II?"
 ],
 "0702-18": [
  "(0,5 điểm) Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ thỏa mãn $\\overrightarrow{u}.\\overrightarrow{v}=6,\\left|\\overrightarrow{u}\\right|=3$ và $\\left|\\overrightarrow{v}\\right|=4$. Tính giá trị của $\\cos \\left(\\overrightarrow{u},\\overrightarrow{v}\\right)$."
 ],
 "0702-19": [
  "Điểm kiểm tra thường xuyên môn Toán của 20 học sinh tổ 1 và tổ 2 được thống kê trong bảng sau\n|Điểm|6|7|8|9|10|\n|Số học sinh|2|5|8|3|2|\na) (0,5 điểm) Tìm mốt và khoảng biến thiên của mẫu số liệu trên. b) (0,5 điểm) Tính số điểm trung bình của 20 học sinh trên."
 ],
 "0702-20": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có các đỉnh $A\\left(-1;1\\right),B\\left(2;3\\right)$ và $C\\left(5;0\\right)$. a. (0,5 điểm) Tìm tọa độ vectơ $\\overrightarrow{u}=2\\overrightarrow{AB}-\\overrightarrow{AC}$. b. (0,5 điểm) Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành."
 ],
 "0702-21": [
  "(0,5 điểm) Một vật khối lượng $m=40\\sqrt{3}kg$ được treo ở trạng thái cố định trên trần nhà bằng hai sợi dây không dãn có độ dài bằng nhau. Biết rằng lực căng dây $\\overrightarrow{T_{1}}$ và $\\overrightarrow{T_{2}}$ có độ lớn như nhau và hợp với nhau một góc $60^{\\circ}$. Lực căng của dây bằng bao nhiêu? Biết $P=mg,g=10m/s^{2}$."
 ],
 "0703-01": [
  "Mệnh đề phủ định của mệnh đề $P: \"\\forall x\\in \\mathbb{R} ,x^{2}-4x+5\\ge 0\"$ là:",
  "$\\exists x\\in \\mathbb{R} ,x^{2}-4x+5\\ge 0$.",
  "$\\exists x\\in \\mathbb{R} ,x^{2}-4x+5=0$.",
  "$\\forall x\\in \\mathbb{R} ,x^{2}-4x+5\\le 0$.",
  "$\\exists x\\in \\mathbb{R} ,x^{2}-4x+5<0$."
 ],
 "0703-02": [
  "Cho hai tập hợp $A=(-\\infty ;7]$ và $B=[3;10)$. Tìm $A\\cap B$.",
  "$A\\cap B=[3;7]$.",
  "$A\\cap B=(-\\infty ;10)$.",
  "$A\\cap B=(-\\infty ;3)\\cup [7;10)$.",
  "$A\\cap B=(3;7]$."
 ],
 "0703-03": [
  "Cặp số nào sau đây là nghiệm của bất phương trình $x-2y+5>0$?",
  "$(2;4)$.",
  "$(0;2)$.",
  "$(1;3)$.",
  "$(-3;1)$."
 ],
 "0703-04": [
  "Giá trị của $\\cos 120^{\\circ}$ là:",
  "$\\frac{1}{2}$.",
  "$\\frac{\\sqrt{3}}{2}$.",
  "$-\\frac{1}{2}$.",
  "$-\\frac{\\sqrt{3}}{2}$."
 ],
 "0703-05": [
  "Tam giác $ABC$ có $b=5,c=8$ và $\\hat{A}=60^{\\circ}$. Độ dài cạnh $a$ là:",
  "$6$.",
  "$\\sqrt{59}$.",
  "$7$.",
  "$8$."
 ],
 "0703-06": [
  "Vectơ có điểm đầu $M$, điểm cuối $N$ được kí hiệu là",
  "$MN$.",
  "$\\overrightarrow{NM}$ .",
  "$\\left|\\overrightarrow{MN}\\right|$.",
  "$\\overrightarrow{MN}$ ."
 ],
 "0703-07": [
  "Cho đoạn thẳng $CD$ và điểm $N$. Khẳng định nào sau đây là điều kiện cần và đủ để $N$ là trung điểm của $CD$?",
  "$\\overrightarrow{NC}=\\overrightarrow{ND}$",
  "$NC=ND$",
  "$\\overrightarrow{NC}+\\overrightarrow{ND}=\\vec{0}$",
  "$\\overrightarrow{CN}=\\overrightarrow{DN}$"
 ],
 "0703-08": [
  "Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(2;-3)$ và $B(5;-1)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là:",
  "$(7;-4)$.",
  "$(-3;-2)$.",
  "$(3;2)$.",
  "$(-3;4)$."
 ],
 "0703-09": [
  "Hai người đứng hai bên bờ kênh, cùng kéo một chiếc thuyền xuôi trên kênh. Người $A$ kéo với một lực bằng $60 N,$ người $B$ kéo với một lực bằng $80 N,$ hai lực hợp nhau một góc bằng $90^{\\circ}$. Vậy hợp lực mà hai người đã tác động lên thuyền có độ lớn bằng bao nhiêu?",
  "$100 N$.",
  "$70 N$.",
  "$20 N$.",
  "$140 N$."
 ],
 "0703-10": [
  "Tìm số gần đúng của $a=2851275$ với độ chính xác $d=300$",
  "2850025.",
  "2851000.",
  "2851200",
  "2851575."
 ],
 "0703-11": [
  "Số áo bán được trong một quý ở cửa hàng bán áo sơ mi nam được thống kê như sau:\n|Cỡ áo|36|37|38|39|40|41|42|\n|Tần số|13|45|126|125|110|40|12|\nMốt của bảng phân bố tần số trên bằng",
  "$38$.",
  "$42$.",
  "$12$.",
  "$126$."
 ],
 "0703-12": [
  "Điểm kiểm tra môn Toán cuối năm của một nhóm gồm 9 học sinh lớp 10 lần lượt là 1; 1; 3; 6; 7; 8; 8; 9; 10. Điểm trung bình của cả nhóm gần nhất với số nào dưới đây?",
  "$7$.",
  "$5,9$.",
  "$7,5$.",
  "$6,5$."
 ],
 "0703-13": [
  "Cho tam giác $ABC$ có $BC=a=8,AB=c=5,\\widehat{ABC}=60^{\\circ}$. Xét tính đúng sai của các khẳng định sau:",
  "Độ dài cạnh $AC=7$.",
  "Góc $\\widehat{BAC}$ là góc tù.",
  "Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $\\frac{7\\sqrt{3}}{3}$.",
  "Biểu thức $T=\\sin A-2\\sin B+\\sin C$ có giá trị bằng 0."
 ],
 "0703-14": [
  "Trong mặt phẳng tọa độ $Oxy$, cho các điểm $A=(2;-2),B=(4;1)$ và $C=(0;-1)$. Các mệnh đề sau đúng hay sai?",
  "Tọa độ vectơ $\\overrightarrow{AB}=(2;-3)$",
  "Nếu $I$ là trung điểm của đoạn thẳng $AB$ thì $I=(6;-1)$",
  "Điểm $G=(2;-\\frac{2}{3})$ là trọng tâm của tam giác $ABC$.",
  "Điểm $M$ thỏa mãn $\\overrightarrow{AM}=\\overrightarrow{AB}-2\\overrightarrow{AC}$. Tọa độ của điểm $M$ là $(8;-1)$."
 ],
 "0703-15": [
  "Cho mẫu số liệu sau: $12; 21; 35; 17; 43; 8; 59; 72; 74; 55$. Các mệnh đề sau đúng hay sai?",
  "Kích thước mẫu là $n=12$.",
  "Giá trị trung bình của mẫu số liệu là $\\overline{x}=39,6.$",
  "Tứ phân vị trên của mẫu là $59$.",
  "Phương sai của mẫu là $s^{2}\\approx 549,6$."
 ],
 "0703-16": [
  "Trong mặt phẳng tọa độ $Oxy$ cho các điểm $A\\left(1; 3\\right), B\\left(-2; 4\\right), C\\left(2; -1\\right)$. Tích vô hướng $\\overrightarrow{AB}.\\overrightarrow{AC}$ bằng?"
 ],
 "0703-17": [
  "Trong một buổi kiểm tra sức khỏe cho học sinh của trường THPT X, người điều tra ghi lại chiều cao của một nhóm học sinh khối 10 (đơn vị cm). Kết quả được viết lại như sau: 154; 160; 155; 162; 165; 162; 155; 160; 165; 162; 180; 170 Tính độ lệch chuẩn của mẫu số liệu (kết quả làm tròn đến hàng phần chục)."
 ],
 "0703-18": [
  "Sản lượng lúa (đơn vị: tấn) của 40 thửa ruộng thí nghiệm có cùng diện tích được trình bày trong bảng phân bố tần số sau đây:\n|Sản lượng|20|21|22|23|24|\n|Tần số|5|8|11|10|6|\nHãy tính sản lượng trung bình của 40 thửa ruộng trên? (kết quả làm tròn đến hàng phần mười)."
 ],
 "0703-19": [
  "Trên nóc một tòa nhà có một cột ăng-ten cao $6 m$. Từ vị trí quan sát $A$ cao $7 m$ so với mặt đất, có thể nhìn thấy đỉnh $B$ và chân $C$ của cột ăng-ten dưới góc $50^{\\circ}$ và $40^{\\circ}$ so với phương nằm ngang. Chiều cao của tòa nhà là bao nhiêu mét ? ( các kết quả làm tròn đến hàng phần mười)."
 ],
 "0703-20": [
  "Trong bản vẽ kỹ thuật mô tả vị trí các nút giao trên mặt đất (mặt phẳng $Oxy$) khi lắp đặt đường cáp ngầm thẳng. Người ta xác định 4 vị trí nút giao tạo thành hình bình hành $ABCD$ có tâm $I(1;1)$, đỉnh $A(-2;3)$, vị trí tiếp giáp với tín hiệu nguồn tại điểm $K(-1;2)$ nằm trên đường thẳng $AB$ (như hình vẽ). Em hãy tìm tọa độ các nút giao ở đỉnh $B$ và đỉnh $D$ trong bản vẽ, biết đỉnh $D$ có hoành độ gấp đôi tung độ?"
 ],
 "0704-01": [
  "Phát biểu nào sau đây là một mệnh đề toán học?",
  "An Giang là một tỉnh thuộc vùng Đồng bằng sông Cửu Long.",
  "Hôm nay trời đẹp quá!",
  "Số $15$ là số nguyên tố.",
  "Bạn đã làm bài tập Toán chưa?"
 ],
 "0704-02": [
  "Cho hai tập hợp $A = \\left\\{1; 2; 3; 5; 7\\right\\}$ và $B = \\left\\{2; 3; 4; 5; 6\\right\\}$. Tập hợp $A \\cap B$ bằng",
  "$\\left\\{2; 3; 5\\right\\}$.",
  "$\\left\\{1; 2; 3; 4; 5; 6; 7\\right\\}$.",
  "$\\left\\{1; 7\\right\\}$.",
  "$\\left\\{4; 6\\right\\}$."
 ],
 "0704-03": [
  "Cặp số $\\left(x; y\\right)$ nào sau đây là một nghiệm của bất phương trình $2x - y > 3$?",
  "$\\left(1; 1\\right)$.",
  "$\\left(2; 1\\right)$.",
  "$\\left(3; 2\\right)$.",
  "$\\left(0; -3\\right)$."
 ],
 "0704-04": [
  "Cho góc $\\alpha$ thỏa mãn $0^{\\circ} < \\alpha < 180^{\\circ}$. Khẳng định nào sau đây sai?",
  "$\\sin \\left(180^{\\circ} - \\alpha \\right) = \\sin \\alpha$.",
  "$\\cos \\left(180^{\\circ} - \\alpha \\right) = -\\cos \\alpha$.",
  "$\\tan \\left(180^{\\circ}- \\alpha \\right) = -\\tan \\alpha$.",
  "$\\cot \\left(180^{\\circ} - \\alpha \\right) = \\cot \\alpha$."
 ],
 "0704-05": [
  "Cho tam giác $ABC$ có $AB = 5$, $AC = 6$ và $\\widehat{BAC} = 60^{\\circ}$. Độ dài cạnh $BC$ bằng",
  "$\\sqrt{31}$.",
  "$31$.",
  "$\\sqrt{61}$.",
  "$\\sqrt{91}$."
 ],
 "0704-06": [
  "Cho ba điểm phân biệt $A, B, C$. Đẳng thức vectơ nào sau đây đúng?",
  "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.",
  "$\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{BC}$.",
  "$\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{BC}$.",
  "$\\overrightarrow{CA} + \\overrightarrow{AB} = \\overrightarrow{BC}$."
 ],
 "0704-07": [
  "Cho đoạn thẳng $AB$ có $I$ là trung điểm và $M$ là một điểm tùy ý. Đẳng thức nào sau đây đúng?",
  "$\\overrightarrow{MA} + \\overrightarrow{MB} = \\overrightarrow{MI}$.",
  "$\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.",
  "$\\overrightarrow{IA} + \\overrightarrow{IB} = 2\\overrightarrow{AB}$.",
  "$\\overrightarrow{AI} = 2\\overrightarrow{AB}$."
 ],
 "0704-08": [
  "Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A\\left(1; -2\\right)$ và $B\\left(4; 2\\right)$. Độ dài đoạn thẳng $AB$ bằng",
  "$7$.",
  "$\\sqrt{7}$.",
  "$5$.",
  "$25$."
 ],
 "0704-09": [
  "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = \\left(2; -1\\right)$ và $\\vec{v} = \\left(3; 6\\right)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng",
  "$12$.",
  "$0$.",
  "$-12$.",
  "$5$."
 ],
 "0704-10": [
  "Số quy tròn của số gần đúng $a = 3,14159$ với độ chính xác $d = 0,005$ là",
  "$3,14$.",
  "$3,142$.",
  "$3,15$.",
  "$3,1$."
 ],
 "0704-11": [
  "Điểm kiểm tra môn Toán của một nhóm $9$ học sinh được ghi lại như sau: $6; 7; 7; 8; 8; 8; 9; 9; 10$. Mốt của mẫu số liệu trên là",
  "$7$.",
  "$8$.",
  "$9$.",
  "$10$."
 ],
 "0704-12": [
  "Chiều cao (đơn vị: cm) của $6$ học sinh trong một tổ lần lượt là: $158; 162; 165; 160; 171; 164$. Khoảng biến thiên của mẫu số liệu trên là",
  "$6 cm$.",
  "$11 cm$.",
  "$13 cm$.",
  "$15 cm$."
 ],
 "0704-13": [
  "Cho hệ bất phương trình: $\\left\\{\\begin{matrix}x \\ge 0\\\\y \\ge 0\\\\x + y \\le 10\\\\2x + y \\le 16\\end{matrix}\\right. \\left(*\\right)$",
  "Hệ $\\left(*\\right)$ là một hệ bất phương trình bậc nhất hai ẩn $x, y$.",
  "Điểm $M\\left(2; 5\\right)$ thuộc miền nghiệm của hệ bất phương trình $\\left(*\\right)$.",
  "Miền nghiệm của hệ bất phương trình $\\left(*\\right)$ là miền tứ giác $OABC$ (kể cả biên) với các đỉnh $O\\left(0; 0\\right)$, $A\\left(8; 0\\right)$, $B\\left(6; 4\\right)$ và $C\\left(0; 10\\right)$.",
  "Giá trị lớn nhất của biểu thức $F\\left(x; y\\right) = 3x + 2y$ với $\\left(x; y\\right)$ thỏa mãn hệ $\\left(*\\right)$ bằng $24$."
 ],
 "0704-14": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A\\left(1; 1\\right)$, $B\\left(4; 5\\right)$ và $C\\left(-3; 4\\right)$.",
  "Tọa độ của vectơ $\\overrightarrow{AB}$ là $\\left(3; 4\\right)$.",
  "Tọa độ trung điểm $I$ của đoạn thẳng $AC$ là $\\left(-1; \\frac{5}{2}\\right)$.",
  "Chu vi của tam giác $ABC$ bằng $10 + 5\\sqrt{2}$.",
  "Điểm $D\\left(0; 8\\right)$ là đỉnh thứ tư của hình vuông $ABDC$."
 ],
 "0704-15": [
  "Thống kê điểm thi môn Toán cuối học kì 1 của $10$ học sinh tiêu biểu lớp 10A thu được mẫu số liệu sau: $6; 7; 7; 8; 8; 8; 9; 9; 10; 10$.",
  "Số trung bình cộng của mẫu số liệu trên là $8,2$.",
  "Trung vị của mẫu số liệu trên là $8,5$.",
  "Khoảng tứ phân vị của mẫu số liệu trên bằng $2$.",
  "Nếu nhóm học sinh lớp 10B có cùng điểm trung bình là $8,2$ nhưng độ lệch chuẩn là $s_{B} = 0,85$ thì kết quả học tập của nhóm học sinh lớp 10B đồng đều hơn nhóm học sinh lớp 10A."
 ],
 "0704-16": [
  "Cho tam giác $ABC$ có $AC = 8$, $\\widehat{B}=60^{\\circ}$ và $\\widehat{C} = 45^{\\circ}$. Tính độ dài cạnh $AB$ (làm tròn kết quả đến hàng phần trăm)"
 ],
 "0704-17": [
  "Một người kéo một kiện hàng trượt trên sàn nhà nằm ngang bằng một lực $\\vec{F}$ có độ lớn $100 N$, hướng của lực $\\vec{F}$ hợp với phương chuyển động nằm ngang một góc $30^{\\circ}$. Tính công $A$ (đơn vị: Jun) của lực $\\vec{F}$ thực hiện được khi kiện hàng dịch chuyển một quãng đường dài $20 m$ (làm tròn kết quả đến hàng đơn vị)."
 ],
 "0704-18": [
  "(1,0 điểm) Cho hai tập hợp $A = \\left(-3; 5\\right]$ và $B = \\left[1; 8\\right)$. Tìm các tập hợp $A \\cap B$, $A \\cup B$, $A \\setminus B$ và $C_{\\mathbb{R} }A$."
 ],
 "0704-19": [
  "(1,0 điểm) Cho hình bình hành $ABCD$ có tâm $O$. a) Chứng minh rằng với điểm $M$ bất kì, ta có: $\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB} + \\overrightarrow{MD}$. b) Gọi $G$ là trọng tâm tam giác $ABC$. Hãy phân tích vectơ $\\overrightarrow{DG}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$."
 ],
 "0704-20": [
  "(1,0 điểm) Để đo chiều cao $CD$ của một tháp phát sóng viễn thông dựng thẳng đứng trên mặt đất bằng phẳng, một nhóm học sinh lớp 10 đứng tại vị trí $A$ dùng giác kế ngắm nhìn đỉnh $D$ của tháp với góc nâng $\\widehat{CAD} = 42^{\\circ}$. Sau đó, các bạn di chuyển thẳng về phía chân tháp $C$ một đoạn $AB = 35 m$ đến vị trí $B$ và ngắm nhìn đỉnh $D$ với góc nâng $\\widehat{CBD} = 58^{\\circ}$ (biết ba điểm $A, B, C$ thẳng hàng, điểm $B$ nằm giữa $A$ và $C$; bỏ qua chiều cao của giác kế). Tính chiều cao $CD$ của tháp phát sóng (làm tròn kết quả đến hàng phần chục, đơn vị là m)."
 ],
 "0801-01": [
  "Cho mệnh đề $P$: “$\\forall x\\in\\mathbb{R},x^{2} + 1 > 0$”. Mệnh đề phủ định của mệnh đề $P$ và tính đúng sai của nó là",
  "$\\overline{P}$: “$\\exists x\\in\\mathbb{R},x^{2} + 1 \\leq 0$”, đây là mệnh đề đúng.",
  "$\\overline{P}$: “$\\exists x\\in\\mathbb{R},x^{2} + 1 \\leq 0$”, đây là mệnh đề sai.",
  "$\\overline{P}$: “$\\forall x\\in\\mathbb{R},x^{2} + 1 \\leq 0$”, đây là mệnh đề sai.",
  "$\\overline{P}$: “$\\exists x\\in\\mathbb{R},x^{2} + 1 < 0$”, đây là mệnh đề đúng."
 ],
 "0801-02": [
  "Cho hai tập hợp A = {1; 2; 3; 4} và B = {3; 4; 5}. Tập hợp A ∖ B bằng",
  "$\\{ 1;2\\}$.",
  "$\\{ 3;4\\}$.",
  "$\\{ 5\\}$.",
  "$\\{ 1;2;3;4;5\\}$."
 ],
 "0801-03": [
  "Bác An dự định mua hai loại phân bón gồm phân đạm (loại $X$) và phân lân (loại $Y$) để bón cho vườn cây. Giá mỗi bao phân đạm là $300\\, 000$ đồng và giá mỗi bao phân lân là $200\\, 000$ đồng. Bác An có tổng số tiền tối đa là $3\\, 000\\, 000$ đồng để mua phân bón. Gọi $x$ và $y$ lần lượt là số bao phân đạm và phân lân mà bác An mua ($x,y\\mathbb{\\in N}$). Bất phương trình mô tả điều kiện về số tiền mua hai loại phân bón của bác An là",
  "$2x + 3y \\leq 30$.",
  "$3x + 2y \\geq 30$.",
  "$3x + 2y \\leq 30$.",
  "$3x + 2y < 30$."
 ],
 "0801-04": [
  "Cho tam giác $ABC$ có $a = 8,b = 10$, góc $C$ bằng $60^{\\circ}$. Độ dài cạnh $c$ là",
  "$c = 3\\sqrt{21}$.",
  "$c = 7\\sqrt{2}$.",
  "$c = 2\\sqrt{11}$.",
  "$c = 2\\sqrt{21}$."
 ],
 "0801-05": [
  "Cho hình bình hành $ABCD$ tâm $O$. Khi đó $\\overrightarrow{AB} - \\overrightarrow{AD}$ bằng vectơ nào?",
  "$\\overrightarrow{AC}$.",
  "$\\overrightarrow{DB}$.",
  "$\\overrightarrow{BD}$.",
  "$\\overrightarrow{CA}$."
 ],
 "0801-06": [
  "Gọi $G$ là trọng tâm tam giác vuông $ABC$ với cạnh huyền $BC = 12$. Vectơ $\\overrightarrow{GB} + \\overrightarrow{GC}$ có độ dài bằng",
  "$2$.",
  "$4$.",
  "$8$.",
  "$2\\sqrt{3}$."
 ],
 "0801-07": [
  "Cho đoạn thẳng $AB$ có $I$ là trung điểm. Đẳng thức vectơ nào sau đây đúng?",
  "$\\overrightarrow{IA} + \\overrightarrow{IB} = \\overrightarrow{0}$.",
  "$\\overrightarrow{IA} = \\overrightarrow{IB}$.",
  "$\\overrightarrow{AI} + \\overrightarrow{BI} = 2\\overrightarrow{AB}$.",
  "$\\overrightarrow{IA} - \\overrightarrow{IB} = \\overrightarrow{0}$."
 ],
 "0801-08": [
  "Trong mặt phẳng tọa độ $Oxy$, cho $\\overrightarrow{a} = (2; - 1)$ và $\\overrightarrow{b} = ( - 3;4)$. Tọa độ của vectơ $\\overrightarrow{u} = 2\\overrightarrow{a} + \\overrightarrow{b}$ là",
  "$(1;2)$.",
  "$( - 1;3)$.",
  "$(7;2)$.",
  "$(1; - 2)$."
 ],
 "0801-09": [
  "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\overrightarrow{a} = \\left( 1;\\sqrt{3} \\right)$ và $\\overrightarrow{b} = \\left( - 1;\\sqrt{3} \\right)$. Góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng",
  "$60^{\\circ}$.",
  "$30^{\\circ}$.",
  "$120^{\\circ}$.",
  "$150^{\\circ}$."
 ],
 "0801-10": [
  "Chiều dài gần đúng của một cái bàn học là $a = 1,23\\text{ m}$ với độ chính xác $d = 0,01\\text{ m}$. Số quy tròn của số $a$ là",
  "$1,2\\text{ m}$.",
  "$1,23\\text{ m}$.",
  "$1,24\\text{ m}$.",
  "$1,25\\text{ m}$."
 ],
 "0801-11": [
  "Tuổi đời của $16$ công nhân trong xưởng sản xuất được thống kê trong bảng sau:\n|Tuổi|25|26|27|29|30|31|Cộng|\n|Số người|2|3|4|3|3|1|16|\nTuổi đời trung bình của 16 công nhân trong xưởng sản xuất đó là",
  "$28$.",
  "$27,75$.",
  "$27,875$.",
  "$27$."
 ],
 "0801-12": [
  "Cho mẫu số liệu: $4;6;8;10;12$. Phương sai của mẫu số liệu này bằng",
  "$4$.",
  "$8$.",
  "$2\\sqrt{2}$.",
  "$10$."
 ],
 "0801-13": [
  "Cho hai tập hợp số A = (−3; 4] và B = [1; 6). Xét tính đúng, sai của các khẳng định sau:",
  "Khoảng $( - 3;4)$ được biểu diễn trên trục số bằng cách dùng dấu ngoặc tròn tại $- 3$ và $4$, gạch bỏ phần nằm ngoài hai đầu mút đó.",
  "Giao của hai tập hợp là A ∩ B = [1; 4].",
  "Hợp của hai tập hợp là A ∪ B = (−3; 6].",
  "Tập hợp $B\\backslash A$ có đúng $2$ phần tử là số nguyên."
 ],
 "0801-14": [
  "Trong mặt phẳng tọa độ $Oxy$, cho $\\overrightarrow{u} = 2\\overrightarrow{i} - 3\\overrightarrow{j}$ và $\\overrightarrow{v} = ( - 4;1)$. Xét tính đúng, sai của các khẳng định sau:",
  "Tọa độ của vectơ $\\overrightarrow{u}$ là $(2; - 3)$.",
  "Hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ không cùng phương.",
  "Nếu $\\overrightarrow{w} = m\\overrightarrow{u} + n\\overrightarrow{v}$ với $\\overrightarrow{w} = (0; - 10)$ thì $m = 4,n = 2$.",
  "Giá trị của tích vô hướng $\\overrightarrow{u} \\cdot \\left( \\overrightarrow{u} - 2\\overrightarrow{v} \\right)$ bằng $35$."
 ],
 "0801-15": [
  "Một công ty vận chuyển $A$ dự kiến thưởng cho nhân viên giao hàng $B$ vào cuối năm dựa vào số đơn hàng giao được trong năm. Số đơn hàng của nhân viên $B$ giao được trong $12$ tháng được cho trong dãy sau: $1002;\\quad 510;\\quad 430;\\quad 395;\\quad 400;\\quad 401;\\quad 396;\\quad 299;\\quad 450;\\quad 450;\\quad 560;\\quad 611$. Xét tính đúng, sai của các khẳng định sau:",
  "Số đơn hàng trung bình nhân viên $B$ giao được trong một tháng bằng $492$ đơn hàng.",
  "Mốt của mẫu số liệu trên là $M_{o} = 450$ đơn hàng.",
  "Trung vị của mẫu số liệu trên bằng $440$ đơn hàng và khoảng tứ phân vị bằng $137$ đơn hàng.",
  "Mẫu số liệu trên có hai giá trị bất thường (giá trị ngoại lệ), và sau khi loại bỏ các giá trị bất thường thì số đơn hàng trung bình mỗi tháng của nhân viên $B$ giảm xuống còn khoảng $445,6$ đơn hàng."
 ],
 "0801-16": [
  "Để đo khoảng cách giữa hai địa điểm $A$ và $C$ ở hai bên bờ một đầm lầy mà không thể đo trực tiếp, người ta chọn một điểm quan sát $B$ trên đất liền sao cho $AB = 12\\text{ km}$, $BC = 5\\text{ km}$ và đo được góc $\\widehat{ACB} = 37^{\\circ}$ (tham khảo hình vẽ). Tính khoảng cách $AC$ (đơn vị: $\\text{km}$, làm tròn kết quả đến hàng phần mười)."
 ],
 "0801-17": [
  "Một hộ nông dân dự định trồng cà phê và ca cao trên diện tích tối đa là $10\\text{ ha}$. Nếu trồng cà phê thì cần $20$ công lao động và thu lợi nhuận $30$ triệu đồng trên mỗi hecta; nếu trồng ca cao thì cần $30$ công lao động và thu lợi nhuận $40$ triệu đồng trên mỗi hecta. Biết rằng tổng số công lao động gia đình có thể huy động tối đa là $240$ công. Hỏi hộ nông dân thu được lợi nhuận cao nhất là bao nhiêu triệu đồng?"
 ],
 "0801-18": [
  "Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A(1; - 2)$, $B(3;2)$ và $C( - 1;4)$. a) Tìm tọa độ của các vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$. b) Tìm tọa độ điểm $E$ thuộc trục hoành $Ox$ sao cho ba điểm $A,B,E$ thẳng hàng. c) Tìm tọa độ điểm $D$ thỏa mãn đẳng thức vectơ $\\overrightarrow{AD} = 2\\overrightarrow{AB} - \\overrightarrow{BC}$."
 ],
 "0801-19": [
  "Một chiếc xe được kéo từ $A$ đến $B$ trên một đoạn đường thẳng nằm ngang dài $150\\text{ m}$. Lực kéo $\\overrightarrow{F}$ không đổi, có độ lớn $80\\text{ N}$ và hợp với hướng chuyển động $\\overrightarrow{AB}$ một góc $60^{\\circ}$. Lực kéo $\\overrightarrow{F}$ được phân tích thành hai lực thành phần ${\\overrightarrow{F}}_{1}$ và ${\\overrightarrow{F}}_{2}$ sao cho $\\overrightarrow{F} = {\\overrightarrow{F}}_{1} + {\\overrightarrow{F}}_{2}$, trong đó ${\\overrightarrow{F}}_{1}$ hướng thẳng đứng lên trên và ${\\overrightarrow{F}}_{2}$ cùng hướng với $\\overrightarrow{AB}$ (tham khảo hình vẽ). Biết rằng công của lực $\\overrightarrow{F}$ không đổi khi điểm đặt của lực dịch chuyển thẳng từ $A$ đến $B$ được tính theo công thức $A = \\overrightarrow{F} \\cdot \\overrightarrow{AB}$, trong đó cường độ lực tính bằng Newton ($\\text{N}$), quãng đường tính bằng mét ($\\text{m}$), còn công của lực tính bằng Jun ($\\text{J}$). Gọi $m,n,k$ lần lượt là công của các lực $\\overrightarrow{F},{\\overrightarrow{F}}_{1}$ và ${\\overrightarrow{F}}_{2}$ khi xe đi từ $A$ đến $B$. Tính giá trị biểu thức $S = m - n + 2k$."
 ],
 "0801-20": [
  "Để khảo sát mức độ rèn luyện bài tập hàng tuần của hai nhóm học sinh Lớp 10A và Lớp 10B, giáo viên ghi nhận số bài tập hoàn thành trong tuần của đại diện học sinh mỗi lớp trong $5$ tuần liên tiếp như sau\n|Lớp|Tuần 1|Tuần 2|Tuần 3|Tuần 4|Tuần 5|\n|10A|12|14|15|16|18|\n|10B|10|13|15|17|20|\na) Tính số bài tập hoàn thành trung bình (${\\overline{x}}_{A},{\\overline{x}}_{B}$) của mỗi lớp. b) Tính phương sai ($s_{A}^{2},s_{B}^{2}$) và độ lệch chuẩn ($s_{A},s_{B}$) về số bài tập hoàn thành của hai lớp (làm tròn kết quả đến hàng phần trăm). Từ đó cho biết học sinh lớp nào có mức độ rèn luyện đồng đều hơn?"
 ],
 "0901-01": [
  "Mệnh đề phủ định của mệnh đề “$\\forall x\\in \\mathbb{R} , x^{2}+3x-2>0$” là",
  "$\\forall x\\in \\mathbb{R} , x^{2}+3x-2\\ne 0$.",
  "$\\forall x\\in \\mathbb{R} , x^{2}+3x-2<0$.",
  "$\\exists x\\in \\mathbb{R} , x^{2}+3x-2<0$.",
  "$\\exists x\\in \\mathbb{R} , x^{2}+3x-2\\le 0$."
 ],
 "0901-02": [
  "Hệ bất phương trình nào dưới đây là hệ bất phương trình bậc nhất hai ẩn?",
  "$\\left\\{\\begin{matrix}x+y-3<0\\\\x^{2}+y>0\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}2x-5y\\ge 1\\\\x+3y\\le 4\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}x+y+z>0\\\\2x-y<3\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{gathered}x-y\\le 5\\\\xy+1>0\\end{gathered}\\right.$."
 ],
 "0901-03": [
  "Cho tam giác $ABC$ có $a=6,b=10$, góc $C$ bằng $120^{\\circ}$. Độ dài cạnh $c$ bằng",
  "$c=\\sqrt{169}$.",
  "$c=2\\sqrt{19}$.",
  "$c=15$.",
  "$c=14$."
 ],
 "0901-04": [
  "Quy tròn số $54,1765$ đến hàng phần trăm ta được số",
  "$54,18$.",
  "$54,177$.",
  "$54,17$.",
  "$54,2$."
 ],
 "0901-05": [
  "Số lượng học sinh vắng mặt trong 10 ngày học tại một lớp học được ghi lại như sau: 2, 0, 1, 4, 3, 1, 2, 5, 0, 1. Tính khoảng biến thiên của mẫu số liệu này.",
  "3.",
  "4.",
  "5.",
  "6."
 ],
 "0901-06": [
  "Vectơ có điểm đầu là $M,$ điểm cuối là $N$ được kí hiệu là",
  "$\\overrightarrow{MN}$.",
  "$\\left|\\overrightarrow{MN}\\right|$.",
  "$\\overrightarrow{NM}$.",
  "$MN$."
 ],
 "0901-07": [
  "Cho hình bình hành $ABCD$. Vectơ nào sau đây bằng vectơ $\\overrightarrow{AD}$?",
  "$\\overrightarrow{CB}$.",
  "$\\overrightarrow{BA}$.",
  "$\\overrightarrow{DA}$.",
  "$\\overrightarrow{BC}$."
 ],
 "0901-08": [
  "Cho ba điểm bất kì $I,J,K$. Vectơ $\\overrightarrow{IK}+\\overrightarrow{KJ}$ bằng",
  "$\\overrightarrow{KJ}$.",
  "$\\overrightarrow{IJ}$.",
  "$\\overrightarrow{IK}$.",
  "$\\overrightarrow{JI}$ ."
 ],
 "0901-09": [
  "Cho $\\left|\\vec{a}\\right|=4$, $\\left|\\overrightarrow{b}\\right|=\\sqrt{2}$ và $\\left(\\vec{a},\\overrightarrow{b}\\right)=45^{\\circ}$. Tính $\\vec{a}.\\overrightarrow{b}.$",
  "$4\\sqrt{2}$.",
  "2.",
  "4.",
  "8."
 ],
 "0901-10": [
  "Trong mặt phẳng $Oxy$, cho vectơ $\\vec{u}=2\\vec{i}-7\\overrightarrow{j}$. Toạ độ của vectơ $\\vec{u}$ là",
  "$\\left(2; -7\\right)$.",
  "$\\left(-2; 7\\right)$.",
  "$\\left(-7; 2\\right)$.",
  "$\\left(7; -2\\right)$."
 ],
 "0901-11": [
  "Trong mặt phẳng $Oxy$, cho $A\\left(5;-2\\right)$ và $B\\left(1;6\\right)$. Tìm tọa độ trung điểm $I$ của đoạn thẳng $AB$.",
  "$I\\left(2;-4\\right)$.",
  "$I\\left(-2;4\\right)$.",
  "$I\\left(3;2\\right)$.",
  "$I\\left(4;-8\\right)$."
 ],
 "0901-12": [
  "Trong mặt phẳng $Oxy$, cho hai vectơ $\\vec{a}=\\left(-1 ; 5\\right)$, $\\vec{b}=\\left(3 ; 2\\right)$. Tọa độ vectơ $\\vec{u}=\\vec{a}-2\\vec{b}$ là",
  "$\\left(5 ; 1\\right)$.",
  "$\\left(-7 ; 1\\right)$.",
  "$\\left(-7 ; 9\\right)$.",
  "$\\left(-4 ; 3\\right)$."
 ],
 "0901-13": [
  "Mẫu số liệu thống kê chiều cao (đơn vị: cm) của 8 vận động viên đội tuyển bóng rổ như sau: 190 182 185 180 192 188 185 198",
  "Chiều cao trung bình của cả đội là $187,5$ cm.",
  "Trung vị của mẫu số liệu trên là $186,5$.",
  "Tứ phân vị thứ nhất và thứ ba của mẫu số liệu trên lần lượt là $183,5$ và 191.",
  "Phương sai của mẫu số liệu trên là $31,25$."
 ],
 "0901-14": [
  "Cho hình vuông $ABCD$ tâm $O$, cạnh bằng 4.",
  "$\\overrightarrow{AD}$ cùng phương với $\\overrightarrow{CB}$.",
  "$\\overrightarrow{AC}=-2\\overrightarrow{AO}$.",
  "$\\left(\\overrightarrow{AC};\\overrightarrow{AB}\\right)=30^{\\circ}$.",
  "$\\left|\\overrightarrow{BA}+\\overrightarrow{BC}\\right|=4\\sqrt{2}$."
 ],
 "0901-15": [
  "Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A\\left(2;1\\right),B\\left(5;5\\right)$ và $C\\left(9;2\\right)$.",
  "$\\overrightarrow{AC}=\\left(7;1\\right)$.",
  "$\\overrightarrow{AB}.\\overrightarrow{AC}=-25$.",
  "$\\cos \\widehat{BAC}>0$.",
  "Số đo của góc $\\widehat{BAC}$ bằng $135^{\\circ}$ (kết quả làm tròn đến hàng đơn vị theo đơn vị độ)."
 ],
 "0901-16": [
  "Công ty nội thất sản xuất hai loại ghế, ghế gỗ loại một và ghế gỗ loại hai. Để sản xuất một chiếc ghế gỗ loại một, cần 3 giờ làm việc và 1 đơn vị nguyên liệu, đem lại lợi nhuận 500 nghìn đồng. Để sản xuất một chiếc ghế gỗ loại hai cần 2 giờ làm việc và 2 đơn vị nguyên liệu, lợi nhuận 400 nghìn đồng. Công ty có tối đa 180 giờ làm việc và 100 đơn vị nguyên liệu mỗi tuần. Gọi $x,y$ lần lượt là số lượng ghế gỗ loại một và ghế gỗ loại hai cần sản xuất trong một tuần $\\left(x,y\\ge 0\\right).$ Hỏi xưởng cần sản xuất bao nhiêu chiếc ghế gỗ loại một để thu được lợi nhuận cao nhất."
 ],
 "0901-17": [
  "Hai người đứng hai bên bờ kênh, cùng kéo một chiếc thuyền xuôi trên kênh. Người $A$ kéo với một lực bằng $50 N,$ người $B$ kéo với một lực bằng $65 N,$ hai lực hợp nhau một góc bằng $60^{\\circ}$. Hợp lực mà hai người đã tác động lên thuyền có độ lớn bằng bao nhiêu (làm tròn đến hàng phần chục)."
 ],
 "0901-18": [
  "Xác định tập hợp sau và biểu diễn chúng lên trục số: $\\left(-5;7\\right]\\cap \\left[4;9\\right)$."
 ],
 "0901-19": [
  "Nhiệt độ cao nhất của một thành phố trong 12 ngày đầu tháng Ba được ghi lại trong bảng sau (đơn vị: độ C): 30 34 31 34 32 32 33 34 31 35 34 34 Tìm mốt của mẫu số liệu trên."
 ],
 "0901-20": [
  "Tính diện tích của tam giác $ABC$, biết $a=5, c=4, \\widehat{B}=135^{\\circ}$."
 ],
 "0901-21": [
  "Trong mặt phẳng $Oxy$ , cho tam giác $ABC$ có $A\\left(-3;0\\right),B\\left(5;0\\right)$ và $C\\left(2;6\\right)$. Tìm tọa độ trực tâm $H$ của tam giác $ABC$."
 ],
 "0901-22": [
  "Cho hệ bất phương trình bậc nhất hai ẩn có miền nghiệm là miền tứ giác $OABC$ như hình vẽ (phần không tô đậm). Tìm giá trị lớn nhất của biểu thức $F=x-4y+2025$ với $(x;y)$ nằm trong miền tứ giác $OABC$."
 ],
 "0902-01": [
  "Cho mệnh đề $P$: \"$\\forall x\\in\\mathbb{R},\\; x^{2} + 2x + 3 > 0$\". Mệnh đề phủ định của mệnh đề $P$ là:",
  "\"$\\exists x\\in\\mathbb{R},\\; x^{2} + 2x + 3 \\leq 0$\".",
  "\"$\\exists x\\in\\mathbb{R},\\; x^{2} + 2x + 3 < 0$\".",
  "\"$\\forall x\\in\\mathbb{R},\\; x^{2} + 2x + 3 \\leq 0$\".",
  "\"$\\exists x\\in\\mathbb{R},\\; x^{2} + 2x + 3 > 0$\"."
 ],
 "0902-02": [
  "Cho hai tập hợp $A = \\{ 1;2;3;5;7\\}$ và $B = \\{ 2;4;5;6;8\\}$. Tập hợp $A \\cap B$ là:",
  "$\\{ 1;3;7\\}$.",
  "$\\{ 2;5\\}$.",
  "$\\{ 1;2;3;4;5;6;7;8\\}$.",
  "$\\{ 4;6;8\\}$."
 ],
 "0902-03": [
  "Cặp số nào sau đây là nghiệm của bất phương trình $2x - 3y \\leq 5$?",
  "$(4;0)$.",
  "$(3; - 1)$.",
  "$(1; - 2)$.",
  "$(2;1)$."
 ],
 "0902-04": [
  "Cho tam giác $ABC$ có độ dài các cạnh $BC = a$, $AC = b$, $AB = c$. Mệnh đề nào sau đây đúng?",
  "$a^{2} = b^{2} + c^{2} + 2bc\\cos A$.",
  "$a^{2} = b^{2} + c^{2} - bc\\cos A$.",
  "$a^{2} = b^{2} + c^{2} - 2bc\\cos A$.",
  "$a^{2} = b^{2} + c^{2} + bc\\cos A$."
 ],
 "0902-05": [
  "Cho ba điểm phân biệt $A,B,C$. Có bao nhiêu vectơ khác vectơ-không có điểm đầu và điểm cuối là các điểm đã cho?",
  "$3$.",
  "$4$.",
  "$6$.",
  "$9$."
 ],
 "0902-06": [
  "Cho hình bình hành $ABCD$. Đẳng thức vectơ nào sau đây đúng?",
  "$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.",
  "$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{BD}$.",
  "$\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD}$.",
  "$\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{AC}$."
 ],
 "0902-07": [
  "Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(2; - 3)$ và $B(5;1)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là:",
  "$(7; - 2)$.",
  "$( - 3; - 4)$.",
  "$(3; - 2)$.",
  "$(3;4)$."
 ],
 "0902-08": [
  "Cho tam giác $ABC$ có $M$ là trung điểm của cạnh $BC$ và $G$ là trọng tâm của tam giác $ABC$. Khẳng định nào sau đây đúng?",
  "$\\overrightarrow{AG} = \\frac{1}{3}\\overrightarrow{AM}$.",
  "$\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AM}$.",
  "$\\overrightarrow{AG} = - \\frac{2}{3}\\overrightarrow{AM}$.",
  "$\\overrightarrow{AG} = \\frac{3}{2}\\overrightarrow{AM}$."
 ],
 "0902-09": [
  "Hai lực $\\overrightarrow{F_{1}},\\overrightarrow{F_{2}}$ cùng tác động lên một vật tại điểm $O$ có độ lớn lần lượt là $F_{1} = 30\\, N$, $F_{2} = 50\\, N$ và góc giữa hai vectơ lực là $60^{\\circ}$ (như hình vẽ). Độ lớn của hợp lực $\\overrightarrow{F} = \\overrightarrow{F_{1}} + \\overrightarrow{F_{2}}$ bằng:",
  "$80\\, N$.",
  "$70\\, N$.",
  "$10\\sqrt{19}\\, N$.",
  "$10\\sqrt{34}\\, N$."
 ],
 "0902-10": [
  "Cho số gần đúng $a = 3\\, 456\\, 789$ với độ chính xác $d = 500$. Số quy tròn của $a$ là:",
  "$3\\, 457\\, 000$.",
  "$3\\, 456\\, 000$.",
  "$3\\, 456\\, 800$.",
  "$3\\, 460\\, 000$."
 ],
 "0902-11": [
  "Số đôi giày thể thao bán được trong một tháng tại một cửa hàng được thống kê theo cỡ giày như bảng sau:\n|Cỡ giày|37|38|39|40|41|42|\n|Số đôi bán được|12|28|45|62|54|19|\nMốt của mẫu số liệu trên là:",
  "$62$.",
  "$39$.",
  "$41$.",
  "$40$."
 ],
 "0902-12": [
  "Cho mẫu số liệu về điểm kiểm tra thường xuyên môn Toán của một nhóm 7 học sinh: $5;\\; 6;\\; 7;\\; 7;\\; 8;\\; 9;\\; 10$. Khoảng biến thiên của mẫu số liệu trên bằng:",
  "$7$.",
  "$6$.",
  "$5$.",
  "$4$."
 ],
 "0902-13": [
  "Cho hai tập hợp $A = \\lbrack - 2;4)$ và $B = (1;6\\rbrack$. Xét tính đúng sai của các khẳng định sau:",
  "Số nguyên âm nhỏ nhất thuộc tập hợp $A$ là $- 2$.",
  "$A \\cap B = (1;4)$ và $A \\cup B = \\lbrack - 2;6\\rbrack$.",
  "Tập hợp $A\\backslash B$ có đúng $3$ phần tử là số nguyên.",
  "Cho tập hợp $C = \\lbrack m;m + 3\\rbrack$ với $m$ là tham số thực. Có đúng $4$ giá trị nguyên của $m$ để $C \\subset A$."
 ],
 "0902-14": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(1;2)$, $B(4; - 1)$ và $C(2;5)$. Xét tính đúng sai của các khẳng định sau:",
  "Tọa độ của vectơ $\\overrightarrow{AB}$ là $(3; - 3)$.",
  "Trung điểm $M$ của đoạn thẳng $BC$ có tọa độ là $M(3;2)$.",
  "Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 6$.",
  "Điểm $D(x;y)$ thuộc trục hoành $Ox$ sao cho tam giác $ABD$ vuông tại $A$ có hoành độ bằng $- 1$."
 ],
 "0902-15": [
  "Thời gian tự học ở nhà mỗi ngày (đơn vị: giờ) của một nhóm 10 học sinh lớp 10 được ghi lại như sau: $1,5;\\; 2,0;\\; 2,5;\\; 1,0;\\; 3,0;\\; 2,0;\\; 2,5;\\; 3,5;\\; 2,0;\\; 4,0$. Xét tính đúng sai của các khẳng định sau:",
  "Kích thước của mẫu số liệu trên là $n = 10$.",
  "Mốt của mẫu số liệu trên là $M_{o} = 2,5$.",
  "Số trung bình cộng của mẫu số liệu trên là $\\overline{x} = 2,4$.",
  "Khoảng tứ phân vị của mẫu số liệu trên là $\\Delta_{Q} = 1,0$."
 ],
 "0902-16": [
  "Để đo khoảng cách giữa hai địa điểm $B$ và $C$ bị ngăn cách bởi một hồ nước, người ta chọn một điểm $A$ ở vị trí thích hợp và đo được $AB = 80\\, m$, $AC = 100\\, m$ và góc $\\widehat{BAC} = 60^{\\circ}$ (như hình vẽ). Tính khoảng cách giữa hai địa điểm $B$ và $C$ theo đơn vị mét (kết quả làm tròn đến hàng phần mười)."
 ],
 "0902-17": [
  "Một xưởng thủ công sản xuất hai loại sản phẩm là loại I và loại II từ hai loại nguyên liệu là gỗ và sơn. Để sản xuất mỗi sản phẩm loại I cần $2\\, kg$ gỗ và $1\\, kg$ sơn, mang lại lợi nhuận $400$ nghìn đồng. Để sản xuất mỗi sản phẩm loại II cần $1\\, kg$ gỗ và $2\\, kg$ sơn, mang lại lợi nhuận $500$ nghìn đồng. Biết xưởng hiện có tối đa $80\\, kg$ gỗ và $100\\, kg$ sơn. Hỏi lợi nhuận lớn nhất mà xưởng có thể thu được là bao nhiêu triệu đồng?"
 ],
 "0902-18": [
  "Thống kê số quyển sách mà $20$ học sinh của lớp 10A đã đọc trong học kì 1 được cho trong bảng phân bố tần số sau:\n|Số quyển sách|2|3|4|5|6|\n|Số học sinh|2|5|6|5|2|\nHãy tính số trung bình cộng, phương sai và độ lệch chuẩn của mẫu số liệu trên (độ lệch chuẩn làm tròn đến hàng phần trăm)."
 ],
 "0902-19": [
  "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(1;1)$, $B(5;3)$ và $C(3;7)$. a) Tính tọa độ các vectơ $\\overrightarrow{AB}$, $\\overrightarrow{BC}$ và chứng minh tam giác $ABC$ vuông tại $B$. b) Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình chữ nhật."
 ],
 "0902-20": [
  "Trên bản đồ quy hoạch một khu công viên (gắn hệ trục tọa độ $Oxy$, đơn vị trên mỗi trục là $100\\, m$), người ta bố trí $4$ trạm đèn chiếu sáng tại các điểm $A,B,C,D$ tạo thành một hình bình hành $ABCD$ có tâm là đài phun nước $I(4;3)$. Biết vị trí trạm $A(1;0)$ và cổng vào công viên đặt tại điểm $K(0; - 4)$ thẳng hàng với hai trạm $A$ và $B$ (như hình vẽ). Em hãy tìm tọa độ của hai trạm đèn $B$ và $D$ trên bản đồ, biết trạm $B$ có tung độ gấp đôi hoành độ."
 ],
 "1001-01": [
  "Trong các câu sau, câu nào là mệnh đề?",
  "Em làm bài tập chưa?",
  "12 là số chẵn phải không?",
  "Hôm nay trời đẹp quá!",
  "5 là số nguyên tố."
 ],
 "1001-02": [
  "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
  "$x^{2}+y<6$.",
  "$x+y^{3}<10$.",
  "$5x-6y>3$.",
  "$4x-y^{2}<15$."
 ],
 "1001-03": [
  "Hệ bất phương trình nào sau đây là hệ bất phương trình bậc nhất hai ẩn?",
  "$\\left\\{\\begin{matrix}x+2y<5\\\\3x+y>0\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}-xy>4\\\\x+y<3\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}x-2y^{2}\\ge 7\\\\6x<0\\end{matrix}\\right.$.",
  "$\\left\\{\\begin{matrix}x^{3}+y>1\\\\4x+y^{2}\\le 2\\end{matrix}\\right.$."
 ],
 "1001-04": [
  "Cho góc $\\alpha$, $0^{\\circ}\\le \\alpha \\le 180^{\\circ}$. Khẳng định nào sau đây sai?",
  "$\\sin \\left(180^{\\circ}-\\alpha \\right)=\\sin \\alpha$.",
  "$\\cos \\left(180^{\\circ}-\\alpha \\right)=-\\cos \\alpha$.",
  "$\\tan \\left(180^{\\circ}-\\alpha \\right)=\\tan \\alpha$ $\\left(\\alpha \\ne 90^{\\circ}\\right)$.",
  "$\\cot \\left(180^{\\circ}-\\alpha \\right)=-\\cot \\alpha$ $\\left(0^{\\circ}<\\alpha <180^{\\circ}\\right)$."
 ],
 "1001-05": [
  "Cho tam giác ABC với $BC=a$, $AC=b$, $AB=c$ và S là diện tích của tam giác ABC. Khẳng định nào sau đây là đúng?",
  "$S=\\frac{1}{2}bc\\sin A$.",
  "$S=\\frac{1}{2}ab\\sin A$.",
  "$S=\\frac{1}{2}bc\\sin B$.",
  "$S=\\frac{1}{2}ac\\sin C$."
 ],
 "1001-06": [
  "Cho tam giác ABC với $BC=a$, $AC=b$, $AB=c$ và R là bán kính đường tròn ngoại tiếp tam giác ABC. Khẳng định nào sau đây là đúng?",
  "$\\frac{a}{\\sin A}=R$.",
  "$\\frac{c}{\\sin C}=2R$.",
  "$\\frac{2b}{\\sin B}=R$.",
  "$\\frac{a}{2R}=\\sin C$."
 ],
 "1001-07": [
  "Trong tam giác $ABC$ có $AB=c,AC=b,BC=a$. Đẳng thức nào sau đây sai?",
  "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}$.",
  "$\\cos A=\\frac{b^{2}+c^{2}-a^{2}}{2bc}$.",
  "$a^{2}=b^{2}+c^{2}-2bc\\cos A$.",
  "$b^{2}=a^{2}+c^{2}-ac\\cos B$."
 ],
 "1001-08": [
  "Khẳng định nào sau đây là sai?",
  "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
  "$\\overrightarrow{ON}-\\overrightarrow{OM}=\\overrightarrow{MN}$.",
  "$\\overrightarrow{AB}+\\overrightarrow{BA}=\\overrightarrow{0}$.",
  "$\\overrightarrow{EF}-\\overrightarrow{EG}=\\overrightarrow{FG}$."
 ],
 "1001-09": [
  "Cho đoạn thẳng AB và I là trung điểm của đoạn thẳng AB. Khẳng định nào sau đây là đúng?",
  "$\\overrightarrow{AB}=\\frac{1}{2}\\overrightarrow{AI}$.",
  "$\\overrightarrow{IA}=\\overrightarrow{IB}$.",
  "$\\overrightarrow{AB}=2\\overrightarrow{AI}$.",
  "$\\overrightarrow{BI}=2\\overrightarrow{AB}$."
 ],
 "1001-10": [
  "Trong mặt phẳng tọa độ, cho $\\overrightarrow{u}=\\left(x;y\\right)$, $\\overrightarrow{v}=\\left(x';y'\\right)$. Khẳng định nào sau đây đúng?",
  "$\\overrightarrow{u}\\cdot \\overrightarrow{v}=xx'+yy'$.",
  "$\\overrightarrow{u}\\cdot \\overrightarrow{v}=xx'-yy'$.",
  "$\\overrightarrow{u}\\cdot \\overrightarrow{v}=xy+x'y'$.",
  "$\\overrightarrow{u}\\cdot \\overrightarrow{v}=xy-x'y'$."
 ],
 "1001-11": [
  "Trong mặt phẳng tọa độ $Oxy$ với vectơ đơn vị $\\vec{i}$ của trục Ox và vectơ đơn vị $\\vec{j}$ của trục $Oy$ cho $\\vec{u}=2\\vec{i}-3\\vec{j}$. Tọa độ của $\\vec{u}$ là",
  "$\\left(2;3\\right)$.",
  "$\\left(2;-3\\right)$.",
  "$\\left(3;2\\right)$.",
  "$\\left(-3;2\\right)$."
 ],
 "1001-12": [
  "Số quy tròn của số gần đúng $167,23\\pm 0,07$ là",
  "$167,23$.",
  "$167,2$.",
  "$167,3$.",
  "$167$."
 ],
 "1001-13": [
  "Cho tập hợp $A=\\left\\{-2;-1;0;3;5;6\\right\\}$, $B=\\left\\{\\left.x\\in \\mathbb{N} \\right|x<5\\right\\}$.",
  "$-2\\in A$.",
  "$\\left\\{0;5;7\\right\\}\\subset A$.",
  "$B=\\left\\{0;1;2;3;4;5\\right\\}$.",
  "Tập hợp $B$ có 5 phần tử."
 ],
 "1001-14": [
  "Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A\\left(4;1\\right)$, $B\\left(2;-3\\right)$, $C\\left(8;9\\right)$.",
  "Trung điểm I của đoạn thẳng AB có tọa độ là $\\left(3;-1\\right)$.",
  "Trọng tâm G của tam giác $ABC$ có tọa độ là $\\left(14;7\\right)$.",
  "Tọa độ của vectơ $\\overrightarrow{AB}=\\left(-2;4\\right)$.",
  "Độ dài của vectơ $\\overrightarrow{AB}$ là $2\\sqrt{5}$."
 ],
 "1001-15": [
  "Số lượng thiệp xuân của các lớp làm được trong cuộc thi thiết kế được thống kê như sau:\n|Số lượng thiệp|5|6|7|8|9|10|\n|Số lớp|10|12|7|15|7|4|",
  "Cỡ mẫu của mẫu số liệu trên là $n=10+12+7+15+7+4=55$.",
  "Trung bình mỗi lớp làm được $\\overline{x}\\approx 7$ thiệp (làm tròn đến hàng đơn vị).",
  "Mốt của mẫu số liệu $M_{0}=6$.",
  "Khoảng biến thiên của mẫu số liệu trên là 5 thiệp."
 ],
 "1001-16": [
  "Lớp 10A có 40 học sinh trong đó có 16 học sinh thích môn văn, 20 học sinh thích môn toán và 8 học sinh thích cả văn và toán. Hỏi có bao nhiêu học sinh thích ít nhất một trong hai môn trên?"
 ],
 "1001-17": [
  "Quảng cáo sản phẩm trên truyền hình là một hoạt động quan trọng trong kinh doanh của các doanh nghiệp. Theo thông báo, giá quảng cáo trên kênh A là 30 triệu đồng cho 15 giây/1 lần quảng cáo vào khung giờ 19h00 – 22h00; 6 triệu đồng cho 15 giây/1 lần quảng cáo trên kênh A với khung giờ 14h00 – 17h00. Một công ty dự định chi không quá 900 triệu đồng để quảng cáo trên kênh A với yêu cầu quảng cáo về số lần phát như sau: ít nhất 10 lần quảng cáo vào khung giờ 19h00 – 22h00 và không quá 50 lần quảng cáo vào khung giờ 14h00 – 17h00. Gọi $x$, $y$ $\\left(x,y\\in \\mathbb{N} \\right)$ lần lượt là số lần phát quảng cáo vào khung giờ 19h00 – 22h00 và vào khung giờ 14h00 – 17h00. Để phát được số lần quảng cáo nhiều nhất thỏa mãn đề bài thì giá trị biểu thức $P=x+y$ bằng bao nhiêu?"
 ],
 "1001-18": [
  "Cho tam giác ABC có $c=8$, $b=7$ và $\\widehat{A}=120^{\\circ}$. Tính: Độ dài cạnh a. Diện tích tam giác ABC."
 ],
 "1001-19": [
  "Một diễn viên xiếc (coi là một vật rắn) trọng lượng 700 N đứng ở chính giữa sợi dây, làm dây võng xuống sao cho hai nhánh dây tạo với nhau một góc $140^{\\circ}$(như hình minh họa). Coi dây không giãn và hai nhánh dây đối xứng nhau qua phương thẳng đứng nên lực căng $\\overrightarrow{T_{1}},\\overrightarrow{T_{2}}$ của hai nhánh có độ lớn bằng nhau. Biết rằng khi ở vị trí cân bằng thì $\\overrightarrow{T_{1}}+\\overrightarrow{T_{2}}+\\overrightarrow{P}=\\overrightarrow{0}$. Tính lực căng của dây treo khi diễn viên xiếc đứng cân bằng (kết quả làm tròn đến hàng đơn vị)."
 ],
 "1001-20": [
  "Thống kê GDP năm 2020 (đơn vị: tỉ đô la Mỹ) của 10 nước tại khu vực Đông Nam Á được kết quả như sau:\n|Quốc gia|GDP (tỉ USD)|\n|Brunei|12,02|\n|Campuchia|25,95|\n|Indonesia|1059,64|\n|Lào|19,08|\n|Malaysia|338,28|\n|Myanmar|81,26|\n|Philippines|362,24|\n|Singapore|339,98|\n|Thái Lan|501,89|\n|Việt Nam|340,82|\nHãy tìm các tứ phân vị của dãy số liệu trên. Giải thích ý nghĩa của các tứ phân vị này. Việt Nam có thuộc nhóm $25\\%$ quốc gia có GDP năm 2020 cao nhất trong vùng Đông Nam Á không?"
 ]
};
type Row=[string,string,string,string[],string,number[],number[],number,number];
const rows:Row[]=[["0101", "CBCCBBBBCCAB", "DDSDDSDDDSDD", ["14", "600"], "11122233444413424234", [1, 1, 1], [2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4], 5, 14], ["0102", "ADCDBACBADBC", "DDSDDDDSDDDS", ["10,5", "12,5"], "11223344445513445234", [1, 1, 1], [15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17], 18, 20], ["0201", "BBDDDAACCDAC", "DSDSDDSDDDSD", ["87", "-4"], "11224433444424534153", [1, 1, 1], [21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 23, 23, 23], 24, 30], ["0301", "ADDBBCBACBCC", "DSSDDDSSSDSD", ["295", "85"], "34134325451542243143", [1, 1, 1], [31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 32, 32, 32, 33, 33, 33, 33, 33], 34, 35], ["0401", "CABDBBCDABBB", "SDDSDDSSSDDS", ["3", "4500"], "112334444455345141443", [0.5, 1, 0.5, 1], [36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 37], 39, 44], ["0402", "DBABADBDCCAC", "DDSDSDDDDSDD", ["14", "27,8"], "11122334445513523344", [0.5, 0.75, 1.75], [45, 45, 45, 45, 45, 45, 45, 45, 46, 46, 46, 46, 46, 46, 46, 47, 47, 47, 47, 47], 48, 49], ["0501", "BACDBACDBACD", "DDDSDDSDDDSD", ["12", "707"], "11122533334415414124", [1, 1, 1], [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 51, 51, 51, 51, 51, 51, 51, 51], 52, 56], ["0601", "ACBADABDCCDD", "DSDSDDSDDSDD", ["111", "8"], "11554441244324334125", [1, 1, 1], [57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 59, 59, 59], 60, 61], ["0602", "ABCBABCDCBAD", "DSDSDDSSDDSD", ["8", "1,6"], "14112233445523543443", [1, 1, 1], [62, 62, 62, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 64, 64, 64, 65], 66, 67], ["0701", "DCCBCDDBDDBB", "DSDSDSDDDSDS", ["10", "4"], "124215334454543151324", [0.5, 0.5, 1, 1], [68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 70, 70, 70], 71, 72], ["0702", "BDDBCCDCDBAB", "SDSSDDDSSSDS", ["5", "30"], "111223344455432124544", [0.5, 1, 1, 0.5], [73, 73, 73, 73, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 74, 75, 75, 75, 75, 75, 76], 77, 78], ["0703", "DABCCDCCABAB", "DSDSSSDDSDDD", ["-7", "6,9"], "11233444455534545534", [1, 1, 1], [79, 79, 79, 79, 79, 79, 79, 79, 79, 80, 80, 80, 80, 80, 81, 81, 81, 81, 81, 81], 83, 84], ["0704", "CACDAABCBABC", "DDDSDDDDDSDD", ["6,53", "1732"], "11233444455524534143", [1, 1, 1], [85, 85, 85, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 86, 86, 87, 87, 87, 87], 88, 89], ["0801", "BACDBBAAAABB", "DDSSDDDDDDDS", ["15,6", "340"], "11234444455514532445", [1, 1, 1], [90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 91, 91, 91, 91, 91, 91, 92, 92, 92, 92], 93, 94], ["0901", "DBDACADBCACB", "DDDSDSSDDSDS", ["40", "99,9"], "1235544444445442315342", [0.5, 0.5, 0.5, 1, 0.5], [95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 96, 96, 96, 96, 96, 96, 96, 97, 97, 97], 98, 99], ["0902", "ABDCCADBBADC", "DDSSDDSDDSDD", ["91,7", "28"], "11234444455514532543", [1, 1, 1], [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 101, 101, 101, 101, 101, 101, 102, 102, 102, 102], 103, 104], ["1001", "DCACABDDCABB", "DSSDDSSDDDSD", ["28", "70"], "12233334444514512345", [1, 1, 1], [105, 105, 105, 105, 105, 105, 105, 105, 105, 105, 105, 106, 106, 106, 106, 106, 106, 107, 107, 107], 108, 109]];
export const linearAG=(id:string)=>/^ag26-(0102|0402|0704)-/.test(id);
export const agNames=['Mệnh đề và tập hợp','Bất phương trình và hệ bất phương trình','Hệ thức lượng trong tam giác','Vectơ','Thống kê và số gần đúng'];
export const agDocs:ReferenceLibraryDoc[]=rows.map(([code,mc,tf,sa,chapters,es,pages,lo,hi])=>{
 const title='CK1 · An Giang · Cụm '+code.slice(0,2)+' · Đề '+code.slice(2);
 const questions:Question[]=Array.from(chapters,(c,i)=>{
   const num=i+1, file=code+'-'+String(num).padStart(2,'0'),id='ag26-'+file;
   const type=i<12?'mcq':i<15?'true_false':i<17?'short_answer':'essay';
   const part=i<12?'I':i<15?'II':i<17?'III':'IV';
   const no=code==='0901'?num:i<12?num:i<15?num-12:i<17?num-15:num-17;
   const ref=title+' · '+part+'.'+no+' · tr. '+pages[i];
   const [stem,...choices]=content[file],figure=agFigures[file];
   const [lesson,,difficulty,,solution]=notes82[file];
   const unit=lesson<=2?1:lesson<=4?2:lesson<=6?3:lesson<=11?4:5;
   const q:Question={id,type,lessonId:'bai-'+lesson,chapterId:'chuong-'+unit,chapterTitle:agNames[unit-1],examType:'cuoi-hk1',isReviewExam:true,
     sourceTitle:ref,prompt:stem+(figure?'\n[[IMG:'+id+']]':''),
     ...(figure?{images:[{id,dataUrl:figure,alt:'Hình minh họa · '+ref,inline:false}]}:{}),
     difficulty,
     defaultPoints:i<12?.25:i<15?1:i<17?.5:es[i-17],
     explanation:solution};

   if(type==='mcq'){q.options=choices.map((v,j)=>'ABCD'[j]+'. '+v);q.correctOptionIndex='ABCD'.indexOf(mc[i])}
   if(type==='true_false')q.tfStatements=Array.from('abcd',(l,k)=>({id:'s'+(k+1),statement:choices[k],isCorrect:tf[(i-12)*4+k]==='D'}));
   if(type==='short_answer')q.shortAnswerKey=sa[i-15];
   if(type==='essay'){q.essaySolution=solution; q.explanation='';}
   return q;
 });
 return {id:'ag26-'+code,kind:'exam',semester:'hk1',semesterLabel:'Học kì I',examPeriods:['ck1'],title,
 subtitle:'Toán 10 · 2026–2027 · Tài liệu gốc trang '+pages[0]+'–'+(lo-1)+' · Hướng dẫn chấm trang '+lo+'–'+hi,
 scopeSummary:'Chương I–V · Công thức LaTeX · Đề ôn tập',chapterFilter:'cuoi-hk1',durationMinutes:90,
 examCode:'AG'+code,schoolYear:'2026-2027',tags:['An Giang','Cuối kì I','Cụm '+code.slice(0,2)],questions,
 pointsConfig:{mcq:0.25,true_false:1,short_answer:0.5,essay:3/es.length}};
});
export const agQuestions=agDocs.flatMap(d=>d.questions);
export function agConfig(d:ReferenceLibraryDoc):ExamConfig{
 return {title:d.title,chapterFilter:'cuoi-hk1',examCode:d.examCode,durationMinutes:90,mcqCount:12,mcqPoints:.25,
 tfCount:3,tfPoints:1,shortCount:2,shortPoints:.5,essayCount:d.questions.length-17,essayPoints:d.pointsConfig.essay,
 maxViolations:3,antiCheatEnabled:false,allowAnswerReview:true,shuffleOptions:false,shuffleQuestions:false,customQuestions:d.questions};
}
