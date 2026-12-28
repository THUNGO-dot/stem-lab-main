"use client";

import { useMemo, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  ParamSlider,
  SimulationShell,
} from "../common";

const ACTIVITIES = [
  { id: "truc-doi-xung", label: "1. Trục đối xứng (Gấp đôi hình)" },
  { id: "tam-doi-xung", label: "2. Tâm đối xứng (Quay 180° quanh tâm O)" },
];

const SQRT3_2 = Math.cos(Math.PI / 6);

function makeRegularPolygon(sides, radius, startDeg = 0) {
  const pts = [];
  for (let i = 0; i < sides; i += 1) {
    const rad = ((startDeg + (i * 360) / sides) * Math.PI) / 180;
    pts.push([
      Number((radius * Math.cos(rad)).toFixed(2)),
      Number((radius * Math.sin(rad)).toFixed(2)),
    ]);
  }
  return pts;
}

const SHAPES = [
  {
    id: "square",
    name: "Hình vuông",
    vertices: [
      [-68, -68],
      [68, -68],
      [68, 68],
      [-68, 68],
    ],
    axes: [0, 45, 90, 135],
    infiniteAxes: false,
    axesLabel: "4 trục đối xứng",
    hasCenter: true,
    groupLabel: "Vừa có trục đối xứng, vừa có tâm đối xứng",
    note: "Hình vuông có 4 trục đối xứng (2 đường chéo và 2 đường thẳng đi qua trung điểm các cặp cạnh đối) và tâm đối xứng là giao điểm O của hai đường chéo.",
  },
  {
    id: "rectangle",
    name: "Hình chữ nhật (a ≠ b)",
    vertices: [
      [-92, -54],
      [92, -54],
      [92, 54],
      [-92, 54],
    ],
    axes: [0, 90],
    infiniteAxes: false,
    axesLabel: "2 trục đối xứng",
    hasCenter: true,
    groupLabel: "Vừa có trục đối xứng, vừa có tâm đối xứng",
    note: "Hình chữ nhật (không phải hình vuông) chỉ có 2 trục đối xứng đi qua trung điểm hai cặp cạnh đối. Lưu ý: Đường chéo KHÔNG phải là trục đối xứng (hãy thử gấp ở góc 30° hoặc 45° để kiểm chứng!).",
  },
  {
    id: "equilateral-triangle",
    name: "Tam giác đều",
    vertices: [
      [0, -86],
      [Number((86 * SQRT3_2).toFixed(2)), 43],
      [Number((-86 * SQRT3_2).toFixed(2)), 43],
    ],
    axes: [30, 90, 150],
    infiniteAxes: false,
    axesLabel: "3 trục đối xứng",
    hasCenter: false,
    groupLabel: "Có trục đối xứng nhưng KHÔNG có tâm đối xứng",
    note: "Tam giác đều có 3 trục đối xứng đi qua mỗi đỉnh và trung điểm cạnh đối diện, nhưng KHÔNG có tâm đối xứng: khi quay 180° quanh trọng tâm O, đỉnh hướng lên bị quay chúc xuống dưới.",
  },
  {
    id: "rhombus",
    name: "Hình thoi (không vuông)",
    vertices: [
      [0, -84],
      [56, 0],
      [0, 84],
      [-56, 0],
    ],
    axes: [0, 90],
    infiniteAxes: false,
    axesLabel: "2 trục đối xứng",
    hasCenter: true,
    groupLabel: "Vừa có trục đối xứng, vừa có tâm đối xứng",
    note: "Hình thoi (không phải hình vuông) có 2 trục đối xứng chính là hai đường chéo vuông góc, và tâm đối xứng là giao điểm O của hai đường chéo.",
  },
  {
    id: "parallelogram",
    name: "Hình bình hành tổng quát",
    vertices: [
      [-64, -48],
      [92, -48],
      [64, 48],
      [-92, 48],
    ],
    axes: [],
    infiniteAxes: false,
    axesLabel: "0 trục đối xứng",
    hasCenter: true,
    groupLabel: "Có tâm đối xứng nhưng KHÔNG có trục đối xứng",
    note: "Hình bình hành tổng quát KHÔNG có trục đối xứng nào (gấp theo hướng nào hai nửa cũng lệch nhau), nhưng CÓ tâm đối xứng là giao điểm O của hai đường chéo (quay 180° chồng khít hoàn toàn).",
  },
  {
    id: "isosceles-trapezoid",
    name: "Hình thang cân",
    vertices: [
      [-48, -54],
      [48, -54],
      [88, 54],
      [-88, 54],
    ],
    axes: [90],
    infiniteAxes: false,
    axesLabel: "1 trục đối xứng",
    hasCenter: false,
    groupLabel: "Có trục đối xứng nhưng KHÔNG có tâm đối xứng",
    note: "Hình thang cân (hai đáy không bằng nhau) chỉ có 1 trục đối xứng đi qua trung điểm của hai đáy, và KHÔNG có tâm đối xứng (quay 180° làm đáy nhỏ đổi chỗ xuống dưới).",
  },
  {
    id: "regular-hexagon",
    name: "Lục giác đều",
    vertices: makeRegularPolygon(6, 80, 0),
    axes: [0, 30, 60, 90, 120, 150],
    infiniteAxes: false,
    axesLabel: "6 trục đối xứng",
    hasCenter: true,
    groupLabel: "Vừa có trục đối xứng, vừa có tâm đối xứng",
    note: "Lục giác đều có 6 trục đối xứng (3 đường đi qua các cặp đỉnh đối diện và 3 đường đi qua trung điểm các cặp cạnh đối diện) cùng tâm đối xứng O.",
  },
  {
    id: "circle",
    name: "Hình tròn",
    vertices: makeRegularPolygon(72, 76, 0),
    axes: [],
    infiniteAxes: true,
    axesLabel: "Vô số trục đối xứng",
    hasCenter: true,
    groupLabel: "Vừa có trục đối xứng (vô số), vừa có tâm đối xứng",
    note: "Mọi đường thẳng đi qua tâm O của hình tròn đều là trục đối xứng (vô số trục đối xứng), và tâm O cũng chính là tâm đối xứng của hình tròn.",
  },
];

