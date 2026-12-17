import React from 'react';
import { Question } from '../../types/math';
import {
  CoordPoint,
  CoordVector,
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
 * Extracts named coordinate points like A(1; 3), B(-2; 5), M(0; -1), O(0; 0) from LaTeX text.
 */
function extractNamedPoints(text: string): CoordPoint[] {
  const regex = /\b([A-Z])\(\s*(-?\d+(?:\.\d+)?)\s*;\s*(-?\d+(?:\.\d+)?)\s*\)/g;
  const seen = new Set<string>();
  const pts: CoordPoint[] = [];
  const colors = ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed'];
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    const name = m[1];
    const x = parseFloat(m[2]);
    const y = parseFloat(m[3]);
    const key = `${name}:${x}:${y}`;
    if (!seen.has(key) && Number.isFinite(x) && Number.isFinite(y)) {
      seen.add(key);
      pts.push({
        label: `${name}(${x};${y})`,
        x,
        y,
        color: colors[pts.length % colors.length],
      });
    }
  }
  return pts;
}

/**
 * Extracts named coordinate vectors like \vec{a} = (3; -2), \vec{u} = (-4; 6) from LaTeX text.
 */
function extractNamedVectors(text: string): CoordVector[] {
  const regex = /\\vec\{([a-zA-Z])\}\s*=\s*\(\s*(-?\d+(?:\.\d+)?)\s*;\s*(-?\d+(?:\.\d+)?)\s*\)/g;
  const seen = new Set<string>();
  const vecs: CoordVector[] = [];
  const colors = ['#2563eb', '#dc2626', '#059669', '#d97706'];
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    const name = m[1];
    const x = parseFloat(m[2]);
    const y = parseFloat(m[3]);
    const key = `${name}:${x}:${y}`;
    if (!seen.has(key) && Number.isFinite(x) && Number.isFinite(y)) {
      seen.add(key);
      vecs.push({
        from: [0, 0],
        to: [x, y],
        label: `${name}=(${x};${y})`,
        color: colors[vecs.length % colors.length],
      });
    }
  }
  return vecs;
}

/**
 * Renders an exact, question-specific mathematical diagram for any Question in QUESTION_BANK.
 * Returns null if the question is purely verbal/algebraic and should not display an artificial diagram.
 */
