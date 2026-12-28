"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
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
  SimulationShell,
  useClientMounted,
} from "@/components/simulations/common";

// Đường cong đun nóng nước đá chuẩn ở 1 atm (-15 °C -> 100 °C sôi)
function computeWaterState(timeMin) {
  if (timeMin <= 3) {
    // 0 -> 3 phút: Nước đá rắn từ -15 °C lên 0 °C
    return {
      tempC: Number((-15 + (timeMin / 3) * 15).toFixed(1)),
      phase: "Thể rắn (Nước đá)",
      process: "Đá đang nhận nhiệt tăng tới 0 °C",
      iceRatio: 1,
      liquidRatio: 0,
      boiling: false,
    };
  }
  if (timeMin <= 8) {
    // 3 -> 8 phút: Nóng chảy ở đúng 0 °C (nhiệt độ không đổi)
    const frac = (timeMin - 3) / 5;
    return {
      tempC: 0.0,
      phase: "Rắn + Lỏng (0 °C)",
      process: "Đang nóng chảy — Nhiệt độ giữ không đổi ở 0 °C",
      iceRatio: Number((1 - frac).toFixed(2)),
      liquidRatio: Number(frac.toFixed(2)),
      boiling: false,
    };
  }
  if (timeMin <= 16) {
    // 8 -> 16 phút: Nước lỏng tăng từ 0 °C lên 100 °C (có bay hơi trên mặt thoáng)
    const frac = (timeMin - 8) / 8;
    return {
      tempC: Number((frac * 100).toFixed(1)),
      phase: "Thể lỏng (Nước)",
      process: "Nước nóng dần & bay hơi trên mặt thoáng, ngưng tụ ở kính lạnh",
      iceRatio: 0,
      liquidRatio: 1,
      boiling: false,
    };
  }
  // 16 -> 22 phút: Sôi ở 100 °C (nhiệt độ không đổi)
  return {
    tempC: 100.0,
    phase: "Lỏng + Hơi (Sôi 100 °C)",
    process: "Đang sôi ở 100 °C (1 atm) — Bay hơi cả trong lòng & mặt thoáng",
    iceRatio: 0,
    liquidRatio: Math.max(0.45, Number((1 - (timeMin - 16) * 0.06).toFixed(2))),
    boiling: true,
  };
}

