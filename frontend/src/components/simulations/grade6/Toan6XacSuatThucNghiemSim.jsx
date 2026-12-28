"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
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
  SimulationShell,
  useClientMounted,
} from "../common";

const ACTIVITIES = [
  { id: "tung-dong-xu", label: "1. Tung đồng xu cân đối, đồng chất" },
  { id: "gieo-xuc-xac", label: "2. Gieo xúc xắc 6 mặt cân đối, đồng chất" },
];

const COIN_EVENTS = [
  {
    id: "coin-S",
    label: "Sự kiện A: Xuất hiện mặt Sấp (S)",
    expectedRatio: 0.5,
    expectedLabel: "1/2 = 0,5 (50%)",
    check: (outcome) => outcome === "S",
  },
  {
    id: "coin-N",
    label: "Sự kiện B: Xuất hiện mặt Ngửa (N)",
    expectedRatio: 0.5,
    expectedLabel: "1/2 = 0,5 (50%)",
    check: (outcome) => outcome === "N",
  },
];

const DICE_EVENTS = [
  {
    id: "dice-6",
    label: "Sự kiện A: Xuất hiện mặt 6 chấm",
    expectedRatio: Number((1 / 6).toFixed(3)),
    expectedLabel: "≈ 0,167 (16,7%)",
    check: (outcome) => outcome === 6,
  },
  {
    id: "dice-even",
    label: "Sự kiện B: Số chấm xuất hiện là số chẵn (2; 4; 6)",
    expectedRatio: 0.5,
    expectedLabel: "0,5 (50%)",
    check: (outcome) => outcome % 2 === 0,
  },
  {
    id: "dice-gt4",
    label: "Sự kiện C: Số chấm xuất hiện lớn hơn 4 (5; 6)",
    expectedRatio: Number((2 / 6).toFixed(3)),
    expectedLabel: "≈ 0,333 (33,3%)",
    check: (outcome) => outcome > 4,
  },
];

const TRIAL_BATCHES = [1, 10, 50, 200, 1000];

