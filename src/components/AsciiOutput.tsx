import { useRef, useState } from 'react';
import type { AsciiResult } from '../utils/ascii';
import type { AsciiSettings } from '../types';
import { Download, Copy, Check } from 'lucide-react';
import { downloadFile } from '../utils/ascii';
import * as htmlToImage from 'html-to-image';

interface Props {
  result: AsciiResult | null;
  settings: AsciiSettings;
  isLoading: boolean;
}

export function AsciiOutput({ result, settings, isLoading }: Props) {
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const generateHTML = () => {
    if (!result) return '';
    const style = `
      body { background-color: ${settings.backgroundColor}; margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
      pre { font-family: monospace; font-size: ${settings.fontSize}px; line-height: ${settings.lineSpacing}; white-space: pre; }
    `;
    
    let content = '';
    if (settings.colorMode === 'colored') {
      content = result.lines.map(line => 
        line.chars.map(c => `<span style="color: ${c.color || 'inherit'}">${c.char === ' ' ? '&nbsp;' : c.char.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span>`).join('')
      ).join('<br/>');
    } else {
      content = result.text.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>').replace(/ /g, '&nbsp;');
    }

    return `<!DOCTYPE html><html><head><style>${style}</style></head><body><pre style="color: ${settings.colorMode === 'monochrome' ? 'inherit' : 'initial'}">${content}</pre></body></html>`;
  };

  const handleDownloadText = () => {
    if (!result) return;
    downloadFile(result.text, 'ascii-art.txt', 'text/plain');
  };

  const handleDownloadHtml = () => {
    if (!result) return;
    downloadFile(generateHTML(), 'ascii-art.html', 'text/html');
  };

  const handleDownloadImage = async (format: 'png' | 'svg') => {
    if (!contentRef.current) return;
    try {
      let dataUrl;
      if (format === 'png') {
        dataUrl = await htmlToImage.toPng(contentRef.current, { backgroundColor: settings.backgroundColor });
      } else {
        dataUrl = await htmlToImage.toSvg(contentRef.current, { backgroundColor: settings.backgroundColor });
      }
      
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `ascii-art.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error(`Failed to download ${format}`, err);
    }
  };

  return (
    <div className="panel output-container">
      <div className="output-header">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Preview</h2>
        <div className="output-actions">
          <button className="btn-secondary" onClick={handleCopy} disabled={!result || isLoading}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button className="btn-secondary" onClick={handleDownloadText} disabled={!result || isLoading}>
            <Download size={16} /> TXT
          </button>
          <button className="btn-secondary" onClick={handleDownloadHtml} disabled={!result || isLoading}>
            <Download size={16} /> HTML
          </button>
          <button className="btn-secondary" onClick={() => handleDownloadImage('png')} disabled={!result || isLoading}>
            <Download size={16} /> PNG
          </button>
          <button className="btn-secondary" onClick={() => handleDownloadImage('svg')} disabled={!result || isLoading}>
            <Download size={16} /> SVG
          </button>
        </div>
      </div>

      <div className="ascii-wrapper" style={{ backgroundColor: settings.backgroundColor }} ref={containerRef}>
        {isLoading && (
          <div className="loading-overlay">
            <div className="spinner" />
            <div style={{ marginTop: '1rem', fontWeight: '500' }}>Processing image...</div>
          </div>
        )}
        
        {!result && !isLoading && (
          <div style={{ color: 'var(--text-secondary)' }}>
            Upload an image to see the ASCII output here.
          </div>
        )}

        {result && (
          <div 
            ref={contentRef}
            className="ascii-content"
            style={{ 
              fontSize: `${settings.fontSize}px`,
              lineHeight: settings.lineSpacing,
              color: settings.colorMode === 'monochrome' ? (settings.invert ? '#fff' : '#000') : 'inherit',
              padding: '1rem',
              backgroundColor: settings.backgroundColor
            }}
          >
            {settings.colorMode === 'monochrome' ? (
              result.text
            ) : (
              result.lines.map((line, i) => (
                <div key={i} className="ascii-row">
                  {line.chars.map((char, j) => (
                    <span 
                      key={j} 
                      className="ascii-char"
                      style={{ color: char.color }}
                    >
                      {char.char}
                    </span>
                  ))}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
