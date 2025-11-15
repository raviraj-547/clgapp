import React from 'react';

const Post = ({ post }) => {
  const { content, imageUrl, authorEmail, createdAt } = post;
  
  // Format the email and time
  const authorName = authorEmail ? authorEmail.split('@')[0] : "Anonymous";
  const postTime = createdAt ? createdAt.toDate().toLocaleString() : "just now";
  
  return (
    <div className="bg-gray-800 rounded-lg shadow overflow-hidden">
      <div className="p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
            {authorName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-white">{authorName}</p>
            <p className="text-xs text-gray-400">{postTime}</p>
          </div>
        </div>
        
        <p className="mt-4 text-gray-200 whitespace-pre-wrap">{content}</p>
      </div>
      
      {imageUrl && (
        <div className="bg-gray-700">
          <img 
            src={imageUrl} 
            alt="Post attachment" 
            className="w-full max-h-[500px] object-contain" 
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
};

export default Post;
