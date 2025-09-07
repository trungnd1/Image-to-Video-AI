
import React from 'react';
import { useAuth } from './Auth';

const FilmReelIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 4h.01M5 20h.01M4 9h.01M4 15h.01M20 9h-.01M20 15h-.01M19 4h-.01M19 20h-.01" />
  </svg>
);

const GoogleIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-3" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path>
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.012 35.24 44 30.027 44 24c0-1.341-.138-2.65-.389-3.917z"></path>
    </svg>
);

const UserProfile: React.FC = () => {
    const { user, logout } = useAuth();
    if (!user) return null;
    return (
        <div className="flex items-center gap-3">
            <img src={user.picture} alt={user.name} className="w-10 h-10 rounded-full border-2 border-gray-600" />
            <button
                onClick={logout}
                className="px-3 py-1.5 text-sm font-medium text-gray-300 bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
                aria-label="Logout"
            >
                Logout
            </button>
        </div>
    );
}

const LoginButton: React.FC = () => {
    const { login } = useAuth();
    return (
        <button
            onClick={login}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-gray-800 bg-white hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transition-colors"
        >
            <GoogleIcon />
            Sign in with Google
        </button>
    );
};

const Header: React.FC = () => {
  const { user } = useAuth();
  return (
    <header className="relative py-4">
      <div className="absolute top-4 right-0 z-10">
        {user ? <UserProfile /> : <LoginButton />}
      </div>
      <div className="text-center">
        <div className="flex items-center justify-center gap-4 mb-2">
          <FilmReelIcon />
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
            Image to Video AI
          </h1>
        </div>
        <p className="text-lg text-gray-400">
          Bring your static images to life. Describe a scene, and let AI create a video.
        </p>
      </div>
    </header>
  );
};

export default Header;
