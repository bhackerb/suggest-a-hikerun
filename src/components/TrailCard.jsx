import { features as featureData, difficulties } from '../data/trails';

function TrailCard({ trail }) {
  const difficultyInfo = difficulties.find(d => d.id === trail.difficulty);

  const getGoogleMapsUrl = () => {
    const destination = encodeURIComponent(trail.trailheadAddress);
    return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
  };

  const getFeatureIcon = (featureId) => {
    const feature = featureData.find(f => f.id === featureId);
    return feature ? feature.icon : '';
  };

  const getFeatureLabel = (featureId) => {
    const feature = featureData.find(f => f.id === featureId);
    return feature ? feature.label : featureId;
  };

  return (
    <div className="trail-card">
      <div className="trail-image-container">
        <img
          src={trail.image}
          alt={trail.name}
          className="trail-image"
          loading="lazy"
        />
        <span className={`trail-type-badge ${trail.type}`}>
          {trail.type === 'hike' ? '🥾 Hike' : '🏃 Run'}
        </span>
        <span
          className="trail-difficulty-badge"
          style={{ backgroundColor: difficultyInfo?.color || '#666' }}
        >
          {difficultyInfo?.label || trail.difficulty}
        </span>
      </div>

      <div className="trail-content">
        <h3 className="trail-name">{trail.name}</h3>

        <div className="trail-stats">
          <div className="stat">
            <span className="stat-icon">📏</span>
            <span className="stat-value">{trail.distance} mi</span>
          </div>
          <div className="stat">
            <span className="stat-icon">⛰️</span>
            <span className="stat-value">{trail.elevationGain} ft</span>
          </div>
          <div className="stat">
            <span className="stat-icon">⏱️</span>
            <span className="stat-value">{trail.estimatedTime}</span>
          </div>
          <div className="stat">
            <span className="stat-icon">🚗</span>
            <span className="stat-value">{trail.driveTime} min drive</span>
          </div>
        </div>

        <p className="trail-description">{trail.description}</p>

        <div className="trail-features">
          {trail.features.map(feature => (
            <span key={feature} className="feature-tag" title={getFeatureLabel(feature)}>
              {getFeatureIcon(feature)} {getFeatureLabel(feature)}
            </span>
          ))}
        </div>

        <div className="trail-actions">
          <a
            href={getGoogleMapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="directions-button"
          >
            <span className="button-icon">🗺️</span>
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
}

export default TrailCard;
