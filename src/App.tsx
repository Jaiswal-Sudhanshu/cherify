import { useState, useEffect, useCallback } from 'react';
import type { AsciiSettings } from './types';
import { PRESETS } from './types';
import { generateAscii } from './utils/ascii';
import type { AsciiResult } from './utils/ascii';
import { ImageUploader } from './components/ImageUploader';
import { Controls } from './components/Controls';
import { AsciiOutput } from './components/AsciiOutput';
import { Terminal, Moon, Sun, RefreshCw } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [settings, setSettings] = useState<AsciiSettings>(PRESETS.standard);
  const [activePreset, setActivePreset] = useState<string | null>('standard');
  
  const [imageSource, setImageSource] = useState<string | null>(null);
  const [result, setResult] = useState<AsciiResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageSource(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const processImage = useCallback(async () => {
    if (!imageSource) return;
    setIsProcessing(true);
    try {
      const asciiResult = await generateAscii(imageSource, settings);
      setResult(asciiResult);
    } catch (error) {
      console.error('Failed to generate ASCII', error);
      // Fallback or error state handling could go here
    } finally {
      setIsProcessing(false);
    }
  }, [imageSource, settings]);

  useEffect(() => {
    // Debounce processing so it doesn't lag while dragging sliders
    const timeout = setTimeout(() => {
      if (imageSource) {
        processImage();
      }
    }, 150);
    return () => clearTimeout(timeout);
  }, [imageSource, settings, processImage]);

  const handlePresetSelect = (presetKey: keyof typeof PRESETS) => {
    setActivePreset(presetKey);
    setSettings(PRESETS[presetKey]);
  };

  const clearImage = () => {
    setImageSource(null);
    setResult(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-title">
          <Terminal size={24} color="var(--accent-color)" />
          <span>Cherify</span>
        </div>
        <div className="header-actions">
          {imageSource && (
            <button className="btn-secondary" onClick={clearImage}>
              <RefreshCw size={16} /> New Image
            </button>
          )}
          <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <Controls 
          settings={settings} 
          setSettings={setSettings} 
          onPresetSelect={handlePresetSelect}
          activePreset={activePreset}
        />
        
        <div className="workspace">
          {!imageSource ? (
            <div className="panel" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ maxWidth: '600px', width: '100%' }}>
                <ImageUploader onImageSelect={handleImageSelect} />
              </div>
            </div>
          ) : (
            <AsciiOutput 
              result={result} 
              settings={settings} 
              isLoading={isProcessing} 
            />
          )}
        </div>
      </main>

      <footer className="footer">
        Created by <a href="https://github.com/Jaiswal-Sudhanshu" target="_blank" rel="noopener noreferrer">SUDHANSHU JAISWAL</a>
      </footer>
    </div>
  );
}

export default App;
