import { MapPin } from 'lucide-react';
import './LocationPrompt.css';

const LocationPrompt = ({ error, onRetry }) => {
  return (
    <div className="location-prompt">
      <div className="location-prompt-icon">
        <MapPin size={40} />
      </div>
      <h3>Location Access Required</h3>
      <p>{error || 'Please enable location to view nearby shops.'}</p>
      <button className="btn btn-primary" onClick={onRetry}>
        <MapPin size={16} />
        Enable Location
      </button>
    </div>
  );
};

export default LocationPrompt;
