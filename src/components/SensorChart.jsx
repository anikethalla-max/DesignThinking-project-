import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function SensorChart({ history }) {
  return (
    <div className="glass-card premium-card rounded-4 p-4">
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={history}>
            <defs>
              <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05} />
              </linearGradient>

              <linearGradient id="soilFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#d9e7db" />
            <XAxis dataKey="time" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="temperature"
              stroke="#16a34a"
              fill="url(#tempFill)"
              strokeWidth={3}
              name="Temperature"
            />

            <Area
              type="monotone"
              dataKey="soilMoisture"
              stroke="#2563eb"
              fill="url(#soilFill)"
              strokeWidth={3}
              name="Soil Moisture"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default SensorChart