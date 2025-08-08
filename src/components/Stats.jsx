import React from 'react';

const Stats = ({ totalEvents, conflicts }) => {
  return (
    <div className="text-center mt-6 text-white/80">
      <p>
        Total Events: <span className="font-semibold">{totalEvents}</span> | 
        Conflicts: <span className={`font-semibold ${conflicts > 0 ? 'text-red-300' : 'text-green-300'}`}>
          {conflicts}
        </span>
      </p>
    </div>
  );
};

export default Stats;