const PRESET_ANGLES = [0, 30, 45, 60, 90, 120, 135, 150];

function pointsToSvg(pts) {
  return pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

/**
 * Cắt đa giác lồi theo nửa mặt phẳng: sign * ((p.x)*ny - (p.y)*nx) >= 0
 * Với đường thẳng qua gốc O có vector chỉ phương u = (ux, uy), pháp tuyến n = (-uy, ux).
 * Tích có hướng p x u = x*uy - y*ux.
 */
function clipPolygonHalfPlane(vertices, ux, uy, keepPositiveSide) {
  const out = [];
  const evalSide = ([x, y]) => {
    const val = x * uy - y * ux;
    return keepPositiveSide ? val : -val;
  };

  for (let i = 0; i < vertices.length; i += 1) {
    const curr = vertices[i];
    const prev = vertices[(i + vertices.length - 1) % vertices.length];
    const dCurr = evalSide(curr);
    const dPrev = evalSide(prev);

    if (dCurr >= -1e-6) {
      if (dPrev < -1e-6) {
        const t = dPrev / (dPrev - dCurr);
        out.push([
          prev[0] + t * (curr[0] - prev[0]),
          prev[1] + t * (curr[1] - prev[1]),
        ]);
      }
      out.push(curr);
    } else if (dPrev >= -1e-6) {
      const t = dPrev / (dPrev - dCurr);
      out.push([
        prev[0] + t * (curr[0] - prev[0]),
        prev[1] + t * (curr[1] - prev[1]),
      ]);
    }
  }
  return out;
}

/**
 * Chiếu trực giao nửa đa giác khi gấp 3D góc phi = pi * (foldPercent / 100) quanh trục u = (ux, uy)
 */
function projectFoldedPolygon(vertices, ux, uy, foldPercent) {
  const phi = (Math.PI * foldPercent) / 100;
  const cosPhi = Math.cos(phi);

  return vertices.map(([x, y]) => {
    const dot = x * ux + y * uy;
    const parX = dot * ux;
    const parY = dot * uy;
    const perpX = x - parX;
    const perpY = y - parY;
    return [parX + perpX * cosPhi, parY + perpY * cosPhi];
  });
}

function rotatePolygon(vertices, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return vertices.map(([x, y]) => [x * c - y * s, x * s + y * c]);
}

export default function Toan6TinhDoiXungSim({ experiment }) {
  const [activityId, setActivityId] = useState("truc-doi-xung");
  const [shapeId, setShapeId] = useState("rectangle");
  const [axisAngle, setAxisAngle] = useState(90);
  const [foldPercent, setFoldPercent] = useState(100);
  const [rotationDeg, setRotationDeg] = useState(180);
  const [showAllAxes, setShowAllAxes] = useState(false);
  const [logs, setLogs] = useState([]);

  const shape = useMemo(
    () => SHAPES.find((item) => item.id === shapeId) || SHAPES[0],
    [shapeId]
  );

  const isAxisValid = useMemo(() => {
    if (shape.infiniteAxes) return true;
    return shape.axes.includes(axisAngle);
  }, [shape, axisAngle]);

  const foldGeometry = useMemo(() => {
    const rad = (axisAngle * Math.PI) / 180;
    const ux = Math.cos(rad);
    const uy = Math.sin(rad);

    const fixedHalf = clipPolygonHalfPlane(shape.vertices, ux, uy, false);
    const movingHalf = clipPolygonHalfPlane(shape.vertices, ux, uy, true);
    const foldedHalf = projectFoldedPolygon(movingHalf, ux, uy, foldPercent);

    return {
      ux,
      uy,
      fixedPoints: pointsToSvg(fixedHalf),
      movingOriginalPoints: pointsToSvg(movingHalf),
      foldedPoints: pointsToSvg(foldedHalf),
    };
  }, [shape, axisAngle, foldPercent]);

  const rotatedPoints = useMemo(
    () => pointsToSvg(rotatePolygon(shape.vertices, rotationDeg)),
    [shape, rotationDeg]
  );

  const handleSelectShape = (newId) => {
    setShapeId(newId);
    setFoldPercent(100);
    setRotationDeg(180);
  };

  const handleReset = () => {
    setShapeId("rectangle");
    setAxisAngle(90);
    setFoldPercent(100);
    setRotationDeg(180);
    setShowAllAxes(false);
    setLogs([]);
  };

  const handleRecord = () => {
    if (activityId === "truc-doi-xung") {
      setLogs((prev) => [
        ...prev,
        {
          index: prev.length + 1,
          shape: shape.name,
          operation: `Gấp theo đường ${axisAngle}° (${foldPercent}%)`,
          matched:
            foldPercent < 100
              ? "Chưa gấp hết (cần 100%)"
              : isAxisValid
                ? "Chồng khít (Là trục ĐX)"
                : "Lệch nhau (Không phải trục ĐX)",
          summary: `${shape.axesLabel} | Tâm ĐX: ${shape.hasCenter ? "Có" : "Không"}`,
        },
      ]);
    } else {
      setLogs((prev) => [
        ...prev,
        {
          index: prev.length + 1,
          shape: shape.name,
          operation: `Quay ${rotationDeg}° quanh tâm O`,
          matched:
            rotationDeg < 180
              ? "Chưa quay đủ 180°"
              : shape.hasCenter
                ? "Chồng khít (O là tâm ĐX)"
                : "Không khít (Không có tâm ĐX)",
          summary: `${shape.axesLabel} | Tâm ĐX: ${shape.hasCenter ? "Có" : "Không"}`,
        },
      ]);
    }
  };

  const steps = [
    {
      title: "Chọn mẫu hình phẳng trong bộ 8 hình cơ bản",
      description:
        "Thử lần lượt hình vuông, hình chữ nhật (a ≠ b), tam giác đều, hình bình hành, hình thang cân, lục giác đều và hình tròn.",
    },
    {
      title: "Kiểm tra trục đối xứng bằng thao tác gấp đôi (100%)",
      description:
        "Chọn góc đường gấp d và kéo thanh gấp hình đến 100%. Nếu hai nửa chồng khít lên nhau thì d là một trục đối xứng.",
    },
    {
      title: "Kiểm tra tâm đối xứng bằng phép quay 180° quanh O",
      description:
        "Chuyển sang Tab 2, kéo góc quay từ 0° đến đúng 180° quanh điểm O để xem hình mới có chồng khít lên hình ban đầu không.",
    },
    {
      title: "Phân loại 3 nhóm hình dễ nhầm lẫn & ghi bảng",
      description:
        "Đối chiếu tam giác đều (3 trục, không tâm), hình bình hành tổng quát (0 trục, có tâm) và hình chữ nhật (2 trục, có tâm).",
    },
  ];

  const currentStep =
    logs.length > 0
      ? 3
      : activityId === "tam-doi-xung"
        ? 2
        : foldPercent === 100
          ? 1
          : 0;

  const controls = (
    <div className="space-y-4">
      <div>
        <p className="mb-1.5 text-xs font-bold text-slate-700">
          Bộ 8 mẫu hình phẳng cơ bản
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {SHAPES.map((item) => {
            const active = item.id === shapeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectShape(item.id)}
                className={`rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? "border-violet-600 bg-violet-50 text-violet-900 shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="truncate font-bold">{item.name}</div>
                <div className="mt-0.5 text-[10px] font-medium text-slate-500">
                  {item.axesLabel} • {item.hasCenter ? "Có tâm" : "Không tâm"}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activityId === "truc-doi-xung" ? (
        <>
          <ParamSlider
            label="Góc nghiêng đường gấp (d)"
            value={axisAngle}
            min={0}
            max={175}
            step={5}
            unit="°"
            onChange={setAxisAngle}
          />
          <div>
            <p className="mb-1 text-[11px] font-semibold text-slate-500">
              Chọn nhanh các góc đặc biệt:
            </p>
            <div className="flex flex-wrap gap-1">
              {PRESET_ANGLES.map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setAxisAngle(deg)}
                  className={`rounded-lg border px-2 py-1 text-xs font-bold transition ${
                    axisAngle === deg
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {deg}°
                </button>
              ))}
            </div>
          </div>

          <ParamSlider
            label="Mức độ gấp giấy qua đường (d)"
            value={foldPercent}
            min={0}
            max={100}
            step={5}
            unit="%"
            onChange={setFoldPercent}
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFoldPercent((p) => (p === 100 ? 0 : 100))}
              className="flex-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-violet-700"
            >
              {foldPercent === 100 ? "Mở phẳng giấy (0%)" : "Gấp khít đôi (100%)"}
            </button>
            <button
              type="button"
              onClick={() => setShowAllAxes((v) => !v)}
              className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                showAllAxes
                  ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {showAllAxes ? "Ẩn đáp án trục" : "Hiện tất cả trục"}
            </button>
          </div>
        </>
      ) : (
        <>
          <ParamSlider
            label="Góc quay quanh điểm tâm O"
            value={rotationDeg}
            min={0}
            max={180}
            step={5}
            unit="°"
            onChange={setRotationDeg}
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRotationDeg(0)}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Về vị trí gốc (0°)
            </button>
            <button
              type="button"
              onClick={() => setRotationDeg(90)}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Quay 90°
            </button>
            <button
              type="button"
              onClick={() => setRotationDeg(180)}
              className="flex-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-bold text-white hover:bg-violet-700"
            >
              Quay 180°
            </button>
          </div>
        </>
      )}
    </div>
  );

  const metrics = (
    <MetricGrid cols={2}>
      <MetricCard
        label="Hình đang khảo sát"
        value={shape.name}
        tone="sky"
        sub={shape.groupLabel}
      />
      <MetricCard
        label="Số trục đối xứng"
        value={shape.axesLabel}
        tone={shape.infiniteAxes || shape.axes.length > 0 ? "emerald" : "amber"}
        sub={
          shape.infiniteAxes
            ? "Mọi đường thẳng đi qua tâm O"
            : shape.axes.length > 0
              ? `Góc trục chuẩn: ${shape.axes.map((a) => `${a}°`).join(", ")}`
              : "Không có đường gấp nào chồng khít"
        }
      />
      <MetricCard
        label="Kiểm tra đường gấp d"
        value={
          foldPercent < 100
            ? `Đang gấp ${foldPercent}%`
            : isAxisValid
              ? `Khớp tại ${axisAngle}°`
              : `Lệch tại ${axisAngle}°`
        }
        tone={foldPercent < 100 ? "neutral" : isAxisValid ? "emerald" : "rose"}
        sub={
          isAxisValid
            ? `Đường d (${axisAngle}°) LÀ trục đối xứng`
            : `Đường d (${axisAngle}°) KHÔNG phải trục đối xứng`
        }
      />
      <MetricCard
        label="Tâm đối xứng O (Quay 180°)"
        value={shape.hasCenter ? "Có tâm đối xứng O" : "Không có tâm ĐX"}
        tone={shape.hasCenter ? "emerald" : "amber"}
        sub={
          shape.hasCenter
            ? "Quay 180° quanh O chồng khít hình gốc"
            : "Quay 180° quanh O bị ngược, không khít"
        }
      />
    </MetricGrid>
  );

  const bottomPanel = (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs">
          <p className="font-bold text-emerald-900">
            1. Vừa có trục, vừa có tâm đối xứng
          </p>
          <p className="mt-1 text-emerald-800">
            Hình vuông (4 trục), hình chữ nhật a ≠ b (2 trục), hình thoi (2
            trục), lục giác đều (6 trục), hình tròn (vô số trục qua tâm).
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs">
          <p className="font-bold text-amber-900">
            2. Có trục ĐX nhưng KHÔNG có tâm ĐX
          </p>
          <p className="mt-1 text-amber-800">
            Tam giác đều (3 trục đối xứng, không có tâm đối xứng) và hình thang
            cân (1 trục đối xứng, không có tâm đối xứng).
          </p>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs">
          <p className="font-bold text-sky-900">
            3. Có tâm ĐX nhưng KHÔNG có trục ĐX
          </p>
          <p className="mt-1 text-sky-800">
            Hình bình hành tổng quát: không có trục đối xứng nào, nhưng giao
            điểm hai đường chéo là tâm đối xứng (quay 180° chồng khít).
          </p>
        </div>
      </div>

      <MeasurementTable
        title="Bảng ghi kết quả kiểm tra tính đối xứng của hình phẳng"
        columns={[
          { key: "index", label: "Lần" },
          { key: "shape", label: "Hình phẳng" },
          { key: "operation", label: "Thao tác kiểm tra" },
          { key: "matched", label: "Kết quả chồng khít" },
          { key: "summary", label: "Kết luận đặc trưng" },
        ]}
        rows={logs}
        emptyText="Nhấn 'Ghi số liệu' trên thanh công cụ để lưu kết quả gấp hình hoặc quay 180°."
      />
    </div>
  );

  return (
    <SimulationShell
      title={experiment?.title || "Khám phá trục đối xứng và tâm đối xứng của hình phẳng"}
      subtitle="Bảng lưới hình học tương tác: gấp đôi kiểm tra trục đối xứng & quay 180° kiểm tra tâm đối xứng"
      badge="Toán 6 • Hình học trực quan"
      activities={ACTIVITIES}
      activeActivityId={activityId}
      onActivityChange={setActivityId}
      onRecord={handleRecord}
      onReset={handleReset}
      controls={controls}
      metrics={metrics}
      steps={steps}
      currentStep={currentStep}
      bottomPanel={bottomPanel}
    >
      <div className="flex flex-col items-center">
        <div className="mb-2 flex w-full flex-wrap items-center justify-between gap-2 px-1">
          <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-900">
            {shape.name} — {shape.groupLabel}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              activityId === "truc-doi-xung"
                ? foldPercent === 100
                  ? isAxisValid
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                  : "bg-slate-100 text-slate-700"
                : rotationDeg === 180
                  ? shape.hasCenter
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                  : "bg-slate-100 text-slate-700"
            }`}
          >
            {activityId === "truc-doi-xung"
              ? foldPercent === 100
                ? isAxisValid
                  ? `✓ Hai nửa chồng khít — Đường ${axisAngle}° LÀ trục đối xứng`
                  : `✗ Hai nửa bị lệch — Đường ${axisAngle}° KHÔNG phải trục đối xứng`
                : `Đang gập giấy: ${foldPercent}% (kéo tới 100% để đối chiếu)`
              : rotationDeg === 180
                ? shape.hasCenter
                  ? "✓ Ảnh quay 180° chồng khít — Điểm O LÀ tâm đối xứng"
                  : "✗ Ảnh quay 180° không chồng khít — Hình KHÔNG có tâm đối xứng"
                : `Đang quay quanh O: ${rotationDeg}° (kéo tới 180° để kiểm tra)`}
          </span>
        </div>

        <svg
          viewBox="-170 -135 340 270"
          className="h-[310px] w-full max-w-[540px] rounded-2xl border border-slate-200 bg-white shadow-inner"
        >
          <defs>
            <pattern
              id="geoGrid6"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="0.9"
              />
            </pattern>
          </defs>

          <rect x="-170" y="-135" width="340" height="270" fill="url(#geoGrid6)" />
          <line x1="-170" y1="0" x2="170" y2="0" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="0" y1="-135" x2="0" y2="135" stroke="#cbd5e1" strokeWidth="1" />

          {activityId === "truc-doi-xung" ? (
            <>
              {/* Đường viền mờ toàn bộ hình phẳng gốc */}
              <polygon
                points={pointsToSvg(shape.vertices)}
                fill="#f8fafc"
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />

              {/* Hiển thị tất cả các trục đối xứng chuẩn nếu bật gợi ý */}
              {showAllAxes &&
                (shape.infiniteAxes
                  ? [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5]
                  : shape.axes
                ).map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const dx = 122 * Math.cos(rad);
                  const dy = 122 * Math.sin(rad);
                  return (
                    <line
                      key={deg}
                      x1={-dx}
                      y1={-dy}
                      x2={dx}
                      y2={dy}
                      stroke="#10b981"
                      strokeWidth="1.4"
                      strokeDasharray="3 3"
                      opacity="0.75"
                    />
                  );
                })}

              {/* Nửa hình cố định */}
              <polygon
                points={foldGeometry.fixedPoints}
                fill="rgba(124, 58, 237, 0.24)"
                stroke="#6d28d9"
                strokeWidth="2.2"
              />

              {/* Nửa hình đang được gấp qua đường thẳng d */}
              <polygon
                points={foldGeometry.foldedPoints}
                fill={
                  foldPercent === 100
                    ? isAxisValid
                      ? "rgba(16, 185, 129, 0.42)"
                      : "rgba(244, 63, 94, 0.42)"
                    : "rgba(14, 165, 233, 0.38)"
                }
                stroke={
                  foldPercent === 100
                    ? isAxisValid
                      ? "#059669"
                      : "#e11d48"
                    : "#0284c7"
                }
                strokeWidth="2.2"
              />

              {/* Đường gấp d đang khảo sát */}
              <line
                x1={-145 * foldGeometry.ux}
                y1={-145 * foldGeometry.uy}
                x2={145 * foldGeometry.ux}
                y2={145 * foldGeometry.uy}
                stroke={isAxisValid ? "#059669" : "#e11d48"}
                strokeWidth="2.4"
                strokeDasharray="7 4"
              />
              <text
                x={116 * foldGeometry.ux + 8}
                y={116 * foldGeometry.uy - 6}
                fontSize="11"
                fontWeight="bold"
                fill={isAxisValid ? "#065f46" : "#9f1239"}
              >
                d ({axisAngle}°)
              </text>
            </>
          ) : (
            <>
              {/* Hình gốc cố định (nét đứt) để đối chiếu sau phép quay */}
              <polygon
                points={pointsToSvg(shape.vertices)}
                fill="rgba(148, 163, 184, 0.16)"
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="5 3"
              />

              {/* Đánh dấu đỉnh chuẩn A trên hình gốc để dễ theo dõi phép quay 180° */}
              <circle
                cx={shape.vertices[0][0]}
                cy={shape.vertices[0][1]}
                r="4.5"
                fill="#475569"
              />
              <text
                x={shape.vertices[0][0] + 7}
                y={shape.vertices[0][1] - 6}
                fontSize="10"
                fontWeight="bold"
                fill="#334155"
              >
                A
              </text>

              {/* Hình sau khi quay góc rotationDeg quanh tâm O */}
              <polygon
                points={rotatedPoints}
                fill={
                  rotationDeg === 180
                    ? shape.hasCenter
                      ? "rgba(16, 185, 129, 0.36)"
                      : "rgba(244, 63, 94, 0.35)"
                    : "rgba(124, 58, 237, 0.28)"
                }
                stroke={
                  rotationDeg === 180
                    ? shape.hasCenter
                      ? "#059669"
                      : "#e11d48"
                    : "#7c3aed"
                }
                strokeWidth="2.4"
              />

              {/* Vị trí ảnh A' của đỉnh A khi quay */}
              {(() => {
                const [ax, ay] = rotatePolygon([shape.vertices[0]], rotationDeg)[0];
                return (
                  <>
                    <line
                      x1={shape.vertices[0][0]}
                      y1={shape.vertices[0][1]}
                      x2={ax}
                      y2={ay}
                      stroke="#94a3b8"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <circle cx={ax} cy={ay} r="5" fill="#7c3aed" />
                    <text
                      x={ax + 8}
                      y={ay + 12}
                      fontSize="10"
                      fontWeight="bold"
                      fill="#5b21b6"
                    >
                      A&apos; ({rotationDeg}°)
                    </text>
                  </>
                );
              })()}
            </>
          )}

          {/* Điểm tâm O ở chính giữa */}
          <circle cx="0" cy="0" r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
          <text x="7" y="-6" fontSize="11" fontWeight="bold" fill="#dc2626">
            O
          </text>
        </svg>

        <div className="mt-3 w-full rounded-xl border border-violet-100 bg-violet-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
          <span className="font-bold text-violet-900">Nhận xét hình học: </span>
          {shape.note}
        </div>
      </div>
    </SimulationShell>
  );
}
