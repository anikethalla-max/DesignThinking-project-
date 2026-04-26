import { useEffect, useState } from 'react'
import { Thermometer, Droplets, Sprout } from 'lucide-react'
import Navbar from './components/Navbar'
import SensorCard from './components/SensorCard'
import AlertPanel from './components/AlertPanel'
import ControlPanel from './components/ControlPanel'
import SensorChart from './components/SensorChart'

function App() {
  const [autoMode, setAutoMode] = useState(true)

  const [data, setData] = useState({
    temperature: 34,
    humidity: 58,
    soilMoisture: 42,
    pumpStatus: 'OFF',
    fanStatus: 'OFF',
    lastUpdated: new Date().toLocaleString(),
  })

  const [history, setHistory] = useState([
    {
      time: new Date().toLocaleTimeString(),
      temperature: 34,
      soilMoisture: 42,
    },
  ])

  const generateSensorData = () => {
    const newTemperature = Math.floor(Math.random() * 13) + 28
    const newHumidity = Math.floor(Math.random() * 41) + 35
    const newSoilMoisture = Math.floor(Math.random() * 51) + 20

    let newPumpStatus = data.pumpStatus
    let newFanStatus = data.fanStatus

    if (autoMode) {
      newPumpStatus = newSoilMoisture < 30 ? 'ON' : 'OFF'
      newFanStatus = newTemperature > 35 ? 'ON' : 'OFF'
    }

    setData((prev) => ({
      ...prev,
      temperature: newTemperature,
      humidity: newHumidity,
      soilMoisture: newSoilMoisture,
      pumpStatus: newPumpStatus,
      fanStatus: newFanStatus,
      lastUpdated: new Date().toLocaleString(),
    }))

    setHistory((prev) => {
      const updated = [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          temperature: newTemperature,
          soilMoisture: newSoilMoisture,
        },
      ]

      return updated.slice(-8)
    })
  }

  useEffect(() => {
    const interval = setInterval(() => {
      generateSensorData()
    }, 3000)

    return () => clearInterval(interval)
  }, [autoMode, data.pumpStatus, data.fanStatus])

  const alerts = []

  if (data.temperature > 35) {
    alerts.push({
      type: 'warning',
      title: 'High Temperature Detected',
      message: `Temperature reached ${data.temperature} °C. Ventilation fan activated.`,
      time: 'Now',
    })
  }

  if (data.humidity < 40) {
    alerts.push({
      type: 'info',
      title: 'Low Humidity Detected',
      message: `Humidity dropped to ${data.humidity} %. Monitoring required.`,
      time: 'Now',
    })
  }

  if (data.soilMoisture < 30) {
    alerts.push({
      type: 'warning',
      title: 'Soil Moisture Low',
      message: `Soil moisture is ${data.soilMoisture} %. Automatic irrigation triggered.`,
      time: 'Now',
    })
  }

  if (alerts.length === 0) {
    alerts.push({
      type: 'safe',
      title: 'All Systems Normal',
      message: 'Greenhouse conditions are stable and healthy.',
      time: 'Just now',
    })
  }

  const updateControl = (field, value) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
      lastUpdated: new Date().toLocaleString(),
    }))
  }

  return (
    <div className="app-bg min-vh-100">
      <Navbar />

      <div className="container py-4">
        <div className="top-bar mb-4">
          <button
            className="btn btn-success premium-btn"
            onClick={generateSensorData}
          >
            Simulate Live Data
          </button>

          <button
            className={`btn premium-btn ${autoMode ? 'btn-dark' : 'btn-outline-dark'}`}
            onClick={() => setAutoMode(!autoMode)}
          >
            {autoMode ? 'Auto Mode ON' : 'Auto Mode OFF'}
          </button>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <SensorCard
              label="Temperature"
              value={data.temperature}
              unit="°C"
              status={data.temperature > 35 ? 'High' : 'Normal'}
              Icon={Thermometer}
              gradient="linear-gradient(135deg, #f59e0b, #ef4444)"
            />
          </div>

          <div className="col-md-4">
            <SensorCard
              label="Humidity"
              value={data.humidity}
              unit="%"
              status={data.humidity < 40 ? 'Low' : 'Normal'}
              Icon={Droplets}
              gradient="linear-gradient(135deg, #3b82f6, #2563eb)"
            />
          </div>

          <div className="col-md-4">
            <SensorCard
              label="Soil Moisture"
              value={data.soilMoisture}
              unit="%"
              status={data.soilMoisture < 30 ? 'Dry' : 'Optimal'}
              Icon={Sprout}
              gradient="linear-gradient(135deg, #22c55e, #15803d)"
            />
          </div>
        </div>

        <div className="row g-4 mt-1">
          <div className="col-lg-6">
            <AlertPanel alerts={alerts} lastUpdated={data.lastUpdated} />
          </div>

          <div className="col-lg-6">
            <ControlPanel
              pumpStatus={data.pumpStatus}
              fanStatus={data.fanStatus}
              onPumpToggle={(value) => updateControl('pumpStatus', value)}
              onFanToggle={(value) => updateControl('fanStatus', value)}
            />
          </div>
        </div>

        <div className="mt-4">
          <h4 className="section-title mb-3">Live Sensor Trends</h4>
          <SensorChart history={history} />
        </div>
      </div>
    </div>
  )
}

export default App