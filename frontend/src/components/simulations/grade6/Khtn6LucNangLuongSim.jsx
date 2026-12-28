"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  ParamSlider,
  SafetyBanner,
  SimulationShell,
  useClientMounted,
} from "@/components/simulations/common";

const SURFACES = [
  { id: "glass", name: "Mặt kính nhẵn", muStatic: 0.2, muKinetic: 0.14, color: "#bae6fd" },
  { id: "wood", name: "Mặt gỗ phẳng", muStatic: 0.4, muKinetic: 0.3, color: "#fed7aa" },
  { id: "sandpaper", name: "Mặt giấy nhám", muStatic: 0.72, muKinetic: 0.58, color: "#cbd5e1" },
];

export default function Khtn6LucNangLuongSim({ experiment }) {
  const mounted = useClientMounted();
  const [activityId, setActivityId] = useState("luc-dan-hoi");
  const [records, setRecords] = useState([]);

  // Tab 1: Lò xo (l0 = 10.0 cm; 50 g -> dãn 2.0 cm; giới hạn đàn hồi: 250 g)
  const [hangingMassG, setHangingMassG] = useState(100);
  const [permanentlyDamaged, setPermanentlyDamaged] = useState(false);

  // Tab 2: Lực ma sát
  const [surfaceId, setSurfaceId] = useState("wood");
  const [blockMassG, setBlockMassG] = useState(400);
  const [pullForceN, setPullForceN] = useState(1.0);

  // Tab 3: Chuyển hóa năng lượng với Matter.js engine
  const [releaseHeightCm, setReleaseHeightCm] = useState(60);
  const [energySurfaceId, setEnergySurfaceId] = useState("wood");
  const [simRunning, setSimRunning] = useState(false);
  const [energySnapshot, setEnergySnapshot] = useState({
    wt: 1.2,
    wd: 0,
    q: 0,
    total: 1.2,
    posRatio: 0,
  });
  const matterCanvasRef = useRef(null);

  const l0Cm = permanentlyDamaged ? 13.5 : 10.0;
  const weightN = Number(((hangingMassG / 1000) * 10).toFixed(2));
  const deltaLCm = permanentlyDamaged
    ? Number((hangingMassG * 0.055).toFixed(1))
    : Number((hangingMassG * 0.04).toFixed(1));
  const currentLCm = Number((l0Cm + deltaLCm).toFixed(1));

  const handleMassChange = (nextMass) => {
    setHangingMassG(nextMass);
    if (nextMass > 250) {
      setPermanentlyDamaged(true);
    }
  };

  // Tính toán ma sát Tab 2
  const surface = SURFACES.find((s) => s.id === surfaceId) || SURFACES[1];
  const normalForceN = (blockMassG / 1000) * 10; // g ≈ 10 N/kg
  const maxStaticFrictionN = Number((surface.muStatic * normalForceN).toFixed(2));
  const kineticFrictionN = Number((surface.muKinetic * normalForceN).toFixed(2));
  const isSliding = pullForceN > maxStaticFrictionN;
  const actualFrictionN = isSliding ? kineticFrictionN : Number(pullForceN.toFixed(2));

  // Tab 3: Chạy engine Matter.js cho vật trượt từ máng nghiêng xuống mặt ngang có ma sát
  const energySurface =
    SURFACES.find((s) => s.id === energySurfaceId) || SURFACES[1];

  const resetEnergyForHeight = (heightCm) => {
    const totalJ = Number((0.2 * 10 * (heightCm / 100)).toFixed(2));
    setEnergySnapshot({
      wt: totalJ,
      wd: 0,
      q: 0,
      total: totalJ,
      posRatio: 0,
    });
  };

  useEffect(() => {
    if (activityId !== "chuyen-hoa-nang-luong") return undefined;

    const mKg = 0.2;
    const g = 10;
    const hMaxM = releaseHeightCm / 100;
    const totalJ = Number((mKg * g * hMaxM).toFixed(2));

    let cancelled = false;
    let cleanupFn = null;

    import("matter-js").then((MatterModule) => {
      if (cancelled || !matterCanvasRef.current) return;
      const Matter = MatterModule.default || MatterModule;

      const engine = Matter.Engine.create({
        gravity: { x: 0, y: 0.9 },
      });

      const rampRampEnd = 210;
      const floorY = 186;
      const startY = floorY - releaseHeightCm * 1.4;
      const dx = rampRampEnd - 40;
      const dy = floorY - startY;
      const rampLen = Math.hypot(dx, dy);
      const rampAngle = Math.atan2(dy, dx);
      const rampThick = 16;
      const midX = (40 + rampRampEnd) / 2;
      const midY = (startY + floorY) / 2;

      const ramp = Matter.Bodies.rectangle(
        midX - Math.sin(rampAngle) * (rampThick / 2),
        midY + Math.cos(rampAngle) * (rampThick / 2),
        rampLen,
        rampThick,
        { isStatic: true, angle: rampAngle, friction: 0.02 }
      );

      const floor = Matter.Bodies.rectangle(270, floorY + 12, 500, 24, {
        isStatic: true,
        friction: energySurface.muKinetic,
      });

      const block = Matter.Bodies.rectangle(62, startY - 16, 26, 20, {
        friction: energySurface.muKinetic * 0.75,
        restitution: 0.0,
      });

      Matter.Composite.add(engine.world, [ramp, floor, block]);

      let rafId;
      const ctx = matterCanvasRef.current.getContext("2d");

      const loop = () => {
        if (simRunning) {
          Matter.Engine.update(engine, 1000 / 60);
        }

        const bx = simRunning ? block.position.x : 62;
        const by = simRunning ? block.position.y : startY - 16;

        // Quy đổi năng lượng bảo toàn chuẩn xác (W_t + W_d + Q = W_tổng)
        const currentRatioH = Math.max(
          0,
          Math.min(1, (floorY - 10 - by) / Math.max(1, floorY - 10 - (startY - 16)))
        );
        const wt = simRunning ? Number((totalJ * currentRatioH).toFixed(2)) : totalJ;
        const rawSpeed = simRunning ? Matter.Vector.magnitude(block.velocity) : 0;
        const maxRefSpeed = Math.sqrt(Math.max(0.1, releaseHeightCm)) * 0.85;
        const remaining = Math.max(0, totalJ - wt);
        const wd = simRunning
          ? Number(
              Math.min(
                remaining,
                totalJ * Math.min(1, Math.pow(rawSpeed / maxRefSpeed, 2))
              ).toFixed(2)
            )
          : 0;
        const q = Number(Math.max(0, totalJ - wt - wd).toFixed(2));

        if (simRunning) {
          setEnergySnapshot({
            wt,
            wd,
            q,
            total: totalJ,
            posRatio: Math.min(1, (bx - 62) / 400),
          });
          if (bx > 220 && rawSpeed < 0.08) {
            setSimRunning(false);
          }
        }

        // Vẽ Canvas
        ctx.clearRect(0, 0, 520, 215);
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, 0, 520, 215);

        // Mặt phẳng ngang theo chất liệu
        ctx.fillStyle = energySurface.color;
        ctx.fillRect(40, floorY, 455, 14);
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 2;
        ctx.strokeRect(40, floorY, 455, 14);

        // Máng nghiêng
        ctx.fillStyle = "#dbeafe";
        ctx.strokeStyle = "#0284c7";
        ctx.beginPath();
        ctx.moveTo(40, startY);
        ctx.lineTo(rampRampEnd, floorY);
        ctx.lineTo(40, floorY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Khối vật trượt
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(simRunning ? block.angle : Math.atan2(floorY - startY, rampRampEnd - 40));
        ctx.fillStyle = q > 0.35 ? "#ef4444" : "#f97316";
        ctx.fillRect(-13, -10, 26, 20);
        ctx.strokeStyle = "#9a3412";
        ctx.strokeRect(-13, -10, 26, 20);
        ctx.restore();

        ctx.fillStyle = "#334155";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText(
          `Bề mặt ngang: ${energySurface.name} (cơ năng chuyển dần thành nhiệt năng Q)`,
          48,
          22
        );

        rafId = requestAnimationFrame(loop);
      };

      rafId = requestAnimationFrame(loop);
      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        Matter.Engine.clear(engine);
      };
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [activityId, releaseHeightCm, energySurface, simRunning]);

  const handleReset = () => {
    setHangingMassG(100);
    setPermanentlyDamaged(false);
    setPullForceN(1.0);
    setBlockMassG(400);
    setSimRunning(false);
    resetEnergyForHeight(releaseHeightCm);
  };

  const handleRecord = () => {
    if (activityId === "luc-dan-hoi") {
      setRecords((prev) => [
        {
          id: Date.now(),
          activity: "Lực đàn hồi",
          input: `m = ${hangingMassG} g (P = ${weightN} N)`,
          output: `Δl = ${deltaLCm} cm (l = ${currentLCm} cm)`,
          conclusion: permanentlyDamaged
            ? "Quá giới hạn đàn hồi (hỏng lò xo)"
            : "Tỉ lệ thuận với P",
        },
        ...prev,
      ]);
    } else if (activityId === "luc-ma-sat") {
      setRecords((prev) => [
        {
          id: Date.now(),
          activity: `Ma sát (${surface.name})`,
          input: `m = ${blockMassG} g, F_kéo = ${pullForceN.toFixed(2)} N`,
          output: `F_ms = ${actualFrictionN.toFixed(2)} N`,
          conclusion: isSliding ? "Đang trượt (Ma sát trượt)" : "Đứng yên (Ma sát nghỉ)",
        },
        ...prev,
      ]);
    } else {
      setRecords((prev) => [
        {
          id: Date.now(),
          activity: `Năng lượng (${energySurface.name})`,
          input: `h₀ = ${releaseHeightCm} cm`,
          output: `W_t=${energySnapshot.wt} J, W_đ=${energySnapshot.wd} J, Q=${energySnapshot.q} J`,
          conclusion: `Tổng bảo toàn = ${energySnapshot.total} J`,
        },
        ...prev,
      ]);
    }
  };

  const energyChartData = [
    { name: "Thế năng", val: energySnapshot.wt, color: "#0284c7" },
    { name: "Động năng", val: energySnapshot.wd, color: "#16a34a" },
    { name: "Nhiệt năng Q", val: energySnapshot.q, color: "#f97316" },
    { name: "Tổng W", val: energySnapshot.total, color: "#7c3aed" },
  ];

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Ba thí nghiệm tách biệt: biến dạng đàn hồi của lò xo, lực ma sát nghỉ – trượt và sự chuyển hóa cơ năng thành nhiệt năng."
      badge="KHTN 6 • Lực & Năng lượng"
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setSimRunning(false);
        setActivityId(id);
      }}
      isRunning={activityId === "chuyen-hoa-nang-luong" ? simRunning : undefined}
      onToggleRun={
        activityId === "chuyen-hoa-nang-luong"
          ? () => setSimRunning((v) => !v)
          : undefined
      }
      onRecord={handleRecord}
      onReset={handleReset}
      safetyNote={experiment.safetyNote}
      controls={
        activityId === "luc-dan-hoi" ? (
          <>
            <ParamSlider
              label="Khối lượng quả nặng treo"
              symbol="m"
              value={hangingMassG}
              min={0}
              max={350}
              step={50}
              unit="g"
              onChange={handleMassChange}
              hint="Giới hạn đàn hồi của lò xo này là 250 g (≈ 2,5 N)."
            />
            {permanentlyDamaged && (
              <button
                type="button"
                onClick={handleReset}
                className="w-full cursor-pointer rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                ↺ Thay lò xo mới (Khôi phục l₀ = 10,0 cm)
              </button>
            )}
          </>
        ) : activityId === "luc-ma-sat" ? (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chất liệu bề mặt tiếp xúc
              </label>
              <select
                value={surfaceId}
                onChange={(e) => setSurfaceId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
              >
                {SURFACES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <ParamSlider
              label="Khối lượng khối gỗ"
              symbol="m"
              value={blockMassG}
              min={200}
              max={600}
              step={100}
              unit="g"
              onChange={setBlockMassG}
            />

            <ParamSlider
              label="Lực kéo ngang của lực kế"
              symbol="F_kéo"
              value={pullForceN}
              min={0}
              max={5}
              step={0.1}
              unit="N"
              onChange={setPullForceN}
            />
          </>
        ) : (
          <>
            <ParamSlider
              label="Độ cao thả vật trên máng"
              symbol="h₀"
              value={releaseHeightCm}
              min={30}
              max={85}
              step={5}
              unit="cm"
              disabled={simRunning}
              onChange={(nextH) => {
                setReleaseHeightCm(nextH);
                resetEnergyForHeight(nextH);
              }}
            />

            <div>
              <label className="block text-xs font-bold text-text-primary">
                Bề mặt đoạn đường ngang
              </label>
              <select
                value={energySurfaceId}
                disabled={simRunning}
                onChange={(e) => {
                  setEnergySurfaceId(e.target.value);
                  resetEnergyForHeight(releaseHeightCm);
                }}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
              >
                {SURFACES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </>
        )
      }
      metrics={
        activityId === "luc-dan-hoi" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Chiều dài tự nhiên"
              symbol="l₀"
              value={l0Cm.toFixed(1)}
              unit="cm"
              tone={permanentlyDamaged ? "rose" : "sky"}
            />
            <MetricCard
              label="Trọng lượng vật treo"
              symbol="P"
              value={weightN.toFixed(2)}
              unit="N"
              tone="orange"
            />
            <MetricCard
              label="Độ biến dạng (độ dãn)"
              symbol="Δl"
              value={deltaLCm.toFixed(1)}
              unit="cm"
              subtext={`Chiều dài l = ${currentLCm.toFixed(1)} cm`}
              tone={permanentlyDamaged ? "rose" : "primary"}
            />
          </MetricGrid>
        ) : activityId === "luc-ma-sat" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Ngưỡng ma sát nghỉ cực đại"
              symbol="F_msn_max"
              value={maxStaticFrictionN.toFixed(2)}
              unit="N"
              tone="sky"
            />
            <MetricCard
              label="Lực ma sát hiện tại"
              symbol="F_ms"
              value={actualFrictionN.toFixed(2)}
              unit="N"
              tone="orange"
            />
            <MetricCard
              label="Trạng thái khối gỗ"
              value={isSliding ? "Đang trượt" : "Đứng yên"}
              subtext={isSliding ? "Xuất hiện ma sát trượt" : "Ma sát nghỉ cân bằng F_kéo"}
              tone={isSliding ? "primary" : "violet"}
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={4}>
            <MetricCard
              label="Thế năng"
              symbol="W_t"
              value={energySnapshot.wt.toFixed(2)}
              unit="J"
              tone="sky"
            />
            <MetricCard
              label="Động năng"
              symbol="W_đ"
              value={energySnapshot.wd.toFixed(2)}
              unit="J"
              tone="primary"
            />
            <MetricCard
              label="Nhiệt năng (ma sát)"
              symbol="Q"
              value={energySnapshot.q.toFixed(2)}
              unit="J"
              tone="orange"
            />
            <MetricCard
              label="Tổng năng lượng"
              symbol="W"
              value={energySnapshot.total.toFixed(2)}
              unit="J"
              tone="violet"
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <MeasurementTable
          columns={[
            { key: "activity", label: "Hoạt động" },
            { key: "input", label: "Thông số đầu vào" },
            { key: "output", label: "Kết quả đo", align: "right" },
            { key: "conclusion", label: "Nhận xét" },
          ]}
          rows={records}
          onRemoveRow={(id) =>
            setRecords((prev) => prev.filter((r) => r.id !== id))
          }
          onClear={() => setRecords([])}
        />
      }
    >
      {activityId === "luc-dan-hoi" && (
        <div className="space-y-3">
          {permanentlyDamaged && (
            <SafetyBanner
              variant="danger"
              title="Lò xo đã vượt quá giới hạn đàn hồi (> 250 g)!"
              message="Lò xo bị biến dạng dẻo, không thể tự khôi phục về chiều dài tự nhiên 10,0 cm khi tháo quả nặng và độ dãn không còn tỉ lệ thuận với lực kéo."
            />
          )}
          <svg
            viewBox="0 0 520 240"
            className="h-60 w-full rounded-xl bg-linear-to-b from-sky-50/60 to-background"
            role="img"
            aria-label="Mô phỏng độ dãn của lò xo"
          >
            {/* Giá treo */}
            <rect x={160} y={16} width={160} height={10} rx={4} fill="#475569" />
            {/* Thước thẳng đo độ dãn (1 cm = 5.5 px, mốc 0 tại y = 26) */}
            <rect
              x={315}
              y={24}
              width={42}
              height={196}
              rx={5}
              fill="#fef9c3"
              stroke="#ca8a04"
              strokeWidth="1.6"
            />
            {[0, 5, 10, 15, 20, 25, 30].map((cm) => {
              const y = 26 + cm * 5.5;
              return (
                <g key={cm}>
                  <line
                    x1={315}
                    y1={y}
                    x2={328}
                    y2={y}
                    stroke="#854d0e"
                    strokeWidth="1.4"
                  />
                  <text x={333} y={y + 3.5} fontSize="9.5" fill="#713f12" fontWeight="700">
                    {cm}
                  </text>
                </g>
              );
            })}

            {/* Vạch l0 */}
            <line
              x1={190}
              y1={26 + 10 * 5.5}
              x2={314}
              y2={26 + 10 * 5.5}
              stroke="#0284c7"
              strokeDasharray="4 3"
              strokeWidth="1.5"
            />
            <text x={140} y={26 + 10 * 5.5 + 4} fontSize="10" fill="#0369a1" fontWeight="700">
              l₀ = 10 cm
            </text>

            {/* Lò xo xoắn */}
            {(() => {
              const topY = 26;
              const endY = 26 + currentLCm * 5.5;
              const coils = 9;
              const seg = (endY - topY) / coils;
              let d = `M 240 ${topY}`;
              for (let i = 0; i < coils; i++) {
                const yMid = topY + i * seg + seg / 2;
                const yNext = topY + (i + 1) * seg;
                const xOffset = i % 2 === 0 ? 18 : -18;
                d += ` L ${240 + xOffset} ${yMid} L 240 ${yNext}`;
              }
              return (
                <g>
                  <path
                    d={d}
                    fill="none"
                    stroke={permanentlyDamaged ? "#e11d48" : "#0f172a"}
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <line
                    x1={240}
                    y1={endY}
                    x2={314}
                    y2={endY}
                    stroke="#16a34a"
                    strokeDasharray="3 3"
                    strokeWidth="1.8"
                  />
                  {hangingMassG > 0 && (
                    <g>
                      <rect
                        x={214}
                        y={endY}
                        width={52}
                        height={28 + hangingMassG * 0.04}
                        rx={6}
                        fill="#f97316"
                        stroke="#c2410c"
                        strokeWidth="2"
                      />
                      <text
                        x={240}
                        y={endY + 18}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="11"
                        fontWeight="800"
                      >
                        {hangingMassG} g
                      </text>
                    </g>
                  )}
                </g>
              );
            })()}
          </svg>
        </div>
      )}

      {activityId === "luc-ma-sat" && (
        <svg
          viewBox="0 0 540 210"
          className="h-52 w-full rounded-xl bg-linear-to-b from-amber-50/50 to-background"
          role="img"
          aria-label="Mô phỏng lực ma sát nghỉ và ma sát trượt"
        >
          {/* Mặt bàn tiếp xúc */}
          <rect
            x={36}
            y={146}
            width={468}
            height={22}
            rx={4}
            fill={surface.color}
            stroke="#64748b"
            strokeWidth="2"
          />
          <text x={270} y={161} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
            {surface.name}
          </text>

          {/* Khối gỗ */}
          <rect
            x={isSliding ? 215 : 185}
            y={94}
            width={110}
            height={52}
            rx={8}
            fill="#d97706"
            stroke="#92400e"
            strokeWidth="2.4"
          />
          <text
            x={(isSliding ? 215 : 185) + 55}
            y={124}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="800"
          >
            Gỗ {blockMassG} g
          </text>

          {/* Vector lực kéo sang phải */}
          {pullForceN > 0 && (
            <g>
              <line
                x1={(isSliding ? 215 : 185) + 110}
                y1={120}
                x2={(isSliding ? 215 : 185) + 110 + pullForceN * 28}
                y2={120}
                stroke="#16a34a"
                strokeWidth="4"
              />
              <text
                x={(isSliding ? 215 : 185) + 118 + pullForceN * 14}
                y={108}
                textAnchor="middle"
                fill="#15803d"
                fontSize="11"
                fontWeight="800"
              >
                F_kéo = {pullForceN.toFixed(2)} N →
              </text>
            </g>
          )}

          {/* Vector lực ma sát ngược chiều sang trái */}
          {actualFrictionN > 0 && (
            <g>
              <line
                x1={isSliding ? 215 : 185}
                y1={134}
                x2={(isSliding ? 215 : 185) - actualFrictionN * 28}
                y2={134}
                stroke="#e11d48"
                strokeWidth="4"
              />
              <text
                x={(isSliding ? 215 : 185) - 10 - actualFrictionN * 14}
                y={84}
                textAnchor="middle"
                fill="#be123c"
                fontSize="11"
                fontWeight="800"
              >
                ← F_ms = {actualFrictionN.toFixed(2)} N
              </text>
            </g>
          )}
        </svg>
      )}

      {activityId === "chuyen-hoa-nang-luong" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-7">
            <canvas
              ref={matterCanvasRef}
              width={520}
              height={215}
              className="w-full rounded-xl border border-border/70 bg-background"
            />
          </div>
          <div className="h-52 rounded-xl border border-border/70 bg-background/60 p-2 md:col-span-5">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={energyChartData}
                  margin={{ top: 10, right: 6, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis
                    domain={[0, Math.max(1.8, energySnapshot.total + 0.2)]}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip formatter={(val) => [`${val} J`, "Năng lượng"]} />
                  <Bar dataKey="val" radius={[6, 6, 0, 0]}>
                    {energyChartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>
      )}
    </SimulationShell>
  );
}
