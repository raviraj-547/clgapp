import React from 'react';

const EventItem = ({ event }) => {
  const { title, location, description, eventTime, authorEmail } = event;
  
  const eventDate = eventTime ? eventTime.toDate() : null;
  const authorName = authorEmail ? authorEmail.split('@')[0] : "Campus";
  
  return (
    <div className="bg-gray-800 rounded-lg shadow overflow-hidden flex">
      {eventDate && (
        <div className="flex-shrink-0 p-4 text-center bg-blue-600 text-white w-24">
          <p className="text-sm font-medium uppercase">{eventDate.toLocaleString('default', { month: 'short' })}</p>
          <p className="text-3xl font-bold">{eventDate.getDate()}</p>
          <p className="text-sm">{eventDate.toLocaleString('default', { weekday: 'short' })}</p>
        </div>
      )}
      <div className="p-4">
        <h4 className="text-xl font-semibold text-white">{title}</h4>
        {eventDate && (
          <p className="text-sm text-blue-300">{eventDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} @ {location}</p>
        )}
        <p className="mt-2 text-sm text-gray-300">{description}</p>
        <p className="mt-2 text-xs text-gray-400">Posted by {authorName}</p>
      </div>
    </div>
  );
};

export default EventItem;
