import type { Dispatch, SetStateAction } from 'react';
import type { AsciiSettings } from '../types';
import { PRESETS } from '../types';
import { Sliders, Type, Settings2, Palette } from 'lucide-react';

interface Props {
  settings: AsciiSettings;
  setSettings: Dispatch<SetStateAction<AsciiSettings>>;
  onPresetSelect: (preset: keyof typeof PRESETS) => void;
  activePreset: string | null;
}

export function Controls({ settings, setSettings, onPresetSelect, activePreset }: Props) {
  const handleChange = (key: keyof AsciiSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="panel controls-sidebar">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Settings2 size={18} />
          <h3 style={{ fontSize: '1.125rem' }}>Presets</h3>
        </div>
        <div className="presets-grid">
          {Object.entries(PRESETS).map(([key, preset]) => (
            <button
              key={key}
              className={`preset-btn ${activePreset === key ? 'active' : ''}`}
              onClick={() => onPresetSelect(key as keyof typeof PRESETS)}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }} />

      <div className="control-group">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Type size={18} />
          <h3 style={{ fontSize: '1rem' }}>Characters</h3>
        </div>
        
        <label className="control-label">Character Set</label>
        <input
          type="text"
          className="input-text"
          value={settings.characterSet}
          onChange={(e) => handleChange('characterSet', e.target.value)}
        />

        <div className="control-label" style={{ marginTop: '0.5rem' }}>
          <span>Invert Characters</span>
          <div className="toggle-container" onClick={() => handleChange('invert', !settings.invert)}>
            <div className={`toggle-switch ${settings.invert ? 'on' : ''}`}>
              <div className="toggle-thumb" />
            </div>
          </div>
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }} />

      <div className="control-group">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Sliders size={18} />
          <h3 style={{ fontSize: '1rem' }}>Adjustments</h3>
        </div>

        <div className="control-label">
          <span>Width (Resolution)</span>
          <span className="value">{settings.outputWidth}px</span>
        </div>
        <input
          type="range"
          min="50"
          max="500"
          value={settings.outputWidth}
          onChange={(e) => handleChange('outputWidth', parseInt(e.target.value))}
        />

        <div className="control-label" style={{ marginTop: '0.5rem' }}>
          <span>Contrast</span>
          <span className="value">{settings.contrast}</span>
        </div>
        <input
          type="range"
          min="-100"
          max="100"
          value={settings.contrast}
          onChange={(e) => handleChange('contrast', parseInt(e.target.value))}
        />

        <div className="control-label" style={{ marginTop: '0.5rem' }}>
          <span>Brightness</span>
          <span className="value">{settings.brightness}</span>
        </div>
        <input
          type="range"
          min="-100"
          max="100"
          value={settings.brightness}
          onChange={(e) => handleChange('brightness', parseInt(e.target.value))}
        />

        <div className="control-label" style={{ marginTop: '0.5rem' }}>
          <span>Threshold</span>
          <span className="value">{settings.threshold === 0 ? 'Off' : settings.threshold}</span>
        </div>
        <input
          type="range"
          min="0"
          max="255"
          value={settings.threshold}
          onChange={(e) => handleChange('threshold', parseInt(e.target.value))}
        />
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }} />

      <div className="control-group">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Palette size={18} />
          <h3 style={{ fontSize: '1rem' }}>Appearance</h3>
        </div>

        <label className="control-label">Color Mode</label>
        <select
          value={settings.colorMode}
          onChange={(e) => handleChange('colorMode', e.target.value)}
        >
          <option value="monochrome">Monochrome</option>
          <option value="colored">Colored</option>
        </select>

        <div className="control-label" style={{ marginTop: '0.5rem' }}>
          <span>Font Size</span>
          <span className="value">{settings.fontSize}px</span>
        </div>
        <input
          type="range"
          min="2"
          max="24"
          value={settings.fontSize}
          onChange={(e) => handleChange('fontSize', parseInt(e.target.value))}
        />

        <div className="control-label" style={{ marginTop: '0.5rem' }}>
          <span>Line Spacing</span>
          <span className="value">{settings.lineSpacing}</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={settings.lineSpacing}
          onChange={(e) => handleChange('lineSpacing', parseFloat(e.target.value))}
        />
        
        <label className="control-label" style={{ marginTop: '0.5rem' }}>Background Color</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="color"
            style={{ width: '40px', height: '36px', padding: '0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            value={settings.backgroundColor}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
          />
          <input
            type="text"
            className="input-text"
            value={settings.backgroundColor}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
