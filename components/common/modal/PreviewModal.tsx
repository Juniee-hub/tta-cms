import IconX from '@/components/icon/icon-x';
import { useState, useEffect } from 'react';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: string;
}

const deviceSizes = [
  { name: '모바일', width: 390 },
  { name: '템플릿', width: 768 },
  { name: 'PC1', width: 1280 },
  { name: 'PC2', width: 1600 },
];

export const PreviewModal = ({ isOpen, onClose, content }: PreviewModalProps) => {
  const [selectedDevice, setSelectedDevice] = useState(deviceSizes[0]);
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative flex h-[90vh] w-[90vw] flex-col overflow-hidden rounded-lg bg-white">
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
          <h2 className="text-xl font-semibold">미리보기</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <IconX className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex gap-2 border-b border-gray-200 p-4">
          {deviceSizes.map((device) => (
            <button
              key={device.name}
              className={`px-4 py-2 rounded-md ${
                selectedDevice.name === device.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={(e) => {
                e.preventDefault();
                setSelectedDevice(device);
              }}
            >
              {device.name} ({device.width}px)
            </button>
          ))}
        </div>
        
        <div className="flex flex-1 items-center justify-center overflow-auto ">
          <div 
            className="h-full overflow-auto border border-gray-300 shadow-md transition-all duration-300 p-[24px] whitespace-pre-wrap"
            style={{ width: `${selectedDevice.width}px`, maxWidth: `${selectedDevice.width}px` }}
          >
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        </div>
      </div>
    </div>
  );
}; 