export default function Khtn6ChuyenTheSim({ experiment }) {
  const mounted = useClientMounted();
  const [timeMin, setTimeMin] = useState(0);
  const [powerLevel, setPowerLevel] = useState(2); // 0 = tắt, 1..3 = công suất đèn
  const [isRunning, setIsRunning] = useState(false);
  const [showColdGlass, setShowColdGlass] = useState(true);
  const [records, setRecords] = useState([]);

  const canvasRef = useRef(null);
  const particlesRef = useRef(null);

  const state = useMemo(() => computeWaterState(timeMin), [timeMin]);

  const chartData = useMemo(() => {
    const pts = [];
    for (let t = 0; t <= 22; t += 1) {
      pts.push({
        time: t,
        temp: computeWaterState(t).tempC,
      });
    }
    return pts;
  }, []);

  // Chạy thời gian đun tự động
  useEffect(() => {
    if (!isRunning || powerLevel === 0) return undefined;
    const id = setInterval(() => {
      setTimeMin((prev) => {
        const next = Number((prev + 0.15 * powerLevel).toFixed(2));
        if (next >= 22) {
          setIsRunning(false);
          return 22;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(id);
  }, [isRunning, powerLevel]);

  // Vẽ Canvas 2D 60 FPS: Cốc đun bên trái + Kính phóng đại hạt phân tử bên phải
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");

    if (!particlesRef.current) {
      const list = [];
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 6; col++) {
          list.push({
            gridX: 355 + col * 24,
            gridY: 96 + row * 22,
            x: 355 + col * 24,
            y: 96 + row * 22,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
          });
        }
      }
      particlesRef.current = list;
    }

    let rafId;
    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Nền phòng thí nghiệm
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, w, h);

      // 1. Tấm kính lạnh phía trên cốc (quan sát ngưng tụ)
      if (showColdGlass) {
        ctx.save();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(95, 36);
        ctx.lineTo(225, 24);
        ctx.stroke();

        ctx.fillStyle = "#0369a1";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText("Tấm kính lạnh (Ngưng tụ)", 90, 18);

        if (state.tempC > 25) {
          const dropCount = state.boiling ? 7 : Math.floor(state.tempC / 20);
          ctx.fillStyle = "#0ea5e9";
          for (let i = 0; i < dropCount; i++) {
            const dx = 112 + i * 16;
            const dy = 38 - i * 1.4;
            ctx.beginPath();
            ctx.arc(dx, dy, state.boiling ? 3.5 : 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 2. Cốc thủy tinh trên lưới tản nhiệt
      const beakerX = 105;
      const beakerY = 64;
      const beakerW = 110;
      const beakerH = 112;

      // Nước lỏng
      if (state.liquidRatio > 0) {
        const lh = Math.max(18, 76 * state.liquidRatio);
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
        ctx.fillRect(beakerX + 4, beakerY + beakerH - lh - 3, beakerW - 8, lh);
      }

      // Các viên nước đá
      if (state.iceRatio > 0) {
        const size = 24 * Math.sqrt(state.iceRatio);
        ctx.fillStyle = "rgba(186, 230, 253, 0.9)";
        ctx.strokeStyle = "#0284c7";
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 3; i++) {
          const ix = beakerX + 16 + i * 28;
          const iy = beakerY + beakerH - size - 10;
          ctx.fillRect(ix, iy, size, size);
          ctx.strokeRect(ix, iy, size, size);
        }
      }

      // Bọt khí sôi từ đáy cốc (khi t = 100 °C)
      if (state.boiling) {
        const now = performance.now() / 220;
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.strokeStyle = "#0284c7";
        for (let b = 0; b < 8; b++) {
          const bx = beakerX + 18 + ((b * 13) % 74);
          const by =
            beakerY + beakerH - 12 - (((now * 16 + b * 19) % 62));
          ctx.beginPath();
          ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Hơi nước bay lên từ mặt thoáng
      if (state.tempC > 15) {
        const t = performance.now() / 450;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.65)";
        ctx.lineWidth = 2;
        const streams = state.boiling ? 4 : 2;
        for (let s = 0; s < streams; s++) {
          const sx = beakerX + 26 + s * 20;
          ctx.beginPath();
          ctx.moveTo(sx, beakerY + 26);
          ctx.quadraticCurveTo(
            sx + Math.sin(t + s) * 7,
            beakerY + 8,
            sx,
            beakerY - 12
          );
          ctx.stroke();
        }
      }

      // Thành cốc
      ctx.strokeStyle = "#0369a1";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(beakerX, beakerY);
      ctx.lineTo(beakerX, beakerY + beakerH);
      ctx.lineTo(beakerX + beakerW, beakerY + beakerH);
      ctx.lineTo(beakerX + beakerW, beakerY);
      ctx.stroke();

      // Kiềng đun + lưới tản nhiệt + ngọn lửa
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(88, beakerY + beakerH + 4);
      ctx.lineTo(232, beakerY + beakerH + 4);
      ctx.moveTo(100, beakerY + beakerH + 4);
      ctx.lineTo(92, 224);
      ctx.moveTo(220, beakerY + beakerH + 4);
      ctx.lineTo(228, 224);
      ctx.stroke();

      if (isRunning && powerLevel > 0) {
        const flicker = Math.sin(performance.now() / 70) * 3;
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(145, 220);
        ctx.quadraticCurveTo(160, 176 - powerLevel * 4 + flicker, 175, 220);
        ctx.fill();
      }

      // 3. Kính phóng đại mô hình hạt ở 3 thể (bên phải)
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(322, 42, 188, 172, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#166534";
      ctx.font = "bold 11.5px sans-serif";
      ctx.fillText(`Mô hình hạt: ${state.phase}`, 334, 32);

      const pts = particlesRef.current;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (state.iceRatio > 0.6) {
          // Thể rắn: dao động nhỏ quanh nút mạng tinh thể
          p.x = p.gridX + Math.sin(performance.now() / 95 + i) * 1.6;
          p.y = p.gridY + Math.cos(performance.now() / 95 + i) * 1.6;
        } else if (!state.boiling) {
          // Thể lỏng: chuyển động trượt trong nửa dưới khung
          const speed = 0.5 + Math.max(0, state.tempC) / 90;
          p.x += p.vx * speed;
          p.y += p.vy * speed + 0.06;
          if (p.x < 336 || p.x > 496) p.vx *= -1;
          if (p.y < 118 || p.y > 200) p.vy *= -1;
          p.x = Math.max(336, Math.min(496, p.x));
          p.y = Math.max(118, Math.min(200, p.y));
        } else {
          // Đang sôi (Lỏng + Khí): một nửa bay nhanh khắp không gian
          const isGas = i % 2 === 0;
          const speed = isGas ? 2.4 : 1.2;
          p.x += p.vx * speed;
          p.y += p.vy * speed;
          const minY = isGas ? 56 : 132;
          if (p.x < 336 || p.x > 496) p.vx *= -1;
          if (p.y < minY || p.y > 200) p.vy *= -1;
          p.x = Math.max(336, Math.min(496, p.x));
          p.y = Math.max(minY, Math.min(200, p.y));
        }

        ctx.fillStyle =
          state.iceRatio > 0.6
            ? "#0284c7"
            : state.boiling && i % 2 === 0
              ? "#f97316"
              : "#0ea5e9";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5.2, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [state, isRunning, powerLevel, showColdGlass]);

  const handleReset = () => {
    setIsRunning(false);
    setTimeMin(0);
    setPowerLevel(2);
    particlesRef.current = null;
  };

  const handleRecord = () => {
    setRecords((prev) => [
      {
        id: Date.now(),
        time: `${timeMin.toFixed(1)} phút`,
        temp: `${state.tempC.toFixed(1)} °C`,
        phase: state.phase,
        process: state.process,
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Quan sát mô hình hạt và đường biểu diễn nhiệt độ theo thời gian khi đun nước đá tinh khiết ở áp suất 1 atm."
      badge="KHTN 6 • Chuyển thể"
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onRecord={handleRecord}
      onReset={handleReset}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <ParamSlider
            label="Thời điểm đun nóng"
            symbol="τ"
            value={Number(timeMin.toFixed(1))}
            min={0}
            max={22}
            step={0.5}
            unit="phút"
            onChange={(val) => {
              setIsRunning(false);
              setTimeMin(val);
            }}
            hint="Kéo thanh trượt hoặc nhấn «Chạy mô phỏng» để theo dõi từ -15 °C tới lúc sôi 100 °C."
          />

          <ParamSlider
            label="Công suất ngọn lửa"
            symbol="P"
            value={powerLevel}
            min={1}
            max={3}
            step={1}
            unit="mức"
            onChange={setPowerLevel}
          />

          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-secondary">
            <input
              type="checkbox"
              checked={showColdGlass}
              onChange={(e) => setShowColdGlass(e.target.checked)}
              className="accent-primary"
            />
            Đặt tấm kính lạnh phía trên để quan sát ngưng tụ
          </label>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard
            label="Nhiệt độ hiện tại"
            symbol="t"
            value={state.tempC.toFixed(1)}
            unit="°C"
            subtext={`= ${(state.tempC + 273.15).toFixed(1)} K`}
            tone={state.boiling ? "rose" : "primary"}
          />
          <MetricCard
            label="Trạng thái tồn tại"
            value={state.phase}
            tone="sky"
          />
          <MetricCard
            label="Quá trình đang diễn ra"
            value={
              timeMin > 3 && timeMin <= 8
                ? "Nóng chảy (0 °C)"
                : timeMin > 16
                  ? "Đang sôi (100 °C)"
                  : "Thay đổi nhiệt độ"
            }
            subtext={state.process}
            tone="orange"
          />
        </MetricGrid>
      }
      bottomPanel={
        <div className="space-y-4">
          {/* Đồ thị T–t bằng Recharts */}
          <div className="rounded-2xl border border-border/80 bg-surface p-4 shadow-xs">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-text-primary sm:text-sm">
                Đồ thị Nhiệt độ – Thời gian (Đường nóng chảy 0 °C &amp; đường
                sôi 100 °C nằm ngang)
              </h3>
              <span className="text-[11px] font-semibold text-primary-dark">
                Áp suất chuẩn 1 atm
              </span>
            </div>

            <div className="h-56 w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 10, right: 18, left: -8, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="time"
                      unit=" ph"
                      tick={{ fontSize: 11 }}
                    />
                    <YAxis
                      domain={[-20, 110]}
                      unit=" °C"
                      tick={{ fontSize: 11 }}
                    />
                    <Tooltip
                      formatter={(val) => [`${val} °C`, "Nhiệt độ"]}
                      labelFormatter={(lbl) => `Thời điểm: ${lbl} phút`}
                    />
                    <ReferenceLine
                      y={0}
                      stroke="#0284c7"
                      strokeDasharray="4 4"
                    />
                    <ReferenceLine
                      y={100}
                      stroke="#e11d48"
                      strokeDasharray="4 4"
                    />
                    <Line
                      type="linear"
                      dataKey="temp"
                      stroke="#16a34a"
                      strokeWidth={2.6}
                      dot={false}
                    />
                    <ReferenceDot
                      x={Math.round(timeMin)}
                      y={state.tempC}
                      r={6}
                      fill="#f97316"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-text-muted">
                  Đang tải biểu đồ...
                </div>
              )}
            </div>
          </div>

          <MeasurementTable
            columns={[
              { key: "time", label: "Thời gian" },
              { key: "temp", label: "Nhiệt độ", align: "right" },
              { key: "phase", label: "Thể của nước" },
              { key: "process", label: "Hiện tượng khoa học" },
            ]}
            rows={records}
            onRemoveRow={(id) =>
              setRecords((prev) => prev.filter((r) => r.id !== id))
            }
            onClear={() => setRecords([])}
          />
        </div>
      }
    >
      <canvas
        ref={canvasRef}
        width={530}
        height={230}
        className="w-full rounded-xl border border-border/60 bg-background"
      />
    </SimulationShell>
  );
}
