import { Droplets, Wind, Power } from 'lucide-react'

function ControlPanel({ pumpStatus, fanStatus, onPumpToggle, onFanToggle }) {
  return (
    <div className="glass-card premium-card rounded-4 p-4 h-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="panel-title mb-1">Control Center</h3>
          <p className="panel-subtitle mb-0">Manage greenhouse systems</p>
        </div>

        <Power size={20} className="text-success" />
      </div>

      <div className="control-box">
        <div className="control-icon-wrap control-active">
          <Droplets size={20} color="white" strokeWidth={2.2} />
        </div>

        <div className="flex-grow-1">
          <p className="control-title mb-1">Water Pump</p>
          <p
            className={`control-state mb-0 ${
              pumpStatus === 'ON' ? 'state-running' : 'state-idle'
            }`}
          >
            {pumpStatus === 'ON' ? '● Running' : '○ Idle'}
          </p>
        </div>

        <button
          className={`btn premium-btn ${
            pumpStatus === 'ON' ? 'btn-outline-danger' : 'btn-success'
          }`}
          onClick={() => onPumpToggle(pumpStatus === 'ON' ? 'OFF' : 'ON')}
        >
          {pumpStatus === 'ON' ? 'Stop Pump' : 'Start Pump'}
        </button>
      </div>

      <div className="control-box mt-3">
        <div
          className={`control-icon-wrap ${
            fanStatus === 'ON' ? 'control-active-dark' : 'control-inactive'
          }`}
        >
          <Wind size={20} color="white" strokeWidth={2.2} />
        </div>

        <div className="flex-grow-1">
          <p className="control-title mb-1">Ventilation Fan</p>
          <p
            className={`control-state mb-0 ${
              fanStatus === 'ON' ? 'state-running' : 'state-idle'
            }`}
          >
            {fanStatus === 'ON' ? '● Running' : '○ Idle'}
          </p>
        </div>

        <button
          className={`btn premium-btn ${
            fanStatus === 'ON' ? 'btn-dark' : 'btn-primary'
          }`}
          onClick={() => onFanToggle(fanStatus === 'ON' ? 'OFF' : 'ON')}
        >
          {fanStatus === 'ON' ? 'Turn Fan Off' : 'Turn Fan On'}
        </button>
      </div>
    </div>
  )
}

export default ControlPanel