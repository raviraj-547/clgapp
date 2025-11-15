import React, { useState, useRef } from 'react';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { useAuth } from '../../firebase/auth';
import { db, storage } from '../../firebase/config';
import Modal from '../ui/Modal';

const CreatePost = ({ collectionPath }) => {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user, appId } = useAuth();
  const fileInputRef = useRef();

  if (!user) {
    return null;
  }

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !image) {
      setError("Post can't be empty.");
      return;
    }

    setLoading(true);
    setError(null);
    setUploadProgress(0);

    try {
      if (image) {
        // --- 1. Upload Image ---
        const storageRef = ref(storage, `images/${appId}/${Date.now()}_${image.name}`);
        const uploadTask = uploadBytesResumable(storageRef, image);

        uploadTask.on('state_changed',
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            setUploadProgress(progress);
          },
          (err) => {
            console.error("Upload Error:", err);
            throw new Error("Image upload failed.");
          },
          async () => {
            // --- 2. Get URL and Save Post ---
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            await savePost(downloadURL);
          }
        );
      } else {
        // --- Save Post (Text Only) ---
        await savePost(null);
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const savePost = async (imageURL) => {
    await addDoc(collection(db, collectionPath), {
      content: content,
      imageUrl: imageURL,
      authorEmail: user.email, // Use email for display
      authorId: user.uid,
      createdAt: Timestamp.now(),
    });

    // Reset form
    setContent("");
    setImage(null);
    setUploadProgress(0);
    setLoading(false);
    if(fileInputRef.current) fileInputRef.current.value = "";
  };
  
  // Get a display name from the email (e.g., "jaideep" from "jaideep@cgc.edu.in")
  const authorName = user.email.split('@')[0];

  return (
    <>
      {error && <Modal message={error} onClose={() => setError(null)} />}
      <div className="p-4 bg-gray-800 rounded-lg shadow">
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="3"
            placeholder={`What's on your mind, ${authorName}?`}
          ></textarea>
          
          <div className="flex justify-between items-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
              className="text-sm text-gray-400
                         file:mr-4 file:py-2 file:px-4
                         file:rounded-full file:border-0
                         file:text-sm file:font-semibold
                         file:bg-blue-50 file:text-blue-700
                         hover:file:bg-blue-100"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 disabled:opacity-50"
            >
              {loading ? "Posting..." : "Post"}
            </button>
          </div>
          
          {loading && uploadProgress > 0 && (
            <div className="w-full bg-gray-600 rounded-full h-2.5">
              <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
            </div>
          )}
        </form>
      </div>
    </>
  );
};

export default CreatePost;
