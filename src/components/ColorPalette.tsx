import React from 'react';

interface ColorSwatchProps {
  name: string;
  color: string;
  textColor?: string;
  description: string;
}

const ColorSwatch: React.FC<ColorSwatchProps> = ({ name, color, textColor = 'text-vb-white', description }) => (
  <div className="flex flex-col gap-2">
    <div 
      className={`w-full h-24 rounded-lg shadow-lg ${color} flex items-end p-3`}
    >
      <p className={`font-medium ${textColor}`}>{name}</p>
    </div>
    <p className="text-sm text-vb-slate">{description}</p>
  </div>
);

const ColorPalette: React.FC = () => {
  const colors = [
    {
      name: 'Primary Blue',
      color: 'bg-vb-primary',
      description: 'Strong, energetic blue used in headers & buttons'
    },
    {
      name: 'Sky Blue',
      color: 'bg-vb-sky',
      textColor: 'text-vb-slate',
      description: 'Background gradients & overlays'
    },
    {
      name: 'Pure White',
      color: 'bg-vb-white',
      textColor: 'text-vb-slate',
      description: 'Clean background & text contrast'
    },
    {
      name: 'Slate Gray',
      color: 'bg-vb-slate',
      description: 'For sharp contrast in text'
    },
    {
      name: 'Light Gray',
      color: 'bg-vb-light',
      textColor: 'text-vb-slate',
      description: 'Soft accents and background texture'
    },
    {
      name: 'Skin Peach',
      color: 'bg-vb-peach',
      textColor: 'text-vb-slate',
      description: 'Skin tones (used in human elements)'
    },
    {
      name: 'Deep Black',
      color: 'bg-vb-black',
      description: 'For logo and icon depth/shadows'
    }
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-vb-sky/10 to-vb-white">
      <h1 className="text-3xl font-bold text-vb-primary mb-8">VB Groups Color Palette</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {colors.map((color) => (
          <ColorSwatch
            key={color.name}
            name={color.name}
            color={color.color}
            textColor={color.textColor}
            description={color.description}
          />
        ))}
      </div>

      {/* Usage Examples */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-vb-slate mb-6">Usage Examples</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Buttons */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-vb-slate">Buttons</h3>
            <button className="px-6 py-2 bg-vb-primary text-vb-white rounded-lg hover:bg-vb-primary/90 transition-colors">
              Primary Button
            </button>
            <button className="px-6 py-2 border-2 border-vb-primary text-vb-primary rounded-lg hover:bg-vb-primary/10 transition-colors ml-4">
              Secondary Button
            </button>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-vb-slate">Cards</h3>
            <div className="bg-vb-white p-6 rounded-lg shadow-lg border border-vb-light">
              <h4 className="text-vb-primary font-medium">Card Title</h4>
              <p className="text-vb-slate mt-2">Sample card content with VB Groups colors.</p>
            </div>
          </div>

          {/* Gradients */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-vb-slate">Gradients</h3>
            <div className="h-24 bg-gradient-to-r from-vb-primary to-vb-sky rounded-lg"></div>
          </div>

          {/* Text Styles */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-vb-slate">Typography</h3>
            <div className="space-y-2">
              <p className="text-vb-primary font-bold">Primary Text</p>
              <p className="text-vb-slate">Body Text</p>
              <p className="text-vb-slate/60">Muted Text</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPalette; 