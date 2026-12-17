import React from 'react';
import {
  ExactCombinatoricsProbSVG,
  ExactCoordinatePlaneSVG,
  ExactInequalityPlaneSVG,
  ExactNumberLineSVG,
  ExactPolygonVectorSVG,
  ExactSignChartSVG,
  ExactStatisticsChartSVG,
  ExactTriangleSVG,
  ExactUnitCircleSVG,
} from './geometryPrimitives';
import { RealWorldDiagramSVG } from './realWorldDiagrams';

/**
 * Resolves a mathematically exact, unique diagram for each SGK / textbook exercise
 * based on its exercise number and prompt content.
 * Returns null if the exercise has no specialized override.
 */
export function renderSgkExerciseDiagram(
  exerciseNumber: string,
  questionText: string,
  compact = false
): React.ReactNode | null {
  const num = exerciseNumber.trim();
  const q = questionText || '';

  /* ===================== CHƯƠNG I: TẬP HỢP ===================== */
  if (num === 'Bài 1.15 SGK') {
    return (
      <ExactNumberLineSVG
        compact={compact}
        tracks={[
          { label: '(-4; 1]', color: '#2563eb', segments: [{ left: -4, right: 1, leftClosed: false, rightClosed: true }] },
          { label: '[0; 3)', color: '#d97706', segments: [{ left: 0, right: 3, leftClosed: true, rightClosed: false }] },
          { label: 'Giao [0; 1]', color: '#059669', highlightFill: true, segments: [{ left: 0, right: 1, leftClosed: true, rightClosed: true }] },
        ]}
        note="Minh họa câu a) $(-4; 1] \\cap [0; 3) = [0; 1]$. Các câu b, c, d biểu diễn tương tự theo quy ước ngoặc vuông (tròn đặc) và ngoặc tròn (tròn rỗng)."
      />
    );
  }
  if (num === 'Bài 1.17 SGK') {
    return (
      <ExactNumberLineSVG
        compact={compact}
        tracks={[
          { label: 'A = [-4; 4]', color: '#2563eb', segments: [{ left: -4, right: 4, leftClosed: true, rightClosed: true }] },
          { label: 'B = (-1; +∞)', color: '#d97706', segments: [{ left: -1, right: null, leftClosed: false, rightClosed: false }] },
          { label: 'A ∩ B = (-1; 4]', color: '#059669', highlightFill: true, segments: [{ left: -1, right: 4, leftClosed: false, rightClosed: true }] },
        ]}
        note="$A = [-4; 4],\\ B = (-1; +\\infty) \\Rightarrow A \\cap B = (-1; 4],\\ A \\cup B = [-4; +\\infty),\\ A \\setminus B = [-4; -1],\\ C_{\\mathbb{R}}B = (-\\infty; -1]$."
      />
    );
  }
  if (num === 'Bài 1.18 SGK') {
    return (
      <ExactNumberLineSVG
        compact={compact}
        tracks={[
          { label: 'A = [-3; 5)', color: '#2563eb', segments: [{ left: -3, right: 5, leftClosed: true, rightClosed: false }] },
          { label: 'B = (0; 7]', color: '#d97706', segments: [{ left: 0, right: 7, leftClosed: false, rightClosed: true }] },
          {
            label: '(A∪B)\\(A∩B)',
            color: '#059669',
            highlightFill: true,
            segments: [
              { left: -3, right: 0, leftClosed: true, rightClosed: true },
              { left: 5, right: 7, leftClosed: true, rightClosed: true },
            ],
          },
        ]}
        note="$A \\cup B = [-3; 7]$ và $A \\cap B = (0; 5) \\Rightarrow (A \\cup B) \\setminus (A \\cap B) = [-3; 0] \\cup [5; 7]$."
      />
    );
  }

  /* ===================== CHƯƠNG II: BẤT PHƯƠNG TRÌNH BẬC NHẤT 2 ẨN ===================== */
  if (num === 'Bài 2.2 SGK') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-20, 140]}
        yRange={[-20, 180]}
        constraints={[{ a: 3, b: 2, c: 300, op: '>=', label: '3x + 2y = 300', color: '#2563eb' }]}
        vertices={[
          { label: '(100; 0)', x: 100, y: 0 },
          { label: '(0; 150)', x: 0, y: 150 },
        ]}
        note="Minh họa câu a) $3x + 2y \\ge 300$: miền nghiệm là nửa mặt phẳng không bị gạch (kể cả bờ $d: 3x+2y=300$ không chứa gốc $O$)."
      />
    );
  }
  if (num === 'Bài 2.3 SGK') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-50, 900]}
        yRange={[-50, 750]}
        constraints={[
          { a: 1, b: 0, c: 0, op: '>=' },
          { a: 0, b: 1, c: 0, op: '>=' },
          { a: 8, b: 10, c: 6500, op: '<=', label: '8x + 10y = 6500', color: '#2563eb' },
        ]}
        vertices={[
          { label: 'O(0; 0)', x: 0, y: 0 },
          { label: '(812,5; 0)', x: 812.5, y: 0 },
          { label: '(0; 650)', x: 0, y: 650 },
        ]}
        note="Phí cố định cả tuần: $5\\times 900 + 2\\times 1500 = 7500$ nghìn đồng. Bất phương trình: $8x + 10y \\le 6500$ ($x \\ge 0, y \\ge 0$)."
      />
    );
  }
  if (num === 'Bài 2.5 SGK') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-1, 6]}
        yRange={[-4, 6]}
        constraints={[
          { a: 1, b: 0, c: 0, op: '>=' },
          { a: 1, b: 1, c: 5, op: '<=', label: 'x + y = 5', color: '#2563eb' },
          { a: 1, b: -1, c: 4, op: '<=', label: 'x - y = 4', color: '#d97706' },
        ]}
        vertices={[
          { label: '(0; 5)', x: 0, y: 5 },
          { label: '(0; -4)', x: 0, y: -4 },
          { label: '(4,5; 0,5)', x: 4.5, y: 0.5, highlight: true },
        ]}
        note="Minh họa câu c) hệ $x \\ge 0,\\ x+y \\le 5,\\ x-y \\le 4$: miền nghiệm là tam giác có ba đỉnh $(0; 5),\\ (0; -4),\\ (4{,}5; 0{,}5)$."
      />
    );
  }
  if (num === 'Bài 2.6 SGK') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-0.1, 1.9]}
        yRange={[-0.1, 1.35]}
        constraints={[
          { a: 1, b: 0, c: 0, op: '>=' },
          { a: 0, b: 1, c: 0, op: '>=' },
          { a: 1, b: 0, c: 1.6, op: '<=', label: 'x = 1,6', color: '#64748b' },
          { a: 0, b: 1, c: 1.1, op: '<=', label: 'y = 1,1', color: '#64748b' },
          { a: 8, b: 6, c: 9, op: '>=', label: '8x + 6y = 9', color: '#2563eb' },
          { a: 2, b: 4, c: 4, op: '>=', label: 'x + 2y = 2', color: '#d97706' },
        ]}
        vertices={[
          { label: 'A(0,6; 0,7)', x: 0.6, y: 0.7, highlight: true },
          { label: 'B(1,6; 0,2)', x: 1.6, y: 0.2 },
          { label: 'C(1,6; 1,1)', x: 1.6, y: 1.1 },
          { label: 'D(0,3; 1,1)', x: 0.3, y: 1.1 },
        ]}
        note="Chi phí $F(x; y) = 250x + 160y$ đạt giá trị nhỏ nhất tại đỉnh $A(0{,}6; 0{,}7)$ với $F_{\\min} = 262$ nghìn đồng."
      />
    );
  }
  if (num === 'Bài 2.7 SGK') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-1, 7]}
        yRange={[-1, 3.5]}
        constraints={[{ a: 1, b: 3, c: 6, op: '<=', label: 'x + 3y = 6', color: '#2563eb' }]}
        testPoints={[
          { label: 'O(0;0) ✓', x: 0, y: 0, inRegion: true },
          { label: 'A(3;1) ✓', x: 3, y: 1, inRegion: true },
          { label: 'B(0;2) ✓', x: 0, y: 2, inRegion: true },
          { label: 'C(2;2) ✗', x: 2, y: 2, inRegion: false },
        ]}
        note="Điểm $O(0;0),\\ A(3;1),\\ B(0;2)$ thuộc miền nghiệm $x+3y \\le 6$; điểm $C(2;2)$ có $2+6=8 > 6$ nên không thuộc miền nghiệm."
      />
    );
  }
  if (num === 'Bài 2.8 SGK' || num === 'Bài 2.9 SGK') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-0.5, 7]}
        yRange={[-0.5, 9]}
        constraints={[
          { a: 1, b: 0, c: 0, op: '>=' },
          { a: 0, b: 1, c: 0, op: '>=' },
          { a: 1, b: 1, c: 6, op: '<=', label: 'x + y = 6', color: '#2563eb' },
          { a: 2, b: 1, c: 8, op: '<=', label: '2x + y = 8', color: '#d97706' },
        ]}
        vertices={[
          { label: 'O(0;0)', x: 0, y: 0 },
          { label: 'A(4;0)', x: 4, y: 0 },
          { label: 'B(2;4)', x: 2, y: 4, highlight: num === 'Bài 2.9 SGK' },
          { label: 'C(0;6)', x: 0, y: 6 },
        ]}
        note={
          num === 'Bài 2.9 SGK'
            ? 'Trên miền tứ giác $OABC$, $F(x;y) = 3x+2y$ đạt $\\max = 14$ tại $B(2; 4)$ và $\\min = 0$ tại $O(0; 0)$.'
            : 'Miền nghiệm là miền tứ giác $OABC$ với $O(0;0),\\ A(4;0),\\ B(2;4),\\ C(0;6)$.'
        }
      />
    );
  }
  if (num === 'Bài 2.10 SGK') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-1, 14]}
        yRange={[-1, 18]}
        constraints={[
          { a: 1, b: 0, c: 0, op: '>=' },
          { a: 0, b: 1, c: 0, op: '>=' },
          { a: 1, b: 0, c: 10, op: '<=', label: 'x = 10', color: '#64748b' },
          { a: 0, b: 1, c: 15, op: '<=', label: 'y = 15', color: '#64748b' },
          { a: 6, b: 2, c: 120, op: '<=', label: '6x + 2y = 120', color: '#2563eb' },
        ]}
        vertices={[
          { label: 'O(0;0)', x: 0, y: 0 },
          { label: 'A(10;0)', x: 10, y: 0 },
          { label: 'B(10;15)', x: 10, y: 15, highlight: true },
          { label: 'C(0;15)', x: 0, y: 15 },
        ]}
        note="Vì $6(10)+2(15)=90 \\le 120$, đỉnh tối ưu là $B(10; 15)$: $10$ phút truyền hình và $15$ phút phát thanh đạt tối đa $1{,}4$ triệu lượt tiếp cận."
      />
    );
  }

  /* ===================== CHƯƠNG III: LƯỢNG GIÁC & HỆ THỨC LƯỢNG ===================== */
  if (num === 'Bài 3.1 SGK') {
    if (q.includes('135^\\circ') && !q.includes('150^\\circ')) {
      return (
        <ExactUnitCircleSVG
          compact={compact}
          angles={[{ deg: 135, label: 'M(-√2/2; √2/2) — 135°', color: '#dc2626' }]}
          note="Trên nửa đường tròn đơn vị, góc $135^\\circ$ ứng với điểm $M\\left(-\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{2}}{2}\\right) \\Rightarrow \\sin 135^\\circ = \\frac{\\sqrt{2}}{2},\\ \\cos 135^\\circ = -\\frac{\\sqrt{2}}{2}$."
        />
      );
    }
    return (
      <ExactUnitCircleSVG
        compact={compact}
        angles={[
          { deg: 30, label: '30°', color: '#2563eb' },
          { deg: 120, label: '120°', color: '#059669' },
          { deg: 135, label: '135°', color: '#d97706' },
          { deg: 150, label: '150°', color: '#dc2626', showProj: false },
        ]}
        note="Vị trí các góc đặc biệt $30^\\circ, 120^\\circ, 135^\\circ, 150^\\circ$ trên nửa đường tròn đơn vị."
      />
    );
  }
  if (num === 'Bài 3.2 SGK') {
    if (q.includes('\\frac{3}{5}')) {
      const deg = (Math.asin(0.6) * 180) / Math.PI; // ~36.87°
      return (
        <ExactUnitCircleSVG
          compact={compact}
          angles={[
            { deg, label: 'Góc nhọn (4/5; 3/5)', color: '#059669' },
            { deg: 180 - deg, label: 'Góc tù (-4/5; 3/5)', color: '#dc2626' },
          ]}
          note="Cùng tung độ $\\sin\\alpha = \\frac{3}{5}$ có hai góc bù nhau: góc nhọn có $\\cos\\alpha = \\frac{4}{5}$, góc tù có $\\cos\\alpha = -\\frac{4}{5}$."
        />
      );
    }
    return (
      <ExactUnitCircleSVG
        compact={compact}
        angles={[
          { deg: 80, label: '80°', color: '#2563eb' },
          { deg: 100, label: '100° = 180°-80°', color: '#dc2626' },
        ]}
        note="Hai góc bù nhau ($80^\\circ$ và $100^\\circ$; $16^\\circ$ và $164^\\circ$) có cùng tung độ ($\\sin$ bằng nhau) và hoành độ đối nhau ($\\cos$ đối nhau)."
      />
    );
  }
  if (num === 'Bài 3.3 SGK') {
    return (
      <ExactUnitCircleSVG
        compact={compact}
        angles={[
          { deg: 55, label: 'α', color: '#2563eb' },
          { deg: 125, label: '180° - α', color: '#dc2626' },
        ]}
        note="Quan hệ hai góc bù nhau $\\alpha$ và $180^\\circ - \\alpha$ đối xứng nhau qua trục tung $Oy$ trên nửa đường tròn đơn vị."
      />
    );
  }
  if (num === 'Bài 3.5 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={6}
        b={5}
        c={8}
        sideLabels={{ a: 'a = 6', b: 'b = 5', c: 'c = 8' }}
        angleLabels={{ A: 'A' }}
        showIncircle
        note="Tam giác $ABC$ đúng tỉ lệ $a = 6,\\ b = 5,\\ c = 8$ kèm đường tròn nội tiếp bán kính $r = \\frac{S}{p} \\approx 1{,}58$."
      />
    );
  }
  if (num === 'Bài 3.6 SGK') {
    // a=10, A=45°, B=70°, C=65° -> b = 10*sin70/sin45 = 13.29, c = 10*sin65/sin45 = 12.82
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={13.29}
        c={12.82}
        sideLabels={{ a: 'a = 10', b: 'b ≈ 13,29', c: 'c ≈ 12,82' }}
        angleLabels={{ A: '45°', B: '70°', C: '65°' }}
        showCircumcircle
        note="Tam giác $ABC$ đúng tỉ lệ $a = 10,\\ \\widehat{A} = 45^\\circ,\\ \\widehat{B} = 70^\\circ \\Rightarrow \\widehat{C} = 65^\\circ$ và bán kính ngoại tiếp $R = 5\\sqrt{2} \\approx 7{,}07$."
      />
    );
  }
  if (num === 'Bài 3.7 SGK') {
    // A=15°, B=130°, C=35°, c=6 -> a = 6*sin15/sin35 = 2.71, b = 6*sin130/sin35 = 8.01
    return (
      <ExactTriangleSVG
        compact={compact}
        a={2.71}
        b={8.01}
        c={6}
        sideLabels={{ a: 'a ≈ 2,71', b: 'b ≈ 8,01', c: 'c = 6' }}
        angleLabels={{ A: '15°', B: '130°', C: '35°' }}
        note="Tam giác tù $ABC$ đúng tỉ lệ: $\\widehat{A} = 15^\\circ,\\ \\widehat{B} = 130^\\circ,\\ \\widehat{C} = 35^\\circ,\\ c = 6$."
      />
    );
  }
  if (num === 'Bài 3.8 SGK') return <RealWorldDiagramSVG scene="ship_s70e_drift" compact={compact} />;
  if (num === 'Bài 3.11 SGK') return <RealWorldDiagramSVG scene="mountain_tunnel_abcd" compact={compact} />;
  if (num === 'Bài 3.12 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={12}
        b={15}
        c={18}
        sideLabels={{ a: 'a = 12', b: 'b = 15', c: 'c = 18' }}
        showCircumcircle
        showIncircle
        showAltitudeA
        note="Tam giác $ABC$ đúng tỉ lệ $a=12,\\ b=15,\\ c=18$: $S = \\frac{45\\sqrt{7}}{2} \\approx 89{,}3$, $R \\approx 9{,}07$, $r \\approx 3{,}97$, $h_a \\approx 14{,}88$."
      />
    );
  }
  if (num === 'Bài 3.13 SGK') {
    // A=60°, b=8, c=5 => a = sqrt(64+25-40) = 7
    return (
      <ExactTriangleSVG
        compact={compact}
        a={7}
        b={8}
        c={5}
        sideLabels={{ a: 'a = 7', b: 'b = 8', c: 'c = 5' }}
        angleLabels={{ A: '60°' }}
        showCircumcircle
        note="Tam giác $ABC$ có $\\widehat{A} = 60^\\circ,\\ b = 8,\\ c = 5 \\Rightarrow a = \\sqrt{8^2+5^2-2\\cdot 8\\cdot 5\\cos 60^\\circ} = 7$ và $R = \\frac{7\\sqrt{3}}{3}$."
      />
    );
  }
  if (num === 'Bài 3.14 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8}
        c={7}
        sideLabels={{ a: 'a = BH + HC', b: 'b', c: 'c' }}
        angleLabels={{ B: 'B', C: 'C' }}
        showAltitudeA
        note="Kẻ đường cao $AH$: $BH = c\\cos B$, $HC = b\\cos C \\Rightarrow a = BC = b\\cos C + c\\cos B$."
      />
    );
  }
  if (num === 'Bài 3.15 SGK') {
    // O at A, ship1=40 (c), ship2=30 (b), angle O=60° => d = sqrt(1600+900-1200) = 10*sqrt(13) ≈ 36.06
    return (
      <ExactTriangleSVG
        compact={compact}
        a={36.06}
        b={30}
        c={40}
        labels={{ A: 'O (Cảng)', B: 'Tàu 1', C: 'Tàu 2' }}
        sideLabels={{ a: 'd ≈ 36,1 hải lí', b: '30 hải lí', c: '40 hải lí' }}
        angleLabels={{ A: '60°' }}
        note="Sau $2$ giờ: tàu 1 đi $40$ hải lí, tàu 2 đi $30$ hải lí, góc $60^\\circ \\Rightarrow d = 10\\sqrt{13} \\approx 36{,}06$ hải lí."
      />
    );
  }
  if (num === 'Bài 3.16 SGK') {
    // Shore AB = 500m (a=BC? Wait put shore as base B-C or A-B! Let's map vertex A->C(Ship), B->A(Shore), C->B(Shore): base AB=500, ∠A=75°, ∠B=60°, ∠C=45°)
    // Using Law of Sines: AC/sin60 = 500/sin45 => AC = 612.37; BC/sin75 = 500/sin45 => BC = 683.01
    return (
      <ExactTriangleSVG
        compact={compact}
        a={500}
        b={683.01}
        c={612.37}
        labels={{ A: 'C (Tàu)', B: 'A (Bờ)', C: 'B (Bờ)' }}
        sideLabels={{ a: 'AB = 500 m', c: 'AC ≈ 612,4 m' }}
        angleLabels={{ B: '75°', C: '60°', A: '45°' }}
        note="Đo ngoài khơi: $AB = 500\\text{ m},\\ \\widehat{CAB} = 75^\\circ,\\ \\widehat{CBA} = 60^\\circ \\Rightarrow \\widehat{C} = 45^\\circ$ và $AC = \\frac{500\\sin 60^\\circ}{\\sin 45^\\circ} \\approx 612{,}4\\text{ m}$."
      />
    );
  }

  /* ===================== CHƯƠNG IV: VECTƠ ===================== */
  if (num === 'Bài 4.1 SGK') {
    return (
      <ExactPolygonVectorSVG
        kind="collinear_angle"
        compact={compact}
        note="Quan hệ cùng phương, cùng hướng và ngược hướng của các vectơ khác $\\vec{0}$."
      />
    );
  }
  if (num === 'Bài 4.2 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        fixedBounds={{ xMin: -3.5, xMax: 4.5, yMin: -1.5, yMax: 3.5 }}
        vectors={[
          { from: [0, 2], to: [3, 2], label: 'a = (3; 0)', color: '#2563eb' },
          { from: [0, 1], to: [-2, 1], label: 'b = (-2; 0)', color: '#dc2626' },
          { from: [1, 0], to: [2, 0], label: 'c = (1; 0)', color: '#059669' },
          { from: [-2, -1], to: [-2, 1], label: 'u = (0; 2)', color: '#d97706' },
        ]}
        note="$\\vec{a}, \\vec{b}, \\vec{c}$ cùng phương (cùng phương nằm ngang): $\\vec{a}, \\vec{c}$ cùng hướng; $\\vec{b}$ ngược hướng với $\\vec{a}, \\vec{c}$; $\\vec{u}$ vuông góc với ba vectơ trên."
      />
    );
  }
  if (num === 'Bài 4.3 SGK') return <ExactPolygonVectorSVG kind="parallelogram_eq" compact={compact} note="Tứ giác $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{BC} = \\overrightarrow{AD}$." />;
  if (num === 'Bài 4.4 SGK') return <ExactPolygonVectorSVG kind="square_center" compact={compact} note="Hình vuông $ABCD$ tâm $O$: $5$ điểm tạo ra $5 \\times 4 = 20$ vectơ khác $\\vec{0}$." />;
  if (num === 'Bài 4.5 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        points={[
          { label: 'O(0;0)', x: 0, y: 0, color: '#334155' },
          { label: 'A(1;2)', x: 1, y: 2, color: '#2563eb' },
          { label: 'M(0;-1)', x: 0, y: -1, color: '#059669' },
          { label: 'N(3;5)', x: 3, y: 5, color: '#dc2626' },
        ]}
        vectors={[
          { from: [0, 0], to: [1, 2], label: 'OA=(1;2)', color: '#2563eb' },
          { from: [0, -1], to: [3, 5], label: 'MN=(3;6)=3OA', color: '#dc2626' },
        ]}
        note="$\\overrightarrow{MN} = (3; 6) = 3\\overrightarrow{OA}$ nên hai vectơ cùng hướng và vật thể đi từ $M$ với vận tốc $\\overrightarrow{OA}$ sẽ đến $N$ sau đúng $3$ giờ."
      />
    );
  }
  if (num === 'Bài tập mở rộng 4.1') {
    return (
      <ExactPolygonVectorSVG
        kind="square_mid_sym"
        compact={compact}
        note="Hình vuông $ABCD$ cạnh $a$, $M$ trung điểm $AB$, $N$ đối xứng $C$ qua $D$: $|\\overrightarrow{MD}| = \\frac{a\\sqrt{5}}{2}$, $|\\overrightarrow{MN}| = \\frac{a\\sqrt{13}}{2}$."
      />
    );
  }
  if (num === 'Bài tập mở rộng 4.2') {
    return (
      <ExactPolygonVectorSVG
        kind="quad_varignon"
        compact={compact}
        note="Trung điểm $M, N, P, Q$ của $4$ cạnh tứ giác $ABCD$ lập thành hình bình hành Varignon: $\\overrightarrow{MN} = \\overrightarrow{QP} = \\frac{1}{2}\\overrightarrow{AC}$."
      />
    );
  }
  if (num === 'Bài tập thực tế 4.3') return <RealWorldDiagramSVG scene="ship_n20e_bearing" compact={compact} />;
  if (num === 'Bài 4.6 SGK') return <ExactPolygonVectorSVG kind="closed_quad_loop" compact={compact} note="Đường gấp khúc khép kín: $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} + \\overrightarrow{DA} = \\vec{0}$." />;
  if (num === 'Bài 4.7 SGK') return <ExactPolygonVectorSVG kind="parallelogram_ext_M" compact={compact} note="$\\overrightarrow{BM} = \\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC} \\Rightarrow \\overrightarrow{CM} = \\overrightarrow{DC} = -\\overrightarrow{CD}$." />;
  if (num === 'Bài 4.8 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={10}
        c={10}
        sideLabels={{ a: 'a', b: 'a', c: 'a' }}
        angleLabels={{ A: '60°' }}
        showMedianA
        vectors={[
          { from: 'A', to: 'B', color: '#2563eb' },
          { from: 'A', to: 'C', color: '#d97706' },
          { from: 'A', to: 'M', color: '#dc2626', label: 'AM = a√3/2' },
        ]}
        note="Tam giác đều $ABC$ cạnh $a$: $|\\overrightarrow{AB} - \\overrightarrow{AC}| = |\\overrightarrow{CB}| = a$ và $|\\overrightarrow{AB} + \\overrightarrow{AC}| = 2AM = a\\sqrt{3}$."
      />
    );
  }
  if (num === 'Bài 4.9 SGK') return <RealWorldDiagramSVG scene="two_forces_120_3_2" compact={compact} />;
  if (num === 'Bài 4.10 SGK') return <RealWorldDiagramSVG scene="two_boats_river" compact={compact} />;
  if (num === 'Bài tập mở rộng 4.4') {
    // Right at A, angle B=30°, BC=a√5 -> AC = a√5/2, AB = a√15/2
    return (
      <ExactTriangleSVG
        compact={compact}
        a={Math.sqrt(5)}
        b={Math.sqrt(5) / 2}
        c={(Math.sqrt(15)) / 2}
        rightAt="A"
        sideLabels={{ a: 'BC = a√5', b: 'AC = a√5/2', c: 'AB = a√15/2' }}
        angleLabels={{ B: '30°' }}
        note="Tam giác $ABC$ vuông tại $A$, $\\widehat{ABC} = 30^\\circ$, $BC = a\\sqrt{5}$: $|\\overrightarrow{AB}+\\overrightarrow{BC}| = AC = \\frac{a\\sqrt{5}}{2}$, $|\\overrightarrow{AC}-\\overrightarrow{BC}| = AB = \\frac{a\\sqrt{15}}{2}$, $|\\overrightarrow{AB}+\\overrightarrow{AC}| = a\\sqrt{5}$."
      />
    );
  }
  if (num === 'Bài tập thực tế 4.5') return <RealWorldDiagramSVG scene="three_forces_eq_100" compact={compact} />;
  if (num === 'Bài 4.11 SGK') return <ExactPolygonVectorSVG kind="parallelogram_mid_BC" compact={compact} note="Trung điểm $M$ của $BC$: $\\overrightarrow{AM} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$." />;
  if (num === 'Bài 4.12 SGK') return <ExactPolygonVectorSVG kind="quad_two_mid" compact={compact} note="Tứ giác $ABCD$ có $M, N$ là trung điểm $AB, CD$: $\\overrightarrow{BC} + \\overrightarrow{AD} = 2\\overrightarrow{MN} = \\overrightarrow{AC} + \\overrightarrow{BD}$." />;
  if (num === 'Bài 4.13 SGK') return <ExactPolygonVectorSVG kind="segment_ratio" compact={compact} note="$\\overrightarrow{KA} + 2\\overrightarrow{KB} = \\vec{0} \\Leftrightarrow K \\in AB,\\ AK = \\frac{2}{3}AB \\Rightarrow \\overrightarrow{OK} = \\frac{1}{3}\\overrightarrow{OA} + \\frac{2}{3}\\overrightarrow{OB}$." />;
  if (num === 'Bài 4.14 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8.5}
        c={7.5}
        extraPoints={[
          { label: 'I (tđ AB)', bary: [0.5, 0.5, 0], color: '#2563eb' },
          { label: 'M (tđ IC)', bary: [0.25, 0.25, 0.5], color: '#dc2626' },
        ]}
        note="Gọi $I$ là trung điểm $AB$. Khi đó $\\overrightarrow{MA} + \\overrightarrow{MB} + 2\\overrightarrow{MC} = \\vec{0} \\Leftrightarrow 2\\overrightarrow{MI} + 2\\overrightarrow{MC} = \\vec{0} \\Leftrightarrow M$ là trung điểm $IC$."
      />
    );
  }
  if (num === 'Bài 4.15 SGK') return <RealWorldDiagramSVG scene="three_forces_perp_120" compact={compact} />;
  if (num === 'Bài tập mở rộng 4.7') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={11}
        b={8.5}
        c={9.5}
        showCircumcircle
        showEulerLine
        note="Đường thẳng Euler: tâm ngoại tiếp $O$, trọng tâm $G$, trực tâm $H$ luôn thẳng hàng với $\\overrightarrow{GH} + 2\\overrightarrow{GO} = \\vec{0}$."
      />
    );
  }
  if (num === 'Bài tập mở rộng 4.8') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8}
        c={9}
        extraPoints={[{ label: 'I (tâm tỉ cự)', bary: [2 / 9, 3 / 9, 4 / 9], color: '#dc2626' }]}
        note="Gọi $I$ thỏa $2\\overrightarrow{IA} + 3\\overrightarrow{IB} + 4\\overrightarrow{IC} = \\vec{0}$. Đẳng thức tương đương $9MI = AB \\Leftrightarrow MI = \\frac{AB}{9}$ (đường tròn tâm $I$, bán kính $\\frac{AB}{9}$)."
      />
    );
  }
  if (num === 'Bài 4.16 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        polygons={[{ pts: [[0, 0], [1, 3], [4, 2]], fill: 'rgba(37, 99, 235, 0.09)', stroke: '#2563eb' }]}
        points={[
          { label: 'O(0;0)', x: 0, y: 0, color: '#334155' },
          { label: 'M(1;3)', x: 1, y: 3, color: '#2563eb' },
          { label: 'N(4;2)', x: 4, y: 2, color: '#dc2626' },
        ]}
        note="$OM = \\sqrt{10},\\ MN = \\sqrt{10},\\ ON = \\sqrt{20}$ và $\\overrightarrow{OM}\\cdot\\overrightarrow{MN} = 1(3)+3(-1) = 0 \\Rightarrow \\triangle OMN$ vuông cân tại $M$."
      />
    );
  }
  if (num === 'Bài 4.17 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        polygons={[{ pts: [[0, 0], [-3, 6], [3, -3], [6, -9]], fill: 'rgba(37, 99, 235, 0.06)', stroke: '#94a3b8' }]}
        points={[
          { label: 'O(0;0)', x: 0, y: 0, color: '#334155' },
          { label: 'M(-3;6)', x: -3, y: 6, color: '#2563eb' },
          { label: 'N(3;-3)', x: 3, y: -3, color: '#d97706' },
          { label: 'P(6;-9)', x: 6, y: -9, color: '#dc2626' },
        ]}
        vectors={[{ from: [-3, 6], to: [3, -3], label: 'MN=(6;-9)', color: '#dc2626' }]}
        note="$\\overrightarrow{MN} = (6; -9) = 3(2; -3) = 3(2\\vec{a}-\\vec{b})$. Tứ giác $OMNP$ là hình bình hành khi $P(6; -9)$."
      />
    );
  }
  if (num === 'Bài 4.18 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        polygons={[{ pts: [[1, 3], [2, 4], [-3, 2]], fill: 'rgba(37, 99, 235, 0.08)', stroke: '#2563eb' }]}
        points={[
          { label: 'A(1;3)', x: 1, y: 3, color: '#2563eb' },
          { label: 'B(2;4)', x: 2, y: 4, color: '#2563eb' },
          { label: 'C(-3;2)', x: -3, y: 2, color: '#2563eb' },
          { label: 'M(1,5;3,5)', x: 1.5, y: 3.5, color: '#d97706' },
          { label: 'G(0;3)', x: 0, y: 3, color: '#dc2626' },
          { label: 'D(-3;-7)', x: -3, y: -7, color: '#059669' },
        ]}
        note="Trung điểm $M(1{,}5; 3{,}5)$, trọng tâm $G(0; 3)$ của $\\triangle ABC$, và $D(-3; -7)$ để $O(0;0)$ là trọng tâm $\\triangle ABD$."
      />
    );
  }
  if (num === 'Bài 4.19 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        points={[
          { label: 'A(1;2)', x: 1, y: 2, color: '#2563eb' },
          { label: 'B(5,5;8)', x: 5.5, y: 8, color: '#dc2626' },
        ]}
        vectors={[
          { from: [1, 2], to: [4, 6], label: 'v=(3;4) (1h)', color: '#059669' },
          { from: [1, 2], to: [5.5, 8], label: '1,5v=(4,5;6)', color: '#dc2626', dashed: true },
        ]}
        note="Sau $1{,}5$ giờ, tàu đến vị trí $B(1 + 1{,}5\\cdot 3;\\ 2 + 1{,}5\\cdot 4) = (5{,}5; 8)$."
      />
    );
  }
  if (num === 'Bài 4.20 SGK') return <RealWorldDiagramSVG scene="chessboard_knight_1_2" compact={compact} />;
  if (num === 'Bài tập mở rộng 4.10') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [1, 2], label: 'a=(1;2)', color: '#2563eb' },
          { from: [0, 0], to: [-2, 3], label: 'b=(-2;3)', color: '#d97706' },
          { from: [0, 0], to: [4, 1], label: 'c=(4;1)', color: '#dc2626' },
        ]}
        note="Phân tích $\\vec{c} = x\\vec{a} + y\\vec{b} \\Rightarrow x = 2,\\ y = -1$, tức $\\vec{c} = 2\\vec{a} - \\vec{b}$."
      />
    );
  }
  if (num === 'Bài tập thực tế 4.11') return <RealWorldDiagramSVG scene="lake_power_poles" compact={compact} />;
  if (num === 'Bài 4.21 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [-3, 1], label: 'a=(-3;1)', color: '#2563eb' },
          { from: [0, 0], to: [2, 6], label: 'b=(2;6)', color: '#dc2626' },
        ]}
        note="Minh họa câu a) $\\vec{a}=(-3;1),\\ \\vec{b}=(2;6)$ có $\\vec{a}\\cdot\\vec{b}=0 \\Rightarrow (\\vec{a}, \\vec{b}) = 90^\\circ$. Câu b: $45^\\circ$, câu c: $180^\\circ$."
      />
    );
  }
  if (num === 'Bài 4.22 SGK') return <ExactPolygonVectorSVG kind="collinear_angle" compact={compact} note="a) $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}| \\Leftrightarrow \\vec{u}, \\vec{v}$ cùng hướng; b) $\\vec{u}\\cdot\\vec{v} = -|\\vec{u}||\\vec{v}| \\Leftrightarrow \\vec{u}, \\vec{v}$ ngược hướng." />;
  if (num === 'Bài 4.23 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        points={[
          { label: 'A(1;2)', x: 1, y: 2, color: '#2563eb' },
          { label: 'B(-4;3)', x: -4, y: 3, color: '#2563eb' },
          { label: 'M₁(-2;0)', x: -2, y: 0, color: '#dc2626' },
          { label: 'M₂(-1;0)', x: -1, y: 0, color: '#059669' },
        ]}
        segments={[
          { from: [1, 2], to: [-2, 0], color: '#dc2626', dashed: true },
          { from: [-4, 3], to: [-2, 0], color: '#dc2626', dashed: true },
          { from: [1, 2], to: [-1, 0], color: '#059669', dashed: true },
          { from: [-4, 3], to: [-1, 0], color: '#059669', dashed: true },
        ]}
        note="$\\overrightarrow{AM}\\cdot\\overrightarrow{BM} = t^2 + 3t + 2 = 0 \\Leftrightarrow t = -2$ hoặc $t = -1$ để $\\widehat{AMB} = 90^\\circ$."
      />
    );
  }
  if (num === 'Bài 4.24 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        polygons={[{ pts: [[-4, 1], [2, 4], [2, -2]], fill: 'rgba(37, 99, 235, 0.08)', stroke: '#2563eb' }]}
        points={[
          { label: 'A(-4;1)', x: -4, y: 1, color: '#2563eb' },
          { label: 'B(2;4)', x: 2, y: 4, color: '#2563eb' },
          { label: 'C(2;-2)', x: 2, y: -2, color: '#2563eb' },
          { label: 'H(0,5;1)', x: 0.5, y: 1, color: '#dc2626' },
        ]}
        segments={[
          { from: [-4, 1], to: [2, 1], color: '#dc2626', dashed: true },
          { from: [2, 4], to: [0.5, 1], color: '#dc2626', dashed: true },
        ]}
        note="Tam giác $ABC$ cân tại $A$ ($AB = AC = 3\\sqrt{5},\\ BC = 6$), trực tâm $H\\left(\\frac{1}{2}; 1\\right)$."
      />
    );
  }
  if (num === 'Bài 4.25 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={9}
        b={8}
        c={7}
        angleLabels={{ A: 'A' }}
        vectors={[
          { from: 'A', to: 'B', color: '#2563eb' },
          { from: 'A', to: 'C', color: '#d97706' },
        ]}
        note="$S_{ABC} = \\frac{1}{2}AB\\cdot AC\\sin A = \\frac{1}{2}AB\\cdot AC\\sqrt{1-\\cos^2 A} = \\frac{1}{2}\\sqrt{\\overrightarrow{AB}^2\\cdot\\overrightarrow{AC}^2 - (\\overrightarrow{AB}\\cdot\\overrightarrow{AC})^2}$."
      />
    );
  }
  if (num === 'Bài 4.26 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8}
        c={8.5}
        showCentroid
        extraPoints={[{ label: 'M', bary: [0.65, -0.1, 0.45], color: '#7c3aed' }]}
        note="Với trọng tâm $G$ ($\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$): $MA^2+MB^2+MC^2 = 3MG^2 + GA^2+GB^2+GC^2$."
      />
    );
  }
  if (num === 'Bài tập thực tế 4.12') return <RealWorldDiagramSVG scene="pull_crate_50m_60deg" compact={compact} />;
  if (num === 'Bài tập thực tế 4.13') return <RealWorldDiagramSVG scene="airplane_wind_45deg" compact={compact} />;
  if (num === 'Bài 4.27 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [Math.SQRT2, 6], label: 'a=(√2;6)', color: '#2563eb' },
          { from: [0, 0], to: [1, 3 * Math.SQRT2], label: 'b=(1;3√2)', color: '#dc2626', dashed: true },
        ]}
        fixedBounds={{ xMin: -1, xMax: 3.5, yMin: -1, yMax: 7 }}
        note="Hai vectơ $\\vec{a}=(\\sqrt{2}; 6)$ và $\\vec{b}=(1; 3\\sqrt{2})$ nằm trên cùng một tia vì $\\vec{a} = \\sqrt{2}\\vec{b}$ (cùng phương)."
      />
    );
  }
  if (num === 'Bài 4.28 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [3, 1], label: 'z=(a;b)', color: '#2563eb' },
          { from: [0, 0], to: [-1, 3], label: 't=(-b;a)', color: '#dc2626' },
        ]}
        fixedBounds={{ xMin: -2.5, xMax: 4, yMin: -1, yMax: 4 }}
        note="$\\vec{z}\\cdot\\vec{t} = a(-b) + ba = 0 \\Rightarrow \\vec{z} \\perp \\vec{t}$."
      />
    );
  }
  if (num === 'Bài 4.29 SGK') {
    const invSqrt2 = 1 / Math.SQRT2;
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        circles={[{ cx: 0, cy: 0, r: 1, color: '#cbd5e1' }]}
        vectors={[
          { from: [0, 0], to: [invSqrt2, -invSqrt2], label: 'd=(1/√2;-1/√2)', color: '#059669' },
        ]}
        fixedBounds={{ xMin: -1.6, xMax: 1.8, yMin: -1.6, yMax: 1.6 }}
        note="$|\\vec{d}| = \\sqrt{\\left(\\frac{1}{\\sqrt{2}}\\right)^2 + \\left(-\\frac{1}{\\sqrt{2}}\\right)^2} = 1$, điểm ngọn nằm trên đường tròn đơn vị tâm $O$."
      />
    );
  }
  if (num === 'Bài 4.30 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [1, -1], label: 'a=(1;-1)', color: '#2563eb' },
          { from: [0, 0], to: [-2, 0], label: 'b=(-2;0)', color: '#dc2626' },
        ]}
        fixedBounds={{ xMin: -2.8, xMax: 2.2, yMin: -2, yMax: 1.5 }}
        note="$\\cos(\\vec{a}, \\vec{b}) = \\frac{-2}{\\sqrt{2}\\cdot 2} = -\\frac{\\sqrt{2}}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 135^\\circ$."
      />
    );
  }
  if (num === 'Bài 4.32 SGK') {
    return (
      <ExactPolygonVectorSVG
        kind="square_dot"
        compact={compact}
        note="Hình vuông $ABCD$ cạnh $a$: $(\\overrightarrow{AC}, \\overrightarrow{BC}) = \\widehat{ACB} = 45^\\circ \\Rightarrow \\overrightarrow{AC}\\cdot\\overrightarrow{BC} = a\\sqrt{2}\\cdot a\\cos 45^\\circ = a^2$."
      />
    );
  }
  if (num === 'Bài 4.33 SGK') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8}
        c={7}
        extraPoints={[{ label: 'M', bary: [0, 0.25, 0.75], color: '#dc2626' }]}
        vectors={[
          { from: 'A', to: 'B', color: '#2563eb' },
          { from: 'A', to: 'C', color: '#059669' },
        ]}
        note="$MB = 3MC$ ($M$ thuộc đoạn $BC$) $\\Rightarrow \\overrightarrow{MB} = -3\\overrightarrow{MC}$ và $\\overrightarrow{AM} = \\frac{1}{4}\\overrightarrow{AB} + \\frac{3}{4}\\overrightarrow{AC}$."
      />
    );
  }
  if (num === 'Bài 4.34 SGK') {
    return (
      <ExactPolygonVectorSVG
        kind="parallelogram_eq"
        compact={compact}
        note="Với mọi điểm $M$ và tâm $O$ của hình bình hành $ABCD$: $\\overrightarrow{MA} + \\overrightarrow{MC} = 2\\overrightarrow{MO} = \\overrightarrow{MB} + \\overrightarrow{MD}$."
      />
    );
  }
  if (num === 'Bài 4.35 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        polygons={[
          { pts: [[-2, 5], [-5, 2], [2, 1], [5, 4]], fill: 'rgba(37, 99, 235, 0.06)', stroke: '#94a3b8' },
          { pts: [[2, 1], [-2, 5], [-5, 2]], fill: 'rgba(37, 99, 235, 0.12)', stroke: '#2563eb' },
        ]}
        points={[
          { label: 'A(2;1)', x: 2, y: 1, color: '#2563eb' },
          { label: 'B(-2;5)', x: -2, y: 5, color: '#2563eb' },
          { label: 'C(-5;2)', x: -5, y: 2, color: '#2563eb' },
          { label: 'G(-5/3;8/3)', x: -5 / 3, y: 8 / 3, color: '#d97706' },
          { label: 'D(5;4)', x: 5, y: 4, color: '#dc2626' },
        ]}
        vectors={[
          { from: [-2, 5], to: [2, 1], color: '#059669' },
          { from: [-2, 5], to: [-5, 2], color: '#059669' },
        ]}
        note="$\\triangle ABC$ vuông tại $B$ ($\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 0$), $S = 12$, $P = 12\\sqrt{2}$, $G\\left(-\\frac{5}{3}; \\frac{8}{3}\\right)$ và $BCAD$ là hình bình hành với $D(5; 4)$."
      />
    );
  }
  if (num === 'Bài 4.36 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        points={[
          { label: 'A(1;2)', x: 1, y: 2, color: '#2563eb' },
          { label: 'B(3;4)', x: 3, y: 4, color: '#2563eb' },
          { label: 'C(-1;-2)', x: -1, y: -2, color: '#059669' },
          { label: 'D(6;5)', x: 6, y: 5, color: '#059669' },
          { label: 'E(1,5;1)', x: 1.5, y: 1, color: '#dc2626' },
        ]}
        vectors={[
          { from: [1, 2], to: [3, 4], label: 'AB=(2;2)', color: '#2563eb' },
          { from: [-1, -2], to: [6, 5], label: 'CD=(7;7)', color: '#059669' },
          { from: [1, 2], to: [-1, -2], color: '#d97706', dashed: true },
          { from: [3, 4], to: [1.5, 1], color: '#dc2626', dashed: true },
        ]}
        note="$\\overrightarrow{CD} = \\frac{7}{2}\\overrightarrow{AB}$ (cùng phương); với $E\\left(\\frac{3}{2}; 1\\right)$ thì $\\overrightarrow{AC}, \\overrightarrow{BE}$ cùng phương và $\\overrightarrow{AE} = \\overrightarrow{AB} + \\frac{3}{4}\\overrightarrow{AC}$."
      />
    );
  }
  if (num === 'Bài 4.37 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [3, 4], label: 'a (|a|=5)', color: '#2563eb' },
          { from: [0, 0], to: [0.6, 0.8], label: 'u = a/|a| (|u|=1)', color: '#dc2626' },
        ]}
        circles={[{ cx: 0, cy: 0, r: 1, color: '#cbd5e1' }]}
        fixedBounds={{ xMin: -1.2, xMax: 4, yMin: -1.2, yMax: 4.5 }}
        note="Vectơ $\\vec{u} = \\frac{1}{|\\vec{a}|}\\vec{a}$ có độ dài bằng $1$ (vectơ đơn vị) và cùng hướng với $\\vec{a}$."
      />
    );
  }
  if (num === 'Bài 4.38 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [1, 0], label: 'a=i', color: '#059669' },
          { from: [0, 0], to: [0, 1], label: 'b=j', color: '#d97706' },
          { from: [0, 0], to: [3, 2], label: 'u=(u·a; u·b)', color: '#2563eb' },
        ]}
        segments={[
          { from: [3, 2], to: [3, 0], color: '#94a3b8', dashed: true },
          { from: [3, 2], to: [0, 2], color: '#94a3b8', dashed: true },
        ]}
        points={[
          { label: 'x=u·a', x: 3, y: 0, color: '#059669' },
          { label: 'y=u·b', x: 0, y: 2, color: '#d97706' },
        ]}
        fixedBounds={{ xMin: -0.8, xMax: 3.8, yMin: -0.8, yMax: 2.8 }}
        note="Trong hệ tọa độ đơn vị trực chuẩn $\\vec{i}=\\vec{a},\\ \\vec{j}=\\vec{b}$: $\\vec{u} = (\\vec{u}\\cdot\\vec{a})\\vec{a} + (\\vec{u}\\cdot\\vec{b})\\vec{b}$."
      />
    );
  }
  if (num === 'Bài 4.39 SGK') {
    const vx = 20 * Math.sin((15 * Math.PI) / 180);
    const vy = -20 * Math.cos((15 * Math.PI) / 180);
    const vrx = vx - 3;
    const vry = vy;
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[
          { from: [0, 0], to: [3, 0], label: 'vn (3 km/h, Đông)', color: '#059669' },
          { from: [0, 0], to: [vrx, vry], label: 'vr (riêng)', color: '#d97706' },
          { from: [0, 0], to: [vx, vy], label: 'v (20 km/h, S15°E)', color: '#2563eb' },
        ]}
        segments={[
          { from: [vrx, vry], to: [vx, vy], color: '#94a3b8', dashed: true },
          { from: [3, 0], to: [vx, vy], color: '#94a3b8', dashed: true },
        ]}
        fixedBounds={{ xMin: -3, xMax: 9, yMin: -21, yMax: 3 }}
        note="Góc giữa $\\vec{v}$ (hướng $S15^\\circ E$) và $\\overrightarrow{v_n}$ (hướng Đông) là $75^\\circ$. Độ lớn $|\\overrightarrow{v_r}| = \\sqrt{20^2+3^2-2\\cdot 20\\cdot 3\\cos 75^\\circ} \\approx 19{,}44\\text{ km/h}$."
      />
    );
  }

  /* ===================== CHƯƠNG V: THỐNG KÊ ===================== */
  if (num === 'Bài 5.7 SGK') {
    return (
      <ExactStatisticsChartSVG
        compact={compact}
        series={[{ label: 'Điểm Toán', values: [6, 7, 7, 8, 8, 8, 9, 10], color: '#2563eb' }]}
        note="Mẫu số liệu: $6, 7, 7, 8, 8, 8, 9, 10 \\Rightarrow \\bar{x} = 7{,}875,\\ M_e = 8,\\ M_o = 8$."
      />
    );
  }
  if (num === 'Bài 5.8 SGK') {
    return (
      <ExactStatisticsChartSVG
        compact={compact}
        series={[{ label: 'Nhiệt độ', values: [28, 29, 30, 31, 31, 32, 33, 35, 37], color: '#d97706' }]}
        unit="°C"
        note="Biểu đồ hộp chuẩn cho $9$ ngày: $\\min=28,\\ Q_1=29{,}5,\\ Q_2=31,\\ Q_3=34,\\ \\max=37,\\ \\Delta_Q=4{,}5^\\circ\\text{C}$."
      />
    );
  }
  if (num === 'Bài 5.11 SGK') {
    return (
      <ExactStatisticsChartSVG
        compact={compact}
        series={[
          { label: 'Xạ thủ A', values: [8, 9, 9, 10, 10], color: '#059669' },
          { label: 'Xạ thủ B', values: [7, 8, 10, 10, 11], color: '#dc2626' },
        ]}
        note="Cùng trung bình $\\bar{x} = 9{,}2$, xạ thủ A có độ phân tán nhỏ hơn ($s_A \\approx 0{,}75 < s_B \\approx 1{,}47$) nên bắn ổn định hơn."
      />
    );
  }
  if (num === 'Bài 5.12 SGK' || num === 'Bài 5.13 SGK') {
    return (
      <ExactStatisticsChartSVG
        compact={compact}
        series={[{ label: 'Thời gian', values: [35, 38, 40, 40, 42, 45, 45, 45, 48, 50, 52, 55], color: '#2563eb' }]}
        unit=" ph"
        note="$12$ học sinh: $\\min=35,\\ Q_1=40,\\ Q_2=45,\\ Q_3=49,\\ \\max=55$, $R=20$, $\\Delta_Q = 9$ phút."
      />
    );
  }
  if (num === 'Bài 5.14 SGK') {
    return (
      <ExactStatisticsChartSVG
        compact={compact}
        series={[
          { label: 'Lớp 10A', summary: { mean: 7.5, sd: Math.sqrt(0.84) }, color: '#059669' },
          { label: 'Lớp 10B', summary: { mean: 7.5, sd: Math.sqrt(1.68) }, color: '#dc2626' },
        ]}
        note="Cùng $\\bar{x} = 7{,}5$: lớp 10A ($s_A \\approx 0{,}92$) có dải phân tán hẹp hơn lớp 10B ($s_B \\approx 1{,}30$) nên học đều hơn."
      />
    );
  }
  if (num === 'Bài 5.15 SGK') {
    return (
      <ExactStatisticsChartSVG
        compact={compact}
        series={[{ label: 'Giờ tập', values: [10, 12, 14, 15, 15, 16, 18, 20, 45], color: '#4f46e5' }]}
        unit="h"
        note="$Q_1 = 13,\\ Q_2 = 15,\\ Q_3 = 19,\\ \\Delta_Q = 6$. Ngưỡng trên $Q_3 + 1{,}5\\Delta_Q = 28 < 45 \\Rightarrow 45$ là giá trị ngoại lệ (outlier)."
      />
    );
  }

  /* ===================== CHƯƠNG VI: HÀM SỐ BẬC HAI & TAM THỨC ===================== */
  if (num === 'Bài 6.4 SGK') {
    // y = ax^2+bx+2 qua A(1;0) và trục x=3/2 => a+b=-2, -b/(2a)=3/2 => b=-3a => -2a=-2 => a=1, b=-3 => y = x^2 - 3x + 2
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        parabolas={[{ a: 1, b: -3, c: 2, color: '#2563eb', showVertex: true, showAxis: true }]}
        points={[
          { label: 'A(1;0)', x: 1, y: 0, color: '#059669' },
          { label: 'I(1,5;-0,25)', x: 1.5, y: -0.25, color: '#dc2626' },
          { label: '(0;2)', x: 0, y: 2, color: '#4f46e5' },
        ]}
        fixedBounds={{ xMin: -1, xMax: 4.5, yMin: -1.5, yMax: 4.5 }}
        note="Parabol cần tìm: $y = x^2 - 3x + 2$ đi qua $A(1; 0)$, cắt $Oy$ tại $(0; 2)$, có trục đối xứng $x = \\frac{3}{2}$ và đỉnh $I\\left(\\frac{3}{2}; -\\frac{1}{4}\\right)$."
      />
    );
  }
  if (num === 'Bài 6.5 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        parabolas={[{ a: -1, b: 4, c: -3, color: '#2563eb', showVertex: true, showAxis: true }]}
        points={[
          { label: 'I(2;1)', x: 2, y: 1, color: '#dc2626' },
          { label: '(1;0)', x: 1, y: 0, color: '#059669' },
          { label: '(3;0)', x: 3, y: 0, color: '#059669' },
        ]}
        fixedBounds={{ xMin: -1, xMax: 5, yMin: -4, yMax: 2.5 }}
        note="Parabol $y = -x^2 + 4x - 3$ quay bề lõm xuống dưới, đạt GTLN $y_{\\max} = 1$ tại $x = 2$."
      />
    );
  }
  if (num === 'Bài 6.8 SGK') return <RealWorldDiagramSVG scene="ball_trajectory_6_8" compact={compact} />;
  if (num === 'Bài 6.15 SGK') {
    return (
      <ExactSignChartSVG
        compact={compact}
        exprLabel="-x² + 5x - 6"
        roots={['2', '3']}
        signs={['-', '+', '-']}
        highlightRegions={[1]}
        note="Bất phương trình $-x^2 + 5x - 6 \\ge 0$ có tập nghiệm $S = [2; 3]$."
      />
    );
  }
  if (num === 'Bài 6.17 SGK') {
    return (
      <ExactSignChartSVG
        compact={compact}
        exprLabel="f(x) (a=1>0)"
        roots={[]}
        signs={['+']}
        highlightRegions={[0]}
        note="$f(x) > 0\\ \\forall x \\in \\mathbb{R} \\Leftrightarrow a > 0$ và $\\Delta' = m^2 - 2m - 4 < 0 \\Leftrightarrow 1 - \\sqrt{5} < m < 1 + \\sqrt{5}$."
      />
    );
  }
  if (num === 'Bài 6.24 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        equalAspect={false}
        parabolas={[{ a: -2, b: 4, c: 6, color: '#2563eb', showVertex: true, showAxis: true }]}
        points={[
          { label: 'I(1;8)', x: 1, y: 8, color: '#dc2626' },
          { label: '(-1;0)', x: -1, y: 0, color: '#059669' },
          { label: '(3;0)', x: 3, y: 0, color: '#059669' },
          { label: '(0;6)', x: 0, y: 6, color: '#4f46e5' },
        ]}
        fixedBounds={{ xMin: -2.5, xMax: 4.5, yMin: -3, yMax: 9.5 }}
        note="Đồ thị $y = -2x^2 + 4x + 6$: đỉnh $I(1; 8)$, trục đối xứng $x = 1$, cắt $Ox$ tại $(-1; 0)$ và $(3; 0)$."
      />
    );
  }
  if (num === 'Bài 6.25 SGK') return <RealWorldDiagramSVG scene="parabolic_gate_6_25" compact={compact} />;
  if (num === 'Bài 6.26 SGK') {
    return (
      <ExactSignChartSVG
        compact={compact}
        exprLabel="3x² - 10x + 3"
        roots={['1/3', '3']}
        signs={['+', '-', '+']}
        highlightRegions={[1]}
        note="Câu a) $3x^2 - 10x + 3 \\le 0 \\Leftrightarrow x \\in \\left[\\frac{1}{3}; 3\\right]$. Câu b) $-(x-3)^2 \\ge 0 \\Leftrightarrow x = 3$."
      />
    );
  }

  /* ===================== CHƯƠNG VII: TỌA ĐỘ TRONG MẶT PHẲNG ===================== */
  if (num === 'Bài 7.1 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        lines={[{ a: 2, b: 3, c: -11, label: '2x + 3y - 11 = 0', color: '#2563eb' }]}
        points={[
          { label: 'A(1;3)', x: 1, y: 3, color: '#dc2626' },
          { label: 'B(-2;5)', x: -2, y: 5, color: '#dc2626' },
        ]}
        vectors={[{ from: [1, 3], to: [-2, 5], label: 'u=(-3;2)', color: '#059669' }]}
        note="Đường thẳng $AB$ qua $A(1;3),\\ B(-2;5)$ có VTCP $\\vec{u}=(-3;2)$, phương trình tổng quát $2x + 3y - 11 = 0$."
      />
    );
  }
  if (num === 'Bài 7.6 SGK') {
    // d: 3(x-1)+4(y+2)=0 => 3x+4y+5=0; B(4,2) -> foot H = B - (25/25)*(3,4) = (1,-2) = A!
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        lines={[{ a: 3, b: 4, c: 5, label: 'd: 3x + 4y + 5 = 0', color: '#2563eb' }]}
        points={[
          { label: 'A(1;-2)', x: 1, y: -2, color: '#059669' },
          { label: 'B(4;2)', x: 4, y: 2, color: '#dc2626' },
        ]}
        segments={[{ from: [4, 2], to: [1, -2], color: '#dc2626', dashed: true }]}
        vectors={[{ from: [1, -2], to: [4, 2], label: 'n=(3;4)', color: '#d97706' }]}
        note="$d: 3x + 4y + 5 = 0$ và khoảng cách $d(B, d) = \\frac{|3(4)+4(2)+5|}{5} = 5$ (trùng đoạn $BA$)."
      />
    );
  }
  if (num === 'Bài 7.7 SGK') {
    // Δ1: 2x-y+5=0, Δ2: x+3y-1=0 => intersection (-2, 1)
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        lines={[
          { a: 2, b: -1, c: 5, label: 'Δ₁: 2x - y + 5 = 0', color: '#2563eb' },
          { a: 1, b: 3, c: -1, label: 'Δ₂: x + 3y - 1 = 0', color: '#d97706' },
        ]}
        points={[{ label: 'I(-2;1)', x: -2, y: 1, color: '#dc2626' }]}
        fixedBounds={{ xMin: -5, xMax: 3, yMin: -2, yMax: 4 }}
        note="$\\cos(\\Delta_1, \\Delta_2) = \\frac{|2\\cdot 1 + (-1)\\cdot 3|}{\\sqrt{5}\\cdot\\sqrt{10}} = \\frac{\\sqrt{2}}{10}$."
      />
    );
  }
  if (num === 'Bài 7.10 SGK') {
    // d: 3x-4y+1=0, M(2,-1), dist=2 => 3x-4y-20=0 and 3x-4y=0
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        lines={[
          { a: 3, b: -4, c: 1, label: 'd: 3x-4y+1=0', color: '#64748b', dashed: true },
          { a: 3, b: -4, c: 0, label: 'Δ₁: 3x-4y=0', color: '#2563eb' },
          { a: 3, b: -4, c: -20, label: 'Δ₂: 3x-4y-20=0', color: '#059669' },
        ]}
        points={[{ label: 'M(2;-1)', x: 2, y: -1, color: '#dc2626' }]}
        circles={[{ cx: 2, cy: -1, r: 2, color: '#fca5a5' }]}
        fixedBounds={{ xMin: -2, xMax: 7, yMin: -4.5, yMax: 3 }}
        note="Hai đường thẳng song song với $d$ và cách $M(2;-1)$ khoảng $R=2$ là $\\Delta_1: 3x-4y=0$ và $\\Delta_2: 3x-4y-20=0$."
      />
    );
  }
  if (num === 'Bài 7.15 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        circles={[{ cx: 2, cy: -3, r: 5, color: '#2563eb' }]}
        points={[{ label: 'I(2;-3)', x: 2, y: -3, color: '#dc2626' }]}
        segments={[{ from: [2, -3], to: [7, -3], color: '#d97706', dashed: true }]}
        note="Đường tròn $(C): (x-2)^2 + (y+3)^2 = 25$ có tâm $I(2; -3)$ và bán kính $R = 5$."
      />
    );
  }
  if (num === 'Bài 7.16 SGK') {
    // Center (2,-1), R=5, M(5,3) => tangent: 3(x-5)+4(y-3)=0 => 3x+4y-27=0
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        circles={[{ cx: 2, cy: -1, r: 5, color: '#2563eb' }]}
        lines={[{ a: 3, b: 4, c: -27, label: 'Tiếp tuyến: 3x+4y-27=0', color: '#dc2626' }]}
        points={[
          { label: 'I(2;-1)', x: 2, y: -1, color: '#2563eb' },
          { label: 'M(5;3)', x: 5, y: 3, color: '#dc2626' },
        ]}
        segments={[{ from: [2, -1], to: [5, 3], color: '#059669', dashed: true }]}
        note="Bán kính $\\overrightarrow{IM} = (3; 4)$ vuông góc tiếp tuyến tại $M(5; 3) \\Rightarrow 3x + 4y - 27 = 0$."
      />
    );
  }
  if (num === 'Bài 7.18 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        conics={[{ kind: 'ellipse', a: 5, b: 3, showFoci: true, color: '#2563eb' }]}
        points={[
          { label: 'A₂(5;0)', x: 5, y: 0, color: '#2563eb' },
          { label: 'B₂(0;3)', x: 0, y: 3, color: '#2563eb' },
        ]}
        note="Elip $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$: $a=5,\\ b=3,\\ c=4$, tiêu điểm $F_1(-4;0),\\ F_2(4;0)$, tâm sai $e = \\frac{4}{5}$."
      />
    );
  }
  if (num === 'Bài 7.20 SGK') {
    // Directrix x = -2 => p/2 = 2 => p = 4 => y^2 = 8x, F(2;0)
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        conics={[{ kind: 'parabola_x', p: 4, showFoci: true, showDirectrix: true, color: '#2563eb' }]}
        note="Đường chuẩn $\\Delta: x = -2 \\Rightarrow p = 4$, parabol $(P): y^2 = 8x$ và tiêu điểm $F(2; 0)$."
      />
    );
  }
  if (num === 'Bài 7.27 SGK') {
    // A(1,2), B(3,0), C(-2,-1) => Circumcenter I:
    // perp bisector AB: mid(2,1), dir(2,-2) => x - y = 1
    // perp bisector AC: mid(-0.5,0.5), dir(-3,-3) => x + y = 0 => I(0.5, -0.5), R = sqrt(0.5^2 + 2.5^2) = sqrt(6.5) ≈ 2.55
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        polygons={[{ pts: [[1, 2], [3, 0], [-2, -1]], fill: 'rgba(37, 99, 235, 0.08)', stroke: '#2563eb' }]}
        circles={[{ cx: 0.5, cy: -0.5, r: Math.sqrt(6.5), color: '#059669' }]}
        lines={[{ a: 5, b: 1, c: -7, label: 'Đường cao AH: 5x+y-7=0', color: '#dc2626', dashed: true }]}
        points={[
          { label: 'A(1;2)', x: 1, y: 2, color: '#2563eb' },
          { label: 'B(3;0)', x: 3, y: 0, color: '#2563eb' },
          { label: 'C(-2;-1)', x: -2, y: -1, color: '#2563eb' },
          { label: 'I(0,5;-0,5)', x: 0.5, y: -0.5, color: '#059669' },
        ]}
        note="Đường cao $AH: 5x + y - 7 = 0$ và đường tròn ngoại tiếp $\\triangle ABC$ tâm $I(0{,}5; -0{,}5)$, bán kính $R = \\frac{\\sqrt{26}}{2}$."
      />
    );
  }
  if (num === 'Bài 7.28 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        lines={[
          { a: 3, b: -4, c: 5, label: 'Δ₁: 3x-4y+5=0', color: '#2563eb' },
          { a: 3, b: -4, c: -15, label: 'Δ₂: 3x-4y-15=0', color: '#dc2626' },
        ]}
        fixedBounds={{ xMin: -2, xMax: 6, yMin: -4, yMax: 4 }}
        note="Khoảng cách giữa hai đường thẳng song song: $d(\\Delta_1, \\Delta_2) = \\frac{|5 - (-15)|}{\\sqrt{3^2 + (-4)^2}} = \\frac{20}{5} = 4$."
      />
    );
  }
  if (num === 'Bài 7.29 SGK') {
    // (x-3)^2 + (y+1)^2 = 25 -> x=0 => (y+1)^2 = 16 => y=3 or y=-5
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        circles={[{ cx: 3, cy: -1, r: 5, color: '#2563eb' }]}
        lines={[
          { a: -3, b: 4, c: -12, label: 'TT tại (0;3)', color: '#dc2626', dashed: true },
          { a: -3, b: -4, c: -20, label: 'TT tại (0;-5)', color: '#059669', dashed: true },
        ]}
        points={[
          { label: 'I(3;-1)', x: 3, y: -1, color: '#2563eb' },
          { label: 'A(0;3)', x: 0, y: 3, color: '#dc2626' },
          { label: 'B(0;-5)', x: 0, y: -5, color: '#059669' },
        ]}
        note="Đường tròn tâm $I(3; -1)$, $R = 5$ cắt $Oy$ tại $A(0; 3)$ và $B(0; -5)$ với hai tiếp tuyến $3x-4y+12=0$ và $3x+4y+20=0$."
      />
    );
  }
  if (num === 'Bài 7.30 SGK') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        conics={[{ kind: 'ellipse', a: 4, b: Math.sqrt(7), showFoci: true, color: '#2563eb' }]}
        points={[
          { label: 'A₂(4;0)', x: 4, y: 0, color: '#2563eb' },
          { label: 'B₂(0;√7)', x: 0, y: Math.sqrt(7), color: '#2563eb' },
        ]}
        note="Elip $\\frac{x^2}{16} + \\frac{y^2}{7} = 1$: $a = 4,\\ b = \\sqrt{7},\\ c = 3$, tiêu điểm $F_1(-3; 0),\\ F_2(3; 0)$."
      />
    );
  }
  if (num === 'Bài 7.31 SGK') {
    // y^2 = 12x => 2p=12 => p=6, F(3;0), directrix x=-3, M(3; ±6) -> MF = 3 + 3 = 6
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        conics={[{ kind: 'parabola_x', p: 6, showFoci: true, showDirectrix: true, color: '#2563eb' }]}
        points={[{ label: 'M(3;6)', x: 3, y: 6, color: '#059669' }]}
        segments={[
          { from: [3, 6], to: [3, 0], color: '#dc2626', dashed: true },
          { from: [3, 6], to: [-3, 6], color: '#d97706', dashed: true },
        ]}
        note="Parabol $y^2 = 12x$: $F(3; 0)$, đường chuẩn $\\Delta: x = -3$. Khoảng cách $MF = x_M + \\frac{p}{2} = 3 + 3 = 6$."
      />
    );
  }

  /* ===================== CHƯƠNG VIII & IX: TỔ HỢP & XÁC SUẤT ===================== */
  if (num === 'Bài 8.1 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="digit_slots"
        compact={compact}
        slots={[
          { label: 'Hàng trăm (a)', count: '6 cách' },
          { label: 'Hàng chục (b)', count: '6 / 5 cách' },
          { label: 'Hàng đv (c)', count: '6 / 4 cách' },
        ]}
        note="Câu a) Tùy ý: $6 \\times 6 \\times 6 = 216$ số. Câu b) Đôi một khác nhau: $6 \\times 5 \\times 4 = 120$ số."
      />
    );
  }
  if (num === 'Bài 8.3 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="seating"
        compact={compact}
        slots={[
          { label: 'Ghế 1', count: '5' },
          { label: 'Ghế 2', count: '4' },
          { label: 'Ghế 3', count: '3' },
          { label: 'Ghế 4', count: '2' },
          { label: 'Ghế 5', count: '1' },
        ]}
        note="Xếp $5$ bạn vào $5$ ghế: $P_5 = 5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ cách."
      />
    );
  }
  if (num === 'Bài 8.17 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="digit_slots"
        compact={compact}
        slots={[
          { label: 'Chữ số a ≠ 0', count: '6 cách' },
          { label: 'Chữ số b', count: '6 cách' },
          { label: 'Chữ số c', count: '5 cách' },
          { label: 'Chữ số d', count: '4 cách' },
        ]}
        note="Từ $X = \\{0..6\\}$: câu a) lập được $6 \\times 6 \\times 5 \\times 4 = 720$ số gồm $4$ chữ số khác nhau; câu b) có $420$ số chẵn."
      />
    );
  }
  if (num === 'Bài 8.18 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="group_select"
        compact={compact}
        groups={[
          { label: '7 học sinh Nam', total: 7, pick: 'Chọn 3: C(7,3) = 35', color: '#2563eb' },
          { label: '5 học sinh Nữ', total: 5, pick: 'Chọn 2: C(5,2) = 10', color: '#dc2626' },
        ]}
        note="Chọn đội $5$ người từ $12$ HS: a) $C_{12}^5 = 792$; b) $C_7^3 \\cdot C_5^2 = 350$; c) $792 - C_7^5 = 771$ cách."
      />
    );
  }
  if (num === 'Bài 9.1 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="coin_tree"
        compact={compact}
        note="Gieo đồng xu $3$ lần: $n(\\Omega) = 2^3 = 8$. Có $3$ kết quả đúng $2$ mặt ngửa ($NNS, NSN, SNN$) $\\Rightarrow P(A) = \\frac{3}{8}$."
      />
    );
  }
  if (num === 'Bài 9.3 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="dice_grid"
        compact={compact}
        diceHighlight={(i, j) => i + j === 8}
        diceLegend="Ô xanh: 5 cặp có tổng bằng 8 → P = 5/36"
        note="Không gian mẫu $6 \\times 6 = 36$. Có $5$ cặp $(2;6), (3;5), (4;4), (5;3), (6;2)$ cho tổng bằng $8 \\Rightarrow P = \\frac{5}{36}$."
      />
    );
  }
  if (num === 'Bài 9.12 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="dice_grid"
        compact={compact}
        diceHighlight={(i, j) => (i + j) % 5 === 0}
        diceLegend="Ô xanh: 7 cặp có tổng chia hết cho 5 → P(A) = 7/36"
        note="Gieo $2$ xúc xắc ($n(\\Omega)=36$): $P(A) = \\frac{7}{36}$ (tổng bằng $5$ hoặc $10$), $P(B) = \\frac{8}{36} = \\frac{2}{9}$, $P(C) = \\frac{9}{36} = \\frac{1}{4}$."
      />
    );
  }
  if (num === 'Bài 9.13 SGK') {
    return (
      <ExactCombinatoricsProbSVG
        kind="group_select"
        compact={compact}
        groups={[
          { label: '6 bạn Nam', total: 6, pick: 'n(Ω) = C(10,3) = 120', color: '#2563eb' },
          { label: '4 bạn Nữ', total: 4, pick: 'Chọn ngẫu nhiên 3 bạn', color: '#dc2626' },
        ]}
        note="a) Cả $3$ nam: $\\frac{C_6^3}{120} = \\frac{1}{6}$; b) Đúng $1$ nữ: $\\frac{C_4^1 C_6^2}{120} = \\frac{1}{2}$; c) Ít nhất $1$ nữ: $1 - \\frac{1}{6} = \\frac{5}{6}$."
      />
    );
  }

  /* ===================== CHUYÊN ĐỀ ===================== */
  if (num === 'Bài CĐ 3.1') return <RealWorldDiagramSVG scene="semi_ellipse_tunnel" compact={compact} />;
  if (num === 'Bài CĐ 3.2') return <RealWorldDiagramSVG scene="satellite_dish_1_2m" compact={compact} />;
  if (num === 'Bài CĐ ÔN.4') return <RealWorldDiagramSVG scene="telescope_mirror_60cm" compact={compact} />;

  return null;
}
