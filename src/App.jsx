import { useState, useMemo } from 'react';
import { trails } from './data/trails';
import TrailCard from './components/TrailCard';
import Filters from './components/Filters';
import './App.css';

function App() {
  const [filters, setFilters] = useState({
    type: 'all',
    difficulty: 'all',
    maxDistance: 15,
    maxDriveTime: 120,
    maxElevation: 4000,
    features: []
  });

  const filteredTrails = useMemo(() => {
    return trails.filter(trail => {
      // Filter by type
      if (filters.type !== 'all' && trail.type !== filters.type) {
        return false;
      }

      // Filter by difficulty
      if (filters.difficulty !== 'all' && trail.difficulty !== filters.difficulty) {
        return false;
      }

      // Filter by distance
      if (trail.distance > filters.maxDistance) {
        return false;
      }

      // Filter by drive time
      if (trail.driveTime > filters.maxDriveTime) {
        return false;
      }

      // Filter by elevation
      if (trail.elevationGain > filters.maxElevation) {
        return false;
      }

      // Filter by features (trail must have ALL selected features)
      if (filters.features.length > 0) {
        const hasAllFeatures = filters.features.every(f => trail.features.includes(f));
        if (!hasAllFeatures) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Trail Finder</h1>
        <p className="tagline">Discover your next adventure</p>
      </header>

      <main className="app-main">
        <aside className="sidebar">
          <Filters filters={filters} onFilterChange={setFilters} />
        </aside>

        <section className="trails-section">
          <div className="trails-header">
            <h2>
              {filteredTrails.length} {filteredTrails.length === 1 ? 'Trail' : 'Trails'} Found
            </h2>
          </div>

          {filteredTrails.length === 0 ? (
            <div className="no-results">
              <span className="no-results-icon">🔍</span>
              <h3>No trails match your criteria</h3>
              <p>Try adjusting your filters to find more trails</p>
            </div>
          ) : (
            <div className="trails-grid">
              {filteredTrails.map(trail => (
                <TrailCard key={trail.id} trail={trail} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>Plan responsibly. Check trail conditions before heading out.</p>
      </footer>
    </div>
  );
}

export default App;
