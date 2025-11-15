import React from 'react';
import { useAuth } from '../../firebase/auth';
import useFirestoreCollection from '../../hooks/useFirestoreCollection';
import CreatePost from './CreatePost';
import Post from './Post';
import LoadingSpinner from '../ui/LoadingSpinner';

const CampusFeed = () => {
  const { appId } = useAuth();
  const feedPath = `artifacts/${appId}/public/campus-posts`;
  const { data: posts, loading, error } = useFirestoreCollection(feedPath);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-white">Campus Feed</h2>
      <CreatePost collectionPath={feedPath} />
      
      {loading && <LoadingSpinner />}
      {error && <p className="text-red-400">{error}</p>}
      
      <div className="space-y-4">
        {posts.map(post => <Post key={post.id} post={post} />)}
      </div>
    </div>
  );
};

export default CampusFeed;
