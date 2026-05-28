import { ListChecks, CheckCircle2, Clock, Lock } from "lucide-react"
import "./StatsCards.css"

const StatsCards = ({ stats }) => {
  const items = [
    {
      label: "Total",
      value: stats.total,
      icon: ListChecks,
      color: "indigo"
    },
    {
      label: "Terminées",
      value: stats.completed,
      icon: CheckCircle2,
      color: "green"
    },
    {
      label: "En cours",
      value: stats.pending,
      icon: Clock,
      color: "amber"
    },
    {
      label: "Mes tâches privées",
      value: stats.privateOwn,
      icon: Lock,
      color: "blue"
    }
  ]

  return (
    <div className="stats-grid">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <div key={item.label} className={`stat-card stat-card-${item.color}`}>
            <div className="stat-icon">
              <Icon size={22} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default StatsCards
