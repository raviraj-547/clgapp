import React from 'react';
import { useAuth } from '../../firebase/auth';
import useFirestoreCollection from '../../hooks/useFirestoreCollection';
import CreateEvent from './CreateEvent';
import EventItem from './EventItem';
import LoadingSpinner from '../ui/LoadingSpinner';

const EventsBoard = () => {
  const { appId } = useAuth();
  const eventsPath = `artifacts/${appId}/public/campus-events`;
  const { data: events, loading, error } = useFirestoreCollection(eventsPath);
  
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-white">Events Board</h2>
      <CreateEvent collectionPath={eventsPath} />
      
      {loading && <LoadingSpinner />}
      {error && <p className="text-red-400">{error}</p>}
      
      <div className="space-y-3">
        {events.map(event => <EventItem key={event.id} event={event} />)}
      </div>
    </div>
  );
};

export default EventsBoard;
