import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import useFileUpload from '@/hooks/useFileUpload';

interface SignatureInputProps {
  handleClose: () => void;
  handleUseSignature:(signature:string) => void
  isLoading:boolean
}

export default function SignatureInput({handleClose,handleUseSignature,isLoading}: SignatureInputProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#000000");
  const [font, setFont] = useState("Signature Font");
  const [saveForLater, setSaveForLater] = useState(false);
  const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);

  const {initiateFileUpload} = useFileUpload()
  
  // Initialize canvas and context
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    
    // Set canvas dimensions with higher resolution for crisp drawing
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return; // Safety check
    
    ctx.scale(ratio, ratio);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2;
    ctx.strokeStyle = color;
    
    setContext(ctx);
    
    // Handle window resize
    const handleResize = () => {
      if (!canvas || !ctx) return;
      
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      const oldData = canvas.toDataURL();
      const img = new Image();
      
      img.onload = () => {
        canvas.width = canvas.offsetWidth * ratio;
        canvas.height = canvas.offsetHeight * ratio;
        ctx.scale(ratio, ratio);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 4;
        ctx.strokeStyle = color;
        ctx.drawImage(img, 0, 0, canvas.width / ratio, canvas.height / ratio);
      };
      
      img.src = oldData;
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [color]);
  
  // Drawing functions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!context || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    
    context.beginPath();
    context.moveTo(x, y);
    setIsDrawing(true);
  };
  
  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !context || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    
    context.lineTo(x, y);
    context.stroke();
  };
  
  const stopDrawing = () => {
    if (!context) return;
    
    context.closePath();
    setIsDrawing(false);
  };
  
  const clearSignature = () => {
    if (!context || !canvasRef.current) return;
    
    context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };
  
  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
    
    // Update context color immediately if available
    if (context) {
      context.strokeStyle = e.target.value;
    }
  };
  
  const handleFontChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFont(e.target.value);
  };
  
  const handleSaveToggle = () => {
    setSaveForLater(!saveForLater);
  };
  
  const isCanvasEmpty = (): boolean => {
    if (!canvasRef.current) return true;
    
    const canvas = canvasRef.current;
    const blank = document.createElement('canvas');
    blank.width = canvas.width;
    blank.height = canvas.height;
    
    return canvas.toDataURL() === blank.toDataURL();
  };
  
  const handleSignatureUpload = async () => {
  
  if (canvasRef.current && !isCanvasEmpty()) {
   
    const dataURL = canvasRef.current.toDataURL('image/png');
    console.log("Signature data URL:", dataURL);

    // 3. Convert dataURL → Blob → File
    const blob = await (await fetch(dataURL)).blob();
    const file = new File([blob], "signature.png", { type: blob.type });

    try {
  
      const fileLocation = await initiateFileUpload(file);

      if (fileLocation) {
       
        handleUseSignature(fileLocation);
        console.log("Signature saved successfully!");
      } else {
        alert("File upload failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("An unexpected error occurred during upload.");
    }
  } else {
    alert("Please provide a signature first.");
  }
};

  
  const handleColorPickerClick = () => {
    const colorPicker = document.getElementById('colorPicker');
    if (colorPicker) {
      colorPicker.click();
    }
  };

  return (
    <div className="flex flex-col items-center rounded-lg w-full">
       
      <div className="w-full border border-grey-300 rounded-md p-1 mb-6">
        <canvas 
          ref={canvasRef} 
          className="w-full h-32 cursor-crosshair rounded"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
      
      <div className="flex w-full justify-between mb-6">
        <div className="flex items-center space-x-2">
          <button 
            className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-300"
            style={{ backgroundColor: color }}
            onClick={handleColorPickerClick}
            type="button"
          >
            <span className="text-xs">▼</span>
          </button>
          <input 
            type="color" 
            id="colorPicker"
            value={color}
            onChange={handleColorChange}
            className="hidden"
          />
          
          <div className="relative">
            <select
              value={font}
              onChange={handleFontChange}
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm"
            >
              <option>Signature Font</option>
              <option>Handwriting</option>
              <option>Cursive</option>
              <option>Standard</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <button 
          onClick={clearSignature}
          className="text-blue-500 hover:text-blue-700"
          type="button"
        >
          Clear
        </button>
      </div>
      
      
      <div className="flex items-center justify-between w-full ">
        <div className="flex items-center">
          <span className="mr-3 text-sm">Save for use later</span>
          <div 
            className={`w-10 h-6 rounded-full p-1 cursor-pointer ${saveForLater ? 'bg-blue-500' : 'bg-gray-200'}`}
            onClick={handleSaveToggle}
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${saveForLater ? 'translate-x-4' : ''}`}></div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-end space-x-2 w-full">
        <button
          onClick={handleClose}
          className="px-4 py-2 border border-gray-300 rounded-[5px] text-primary-blue-300 hover:bg-gray-50"
          type="button"
        >
          Cancel
        </button>
        <Button 
          onClick={handleSignatureUpload}
          className="px-4 py-[10px] bg-primary-blue-300 font-medium text-white rounded-[5px]"
          type="button"
        >
         {isLoading ? "Uploading..." : " Use Signature"}
        </Button>
      </div>
    </div>
  );
}