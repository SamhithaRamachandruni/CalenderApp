import React, { useState, useMemo } from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isToday,
  addMonths,
  subMonths,
  isSameDay,
  parseISO,
  isWithinInterval,
  parse
} from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, AlertTriangle, Plus } from 'lucide-react';

const Calendar = ({ events = [], onEventClick, onAddEvent }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Get calendar days for the current month
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    return eachDayOfInterval({ start: startDate, end: endDate });
  }, [currentDate]);

  // Helper function to check if two time ranges overlap
  const timeRangesOverlap = (start1, end1, start2, end2) => {
    const parseTime = (timeStr) => {
      const [hours, minutes] = timeStr.split(':').map(Number);
      return hours * 60 + minutes;
    };

    const s1 = parseTime(start1);
    const e1 = parseTime(end1);
    const s2 = parseTime(start2);
    const e2 = parseTime(end2);

    return s1 < e2 && s2 < e1;
  };

  // Get events for a specific date
  const getEventsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayEvents = events.filter(event => event.date === dateStr);
    
    // Check for conflicts
    const eventsWithConflicts = dayEvents.map(event => {
      const conflicts = dayEvents.filter(otherEvent => 
        otherEvent.id !== event.id && 
        timeRangesOverlap(event.startTime, event.endTime, otherEvent.startTime, otherEvent.endTime)
      );
      
      return {
        ...event,
        hasConflict: conflicts.length > 0,
        conflictsWith: conflicts
      };
    });

    return eventsWithConflicts.sort((a, b) => {
      const timeA = a.startTime.split(':').map(Number);
      const timeB = b.startTime.split(':').map(Number);
      return (timeA[0] * 60 + timeA[1]) - (timeB[0] * 60 + timeB[1]);
    });
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => 
      direction === 'next' ? addMonths(prev, 1) : subMonths(prev, 1)
    );
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleDateClick = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    onAddEvent(dateStr);
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Calendar Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 rounded-lg hover:bg-white/20 transition-colors duration-200 group"
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          
          <div className="flex items-center space-x-3">
            <CalendarIcon className="w-8 h-8" />
            <div className="text-center">
              <h2 className="text-2xl font-bold">
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <p className="text-blue-100 text-sm">
                {format(new Date(), 'EEEE, MMMM d, yyyy')}
              </p>
            </div>
          </div>
          
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 rounded-lg hover:bg-white/20 transition-colors duration-200 group"
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      {/* Week Days Header */}
      <div className="grid grid-cols-7 bg-gray-50 border-b">
        {weekDays.map(day => (
          <div key={day} className="p-4 text-center font-semibold text-gray-700">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="calendar-grid">
        {calendarDays.map((day, index) => {
          const dayEvents = getEventsForDate(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isTodayDate = isToday(day);
          const hasConflicts = dayEvents.some(event => event.hasConflict);

          return (
            <div
              key={day.toISOString()}
              className={`calendar-cell p-3 relative group ${
                !isCurrentMonth ? 'opacity-40' : ''
              } ${isTodayDate ? 'bg-blue-50 border-2 border-blue-200' : ''}`}
            >
              {/* Add Event Button (visible on hover) */}
              <button
                onClick={() => handleDateClick(day)}
                className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-blue-500 text-white rounded-full hover:bg-blue-600"
                title="Add event"
              >
                <Plus className="w-3 h-3" />
              </button>

              {/* Date Number */}
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-sm font-semibold cursor-pointer hover:bg-gray-100 px-2 py-1 rounded ${
                    isTodayDate
                      ? 'bg-blue-500 text-white w-7 h-7 rounded-full flex items-center justify-center'
                      : isCurrentMonth
                      ? 'text-gray-900'
                      : 'text-gray-400'
                  }`}
                  onClick={() => handleDateClick(day)}
                  title="Click to add event"
                >
                  {format(day, 'd')}
                </span>
                
                {hasConflicts && (
                  <div className="conflict-indicator" title="Scheduling conflicts detected">
                    <AlertTriangle className="w-2 h-2 text-white" />
                  </div>
                )}
              </div>

              {/* Events */}
              <div className="space-y-1 max-h-20 overflow-y-auto scrollbar-hide">
                {dayEvents.slice(0, 3).map((event, eventIndex) => (
                  <div
                    key={event.id}
                    className={`event-item cursor-pointer ${
                      event.hasConflict ? 'ring-2 ring-red-300' : ''
                    }`}
                    style={{ backgroundColor: event.color }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick(event);
                    }}
                    title={`${event.title} (${formatTime(event.startTime)} - ${formatTime(event.endTime)})${
                      event.hasConflict ? ' - Has conflicts!' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="truncate flex-1">
                        {formatTime(event.startTime)} {event.title}
                      </span>
                      {event.hasConflict && (
                        <AlertTriangle className="w-3 h-3 ml-1 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                ))}
                
                {dayEvents.length > 3 && (
                  <div 
                    className="text-xs text-gray-500 text-center py-1 cursor-pointer hover:bg-gray-100 rounded"
                    onClick={() => handleDateClick(day)}
                  >
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="bg-gray-50 p-4 border-t">
        <div className="flex flex-wrap items-center justify-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Today</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span>Conflicts</span>
          </div>
          <div className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Click date/+ to add events</span>
          </div>
          <div className="flex items-center space-x-2">
            <CalendarIcon className="w-4 h-4" />
            <span>Click events for details</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;