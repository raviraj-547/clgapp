import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../firebase/auth';
import { db } from '../firebase/config';

// A reusable hook to fetch real-time data from a collection.
const useFirestoreCollection = (collectionPath) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthReady, userId } = useAuth();

  useEffect(() => {
    // Guard clause: Don't query until auth is ready and we have a user.
    if (!isAuthReady || !userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    
    // Set up the real-time listener
    const unsubscribe = onSnapshot(
      collection(db, collectionPath),
      (snapshot) => {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Sort by timestamp, newest first
        docs.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        setData(docs);
        setLoading(false);
      },
      (err) => {
        console.error("Firestore Error:", err);
        setError("Could not fetch data.");
        setLoading(false);
      }
    );

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, [collectionPath, isAuthReady, userId]); // Re-run if path or auth state changes

  return { data, loading, error };
};

export default useFirestoreCollection;
