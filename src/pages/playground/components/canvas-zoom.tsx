import { useEffect, useRef, useState } from 'react';

const ImageCanvas = ({ imageUrl }: { imageUrl: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    setImage(null);
    setView({ scale: 1, x: 0, y: 0 });
    img.onload = () => setImage(img);
    img.src = imageUrl;
    return () => {
      img.onload = null;
    };
  }, [imageUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const frame = requestAnimationFrame(() => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!image) return;
      ctx.save();
      ctx.translate(view.x, view.y);
      ctx.scale(view.scale, view.scale);
      ctx.drawImage(image, 0, 0);
      ctx.restore();
    });
    return () => cancelAnimationFrame(frame);
  }, [image, view]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handleWheel = (event: WheelEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height || !event.deltaY) return;
      event.preventDefault();
      const x = ((event.clientX - rect.left) * canvas.width) / rect.width;
      const y = ((event.clientY - rect.top) * canvas.height) / rect.height;
      const factor = event.deltaY > 0 ? 1 / 1.1 : 1.1;
      setView((prev) => {
        const scale = Math.min(16, Math.max(0.1, prev.scale * factor));
        const ratio = scale / prev.scale;
        return {
          scale,
          x: x - (x - prev.x) * ratio,
          y: y - (y - prev.y) * ratio
        };
      });
    };
    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, []);

  return <canvas ref={canvasRef} width={800} height={600} />;
};

export default ImageCanvas;
