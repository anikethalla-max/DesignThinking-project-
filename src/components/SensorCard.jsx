function SensorCard({ label, value, unit, status, Icon, gradient }) {
  const statusClasses = {
    Normal: 'status-normal',
    Optimal: 'status-optimal',
    High: 'status-high',
    Low: 'status-low',
    Dry: 'status-dry',
  }

  return (
    <div className="glass-card premium-card rounded-4 p-4 h-100 sensor-card">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div className="sensor-icon-box" style={{ background: gradient }}>
          <Icon size={28} color="white" strokeWidth={2.2} />
        </div>

        <span className={`sensor-status ${statusClasses[status]}`}>
          {status}
        </span>
      </div>

      <p className="sensor-label mb-2">{label}</p>

      <div className="d-flex align-items-end gap-2">
        <span className="sensor-value">{value}</span>
        <span className="sensor-unit">{unit}</span>
      </div>

      <div className="sensor-progress mt-4">
        <div
          className="sensor-progress-fill"
          style={{ width: `${value}%`, background: gradient }}
        />
      </div>
    </div>
  )
}

export default SensorCard