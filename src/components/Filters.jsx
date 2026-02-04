import { features, difficulties } from '../data/trails';

function Filters({ filters, onFilterChange }) {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const toggleFeature = (featureId) => {
    const currentFeatures = filters.features || [];
    const newFeatures = currentFeatures.includes(featureId)
      ? currentFeatures.filter(f => f !== featureId)
      : [...currentFeatures, featureId];
    handleChange('features', newFeatures);
  };

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h2>Find Your Trail</h2>
        <p>Filter by your preferences</p>
      </div>

      <div className="filters-grid">
        {/* Activity Type */}
        <div className="filter-group">
          <label className="filter-label">Activity Type</label>
          <div className="button-group">
            <button
              className={`filter-button ${filters.type === 'all' ? 'active' : ''}`}
              onClick={() => handleChange('type', 'all')}
            >
              All
            </button>
            <button
              className={`filter-button ${filters.type === 'hike' ? 'active' : ''}`}
              onClick={() => handleChange('type', 'hike')}
            >
              🥾 Hikes
            </button>
            <button
              className={`filter-button ${filters.type === 'run' ? 'active' : ''}`}
              onClick={() => handleChange('type', 'run')}
            >
              🏃 Runs
            </button>
          </div>
        </div>

        {/* Difficulty */}
        <div className="filter-group">
          <label className="filter-label">Difficulty</label>
          <div className="button-group">
            <button
              className={`filter-button ${filters.difficulty === 'all' ? 'active' : ''}`}
              onClick={() => handleChange('difficulty', 'all')}
            >
              All
            </button>
            {difficulties.map(diff => (
              <button
                key={diff.id}
                className={`filter-button ${filters.difficulty === diff.id ? 'active' : ''}`}
                onClick={() => handleChange('difficulty', diff.id)}
                style={filters.difficulty === diff.id ? { backgroundColor: diff.color, borderColor: diff.color } : {}}
              >
                {diff.label}
              </button>
            ))}
          </div>
        </div>

        {/* Distance Range */}
        <div className="filter-group">
          <label className="filter-label">
            Max Distance: {filters.maxDistance} miles
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={filters.maxDistance}
            onChange={(e) => handleChange('maxDistance', parseInt(e.target.value))}
            className="range-slider"
          />
          <div className="range-labels">
            <span>1 mi</span>
            <span>15 mi</span>
          </div>
        </div>

        {/* Drive Time */}
        <div className="filter-group">
          <label className="filter-label">
            Max Drive Time: {filters.maxDriveTime} minutes
          </label>
          <input
            type="range"
            min="10"
            max="120"
            step="5"
            value={filters.maxDriveTime}
            onChange={(e) => handleChange('maxDriveTime', parseInt(e.target.value))}
            className="range-slider"
          />
          <div className="range-labels">
            <span>10 min</span>
            <span>2 hours</span>
          </div>
        </div>

        {/* Elevation Gain */}
        <div className="filter-group">
          <label className="filter-label">
            Max Elevation Gain: {filters.maxElevation.toLocaleString()} ft
          </label>
          <input
            type="range"
            min="0"
            max="4000"
            step="100"
            value={filters.maxElevation}
            onChange={(e) => handleChange('maxElevation', parseInt(e.target.value))}
            className="range-slider"
          />
          <div className="range-labels">
            <span>Flat</span>
            <span>4,000 ft</span>
          </div>
        </div>

        {/* Features */}
        <div className="filter-group features-group">
          <label className="filter-label">Features</label>
          <div className="features-grid">
            {features.map(feature => (
              <button
                key={feature.id}
                className={`feature-button ${(filters.features || []).includes(feature.id) ? 'active' : ''}`}
                onClick={() => toggleFeature(feature.id)}
              >
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-name">{feature.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        className="clear-filters-button"
        onClick={() => onFilterChange({
          type: 'all',
          difficulty: 'all',
          maxDistance: 15,
          maxDriveTime: 120,
          maxElevation: 4000,
          features: []
        })}
      >
        Clear All Filters
      </button>
    </div>
  );
}

export default Filters;
