
import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  disabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, disabled }) => {
  return (
    <div>
      <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
        2. Describe the Video You Want to Create
      </label>
      <textarea
        id="prompt"
        rows={4}
        className="block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm text-white placeholder-gray-400 disabled:opacity-50"
        placeholder="e.g., 'A cinematic shot of the car driving through a neon-lit city at night, rain on the windshield.'"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        disabled={disabled}
      />
    </div>
  );
};

export default PromptInput;
