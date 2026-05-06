import React, { useRef, useEffect, useState } from 'react';
import { Hands, Results } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { useKiosk } from '../../context/KioskContext';

export const HandTracker: React.FC = () => {
  const { setGesture } = useKiosk();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    // Fix for MediaPipe "Module.arguments" and "arguments_" error in sandboxed environments
    if (typeof window !== 'undefined') {
      const win = window as any;
      if (!win.Module) win.Module = {};
      if (!win.Module.arguments) win.Module.arguments = [];
      // Some versions of Emscripten look for arguments_
      if (typeof win.arguments === 'undefined') win.arguments = [];
    }

    let cameraInstance: Camera | null = null;
    let handsInstance: Hands | null = null;
    let isDisposed = false;

    const setupHands = async () => {
      try {
        handsInstance = new Hands({
          locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
          }
        });

        handsInstance.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
          selfieMode: true
        });

        handsInstance.onResults((results: Results) => {
          if (isDisposed) return;
          if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const landmarks = results.multiHandLandmarks[0];
            
            const indexTip = landmarks[8];
            const thumbTip = landmarks[4];
            
            const distance = Math.sqrt(
              Math.pow(indexTip.x - thumbTip.x, 2) + 
              Math.pow(indexTip.y - thumbTip.y, 2)
            );
            const isPinching = distance < 0.05;

            const isThumbsUp = thumbTip.y < landmarks[3].y && 
                               landmarks[8].y > landmarks[5].y && 
                               landmarks[12].y > landmarks[9].y &&
                               landmarks[16].y > landmarks[13].y;

            const isOpenHand = !isPinching && landmarks[8].y < landmarks[6].y;

            setGesture(prev => ({
              ...prev,
              cursorPos: { x: indexTip.x, y: indexTip.y },
              isPinching,
              isThumbsUp,
              isOpenHand
            }));
          }
        });

        if (videoRef.current) {
          try {
            cameraInstance = new Camera(videoRef.current, {
              onFrame: async () => {
                if (handsInstance && !isDisposed) {
                  await handsInstance.send({ image: videoRef.current! });
                }
              },
              width: 640,
              height: 480
            });

            await cameraInstance.start();
            if (!isDisposed) {
              setIsActive(true);
              setError(null);
            }
          } catch (err: any) {
            console.error("Camera start failed:", err);
            if (!isDisposed) {
              if (err.name === 'NotReadableError' || err.message?.includes('video source')) {
                setError("Camera is busy or unavailable. Close other apps using the camera.");
              } else if (err.name === 'NotAllowedError') {
                setError("Camera permission denied. Please enable it in browser settings.");
              } else {
                setError("Camera error: " + (err.name || "Unknown"));
              }
            }
          }
        }
      } catch (err: any) {
        console.error("Hands setup error:", err);
        if (!isDisposed) {
          setError("Vision system initialization failed.");
        }
      }
    };

    setupHands();

    return () => {
      isDisposed = true;
      if (cameraInstance) {
        cameraInstance.stop();
      }
      if (handsInstance) {
        handsInstance.close();
      }
    };
  }, [setGesture]);

  return (
    <div className="fixed bottom-4 right-4 w-48 h-36 rounded-xl overflow-hidden border-2 border-red-600/30 opacity-80 z-50 bg-black pointer-events-auto">
      <video
        ref={videoRef}
        className="w-full h-full object-cover scale-x-[-1]"
        playsInline
      />
      {!isActive && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-950/90 p-4 text-center">
          <p className="text-[10px] text-white font-bold leading-tight mb-2 uppercase tracking-tighter">{error}</p>
          <div className="flex flex-col gap-2 w-full">
            <button 
              onClick={() => window.location.reload()}
              className="text-[9px] bg-[#ff1e1e] text-white px-3 py-1.5 rounded uppercase font-black tracking-widest shadow-lg"
            >
              Retry Access
            </button>
            <p className="text-[8px] text-white/40 uppercase tracking-widest">Or move mouse to test UI</p>
          </div>
        </div>
      )}
      <div className="absolute top-2 left-2 px-2 py-0.5 bg-red-600/80 text-[10px] text-white rounded font-mono uppercase tracking-widest">
        Vision System
      </div>
    </div>
  );
};
