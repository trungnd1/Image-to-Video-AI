
import React from 'react';

interface VideoPlayerProps {
  src: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-2xl shadow-xl">
       <h2 className="text-2xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">Your Video is Ready!</h2>
      <video
        controls
        src={src}
        className="w-full rounded-lg"
        autoPlay
        loop
        muted
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;
