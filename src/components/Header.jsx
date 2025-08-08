import React from 'react';
import { Plus, Download, Upload } from 'lucide-react';

const ActionButton = ({ onClick, children, className = "" }) => (
  <button
    onClick={onClick}
    className={`glassmorphism px-6 py-3 rounded-xl text-white font-semibold hover:bg-white/20 transition-all duration-200 flex items-center space-x-2 group ${className}`}
  >
    {children}
  </button>
);

const Header = ({ onAddEvent, onExportEvents, onImportEvents }) => {
  return (
    <div className="text-center mb-8">
      <h1 className="text-4xl font-bold text-white mb-2">
        Beautiful Calendar
      </h1>
      <p className="text-white/80 text-lg mb-4">
        Modern calendar with full event management
      </p>
      
      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <ActionButton onClick={onAddEvent}>
          <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span>Add Event</span>
        </ActionButton>
        
        <ActionButton onClick={onExportEvents}>
          <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span>Export Events</span>
        </ActionButton>
        
        <label className="glassmorphism px-6 py-3 rounded-xl text-white font-semibold hover:bg-white/20 transition-all duration-200 flex items-center space-x-2 group cursor-pointer">
          <Upload className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span>Import Events</span>
          <input
            type="file"
            accept=".json"
            onChange={onImportEvents}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
};

export default Header;