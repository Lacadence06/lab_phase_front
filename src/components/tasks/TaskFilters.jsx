import { Search, X } from "lucide-react"
import "./TaskFilters.css"

const TaskFilters = ({ filters, setFilters }) => {
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters({
      searchTitle: "",
      searchDescription: "",
      status: "all",
      visibility: "all",
      sortByDueDate: "none"
    })
  }

  const hasActiveFilters =
    filters.searchTitle ||
    filters.searchDescription ||
    filters.status !== "all" ||
    filters.visibility !== "all" ||
    filters.sortByDueDate !== "none"

  return (
    <div className="filters-card">
      <div className="filters-row">
        <div className="input-with-icon filters-search">
          <Search size={16} className="icon-left" />
          <input
            type="text"
            className="form-input"
            placeholder="Rechercher dans le titre…"
            value={filters.searchTitle}
            onChange={(e) => updateFilter("searchTitle", e.target.value)}
          />
        </div>

        <div className="input-with-icon filters-search">
          <Search size={16} className="icon-left" />
          <input
            type="text"
            className="form-input"
            placeholder="Rechercher dans la description…"
            value={filters.searchDescription}
            onChange={(e) => updateFilter("searchDescription", e.target.value)}
          />
        </div>
      </div>

      <div className="filters-row">
        <div className="filter-group">
          <label className="form-label">Statut</label>
          <select
            className="form-select"
            value={filters.status}
            onChange={(e) => updateFilter("status", e.target.value)}
          >
            <option value="all">Tous</option>
            <option value="pending">En cours</option>
            <option value="completed">Terminées</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="form-label">Visibilité</label>
          <select
            className="form-select"
            value={filters.visibility}
            onChange={(e) => updateFilter("visibility", e.target.value)}
          >
            <option value="all">Toutes</option>
            <option value="public">Publiques</option>
            <option value="private">Privées</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="form-label">Tri par date limite</label>
          <select
            className="form-select"
            value={filters.sortByDueDate}
            onChange={(e) => updateFilter("sortByDueDate", e.target.value)}
          >
            <option value="none">Aucun</option>
            <option value="asc">Plus proche en premier</option>
            <option value="desc">Plus lointaine en premier</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost btn-sm filter-reset"
            onClick={resetFilters}
          >
            <X size={14} />
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  )
}

export default TaskFilters