export function renderQuestionSpecificDiagram(
  q: Question,
  compact = true
): React.ReactNode | null {
  const prompt = q.prompt || '';
  const lower = prompt.toLowerCase();

  /* --- 1. Exact ID / Scenario Matches for Applied & Special Geometry Questions --- */
  if (q.id === 'mcq-3') {
    return (
      <ExactNumberLineSVG
        compact={compact}
        tracks={[
          { label: 'A = (-3; 4]', color: '#2563eb', segments: [{ left: -3, right: 4, leftClosed: false, rightClosed: true }] },
          { label: 'B = [1; 7)', color: '#d97706', segments: [{ left: 1, right: 7, leftClosed: true, rightClosed: false }] },
          { label: 'A ∩ B = [1; 4]', color: '#059669', highlightFill: true, segments: [{ left: 1, right: 4, leftClosed: true, rightClosed: true }] },
        ]}
        note="Giao của $A = (-3; 4]$ và $B = [1; 7)$ là đoạn $[1; 4]$."
      />
    );
  }
  if (q.id === 'mcq-1b') {
    return (
      <ExactNumberLineSVG
        compact={compact}
        tracks={[
          { label: 'B = (-2; 5]', color: '#2563eb', segments: [{ left: -2, right: 5, leftClosed: false, rightClosed: true }] },
          { label: 'A = [m-1; m+3)', color: '#dc2626', highlightFill: true, segments: [{ left: -1, right: 3, leftClosed: true, rightClosed: false, leftLabel: 'm-1', rightLabel: 'm+3' }] },
        ]}
        note="Để $A \\subset B$, cần $-2 < m - 1$ và $m + 3 \\le 5 \\Leftrightarrow -1 < m \\le 2$."
      />
    );
  }
  if (q.id === 'mcq-4') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-3, 4]}
        yRange={[-3, 4]}
        constraints={[{ a: 2, b: -3, c: -1, op: '>', label: '2x - 3y + 1 = 0', color: '#2563eb' }]}
        note="Miền nghiệm bất phương trình $2x - 3y + 1 > 0$ là nửa mặt phẳng mở (không kể bờ nét đứt) chứa gốc $O(0; 0)$."
      />
    );
  }
  if (q.id === 'mcq-5') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-1, 6]}
        yRange={[-1, 6]}
        constraints={[
          { a: 1, b: 0, c: 0, op: '>=' },
          { a: 0, b: 1, c: 0, op: '>=' },
          { a: 1, b: 1, c: 5, op: '<=', label: 'x + y = 5', color: '#2563eb' },
        ]}
        vertices={[
          { label: 'O(0;0)', x: 0, y: 0 },
          { label: 'A(5;0)', x: 5, y: 0 },
          { label: 'B(0;5)', x: 0, y: 5 },
        ]}
        note="Miền nghiệm là tam giác vuông cân $OAB$ với ba đỉnh $O(0;0),\\ A(5;0),\\ B(0;5)$."
      />
    );
  }
  if (q.id === 'essay-1') {
    return (
      <ExactInequalityPlaneSVG
        compact={compact}
        xRange={[-0.5, 6]}
        yRange={[-0.5, 7]}
        constraints={[
          { a: 1, b: 0, c: 0, op: '>=' },
          { a: 0, b: 1, c: 0, op: '>=' },
          { a: 2, b: 1, c: 8, op: '<=', label: '2x + y = 8', color: '#2563eb' },
          { a: 3, b: 2, c: 13, op: '<=', label: '3x + 2y = 13', color: '#d97706' },
        ]}
        vertices={[
          { label: 'O(0;0)', x: 0, y: 0 },
          { label: 'A(4;0)', x: 4, y: 0 },
          { label: 'B(3;2)', x: 3, y: 2, highlight: true },
          { label: 'C(0;6,5)', x: 0, y: 6.5 },
        ]}
        note="Miền nghiệm quy hoạch tuyến tính bài toán phân xưởng sản xuất hai loại sản phẩm I và II."
      />
    );
  }
  if (q.id === 'mcq-6') {
    return (
      <ExactUnitCircleSVG
        compact={compact}
        angles={[{ deg: 120, label: 'M(-1/2; √3/2) — 120°', color: '#dc2626' }]}
        note="Trên nửa đường tròn đơn vị, $\\cos 120^\\circ = -\\frac{1}{2}$."
      />
    );
  }
  if (q.id === 'mcq-7') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={7}
        b={8}
        c={5}
        sideLabels={{ a: 'a = ?', b: 'b = 8', c: 'c = 5' }}
        angleLabels={{ A: '60°' }}
        note="$a = \\sqrt{8^2 + 5^2 - 2\\cdot 8\\cdot 5\\cos 60^\\circ} = \\sqrt{49} = 7$."
      />
    );
  }
  if (q.id === 'short-1') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={7}
        b={8}
        c={9}
        sideLabels={{ a: 'a = 7', b: 'b = 8', c: 'c = 9' }}
        note="Nửa chu vi $p = 12 \\Rightarrow S^2 = 12(12-7)(12-8)(12-9) = 720$."
      />
    );
  }
  if (q.id === 'essay-3') {
    // Shore AB = 800m, ∠A = 60°, ∠B = 75° (or check standard lighthouse triangle) -> ∠C = 45°
    const degA = prompt.includes('60') ? 60 : 75;
    const degB = prompt.includes('75') ? 75 : 60;
    const degC = 180 - degA - degB;
    const sideAC = (800 * Math.sin((degB * Math.PI) / 180)) / Math.sin((degC * Math.PI) / 180);
    const sideBC = (800 * Math.sin((degA * Math.PI) / 180)) / Math.sin((degC * Math.PI) / 180);
    return (
      <ExactTriangleSVG
        compact={compact}
        a={800}
        b={sideBC}
        c={sideAC}
        labels={{ A: 'C (Hải đăng)', B: 'A (Bờ)', C: 'B (Bờ)' }}
        sideLabels={{ a: 'AB = 800 m' }}
        angleLabels={{ B: `${degA}°`, C: `${degB}°`, A: `${degC}°` }}
        note="Mô hình tam giác đo khoảng cách từ bờ biển $AB = 800\\text{ m}$ tới ngọn hải đăng $C$."
      />
    );
  }

  /* --- Chương IV special figures --- */
  if (q.id === 'mcq-c4-1' || q.id === 'mcq-c4-2') {
    return (
      <ExactPolygonVectorSVG
        kind="hexagon_center"
        compact={compact}
        note="Lục giác đều $ABCDEF$ tâm $O$: các vectơ cùng phương $\\overrightarrow{OC}$ nằm trên $FC, AB, ED$; các vectơ bằng $\\overrightarrow{OC}$ là $\\overrightarrow{FO}, \\overrightarrow{AB}, \\overrightarrow{ED}$."
      />
    );
  }
  if (q.id === 'mcq-c4-3') {
    return (
      <ExactPolygonVectorSVG
        kind="rectangle"
        params={{ w: 3, h: 4, wLabel: 'AB = 3 cm', hLabel: 'BC = 4 cm', showMidBC: true }}
        compact={compact}
        note="Hình chữ nhật $AB = 3\\text{ cm},\\ BC = 4\\text{ cm}$, $M$ là trung điểm $BC \\Rightarrow BM = 2\\text{ cm} \\Rightarrow AM = \\sqrt{3^2+2^2} = \\sqrt{13}\\text{ cm}$."
      />
    );
  }
  if (q.id === 'mcq-c4-22') {
    return (
      <ExactPolygonVectorSVG
        kind="rectangle"
        params={{ w: 3, h: 4, wLabel: 'AB = 3a', hLabel: 'AD = 4a' }}
        compact={compact}
        note="Hình chữ nhật $AB = 3a,\\ AD = 4a \\Rightarrow |\\overrightarrow{AB}+\\overrightarrow{AD}| = AC = 5a$."
      />
    );
  }
  if (q.id === 'short-c4-10') {
    return (
      <ExactPolygonVectorSVG
        kind="rectangle"
        params={{ w: 6, h: 8, wLabel: 'AB = 6', hLabel: 'AD = 8' }}
        compact={compact}
        note="Hình chữ nhật $AB = 6,\\ AD = 8 \\Rightarrow |\\overrightarrow{AB}+\\overrightarrow{AD}| = AC = 10$."
      />
    );
  }
  if (q.id === 'tf-c4-10') {
    return (
      <ExactPolygonVectorSVG
        kind="rectangle"
        params={{ w: 3, h: 1, wLabel: 'AB = 3a', hLabel: 'AD = a' }}
        compact={compact}
        note="Hình chữ nhật $AB = 3a,\\ AD = a$ đúng tỉ lệ $3:1$."
      />
    );
  }
  if (q.id === 'tf-c4-6') {
    return (
      <ExactPolygonVectorSVG
        kind="trapezoid_mid"
        compact={compact}
        note="Hình thang $ABCD$ có $AB = 2CD$ và $M, N$ là trung điểm hai cạnh bên $AD, BC$."
      />
    );
  }
  if (q.id === 'mcq-c4-19') {
    return <ExactPolygonVectorSVG kind="square_mid_sym" compact={compact} note="Hình vuông $ABCD$ cạnh $a$, $M$ là trung điểm $AB \\Rightarrow MD = \\frac{a\\sqrt{5}}{2}$." />;
  }
  if (q.id === 'mcq-c4-21') {
    return <ExactPolygonVectorSVG kind="square_diff" compact={compact} note="Hình vuông $ABCD$ cạnh $a$: $|\\overrightarrow{AB} - \\overrightarrow{AD}| = |\\overrightarrow{DB}| = a\\sqrt{2}$." />;
  }
  if (q.id === 'mcq-c4-5' || q.id === 'mcq-c4-31' || q.id === 'tf-c4-1' || q.id === 'short-c4-1') {
    return <ExactPolygonVectorSVG kind="square_center" compact={compact} note="Hình vuông $ABCD$ cạnh $a$, tâm $O$." />;
  }
  if (q.id === 'mcq-c4-6' || q.id === 'mcq-c4-15' || q.id === 'tf-c4-7') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={10}
        c={10}
        sideLabels={{ a: 'a', b: 'a', c: 'a' }}
        angleLabels={{ A: '60°', B: '60°' }}
        showAltitudeA
        note="Tam giác đều $ABC$ cạnh $a$, đường cao $AH = \\frac{a\\sqrt{3}}{2}$."
      />
    );
  }
  if (q.id === 'mcq-c4-7') return <RealWorldDiagramSVG scene="two_forces_120_3_2" compact={compact} />;
  if (q.id === 'mcq-c4-23') return <RealWorldDiagramSVG scene="canoe_perp_river" compact={compact} />;
  if (q.id === 'short-c4-2') return <RealWorldDiagramSVG scene="two_forces_perp_60_80" compact={compact} />;
  if (q.id === 'short-c4-3') return <RealWorldDiagramSVG scene="three_forces_eq_100" compact={compact} />;
  if (q.id === 'short-c4-8') return <RealWorldDiagramSVG scene="pull_crate_50m_60deg" compact={compact} />;
  if (q.id === 'essay-c4-5') return <RealWorldDiagramSVG scene="lake_power_poles" compact={compact} />;
  if (q.id === 'mcq-c4-8') return <ExactPolygonVectorSVG kind="parallelogram_mid_BC" compact={compact} note="Hình bình hành $ABCD$, $M$ trung điểm $BC$: $\\overrightarrow{AM} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$." />;
  if (q.id === 'tf-c4-2' || q.id === 'essay-c4-4') return <ExactPolygonVectorSVG kind="parallelogram_eq" compact={compact} note="Hình bình hành $ABCD$ tâm $O$." />;
  if (q.id === 'mcq-c4-25' || q.id === 'tf-c4-8') return <ExactPolygonVectorSVG kind="quad_two_mid" compact={compact} note="Tứ giác $ABCD$ có $M, N$ là trung điểm $AB, CD$ và $I$ là trung điểm $MN$." />;
  if (q.id === 'short-c4-4') return <ExactPolygonVectorSVG kind="segment_ratio" compact={compact} note="$\\overrightarrow{KA} + 2\\overrightarrow{KB} = \\vec{0} \\Rightarrow \\overrightarrow{OK} = \\frac{1}{3}\\overrightarrow{OA} + \\frac{2}{3}\\overrightarrow{OB}$." />;
  if (q.id === 'mcq-c4-20') return <ExactPolygonVectorSVG kind="closed_quad_loop" compact={compact} note="Quy tắc ba điểm: $\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CD}+\\overrightarrow{DA} = \\vec{0}$." />;
  if (q.id === 'mcq-8' || q.id === 'mcq-c4-9' || q.id === 'tf-c4-3') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8.5}
        c={7.5}
        showCentroid
        extraPoints={q.id === 'tf-c4-3' ? [{ label: 'K', bary: [1 / 3, 2 / 3, 0], color: '#7c3aed' }] : []}
        note="Tam giác $ABC$ với trung điểm $M$ của $BC$ và trọng tâm $G$."
      />
    );
  }
  if (q.id === 'mcq-c4-26') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8}
        c={7.5}
        extraPoints={[
          { label: 'I (tđ AB)', bary: [0.5, 0.5, 0], color: '#2563eb' },
          { label: 'M (tđ IC)', bary: [0.25, 0.25, 0.5], color: '#dc2626' },
        ]}
        note="$I$ là trung điểm $AB$, $M$ là trung điểm $IC \\Rightarrow \\overrightarrow{MA}+\\overrightarrow{MB}+2\\overrightarrow{MC} = \\vec{0}$."
      />
    );
  }
  if (q.id === 'essay-c4-1') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8.5}
        c={7.5}
        showCentroid
        extraPoints={[{ label: 'I (AI=2/5 AB)', bary: [0.6, 0.4, 0], color: '#2563eb' }]}
        note="Tam giác $ABC$ có trọng tâm $G$ và điểm $I \\in AB$ thỏa $\\overrightarrow{AI} = \\frac{2}{5}\\overrightarrow{AB}$."
      />
    );
  }
  if (q.id === 'short-c4-11') {
    return (
      <ExactTriangleSVG
        compact={compact}
        a={10}
        b={8}
        c={9}
        sideLabels={{ c: 'AB = 18' }}
        extraPoints={[{ label: 'I', bary: [2 / 9, 3 / 9, 4 / 9], color: '#dc2626' }]}
        note="Tập hợp điểm $M$ là đường tròn tâm $I$ bán kính $R = \\frac{AB}{9} = 2$."
      />
    );
  }

  /* --- Chương V, VI, VII, VIII, IX specific questions --- */
  if (q.id === 'mcq-10') {
    return (
      <ExactStatisticsChartSVG
        compact={compact}
        series={[{ label: 'Mẫu số liệu', values: [3, 5, 7, 9, 12, 18], color: '#2563eb' }]}
        note="Khoảng biến thiên $R = x_{\\max} - x_{\\min} = 18 - 3 = 15$."
      />
    );
  }
  if (q.id === 'mcq-11') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        parabolas={[{ a: 1, b: -4, c: 3, color: '#2563eb', showVertex: true, showAxis: true }]}
        points={[
          { label: 'I(2;-1)', x: 2, y: -1, color: '#dc2626' },
          { label: '(1;0)', x: 1, y: 0, color: '#059669' },
          { label: '(3;0)', x: 3, y: 0, color: '#059669' },
        ]}
        fixedBounds={{ xMin: -1, xMax: 5, yMin: -2.5, yMax: 4 }}
        note="Parabol $y = x^2 - 4x + 3$ có đỉnh $I(2; -1)$."
      />
    );
  }
  if (q.id === 'short-5') {
    return (
      <ExactSignChartSVG
        compact={compact}
        exprLabel="x² - 3x - 4"
        roots={['-1', '1 (ĐK)', '4']}
        signs={['+', '-', '-', '+']}
        highlightRegions={[2]}
        note="Với điều kiện $x \\ge 1$, bất phương trình $(x^2-3x-4)\\sqrt{x-1} \\le 0$ có nghiệm $x \\in [1; 4] \\Rightarrow 4$ nghiệm nguyên ($1, 2, 3, 4$)."
      />
    );
  }
  if (q.id === 'mcq-12') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        lines={[{ a: 2, b: -3, c: 6, label: 'Δ: 2x - 3y + 6 = 0', color: '#2563eb' }]}
        vectors={[{ from: [0, 2], to: [2, -1], label: 'n=(2;-3)', color: '#dc2626' }]}
        fixedBounds={{ xMin: -4, xMax: 4, yMin: -2, yMax: 4 }}
        note="Đường thẳng $\\Delta: 2x - 3y + 6 = 0$ có vectơ pháp tuyến $\\vec{n} = (2; -3)$ vuông góc với $\\Delta$."
      />
    );
  }
  if (q.id === 'mcq-13') {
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
        note="Số cách xếp $5$ bạn vào $5$ ghế là $5! = 120$ cách."
      />
    );
  }
  if (q.id === 'mcq-14') {
    return <ExactCombinatoricsProbSVG kind="coin_tree" compact={compact} note="Gieo đồng xu $3$ lần: $n(\\Omega) = 2^3 = 8$." />;
  }
  if (q.id === 'short-4') {
    return (
      <ExactCombinatoricsProbSVG
        kind="group_select"
        compact={compact}
        groups={[
          { label: '4 bi Đỏ', total: 4, pick: 'Ít nhất 1 đỏ', color: '#dc2626' },
          { label: '6 bi Xanh', total: 6, pick: 'Biến cố đối: 3 xanh', color: '#2563eb' },
        ]}
        note="$P = 1 - \\frac{C_6^3}{C_{10}^3} = 1 - \\frac{20}{120} = \\frac{5}{6}$."
      />
    );
  }
  if (q.id === 'short-c4-12') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        points={[
          { label: 'A(1;2)', x: 1, y: 2, color: '#2563eb' },
          { label: 'B(7;10)', x: 7, y: 10, color: '#dc2626' },
        ]}
        vectors={[{ from: [1, 2], to: [7, 10], label: '2v=(6;8)', color: '#dc2626' }]}
        note="Sau $2$ giờ: $B = (1 + 2\\cdot 3;\\ 2 + 2\\cdot 4) = (7; 10)$."
      />
    );
  }
  if (q.id === 'mcq-c4-11') {
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        vectors={[{ from: [0, 0], to: [-2, 3], label: 'u=(-2;3)', color: '#dc2626' }]}
        fixedBounds={{ xMin: -3.5, xMax: 2.5, yMin: -1.5, yMax: 4.5 }}
        note="$\\vec{u} = 3\\vec{j} - 2\\vec{i} = -2\\vec{i} + 3\\vec{j} = (-2; 3)$."
      />
    );
  }

  /* --- 2. DYNAMIC COORDINATE PARSER for all Oxy points & vectors --- */
  const pts = extractNamedPoints(prompt);
  const vecs = extractNamedVectors(prompt);
  if (pts.length >= 2 || vecs.length >= 1) {
    const polygons: { pts: [number, number][]; fill?: string; stroke?: string }[] = [];
    const segments: { from: [number, number]; to: [number, number]; color?: string; dashed?: boolean }[] = [];
    if (pts.length === 3 && (lower.includes('tam giác') || lower.includes('trọng tâm') || lower.includes('trực tâm') || lower.includes('diện tích'))) {
      polygons.push({
        pts: pts.map((p) => [p.x, p.y]),
        fill: 'rgba(37, 99, 235, 0.08)',
        stroke: '#2563eb',
      });
    } else if (pts.length === 2) {
      segments.push({ from: [pts[0].x, pts[0].y], to: [pts[1].x, pts[1].y], color: '#2563eb' });
    }
    return (
      <ExactCoordinatePlaneSVG
        compact={compact}
        points={pts}
        vectors={vecs}
        polygons={polygons}
        segments={segments}
        note="Biểu diễn chính xác các điểm và vectơ của bài toán trên hệ trục tọa độ $Oxy$."
      />
    );
  }

  // Purely conceptual/algebraic questions (e.g. "Trong các câu sau, câu nào là mệnh đề?", "Khẳng định nào đúng về vectơ-không?")
  // intentionally return null instead of forcing an inaccurate generic graphic!
  return null;
}
