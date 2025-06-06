import { useState, useRef, useEffect } from 'react';
import { X, Download, Share2, Copy } from 'lucide-react';

interface ShareCardProps {
  casualtyData: {
    gaza: {
      killed: {
        total: number;
        children: number;
        women: number;
      };
      injured: {
        total: number;
      };
    };
    westBank: {
      killed: {
        total: number;
      };
    };
    lastDailyUpdate: string;
  };
  onClose: () => void;
}

export default function ShareCard({ casualtyData, onClose }: ShareCardProps) {
  const [customText, setCustomText] = useState('Every number is a human life');
  const [isGenerating, setIsGenerating] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const generateCard = async () => {
    if (!canvasRef.current) return;
    
    setIsGenerating(true);
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas size for high quality
    canvas.width = 1200;
    canvas.height = 630; // Standard social media card ratio
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#1a1a1a');
    gradient.addColorStop(1, '#000000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add subtle grid pattern
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }
    
    // Title
    ctx.fillStyle = '#ff4444';
    ctx.font = 'bold 72px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HOW MANY?', canvas.width / 2, 120);
    
    // Subtitle
    ctx.fillStyle = '#ffffff';
    ctx.font = '32px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillText('Tech For Palestine Live Data', canvas.width / 2, 170);
    
    // Main statistics
    const stats = [
      { label: 'Gaza Deaths', value: casualtyData.gaza.killed.total.toLocaleString(), color: '#ff4444' },
      { label: 'Children Killed', value: casualtyData.gaza.killed.children.toLocaleString(), color: '#ff6666' },
      { label: 'West Bank Deaths', value: casualtyData.westBank.killed.total.toLocaleString(), color: '#ff8888' },
    ];
    
    let yPos = 280;
    stats.forEach((stat, index) => {
      // Stat value
      ctx.fillStyle = stat.color;
      ctx.font = 'bold 64px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(stat.value, 100, yPos);
      
      // Stat label
      ctx.fillStyle = '#cccccc';
      ctx.font = '28px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(stat.label, 100, yPos + 35);
      
      yPos += 100;
    });
    
    // Custom text overlay
    if (customText.trim()) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'italic 36px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      
      // Wrap text if too long
      const maxWidth = 800;
      const words = customText.split(' ');
      let line = '';
      let lineHeight = 45;
      let startY = 500;
      
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
          ctx.fillText(line, canvas.width / 2, startY);
          line = words[n] + ' ';
          startY += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, canvas.width / 2, startY);
    }
    
    // Data source attribution
    ctx.fillStyle = '#888888';
    ctx.font = '24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('data.techforpalestine.org', canvas.width - 50, canvas.height - 30);
    
    // Last updated
    ctx.textAlign = 'left';
    ctx.fillText(`Updated: ${new Date(casualtyData.lastDailyUpdate).toLocaleDateString()}`, 50, canvas.height - 30);
    
    setIsGenerating(false);
  };
  
  useEffect(() => {
    generateCard();
  }, [customText, casualtyData]);
  
  const downloadCard = () => {
    if (!canvasRef.current) return;
    
    const link = document.createElement('a');
    link.download = `gaza-impact-card-${Date.now()}.png`;
    link.href = canvasRef.current.toDataURL();
    link.click();
  };
  
  const copyToClipboard = async () => {
    if (!canvasRef.current) return;
    
    try {
      const canvas = canvasRef.current;
      canvas.toBlob(async (blob) => {
        if (blob) {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ]);
          // Show temporary success message
          const button = document.getElementById('copy-button');
          if (button) {
            const originalText = button.textContent;
            button.textContent = 'Copied!';
            setTimeout(() => {
              button.textContent = originalText;
            }, 2000);
          }
        }
      });
    } catch (err) {
      console.error('Failed to copy image:', err);
    }
  };
  
  const shareCard = async () => {
    if (!navigator.share || !canvasRef.current) {
      // Fallback to copy
      copyToClipboard();
      return;
    }
    
    try {
      const canvas = canvasRef.current;
      canvas.toBlob(async (blob) => {
        if (blob) {
          const file = new File([blob], 'gaza-impact-card.png', { type: 'image/png' });
          await navigator.share({
            title: 'Gaza Impact Card - How Many?',
            text: `${customText}\n\nGaza Deaths: ${casualtyData.gaza.killed.total.toLocaleString()}\nChildren: ${casualtyData.gaza.killed.children.toLocaleString()}\nData: Tech For Palestine`,
            files: [file]
          });
        }
      });
    } catch (err) {
      console.error('Failed to share:', err);
      copyToClipboard(); // Fallback
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Share Impact Card
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Card Preview */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Preview
              </h3>
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <canvas
                  ref={canvasRef}
                  className="w-full h-auto max-w-full"
                  style={{ aspectRatio: '1200/630' }}
                />
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={downloadCard}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  <Download size={16} />
                  Download
                </button>
                
                <button
                  id="copy-button"
                  onClick={copyToClipboard}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  <Copy size={16} />
                  Copy
                </button>
                
                {typeof navigator !== 'undefined' && 'share' in navigator && (
                  <button
                    onClick={shareCard}
                    disabled={isGenerating}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
                  >
                    <Share2 size={16} />
                    Share
                  </button>
                )}
              </div>
            </div>
            
            {/* Customization Options */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Customize Message
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Add your personal message..."
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                  rows={4}
                  maxLength={200}
                />
                <div className="text-xs text-gray-500 mt-1">
                  {customText.length}/200 characters
                </div>
              </div>
              
              {/* Preset Messages */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Preset Messages
                </label>
                <div className="space-y-2">
                  {[
                    'Every number is a human life',
                    'When will enough be enough?',
                    'The world cannot stay silent',
                    'Human rights are not negotiable',
                    'Children deserve protection, not death',
                    'This is genocide. The numbers prove it.',
                  ].map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => setCustomText(preset)}
                      className="w-full text-left p-2 text-sm border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                    >
                      "{preset}"
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Current Data Display */}
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Current Data (Live)
                </h4>
                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <div>Gaza Deaths: {casualtyData.gaza.killed.total.toLocaleString()}</div>
                  <div>Children Killed: {casualtyData.gaza.killed.children.toLocaleString()}</div>
                  <div>West Bank Deaths: {casualtyData.westBank.killed.total.toLocaleString()}</div>
                  <div>Last Updated: {new Date(casualtyData.lastDailyUpdate).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}