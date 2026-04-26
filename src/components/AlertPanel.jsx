import { CheckCircle2, AlertTriangle, Info } from 'lucide-react'

function AlertPanel({ alerts, lastUpdated }) {
  const config = {
    safe: {
      icon: CheckCircle2,
      cardClass: 'alert-card-safe',
      dotClass: 'dot-safe',
      iconClass: 'icon-safe',
    },
    warning: {
      icon: AlertTriangle,
      cardClass: 'alert-card-warning',
      dotClass: 'dot-warning',
      iconClass: 'icon-warning',
    },
    info: {
      icon: Info,
      cardClass: 'alert-card-info',
      dotClass: 'dot-info',
      iconClass: 'icon-info',
    },
  }

  return (
    <div className="glass-card premium-card rounded-4 p-4 h-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="panel-title mb-1">Live Alerts</h3>
          <p className="panel-subtitle mb-0">Recent notifications</p>
        </div>

        <span className="new-pill">{alerts.length} new</span>
      </div>

      <div className="d-flex flex-column gap-3">
        {alerts.map((alert, index) => {
          const item = config[alert.type] || config.info
          const Icon = item.icon

          return (
            <div key={index} className={`alert-entry ${item.cardClass}`}>
              <div className="d-flex align-items-start gap-3">
                <div className={item.iconClass}>
                  <Icon size={20} strokeWidth={2.2} />
                </div>

                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className={`alert-dot ${item.dotClass}`} />
                    <p className="alert-title mb-0">{alert.title}</p>
                  </div>

                  <p className="alert-message mb-1">{alert.message}</p>
                  <p className="alert-time mb-0">{alert.time}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <p className="last-updated mt-3 mb-0">
        <strong>Last Updated:</strong> {lastUpdated}
      </p>
    </div>
  )
}

export default AlertPanel