const DICE_PIPS = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72],
  ],
  3: [
    [28, 28],
    [50, 50],
    [72, 72],
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72],
  ],
  5: [
    [28, 28],
    [72, 28],
    [50, 50],
    [28, 72],
    [72, 72],
  ],
  6: [
    [28, 24],
    [72, 24],
    [28, 50],
    [72, 50],
    [28, 76],
    [72, 76],
  ],
};

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export default function Toan6XacSuatThucNghiemSim({ experiment }) {
  const mounted = useClientMounted();
  const [activityId, setActivityId] = useState("tung-dong-xu");
  const [coinEventId, setCoinEventId] = useState("coin-S");
  const [diceEventId, setDiceEventId] = useState("dice-6");

  // Lưu danh sách toàn bộ kết quả để khi đổi Sự kiện vẫn tính lại chính xác k/N trên cùng chuỗi phép thử!
  const [coinOutcomes, setCoinOutcomes] = useState([]);
  const [diceOutcomes, setDiceOutcomes] = useState([]);
  const [logs, setLogs] = useState([]);

  const isCoin = activityId === "tung-dong-xu";
  const outcomes = isCoin ? coinOutcomes : diceOutcomes;
  const activeEvent = useMemo(() => {
    if (isCoin) {
      return COIN_EVENTS.find((e) => e.id === coinEventId) || COIN_EVENTS[0];
    }
    return DICE_EVENTS.find((e) => e.id === diceEventId) || DICE_EVENTS[0];
  }, [isCoin, coinEventId, diceEventId]);

  const stats = useMemo(() => {
    const totalN = outcomes.length;
    const possibleKeys = isCoin ? ["S", "N"] : [1, 2, 3, 4, 5, 6];
    const counts = {};
    possibleKeys.forEach((key) => {
      counts[key] = 0;
    });

    let eventCountK = 0;
    const series = [];
    const stride = Math.max(1, Math.floor(totalN / 45));

    outcomes.forEach((val, idx) => {
      counts[val] = (counts[val] || 0) + 1;
      if (activeEvent.check(val)) {
        eventCountK += 1;
      }
      const nNow = idx + 1;
      if (nNow <= 10 || nNow % stride === 0 || nNow === totalN) {
        series.push({
          n: nNow,
          ratio: Number((eventCountK / nNow).toFixed(3)),
        });
      }
    });

    const empiricalDecimal =
      totalN > 0 ? Number((eventCountK / totalN).toFixed(4)) : 0;
    const empiricalPercent =
      totalN > 0 ? Number(((eventCountK / totalN) * 100).toFixed(1)) : 0;
    const divisor = totalN > 0 ? gcd(eventCountK, totalN) : 1;
    const simplifiedFraction =
      totalN > 0 && divisor > 1
        ? `${eventCountK / divisor}/${totalN / divisor}`
        : null;

    const freqData = possibleKeys.map((key) => ({
      face: isCoin ? `Mặt ${key}` : `${key} chấm`,
      rawKey: key,
      count: counts[key],
      ratio: totalN > 0 ? Number((counts[key] / totalN).toFixed(3)) : 0,
    }));

    return {
      totalN,
      eventCountK,
      empiricalDecimal,
      empiricalPercent,
      simplifiedFraction,
      freqData,
      series,
      lastOutcome: totalN > 0 ? outcomes[totalN - 1] : null,
      recentOutcomes: outcomes.slice(-14),
    };
  }, [outcomes, isCoin, activeEvent]);

  const runBatchTrials = (batchCount) => {
    if (isCoin) {
      const added = Array.from({ length: batchCount }, () =>
        Math.random() < 0.5 ? "S" : "N"
      );
      setCoinOutcomes((prev) => [...prev, ...added]);
    } else {
      const added = Array.from(
        { length: batchCount },
        () => Math.floor(Math.random() * 6) + 1
      );
      setDiceOutcomes((prev) => [...prev, ...added]);
    }
  };

  const handleClearCurrentTrials = () => {
    if (isCoin) {
      setCoinOutcomes([]);
    } else {
      setDiceOutcomes([]);
    }
  };

  const handleReset = () => {
    setCoinOutcomes([]);
    setDiceOutcomes([]);
    setLogs([]);
  };

  const handleRecord = () => {
    if (stats.totalN === 0) return false;
    setLogs((prev) => [
      ...prev,
      {
        index: prev.length + 1,
        mode: isCoin ? "Tung đồng xu" : "Gieo xúc xắc 6 mặt",
        event: activeEvent.label.replace(/^Sự kiện [ABC]: /, ""),
        totalN: stats.totalN,
        countK: stats.eventCountK,
        empirical: `${stats.eventCountK}/${stats.totalN} ≈ ${stats.empiricalDecimal} (${stats.empiricalPercent}%)`,
      },
    ]);
  };

  const steps = [
    {
      title: "Liệt kê tập hợp các kết quả có thể xảy ra",
      description:
        "Tung đồng xu có 2 kết quả có thể: {S, N}. Gieo xúc xắc 6 mặt có 6 kết quả có thể: {1, 2, 3, 4, 5, 6}.",
    },
    {
      title: "Chọn sự kiện cần quan sát & thử nghiệm số lần ít (10 lần)",
      description:
        "Nhấn +1 lần hoặc +10 lần để quan sát bảng kiểm đếm k và thấy tỉ số k/N còn dao động khá mạnh.",
    },
    {
      title: "Tăng số lần thử lên 50, 200 và 1000 lần",
      description:
        "Tiếp tục nhấn +50, +200, +1000 lần và theo dõi đường đồ thị xác suất thực nghiệm k/N theo N.",
    },
    {
      title: "Ghi bảng số liệu & rút ra nhận xét thực nghiệm",
      description:
        "Ghi kết quả k/N ở từng mốc N để so sánh sự ổn định của xác suất thực nghiệm khi số lần thử đủ lớn.",
    },
  ];

  const currentStep =
    logs.length > 0
      ? 3
      : stats.totalN >= 200
        ? 2
        : stats.totalN > 0
          ? 1
          : 0;

  const controls = (
    <div className="space-y-4">
      <div className="rounded-xl border border-violet-100 bg-violet-50/70 p-3 text-xs">
        <p className="font-bold text-violet-900">
          Tập hợp các kết quả có thể xảy ra của phép thử:
        </p>
        <p className="mt-1 font-mono text-sm font-extrabold text-violet-700">
          {isCoin
            ? "{ S (Mặt Sấp), N (Mặt Ngửa) }"
            : "{ 1; 2; 3; 4; 5; 6 } (số chấm mặt trên)"}
        </p>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-bold text-slate-700">
          Chọn sự kiện cần tính xác suất thực nghiệm
        </p>
        <div className="space-y-1.5">
          {(isCoin ? COIN_EVENTS : DICE_EVENTS).map((ev) => {
            const active = ev.id === activeEvent.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() =>
                  isCoin ? setCoinEventId(ev.id) : setDiceEventId(ev.id)
                }
                className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? "border-violet-600 bg-violet-50 text-violet-900 shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {ev.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-bold text-slate-700">
          Thực hiện lặp lại phép thử ngẫu nhiên
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {TRIAL_BATCHES.map((batch) => (
            <button
              key={batch}
              type="button"
              onClick={() => runBatchTrials(batch)}
              className="rounded-xl bg-violet-600 px-2.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-violet-700 active:scale-[0.98]"
            >
              +{batch} lần
            </button>
          ))}
          <button
            type="button"
            onClick={handleClearCurrentTrials}
            disabled={stats.totalN === 0}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
          >
            Xóa đợt này
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
        <p className="font-bold text-slate-900">Công thức Toán 6:</p>
        <p className="mt-1">
          Xác suất thực nghiệm của sự kiện A sau{" "}
          <strong className="text-slate-900">N</strong> lần thử bằng tỉ số{" "}
          <strong className="font-mono text-violet-700">k / N</strong>, trong đó{" "}
          <strong className="text-slate-900">k</strong> là số lần sự kiện A xảy
          ra trong N lần thực hiện phép thử.
        </p>
      </div>
    </div>
  );

  const metrics = (
    <MetricGrid cols={2}>
      <MetricCard
        label="Tổng số lần thử (N)"
        value={stats.totalN}
        unit="lần"
        tone="sky"
        sub={
          stats.lastOutcome !== null
            ? `Kết quả vừa ra: ${isCoin ? `Mặt ${stats.lastOutcome}` : `${stats.lastOutcome} chấm`}`
            : "Chưa thực hiện phép thử"
        }
      />
      <MetricCard
        label="Số lần sự kiện xảy ra (k)"
        value={stats.eventCountK}
        unit="lần"
        tone="emerald"
        sub={
          stats.lastOutcome !== null
            ? activeEvent.check(stats.lastOutcome)
              ? "Lần vừa thử: Sự kiện CÓ xảy ra"
              : "Lần vừa thử: Sự kiện KHÔNG xảy ra"
            : "Chọn nút +1, +10, +50... để thử"
        }
      />
      <MetricCard
        label="Xác suất thực nghiệm (k/N)"
        value={
          stats.totalN > 0 ? `${stats.eventCountK}/${stats.totalN}` : "—"
        }
        tone="amber"
        sub={
          stats.totalN > 0
            ? stats.simplifiedFraction
              ? `Rút gọn: ${stats.simplifiedFraction}`
              : "Phân số đã tối giản"
            : "Cần N ≥ 1 phép thử"
        }
      />
      <MetricCard
        label="Dạng thập phân & Phần trăm"
        value={
          stats.totalN > 0
            ? `${stats.empiricalDecimal} (${stats.empiricalPercent}%)`
            : "—"
        }
        tone="neutral"
        sub={`Mức ổn định khi N rất lớn: ${activeEvent.expectedLabel}`}
      />
    </MetricGrid>
  );

  const bottomPanel = (
    <div className="space-y-4">
      {/* Bảng kiểm đếm tần số từng mặt */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <h4 className="mb-2.5 text-xs font-extrabold tracking-wide text-slate-700 uppercase">
          Bảng kiểm đếm số lần xuất hiện của từng kết quả có thể (Tổng N ={" "}
          {stats.totalN})
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-3 py-2 font-bold">Kết quả có thể</th>
                {stats.freqData.map((row) => (
                  <th key={row.face} className="px-3 py-2 text-center font-bold">
                    {row.face}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="px-3 py-2 font-semibold text-slate-700">
                  Số lần xuất hiện
                </td>
                {stats.freqData.map((row) => (
                  <td
                    key={row.face}
                    className="px-3 py-2 text-center font-mono font-bold text-violet-700"
                  >
                    {row.count}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-slate-700">
                  Xác suất thực nghiệm
                </td>
                {stats.freqData.map((row) => (
                  <td
                    key={row.face}
                    className="px-3 py-2 text-center font-mono text-slate-600"
                  >
                    {stats.totalN > 0
                      ? `${row.count}/${stats.totalN} (${(row.ratio * 100).toFixed(1)}%)`
                      : "—"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <MeasurementTable
        title="Nhật ký ghi xác suất thực nghiệm k/N qua các mốc N lần thử"
        columns={[
          { key: "index", label: "Đợt ghi" },
          { key: "mode", label: "Phép thử" },
          { key: "event", label: "Sự kiện quan sát" },
          { key: "totalN", label: "Số lần thử (N)" },
          { key: "countK", label: "Số lần xảy ra (k)" },
          { key: "empirical", label: "Xác suất thực nghiệm (k/N)" },
        ]}
        rows={logs}
        emptyText="Thực hiện phép thử ở các mốc 10, 50, 200, 1000 lần rồi nhấn 'Ghi số liệu' để so sánh."
      />
    </div>
  );

  return (
    <SimulationShell
      title={experiment?.title || "Phép thử nghiệm, sự kiện và xác suất thực nghiệm"}
      subtitle="Thực hành lặp lại phép thử ngẫu nhiên, lập bảng kiểm đếm tần số và khảo sát tỉ số xác suất thực nghiệm k/N"
      badge="Toán 6 • Thống kê & Xác suất thực nghiệm"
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
      <div className="space-y-4">
        {/* Khu vực hiển thị trực quan vật dụng thử & chuỗi kết quả gần nhất */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">
          <div className="flex items-center gap-4">
            {isCoin ? (
              <div
                className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-4 shadow-md transition ${
                  stats.lastOutcome === "N"
                    ? "border-amber-400 bg-gradient-to-br from-amber-100 to-amber-300 text-amber-950"
                    : "border-sky-400 bg-gradient-to-br from-sky-100 to-sky-300 text-sky-950"
                }`}
              >
                <span className="text-2xl font-black">
                  {stats.lastOutcome || "S / N"}
                </span>
                <span className="text-[10px] font-bold">
                  {stats.lastOutcome === "S"
                    ? "MẶT SẤP"
                    : stats.lastOutcome === "N"
                      ? "MẶT NGỬA"
                      : "ĐỒNG XU"}
                </span>
              </div>
            ) : (
              <svg
                viewBox="0 0 100 100"
                className="h-20 w-20 shrink-0 rounded-2xl border-2 border-violet-300 bg-gradient-to-br from-white to-violet-50 shadow-md"
              >
                <rect
                  x="6"
                  y="6"
                  width="88"
                  height="88"
                  rx="18"
                  fill="#ffffff"
                  stroke="#7c3aed"
                  strokeWidth="3"
                />
                {(DICE_PIPS[stats.lastOutcome || 6] || DICE_PIPS[6]).map(
                  ([cx, cy], i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r="8"
                      fill={stats.lastOutcome === 1 || stats.lastOutcome === 4 ? "#dc2626" : "#1e1b4b"}
                    />
                  )
                )}
              </svg>
            )}

            <div>
              <p className="text-xs font-bold text-violet-700 uppercase">
                {activeEvent.label}
              </p>
              <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                {stats.totalN > 0
                  ? `k / N = ${stats.eventCountK} / ${stats.totalN} ≈ ${stats.empiricalDecimal}`
                  : "Nhấn +1, +10, +50... ở cột phải để bắt đầu phép thử"}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {stats.totalN > 0
                  ? `Chuỗi ${stats.recentOutcomes.length} lần thử gần nhất:`
                  : "Mỗi đợt thử là ngẫu nhiên; kết quả giữa các đợt có thể khác nhau."}
              </p>
              {stats.recentOutcomes.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {stats.recentOutcomes.map((val, idx) => {
                    const hit = activeEvent.check(val);
                    return (
                      <span
                        key={idx}
                        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 text-[11px] font-extrabold ${
                          hit
                            ? "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {val}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2 biểu đồ Recharts: Tần số các kết quả & Diễn biến xác suất thực nghiệm k/N theo N */}
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-3">
            <p className="mb-1 text-xs font-bold text-slate-700">
              Biểu đồ cột tần số xuất hiện (N = {stats.totalN})
            </p>
            <div className="h-48 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={stats.freqData}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="face" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip
                      formatter={(value) => [`${value} lần`, "Số lần xuất hiện"]}
                    />
                    <Bar
                      dataKey="count"
                      fill="#7c3aed"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3">
            <p className="mb-1 text-xs font-bold text-slate-700">
              Xác suất thực nghiệm k/N khi số lần thử N tăng dần
            </p>
            <div className="h-48 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={
                      stats.series.length > 0
                        ? stats.series
                        : [{ n: 0, ratio: 0 }]
                    }
                    margin={{ top: 8, right: 12, left: -14, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="n"
                      tick={{ fontSize: 11 }}
                      label={{
                        value: "N",
                        position: "insideBottomRight",
                        offset: -2,
                        fontSize: 10,
                      }}
                    />
                    <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
                    <Tooltip
                      formatter={(value) => [value, "Tỉ số k/N"]}
                      labelFormatter={(label) => `Sau N = ${label} lần thử`}
                    />
                    <ReferenceLine
                      y={activeEvent.expectedRatio}
                      stroke="#10b981"
                      strokeDasharray="5 4"
                      strokeWidth={1.8}
                    />
                    <Line
                      type="monotone"
                      dataKey="ratio"
                      stroke="#7c3aed"
                      strokeWidth={2.2}
                      dot={stats.series.length <= 20}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Đường nét đứt màu xanh lá ({activeEvent.expectedRatio}) là giá trị
              mà tỉ số <strong className="text-slate-700">k/N</strong> dao động
              ổn định xung quanh khi N tăng lên đủ lớn.
            </p>
          </div>
        </div>
      </div>
    </SimulationShell>
  );
}
