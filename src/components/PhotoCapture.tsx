import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Camera, Upload, X, Check, Image as ImageIcon, ZoomIn, ZoomOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PhotoCaptureProps {
  onPhotoCapture: (dataUrl: string) => void;
  currentImage?: string;
  onRemove: () => void;
}

function ImageCropper({ imageSrc, onCrop, onCancel }: { imageSrc: string, onCrop: (d: string) => void, onCancel: () => void }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imgSize, setImgSize] = useState({ w: 0, h: 0 });
  
  const containerSize = 256;
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };
  
  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handleApply = () => {
    if (!imgRef.current) return;
    const outputSize = 400;
    const scaleFactor = outputSize / containerSize;
    
    const canvas = document.createElement('canvas');
    canvas.width = outputSize;
    canvas.height = outputSize;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, outputSize, outputSize);
      ctx.scale(scaleFactor, scaleFactor);
      ctx.translate(containerSize / 2, containerSize / 2);
      ctx.translate(pan.x, pan.y);
      ctx.scale(zoom, zoom);
      ctx.drawImage(imgRef.current, -imgSize.w / 2, -imgSize.h / 2, imgSize.w, imgSize.h);
      onCrop(canvas.toDataURL('image/jpeg', 0.9));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center gap-4 bg-[#121214] p-6 rounded-xl border border-white/10 w-full max-w-[320px] mx-auto shadow-2xl"
    >
      <div className="text-xs text-app-text font-medium tracking-wide">Adjust Profile Photo</div>
      
      <div 
        ref={containerRef}
        style={{ width: containerSize, height: containerSize }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative overflow-hidden rounded-full bg-black touch-none cursor-move border-2 border-white/10"
      >
        <img 
          ref={imgRef}
          src={imageSrc}
          alt="Crop preview"
          draggable={false}
          onLoad={(e) => {
            const img = e.currentTarget;
            const scale = Math.max(containerSize / img.naturalWidth, containerSize / img.naturalHeight);
            setImgSize({ w: img.naturalWidth * scale, h: img.naturalHeight * scale });
          }}
          style={{ 
            position: 'absolute', 
            width: imgSize.w, 
            height: imgSize.h, 
            left: '50%', 
            top: '50%',
            transform: `translate(-50%, -50%) translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            maxWidth: 'none',
            pointerEvents: 'none'
          }} 
        />
        <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]" />
      </div>

      <div className="flex items-center gap-3 w-full px-2">
        <ZoomOut size={16} className="text-app-text" />
        <input 
          type="range" 
          min="1" max="3" step="0.01" 
          value={zoom} 
          onChange={e => setZoom(parseFloat(e.target.value))}
          className="flex-1 h-1 bg-app-hover rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
        />
        <ZoomIn size={16} className="text-app-text" />
      </div>

      <div className="flex gap-3 w-full justify-center mt-2">
        <button 
          onClick={onCancel}
          className="flex-1 flex justify-center items-center gap-2 px-4 py-2.5 rounded-lg bg-app-card text-app-title hover:bg-app-hover hover:text-white transition-colors text-sm font-medium"
        >
          <X size={16} /> Cancel
        </button>
        <button 
          onClick={handleApply}
          className="flex-1 flex justify-center items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-colors text-sm font-medium"
        >
          <Check size={16} /> Apply
        </button>
      </div>
    </motion.div>
  );
}

export default function PhotoCapture({ onPhotoCapture, currentImage, onRemove }: PhotoCaptureProps) {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1080 }, height: { ideal: 1080 } }
      });
      setStream(mediaStream);
      setIsCameraOpen(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      // alert("Could not access camera. Please check permissions or try uploading a file instead.");
    }
  };

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraOpen(false);
  }, [stream]);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Mirror the image for front-facing camera feel
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setTempImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setTempImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  if (tempImage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <ImageCropper 
          imageSrc={tempImage} 
          onCrop={(d) => { onPhotoCapture(d); setTempImage(null); }} 
          onCancel={() => setTempImage(null)} 
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <AnimatePresence mode="wait">
        {isCameraOpen ? (
          <motion.div 
            key="camera"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          >
            <div className="relative w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover transform -scale-x-100" 
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex justify-center gap-6 bg-gradient-to-t from-black/80 to-transparent">
                <button 
                  onClick={stopCamera}
                  className="w-14 h-14 rounded-full bg-app-hover text-white hover:bg-app-border transition-colors flex items-center justify-center backdrop-blur-md"
                >
                  <X size={24} />
                </button>
                <button 
                  onClick={capturePhoto}
                  className="w-14 h-14 rounded-full bg-white text-black hover:bg-slate-200 transition-colors flex items-center justify-center border-4 border-white/20 bg-clip-padding"
                >
                  <Camera size={24} />
                </button>
              </div>
            </div>
            <canvas ref={canvasRef} className="hidden" />
          </motion.div>
        ) : (
          <motion.div
            key="avatar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative group"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden bg-app-card border border-white/10 flex items-center justify-center relative shadow-inner">
              {currentImage ? (
                <img src={currentImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <ImageIcon size={24} className="text-white/20" />
              )}
              
              {currentImage && (
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={onRemove}
                    className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors shadow-lg"
                    title="Remove Photo"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
            
            {!currentImage && (
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[#1A1A1D] p-1 rounded-full border border-white/10 shadow-xl">
                <button
                  onClick={startCamera}
                  className="p-1.5 rounded-full hover:bg-app-hover text-app-title hover:text-white transition-colors"
                  title="Take Photo"
                >
                  <Camera size={14} />
                </button>
                <div className="w-px h-3 bg-app-hover"></div>
                <label className="p-1.5 rounded-full hover:bg-app-hover text-app-title hover:text-white transition-colors cursor-pointer" title="Upload Photo">
                  <Upload size={14} />
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFileUpload}
                  />
                </label>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
