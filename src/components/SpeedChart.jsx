import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

function SpeedChart({ speedReadings }) {
  return (
    <section className="panel chart-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Velocity stream</p>
          <h2>ISS Speed</h2>
        </div>
        <span className="panel-badge">{speedReadings.length} readings</span>
      </div>

      <div className="chart-shell">
        {speedReadings.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={speedReadings} margin={{ top: 8, right: 20, bottom: 8, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
              <XAxis dataKey="time" stroke="var(--muted-text)" tick={{ fontSize: 12 }} />
              <YAxis
                stroke="var(--muted-text)"
                tick={{ fontSize: 12 }}
                domain={["dataMin - 300", "dataMax + 300"]}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--panel-bg)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "8px",
                  color: "var(--text-color)"
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="speed"
                name="Speed km/h"
                stroke="#f28c38"
                strokeWidth={3}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="empty-state">Speed readings will appear after two ISS positions.</div>
        )}
      </div>
    </section>
  );
}

export default SpeedChart;
