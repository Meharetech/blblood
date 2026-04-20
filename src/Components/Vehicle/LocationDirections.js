import React from 'react';
import { Navigation } from 'lucide-react';

/**
 * Component for showing directions button if coordinates are available
 * @param {Object} props - Component props
 * @param {Object} props.coordinates - Location coordinates with latitude and longitude
 * @returns {JSX.Element|null} - Direction button or null if coordinates not available
 */
const LocationDirections = ({ coordinates }) => {
  if (!coordinates || !coordinates.latitude || !coordinates.longitude) {
    return null;
  }
  
  return (
    <div className="mt-2">
      <a 
        href={`https://www.google.com/maps/dir/?api=1&destination=${coordinates.latitude},${coordinates.longitude}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
      >
        <Navigation className="mr-1 h-3 w-3" />
        Get Directions
      </a>
    </div>
  );
};

export default LocationDirections;
