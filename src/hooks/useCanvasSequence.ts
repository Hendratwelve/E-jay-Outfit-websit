import { useEffect, useRef, useState } from 'react';
import { publicAsset } from '../utils/publicAsset';

export function useCanvasSequence(frameCount: number) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const draw = (index: number) => {
      const image = imagesRef.current[index];
      if (!context || !image?.complete) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      context.drawImage(image, (rect.width - width) / 2, (rect.height - height) / 2, width, height);
    };

    const loadFrame = (index: number) => {
      const image = new Image();
      image.src = publicAsset(`/assets/hero/ezgif-frame-${String(index + 1).padStart(3, '0')}.webp`);
      image.onload = () => {
        if (index === 0) { setLoaded(true); draw(0); }
      };
      imagesRef.current[index] = image;
    };

    loadFrame(0);
    const batchSize = 15;
    let batch = 1;
    const stream = window.setInterval(() => {
      const end = Math.min(batch + batchSize, frameCount);
      for (let index = batch; index < end; index += 1) loadFrame(index);
      batch = end;
      if (batch >= frameCount) window.clearInterval(stream);
    }, 120);

    const onResize = () => draw(0);
    window.addEventListener('resize', onResize);
    return () => {
      window.clearInterval(stream);
      window.removeEventListener('resize', onResize);
    };
  }, [frameCount]);

  return { canvasRef, loaded, drawFrame: (index: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const image = imagesRef.current[index];
    if (!canvas || !context || !image?.complete) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, rect.width, rect.height);
    const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    context.drawImage(image, (rect.width - width) / 2, (rect.height - height) / 2, width, height);
  } };
}
