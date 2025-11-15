import React, { useState } from 'react';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { useAuth } from '../../firebase/auth';
import { db } from '../../firebase/config';
import Modal from '../ui/Modal';

const CreateEvent = ({ collectionPath }) => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Combine date and time into a single Timestamp
      const eventTimestamp = Timestamp.fromDate(new Date(`${date}T${time}`));

      await addDoc(collection(db, collectionPath), {
        title,
        location,
        description,
        eventTime: eventTimestamp,
        authorEmail: user.email,
        authorId: user.uid,
        createdAt: Timestamp.now(), // This is for sorting
      });

      // Reset form
      setTitle("");
      setLocation("");
      setDate("");
      setTime("");
      setDescription("");

    } catch (err) {
      console.error("Event creation error:", err);
      setError("Failed to create event. Please check date/time fields.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {error && <Modal message={error} onClose={() => setError(null)} />}
      <div className="p-4 bg-gray-800 rounded-lg shadow">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-lg font-medium text-white">Post a New Event</h3>
          
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event Title" required className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-white" />
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location (e.g., Main Audi)" required className="p-2 bg-gray-700 border border-gray-600 rounded-md text-white" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="p-2 bg-gray-700 border border-gray-600 rounded-md text-white" />
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required className="p-2 bg-gray-700 border border-gray-600 rounded-md text-white" />
          </div>
          
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Event Description (optional)" rows="2" className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-white"></textarea>
          
          <button type="submit" disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none disabled:opacity-50">
            {loading ? "Posting Event..." : "Post Event"}
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateEvent;
