
import React, { useRef, useEffect, useState } from 'react';
import { CloudArrowUpIcon, PencilIcon } from './icons';

const colors = ['#000000', '#EF4444', '#3B82F6', '#22C55E', '#F59E0B'];

interface RevisionCanvasProps {
    initialImage?: HTMLImageElement | null;
}

const RevisionCanvas: React.FC<RevisionCanvasProps> = ({ initialImage = null }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);
    const [drawing, setDrawing] = useState(false);
    const [image, setImage] = useState<HTMLImageElement | null>(initialImage);
    const [currentColor, setCurrentColor] = useState(colors[1]); // Default to red

    useEffect(() => {
        if (canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            setContext(ctx);
        }
    }, []);

     useEffect(() => {
        setImage(initialImage);
    }, [initialImage]);

    const redrawCanvas = () => {
        if (!context || !canvasRef.current) return;
        const { width, height } = canvasRef.current;
        context.clearRect(0, 0, width, height);
        if (image) {
             // Scale image to fit canvas while maintaining aspect ratio
            const hRatio = width / image.width;
            const vRatio = height / image.height;
            const ratio = Math.min(hRatio, vRatio, 1);
            const centerShift_x = (width - image.width * ratio) / 2;
            const centerShift_y = (height - image.height * ratio) / 2;
            context.drawImage(image, 0, 0, image.width, image.height,
                            centerShift_x, centerShift_y, image.width * ratio, image.height * ratio);
        }
    }

    useEffect(() => {
        if (canvasRef.current && image) {
            // Set canvas size based on container, but you can adjust this
            const container = canvasRef.current.parentElement;
            if (container) {
                canvasRef.current.width = container.clientWidth - 32; // padding
                canvasRef.current.height = container.clientHeight - 32;
            }
        }
        redrawCanvas();
    }, [image, context]);
    

    const startDrawing = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (!context) return;
        const { offsetX, offsetY } = event.nativeEvent;
        context.beginPath();
        context.moveTo(offsetX, offsetY);
        context.strokeStyle = currentColor;
        context.lineWidth = 3;
        context.lineCap = 'round';
        setDrawing(true);
    };

    const draw = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (!drawing || !context) return;
        const { offsetX, offsetY } = event.nativeEvent;
        context.lineTo(offsetX, offsetY);
        context.stroke();
    };

    const stopDrawing = () => {
        if (!context) return;
        context.closePath();
        setDrawing(false);
    };

    return (
        <div className="w-full h-full flex flex-col items-center justify-center">
            {!image ? (
                <div className="text-center text-brand-muted">
                    <PencilIcon className="w-12 h-12 mx-auto mb-2" />
                    <p>Tidak ada gambar untuk direvisi.</p>
                    <p className="text-xs">Pilih versi dari riwayat untuk memulai anotasi.</p>
                </div>
            ) : (
                <>
                    <canvas
                        ref={canvasRef}
                        className="cursor-crosshair"
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                    />
                    <div className="mt-4 p-2 bg-white border border-brand-light rounded-full shadow-md flex items-center gap-2 flex-shrink-0">
                        <PencilIcon className="w-6 h-6 text-brand-muted"/>
                        {colors.map(color => (
                            <button key={color} onClick={() => setCurrentColor(color)} style={{ backgroundColor: color }} className={`w-8 h-8 rounded-full border-2 ${currentColor === color ? 'border-brand-dark' : 'border-transparent'}`}></button>
                        ))}
                        <button onClick={redrawCanvas} className="text-sm font-semibold ml-2 px-3 py-1 rounded-full hover:bg-brand-extralight">Hapus Anotasi</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default RevisionCanvas;
