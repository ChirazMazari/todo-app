function Filters({ currentFilter, onFilterChange, remainingCount }) {
  return (
    <div className="filters">
      <div className="filter-buttons">
        <button
          className={currentFilter === 'toutes' ? 'active' : ''}
          onClick={() => onFilterChange('toutes')}
        >
          Toutes
        </button>
        <button
          className={currentFilter === 'encours' ? 'active' : ''}
          onClick={() => onFilterChange('encours')}
        >
          En cours
        </button>
        <button
          className={currentFilter === 'terminees' ? 'active' : ''}
          onClick={() => onFilterChange('terminees')}
        >
          Terminées
        </button>
      </div>

      <div className="counter">
        {remainingCount} tâche{remainingCount !== 1 ? 's' : ''} restante
        {remainingCount !== 1 ? 's' : ''}
      </div>
    </div>
  );
}

export default Filters;