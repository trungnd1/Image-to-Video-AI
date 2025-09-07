
import React, { useState, useEffect, useCallback } from 'react';
import { generateVideoFromImage } from './services/geminiService';
import { AppState } from './types';
import { LOADING_MESSAGES } from './constants';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PromptInput from './components/PromptInput';
import GenerateButton from './components/GenerateButton';
import LoadingDisplay from './components/LoadingDisplay';
import VideoPlayer from './components/VideoPlayer';
import ErrorDisplay from './components/ErrorDisplay';
import Footer from './components/Footer';
import { AuthProvider } from './components/Auth';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imageBase64s, setImageBase64s] = useState<string[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>(LOADING_MESSAGES[0]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (appState === AppState.GENERATING) {
      interval = setInterval(() => {
        setLoadingMessage(prev => {
          const currentIndex = LOADING_MESSAGES.indexOf(prev);
          const nextIndex = (currentIndex + 1) % LOADING_MESSAGES.length;
          return LOADING_MESSAGES[nextIndex];
        });
      }, 3000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [appState]);

  const handleImagesUpload = useCallback((files: File[], base64s: string[]) => {
    setImageFiles(prev => [...prev, ...files]);
    setImageBase64s(prevBase64s => {
        const newArray = [...prevBase64s, ...base64s];
        // If nothing was selected before, select the first image in the list.
        if (selectedImageIndex === null && newArray.length > 0) {
            setSelectedImageIndex(0);
        }
        return newArray;
    });
    setAppState(AppState.IDLE);
    setVideoUrl(null);
    setError(null);
  }, [selectedImageIndex]);
  
  const handleImageRemove = useCallback((indexToRemove: number) => {
      setImageFiles(prev => prev.filter((_, i) => i !== indexToRemove));
      setImageBase64s(prev => prev.filter((_, i) => i !== indexToRemove));

      setSelectedImageIndex(prevIndex => {
          if (prevIndex === null) return null;
          if (prevIndex === indexToRemove) {
              const newLength = imageBase64s.length - 1;
              return newLength > 0 ? 0 : null; // Select first or clear selection
          }
          if (prevIndex > indexToRemove) {
              return prevIndex - 1; // Adjust index down
          }
          return prevIndex;
      });
  }, [imageBase64s.length]);

  const handleImageSelect = useCallback((index: number) => {
    setSelectedImageIndex(index);
  }, []);


  const handleGenerateVideo = async () => {
    if (selectedImageIndex === null || !prompt) {
      setError("Please select an image and provide a prompt.");
      return;
    }
    
    const imageFile = imageFiles[selectedImageIndex];
    const imageBase64 = imageBase64s[selectedImageIndex];


    setAppState(AppState.GENERATING);
    setError(null);
    setVideoUrl(null);

    try {
      const { data, mimeType } = {
          data: imageBase64.split(',')[1],
          mimeType: imageFile.type,
      }
      const generatedVideoUrl = await generateVideoFromImage(data, mimeType, prompt);
      setVideoUrl(generatedVideoUrl);
      setAppState(AppState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during video generation.");
      setAppState(AppState.ERROR);
    }
  };
  
  const handleReset = () => {
    setAppState(AppState.IDLE);
    setImageFiles([]);
    setImageBase64s([]);
    setSelectedImageIndex(null);
    setPrompt('');
    setVideoUrl(null);
    setError(null);
  };

  const isGenerating = appState === AppState.GENERATING;

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
        <div className="w-full max-w-3xl">
          <Header />
          <main className="mt-8 space-y-8">
            {appState !== AppState.SUCCESS && appState !== AppState.GENERATING && (
              <div className="p-8 bg-gray-800 rounded-2xl shadow-xl transition-all duration-300 ease-in-out">
                <div className="space-y-6">
                  <ImageUploader 
                    onImagesUpload={handleImagesUpload} 
                    onImageRemove={handleImageRemove}
                    onImageSelect={handleImageSelect}
                    imagePreviews={imageBase64s}
                    selectedIndex={selectedImageIndex}
                  />
                  <PromptInput prompt={prompt} setPrompt={setPrompt} disabled={isGenerating} />
                </div>
              </div>
            )}

            {appState === AppState.GENERATING && <LoadingDisplay message={loadingMessage} />}
            {error && <ErrorDisplay message={error} onRetry={handleGenerateVideo} />}
            {videoUrl && appState === AppState.SUCCESS && <VideoPlayer src={videoUrl} />}
            
            <div className="flex justify-center mt-8">
              {appState === AppState.SUCCESS || appState === AppState.ERROR ? (
                 <GenerateButton onClick={handleReset} text="Create Another Video" disabled={false} />
              ) : (
                 <GenerateButton onClick={handleGenerateVideo} text="Generate Video" disabled={selectedImageIndex === null || !prompt || isGenerating} />
              )}
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </AuthProvider>
  );
};

export default App;
