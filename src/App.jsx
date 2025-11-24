import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  Type, 
  Download, 
  Trash2, 
  Move, 
  Plus, 
  Image as ImageIcon,
  Undo,
  RefreshCw,
  X,
  Layers,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Frame,
  Layout,
  RotateCw,
  Palette,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  PanelRightClose,
  PanelRightOpen,
  Settings2,
  AlignCenterHorizontal,
  AlignCenterVertical,
  Square,
  Circle,
  RectangleHorizontal,
  BoxSelect,
  Lock,
  Unlock,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
  MoreVertical,
  ArrowUpToLine,
  ArrowDownToLine,
  ArrowUp,
  ArrowDown,
  GripVertical
} from 'lucide-react';

// Available Fonts
const FONTS = [
  { name: "Impact", value: "Impact" },
  { name: "Arial", value: "Arial" },
  { name: "Comic Sans MS", value: '"Comic Sans MS"' },
  { name: "Times New Roman", value: '"Times New Roman"' },
  { name: "Courier New", value: '"Courier New"' },
  { name: "Verdana", value: "Verdana" },
  { name: "Brush Script MT", value: '"Brush Script MT"' },
  { name: "Helvetica", value: "Helvetica" },
  { name: "Georgia", value: "Georgia" },
  { name: "Trebuchet MS", value: '"Trebuchet MS"' },
  { name: "Geneva", value: "Geneva" },
  { name: "Optima", value: "Optima" },
  { name: "Arial Black", value: '"Arial Black"' },
  { name: "Monospace", value: "monospace" }
];

const BORDER_TYPES = [
  { id: 'none', name: 'None' },
  { id: 'solid', name: 'Solid Frame' },
  { id: 'double', name: 'Double Line' },
  { id: 'dashed', name: 'Dashed' },
  { id: 'cinematic', name: 'Cinematic Bars' },
  { id: 'polaroid', name: 'Polaroid Style' },
  { id: 'neon', name: 'Neon Glow' },
  { id: 'retro', name: 'Retro / Vibe' },
  { id: 'art', name: 'Art Frame' },
];

const IMAGE_FILTERS = [
  { name: 'None', value: 'none' },
  { name: 'Grayscale', value: 'grayscale(100%)' },
  { name: 'Sepia', value: 'sepia(100%)' },
  { name: 'Invert', value: 'invert(100%)' },
  { name: 'Blur', value: 'blur(5px)' },
  { name: 'Deep Fry', value: 'contrast(200%) saturate(200%)' },
  { name: 'Brightness', value: 'brightness(150%)' },
  { name: 'Darken', value: 'brightness(50%)' },
];

const MEME_TEMPLATES = [
  { name: "Drake Hotline", url: "https://i.imgflip.com/30b1gx.jpg" },
  { name: "Distracted Boyfriend", url: "https://i.imgflip.com/1ur9b0.jpg" },
  { name: "Two Buttons", url: "https://i.imgflip.com/1g8my4.jpg" },
  { name: "Change My Mind", url: "https://i.imgflip.com/24y43o.jpg" },
  { name: "Sad Pablo", url: "https://i.imgflip.com/1c1uej.jpg" },
  { name: "Disaster Girl", url: "https://i.imgflip.com/23ls.jpg" },
  { name: "Batman Slapping Robin", url: "https://i.imgflip.com/9ehk.jpg" },
  { name: "Solid Black", color: "#000000" },
  { name: "Solid White", color: "#ffffff" },
];

export default function MemeStudio() {
  const canvasRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const fileInputRef = useRef(null);
  const layerInputRef = useRef(null);
  
  // State
  const [image, setImage] = useState(null); 
  const [imageDimensions, setImageDimensions] = useState({ width: 600, height: 600 });
  const [imageFilter, setImageFilter] = useState('none');
  const [canvasBorder, setCanvasBorder] = useState({ type: 'none', color: '#ffffff', thickness: 20 });
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(true);
  const [zoom, setZoom] = useState(1); 
  
  // Context Menu State
  const [contextMenu, setContextMenu] = useState(null);

  // Layer Dragging State
  const [draggedLayerIndex, setDraggedLayerIndex] = useState(null);
  
  // Expanded states for property sections
  const [expandedSections, setExpandedSections] = useState({
    background: true,
    stroke: true,
    shadow: true,
    rotation: true,
    imageProps: true,
    alignment: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({...prev, [section]: !prev[section]}));
  };

  // Unified Layer State (Text & Images)
  const [layers, setLayers] = useState([
    { 
      id: 1, 
      type: 'text',
      text: "Top Text", 
      x: 300, y: 100, 
      fontSize: 50, 
      fontFamily: "Impact", 
      fontWeight: '900',
      fontStyle: 'normal',
      textDecoration: 'none',
      textAlign: 'center',
      color: "#ffffff", 
      stroke: "#000000", 
      strokeWidth: 5,
      rotation: 0,
      opacity: 1,
      hasBorder: true,
      hasShadow: false,
      shadowColor: "#00ffff",
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      hasBackground: false,
      backgroundColor: "#000000",
      backgroundPadding: 10,
      backgroundRadius: 0,
    },
    { 
      id: 2, 
      type: 'text',
      text: "Bottom Text", 
      x: 300, y: 500, 
      fontSize: 50, 
      fontFamily: "Impact", 
      fontWeight: '900',
      fontStyle: 'normal',
      textDecoration: 'none',
      textAlign: 'center',
      color: "#ffffff", 
      stroke: "#000000", 
      strokeWidth: 5,
      rotation: 0,
      opacity: 1,
      hasBorder: true,
      hasShadow: false,
      shadowColor: "#ff00ff",
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      hasBackground: false,
      backgroundColor: "#000000",
      backgroundPadding: 10,
      backgroundRadius: 0,
    }
  ]);
  const [selectedId, setSelectedId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  // Sidebar toggles (Left)
  const [isLayersOpen, setIsLayersOpen] = useState(true);
  const [isBordersOpen, setIsBordersOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  useEffect(() => {
    drawCanvas();
  }, [image, layers, selectedId, imageDimensions, canvasBorder, imageFilter]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // 1. Setup Canvas
    canvas.width = imageDimensions.width;
    canvas.height = imageDimensions.height;

    // 2. Draw Background
    if (image) {
      ctx.save();
      ctx.filter = imageFilter;
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      ctx.restore();
    } else {
      ctx.fillStyle = '#374151';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#4B5563';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for(let i = 0; i < canvas.width; i += 40) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
      }
      for(let i = 0; i < canvas.height; i += 40) {
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
      }
      ctx.stroke();
      if (layers.length === 0) {
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText("Select a Template or Upload Image", canvas.width / 2, canvas.height / 2);
      }
    }

    // 3. Draw Canvas Border
    if (canvasBorder.type !== 'none') {
      ctx.save();
      const { width, height } = canvas;
      const thick = canvasBorder.thickness;
      const halfThick = thick / 2;
      ctx.strokeStyle = canvasBorder.color;
      ctx.fillStyle = canvasBorder.color;

      switch (canvasBorder.type) {
        case 'solid':
          ctx.lineWidth = thick;
          ctx.strokeRect(halfThick, halfThick, width - thick, height - thick);
          break;
        case 'double':
          ctx.lineWidth = thick / 3;
          ctx.strokeRect(thick/2, thick/2, width - thick, height - thick);
          ctx.strokeRect(thick * 1.5, thick * 1.5, width - thick * 3, height - thick * 3);
          break;
        case 'dashed':
          ctx.lineWidth = thick;
          ctx.setLineDash([thick * 2, thick]); 
          ctx.strokeRect(halfThick, halfThick, width - thick, height - thick);
          break;
        case 'cinematic':
          ctx.fillRect(0, 0, width, thick * 2); 
          ctx.fillRect(0, height - (thick * 2), width, thick * 2); 
          break;
        case 'polaroid':
          ctx.fillRect(0, 0, width, thick);
          ctx.fillRect(0, 0, thick, height);
          ctx.fillRect(width - thick, 0, thick, height);
          ctx.fillRect(0, height - (thick * 4), width, thick * 4);
          break;
        case 'neon':
          ctx.lineWidth = thick;
          ctx.shadowColor = canvasBorder.color;
          ctx.shadowBlur = 20;
          ctx.strokeRect(halfThick, halfThick, width - thick, height - thick);
          break;
        case 'retro':
          const innerThick = Math.max(2, thick / 5);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0,0, width, thick); 
          ctx.fillRect(0, height-thick, width, thick);
          ctx.fillRect(0,0, thick, height);
          ctx.fillRect(width-thick, 0, thick, height); 
          ctx.strokeStyle = canvasBorder.color;
          ctx.lineWidth = innerThick;
          ctx.strokeRect(thick - innerThick, thick - innerThick, width - (thick*2) + (innerThick*2), height - (thick*2) + (innerThick*2));
          break;
        case 'art':
          const frameW = thick; 
          const gap = thick / 3;
          ctx.strokeStyle = canvasBorder.color;
          ctx.lineWidth = frameW;
          ctx.strokeRect(frameW/2, frameW/2, width - frameW, height - frameW);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = gap;
          ctx.strokeRect(frameW/2, frameW/2, width - frameW, height - frameW);
          break;
        default: break;
      }
      ctx.restore();
    }

    // 4. Draw Layers (Text or Image)
    layers.forEach(layer => {
      ctx.save();
      
      // Transparency
      ctx.globalAlpha = layer.opacity !== undefined ? layer.opacity : 1;

      // Move to center of object
      ctx.translate(layer.x, layer.y);
      ctx.rotate((layer.rotation * Math.PI) / 180);

      let width, height;

      if (layer.type === 'text') {
          // --- TEXT RENDERING ---
          const fontStyle = layer.fontStyle || 'normal';
          const fontWeight = layer.fontWeight || '900';
          ctx.font = `${fontStyle} ${fontWeight} ${layer.fontSize}px ${layer.fontFamily}, sans-serif`;
          ctx.textBaseline = 'middle';

          // SAFETY: Ensure text exists
          const textContent = layer.text || "";
          const lines = textContent.split('\n');
          const lineHeight = layer.fontSize * 1.2; 
          
          // Calculate dimensions
          let maxWidth = 0;
          lines.forEach(line => {
              const m = ctx.measureText(line);
              if (m.width > maxWidth) maxWidth = m.width;
          });
          const totalBlockHeight = lines.length * lineHeight;
          width = maxWidth;
          height = totalBlockHeight;

          // Background Box
          if (layer.hasBackground) {
            ctx.fillStyle = layer.backgroundColor;
            const padding = layer.backgroundPadding || 5;
            const radius = layer.backgroundRadius || 0;
            const w = width + (padding * 2);
            const h = height + (padding * 2);
            const boxX = -w / 2;
            const boxY = -h / 2;
            
            if (ctx.roundRect) {
                ctx.beginPath();
                ctx.roundRect(boxX, boxY, w, h, radius);
                ctx.fill();
            } else {
                ctx.fillRect(boxX, boxY, w, h);
            }
          }

          // Drawing Lines
          let startY = -((lines.length - 1) * lineHeight) / 2;

          lines.forEach((line, index) => {
              const currentY = startY + (index * lineHeight);
              let drawX = 0;
              if (layer.textAlign === 'left') {
                ctx.textAlign = 'left';
                drawX = -width / 2;
              } else if (layer.textAlign === 'right') {
                ctx.textAlign = 'right';
                drawX = width / 2;
              } else {
                ctx.textAlign = 'center';
                drawX = 0;
              }

              // Shadow
              if (layer.hasShadow) {
                ctx.shadowColor = layer.shadowColor;
                ctx.shadowBlur = layer.shadowBlur;
                ctx.shadowOffsetX = layer.shadowOffsetX;
                ctx.shadowOffsetY = layer.shadowOffsetY;
              } else {
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
              }

              // Border/Stroke
              if (layer.hasBorder && layer.strokeWidth > 0) {
                ctx.strokeStyle = layer.stroke;
                ctx.lineWidth = layer.strokeWidth;
                ctx.lineJoin = 'round';
                ctx.strokeText(line, drawX, currentY);
              }

              // Fill
              ctx.fillStyle = layer.color;
              ctx.fillText(line, drawX, currentY);

              // Decorations
              if (layer.textDecoration && layer.textDecoration !== 'none') {
                const metrics = ctx.measureText(line);
                const lineWidth = metrics.width;
                ctx.lineWidth = layer.fontSize / 15;
                ctx.strokeStyle = layer.color;
                ctx.beginPath();
                
                let lineStartX = 0;
                if (layer.textAlign === 'left') lineStartX = -width / 2;
                else if (layer.textAlign === 'right') lineStartX = (width / 2) - lineWidth;
                else lineStartX = -lineWidth / 2; 

                const lineEndX = lineStartX + lineWidth;
                ctx.shadowColor = 'transparent';

                if (layer.textDecoration.includes('underline')) {
                  ctx.moveTo(lineStartX, currentY + layer.fontSize/2);
                  ctx.lineTo(lineEndX, currentY + layer.fontSize/2);
                }
                if (layer.textDecoration.includes('line-through')) {
                  ctx.moveTo(lineStartX, currentY);
                  ctx.lineTo(lineEndX, currentY);
                }
                ctx.stroke();
              }
          });
      } else if (layer.type === 'image') {
          // --- IMAGE RENDERING ---
          width = layer.width;
          height = layer.height;
          
          if (layer.imgElement) {
             ctx.save();
             ctx.filter = layer.filter || 'none';
             
             // Path Definition
             ctx.beginPath();
             if (layer.shape === 'circle') {
                 const size = Math.min(width, height);
                 ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
             } else if (layer.shape === 'square') {
                 const size = Math.min(width, height);
                 ctx.rect(-size/2, -size/2, size, size);
             } else if (layer.shape === 'rounded') {
                 const radius = layer.clipRadius || 20;
                 if (ctx.roundRect) {
                     ctx.roundRect(-width/2, -height/2, width, height, radius);
                 } else {
                     ctx.rect(-width/2, -height/2, width, height);
                 }
             } else {
                 ctx.rect(-width/2, -height/2, width, height);
             }
             
             ctx.save(); 
             ctx.clip();
             ctx.drawImage(layer.imgElement, -width/2, -height/2, width, height);
             ctx.restore(); 

             // Draw Border 
             if (layer.hasBorder) {
                 ctx.strokeStyle = layer.borderColor || '#000000';
                 ctx.lineWidth = layer.borderWidth || 0;
                 ctx.stroke(); 
             }
             
             ctx.restore(); 
          }
      }

      // Selection Box
      // We restore alpha for selection box
      ctx.globalAlpha = 1;

      if (layer.id === selectedId) {
        let boxW = width;
        let boxH = height;
        
        if(layer.type === 'text') {
            boxW += 20;
            boxH += 10;
        }
        if (layer.type === 'image' && (layer.shape === 'circle' || layer.shape === 'square')) {
            const size = Math.min(width, height);
            boxW = size;
            boxH = size;
        }

        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 2 / zoom; // Inverse scale for constant line width visually
        ctx.setLineDash([5, 5]);
        ctx.shadowColor = 'transparent'; 
        ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
        
        // Rotation Handle
        ctx.fillStyle = '#3B82F6';
        ctx.beginPath();
        ctx.arc(0, -boxH/2 - 20, 5 / zoom, 0, Math.PI*2); // Constant size handle
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, -boxH/2);
        ctx.lineTo(0, -boxH/2 - 20);
        ctx.stroke();
      }

      ctx.restore();
    });
  };

  // --- Handlers ---
  
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    loadAndScaleImage(img, objectUrl);
  };

  const handleLayerImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
        const aspectRatio = img.width / img.height;
        const newLayer = {
            id: Date.now(),
            type: 'image',
            imgElement: img,
            x: imageDimensions.width / 2,
            y: imageDimensions.height / 2,
            width: 200,
            height: 200 / aspectRatio,
            aspectRatio: aspectRatio,
            lockAspect: true,
            rotation: 0,
            opacity: 1,
            filter: 'none',
            shape: 'rect', 
            clipRadius: 20,
            hasBorder: false,
            borderWidth: 5,
            borderColor: '#000000'
        };
        setLayers([...layers, newLayer]);
        setSelectedId(newLayer.id);
        setIsRightPanelOpen(true);
    };
    img.src = objectUrl;
  };

  const handleTemplateSelect = (template) => {
    if (template.color) {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 800;
        tempCanvas.height = 800;
        const tCtx = tempCanvas.getContext('2d');
        tCtx.fillStyle = template.color;
        tCtx.fillRect(0,0,800,800);
        const img = new Image();
        img.src = tempCanvas.toDataURL();
        img.onload = () => {
            setImage(img);
            setImageDimensions({ width: 800, height: 800 });
            handleFitToScreen();
        };
    } else {
        const img = new Image();
        img.crossOrigin = "Anonymous"; 
        loadAndScaleImage(img, template.url);
    }
  };

  const loadAndScaleImage = (img, src) => {
    img.onload = () => {
      const maxDim = 800;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = (h / w) * maxDim; w = maxDim; }
        else { w = (w / h) * maxDim; h = maxDim; }
      }
      setImage(img);
      setImageDimensions({ width: w, height: h });
      
      // Reset view to fit
      setTimeout(() => handleFitToScreen(), 50);

      // Reposition text center
      setLayers(prev => prev.map(l => ({
        ...l,
        x: w / 2,
        y: l.id === 1 ? h * 0.15 : (l.id === 2 ? h * 0.85 : h / 2) 
      })));
    };
    img.src = src;
  }

  const addText = () => {
    const newId = Date.now();
    const newText = {
      id: newId,
      type: 'text',
      text: "Text",
      x: imageDimensions.width / 2,
      y: imageDimensions.height / 2,
      fontSize: 50,
      fontFamily: "Impact",
      fontWeight: '900',
      fontStyle: 'normal',
      textDecoration: 'none',
      textAlign: 'center',
      color: "#ffffff",
      stroke: "#000000",
      strokeWidth: 5,
      rotation: 0,
      opacity: 1,
      hasBorder: true,
      hasShadow: false,
      shadowColor: "#00ff00",
      shadowBlur: 15,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      hasBackground: false,
      backgroundColor: "#000000",
      backgroundPadding: 10,
      backgroundRadius: 0,
    };
    setLayers([...layers, newText]);
    setSelectedId(newId);
    if(!isRightPanelOpen) setIsRightPanelOpen(true);
  };

  const updateSelectedLayer = (key, value) => {
    if (!selectedId) return;
    
    setLayers(prevLayers => prevLayers.map(l => {
        if (l.id === selectedId) {
            const updated = { ...l, [key]: value };
            
            // Handle Aspect Ratio Lock for Images
            if (l.type === 'image' && l.lockAspect) {
                if (key === 'width') {
                    updated.height = value / l.aspectRatio;
                } else if (key === 'height') {
                    updated.width = value * l.aspectRatio;
                }
            }
            return updated;
        }
        return l;
    }));
  };

  const deleteLayer = (idToDelete) => {
    setLayers(layers.filter(l => l.id !== idToDelete));
    if (selectedId === idToDelete) {
        setSelectedId(null);
        setContextMenu(null);
    }
  };

  const applyNeonPreset = () => {
    if (!selectedId) return;
    setLayers(layers.map(l => l.id === selectedId ? {
      ...l,
      hasShadow: true,
      shadowColor: l.color === "#ffffff" ? "#00ffff" : l.color,
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    } : l));
  };

  const alignLayer = (alignment) => {
      if(!selectedId) return;
      setLayers(layers.map(l => {
          if(l.id === selectedId) {
              let newX = l.x;
              let newY = l.y;
              if(alignment === 'centerH') newX = imageDimensions.width / 2;
              if(alignment === 'centerV') newY = imageDimensions.height / 2;
              return {...l, x: newX, y: newY};
          }
          return l;
      }));
  }

  // --- Layer Reordering ---
  const moveLayer = (fromIndex, toIndex) => {
      const newLayers = [...layers];
      const [removed] = newLayers.splice(fromIndex, 1);
      newLayers.splice(toIndex, 0, removed);
      setLayers(newLayers);
  };

  const handleLayerDragStart = (e, index) => {
      setDraggedLayerIndex(index);
      e.dataTransfer.effectAllowed = "move";
      // Optional: Set a custom drag image or styling
  };

  const handleLayerDragOver = (e, index) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
  };

  const handleLayerDrop = (e, index) => {
      e.preventDefault();
      if (draggedLayerIndex === null) return;
      if (draggedLayerIndex !== index) {
          moveLayer(draggedLayerIndex, index);
      }
      setDraggedLayerIndex(null);
  };

  const bringToFront = (id) => {
      const index = layers.findIndex(l => l.id === id);
      if (index === -1 || index === layers.length - 1) return;
      const newLayers = [...layers];
      const [removed] = newLayers.splice(index, 1);
      newLayers.push(removed);
      setLayers(newLayers);
      setContextMenu(null);
  };

  const sendToBack = (id) => {
      const index = layers.findIndex(l => l.id === id);
      if (index === -1 || index === 0) return;
      const newLayers = [...layers];
      const [removed] = newLayers.splice(index, 1);
      newLayers.unshift(removed);
      setLayers(newLayers);
      setContextMenu(null);
  };

  const bringForward = (id) => {
      const index = layers.findIndex(l => l.id === id);
      if (index === -1 || index === layers.length - 1) return;
      const newLayers = [...layers];
      const [removed] = newLayers.splice(index, 1);
      newLayers.splice(index + 1, 0, removed);
      setLayers(newLayers);
      setContextMenu(null);
  };

  const sendBackward = (id) => {
      const index = layers.findIndex(l => l.id === id);
      if (index === -1 || index === 0) return;
      const newLayers = [...layers];
      const [removed] = newLayers.splice(index, 1);
      newLayers.splice(index - 1, 0, removed);
      setLayers(newLayers);
      setContextMenu(null);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const currentSelection = selectedId;
    setSelectedId(null);
    setTimeout(() => {
      drawCanvas();
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'meme-studio-export.png';
      link.href = dataUrl;
      link.click();
      setSelectedId(currentSelection);
    }, 0);
  };

  // --- Zoom Controls ---
  const handleZoomIn = () => setZoom(z => Math.min(z + 0.1, 3));
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.1, 0.1));
  const handleFitToScreen = () => {
      const container = canvasContainerRef.current;
      if (!container) return;
      const padding = 40;
      const scale = Math.min(
          (container.clientWidth - padding) / imageDimensions.width,
          (container.clientHeight - padding) / imageDimensions.height
      );
      setZoom(scale > 0 ? scale : 1);
  };

  // --- Mouse / Touch Handling ---

  const getMousePos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    // When using CSS transform scale, rect matches visual size.
    // canvas.width is logical size.
    const scaleX = canvasRef.current.width / rect.width;
    const scaleY = canvasRef.current.height / rect.height;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  };

  const isHit = (layer, mouseX, mouseY) => {
    const ctx = canvasRef.current.getContext('2d');
    let width, height;

    if (layer.type === 'text') {
        const fontStyle = layer.fontStyle || 'normal';
        const fontWeight = layer.fontWeight || '900';
        ctx.font = `${fontStyle} ${fontWeight} ${layer.fontSize}px ${layer.fontFamily}, sans-serif`;
        
        // SAFETY: Ensure text exists
        const textContent = layer.text || "";
        const lines = textContent.split('\n');
        let maxWidth = 0;
        lines.forEach(line => {
            const m = ctx.measureText(line);
            if (m.width > maxWidth) maxWidth = m.width;
        });
        width = maxWidth;
        height = lines.length * (layer.fontSize * 1.2);
    } else {
        width = layer.width;
        height = layer.height;
        if (layer.shape === 'circle' || layer.shape === 'square') {
            const size = Math.min(width, height);
            width = size;
            height = size;
        }
    }

    const dx = mouseX - layer.x;
    const dy = mouseY - layer.y;
    const angleRad = -layer.rotation * (Math.PI / 180);
    const rotatedX = dx * Math.cos(angleRad) - dy * Math.sin(angleRad);
    const rotatedY = dx * Math.sin(angleRad) + dy * Math.cos(angleRad);

    return (
      rotatedX >= -width / 2 &&
      rotatedX <= width / 2 &&
      rotatedY >= -height / 2 &&
      rotatedY <= height / 2
    );
  };

  const handleMouseDown = (e) => {
    setContextMenu(null); // Close context menu on click
    if(e.target === canvasRef.current && e.touches) e.preventDefault(); 
    if(e.target !== canvasRef.current) return;

    const pos = getMousePos(e);
    // Check top most layer first
    const clickedLayer = [...layers].reverse().find(l => isHit(l, pos.x, pos.y));
    if (clickedLayer) {
      setSelectedId(clickedLayer.id);
      setIsDragging(true);
      setDragOffset({ x: pos.x - clickedLayer.x, y: pos.y - clickedLayer.y });
      setIsRightPanelOpen(true);
    } else {
      setSelectedId(null);
    }
  };

  const handleContextMenu = (e) => {
      e.preventDefault();
      const rect = canvasRef.current.getBoundingClientRect();
      // Calculate mouse pos for hit detection
      const scaleX = canvasRef.current.width / rect.width;
      const scaleY = canvasRef.current.height / rect.height;
      const mouseX = (e.clientX - rect.left) * scaleX;
      const mouseY = (e.clientY - rect.top) * scaleY;

      const clickedLayer = [...layers].reverse().find(l => isHit(l, mouseX, mouseY));
      
      if (clickedLayer) {
          setSelectedId(clickedLayer.id);
          setContextMenu({
              x: e.clientX,
              y: e.clientY,
              layerId: clickedLayer.id
          });
      } else {
          setContextMenu(null);
      }
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !selectedId) return;
    if(e.touches) e.preventDefault();
    const pos = getMousePos(e);
    setLayers(layers.map(l => {
      if (l.id === selectedId) {
        return { ...l, x: pos.x - dragOffset.x, y: pos.y - dragOffset.y };
      }
      return l;
    }));
  };

  const handleMouseUp = () => { setIsDragging(false); };
  const selectedLayer = layers.find(l => l.id === selectedId);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col md:flex-row overflow-hidden">
      
      {/* LEFT SIDEBAR */}
      <div className="w-full md:w-80 bg-gray-800 border-r border-gray-700 flex flex-col z-10 shadow-xl h-[40vh] md:h-screen overflow-y-auto custom-scrollbar flex-shrink-0">
        <div className="p-5 border-b border-gray-700">
          <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 flex items-center gap-2">
            <Type size={28} className="text-purple-400" />
            MemeStudio
          </h1>
          <p className="text-gray-400 text-sm mt-1">Import, Edit, Export.</p>
        </div>

        <div className="p-5 space-y-6 flex-1">
          
          {/* 1. Background */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Background</label>
            <div className="grid grid-cols-2 gap-2">
                <button onClick={() => fileInputRef.current.click()} className="py-2 px-2 bg-gray-700 hover:bg-gray-600 rounded-lg border border-dashed border-gray-500 transition-all flex items-center justify-center gap-2 text-xs font-medium"><ImageIcon size={14} /> Upload</button>
                <button onClick={() => setIsTemplatesOpen(!isTemplatesOpen)} className={`py-2 px-2 rounded-lg border transition-all flex items-center justify-center gap-2 text-xs font-medium ${isTemplatesOpen ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-700 border-gray-600 hover:bg-gray-600'}`}><Layout size={14} /> Templates</button>
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            {isTemplatesOpen && (
                <div className="grid grid-cols-3 gap-2 mt-2 p-2 bg-gray-900 rounded-lg border border-gray-700 max-h-48 overflow-y-auto custom-scrollbar">
                    {MEME_TEMPLATES.map((t, idx) => (
                        <div key={idx} onClick={() => handleTemplateSelect(t)} className="aspect-square rounded overflow-hidden cursor-pointer border border-transparent hover:border-purple-500 relative group" title={t.name}>
                           {t.url ? <img src={t.url} alt={t.name} className="w-full h-full object-cover" /> : <div className="w-full h-full" style={{backgroundColor: t.color}}></div>}
                        </div>
                    ))}
                </div>
            )}
            {image && <button onClick={() => { setImage(null); setLayers([]); setImageFilter('none'); }} className="text-xs text-red-400 hover:text-red-300 underline w-full text-center mt-1">Reset Canvas</button>}
          </div>

          {/* 2. Image Filters */}
          <div className="space-y-2 border border-gray-700 rounded-xl overflow-hidden bg-gray-800/50">
             <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-700" onClick={() => setIsFiltersOpen(!isFiltersOpen)}>
               <label className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2 cursor-pointer"><Palette size={14} className="text-blue-400" /> Image Filters</label>
               {isFiltersOpen ? <ChevronUp size={14} className="text-gray-400"/> : <ChevronDown size={14} className="text-gray-400"/>}
             </div>
             {isFiltersOpen && (
                <div className="p-3 pt-0 space-y-2 animate-in fade-in">
                   <div className="grid grid-cols-2 gap-2">
                      {IMAGE_FILTERS.map((filter) => (
                        <button key={filter.name} onClick={() => setImageFilter(filter.value)} className={`text-xs py-2 px-2 rounded border transition-all ${imageFilter === filter.value ? 'bg-blue-600 border-blue-500 text-white' : 'bg-gray-700 border-gray-600 hover:bg-gray-600 text-gray-300'}`}>{filter.name}</button>
                      ))}
                   </div>
                </div>
             )}
          </div>

          {/* 3. Canvas Border */}
          <div className="space-y-2 border border-gray-700 rounded-xl overflow-hidden bg-gray-800/50">
             <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-700" onClick={() => setIsBordersOpen(!isBordersOpen)}>
               <label className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2 cursor-pointer"><Frame size={14} className="text-green-400" /> Canvas Border</label>
               {isBordersOpen ? <ChevronUp size={14} className="text-gray-400"/> : <ChevronDown size={14} className="text-gray-400"/>}
             </div>
             {isBordersOpen && (
                <div className="p-3 pt-0 space-y-4 animate-in fade-in">
                   <div className="space-y-1">
                      <label className="text-xs text-gray-500">Template</label>
                      <select value={canvasBorder.type} onChange={(e) => setCanvasBorder({...canvasBorder, type: e.target.value})} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none">
                        {BORDER_TYPES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                      </select>
                   </div>
                   {canvasBorder.type !== 'none' && (
                     <div className="grid grid-cols-2 gap-3">
                       <div className="space-y-1">
                          <label className="text-xs text-gray-500">Color</label>
                          <input type="color" value={canvasBorder.color} onChange={(e) => setCanvasBorder({...canvasBorder, color: e.target.value})} className="w-full h-8 rounded cursor-pointer bg-transparent border-none" />
                       </div>
                       <div className="space-y-1 relative">
                         <label className="text-xs text-gray-500">Thickness</label>
                         <div className="flex gap-1">
                            <input type="range" min="5" max="100" value={canvasBorder.thickness} onChange={(e) => setCanvasBorder({...canvasBorder, thickness: parseInt(e.target.value)})} className="flex-1 h-2 bg-gray-700 rounded-lg accent-green-500 mt-2" />
                            <input type="number" value={canvasBorder.thickness} onChange={(e) => setCanvasBorder({...canvasBorder, thickness: parseInt(e.target.value)})} className="w-12 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                         </div>
                       </div>
                     </div>
                   )}
                </div>
             )}
          </div>

          {/* 4. Layers (DRAGGABLE) */}
          <div className="space-y-2 border border-gray-700 rounded-xl overflow-hidden bg-gray-800/50">
             <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-700" onClick={() => setIsLayersOpen(!isLayersOpen)}>
               <label className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2 cursor-pointer"><Layers size={14} className="text-purple-400" /> Layers ({layers.length})</label>
               {isLayersOpen ? <ChevronUp size={14} className="text-gray-400"/> : <ChevronDown size={14} className="text-gray-400"/>}
             </div>
             {isLayersOpen && (
                <div className="p-3 pt-0 space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={addText} className="py-2 px-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg flex items-center justify-center gap-2 font-medium text-xs"><Plus size={14} /> Add Text</button>
                        <button onClick={() => layerInputRef.current.click()} className="py-2 px-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg flex items-center justify-center gap-2 font-medium text-xs"><ImageIcon size={14} /> Add Image</button>
                        <input ref={layerInputRef} type="file" accept="image/*" className="hidden" onChange={handleLayerImageUpload} />
                    </div>
                    
                    <div className="max-h-40 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                        {/* Reverse layers for list so Top layer is at top of list visually */}
                        {/* BUT for Drag and Drop to map correctly to state index, it's easier to map directly.
                            Usually Layer List: Top Item = Top Z-Index (end of array).
                            Let's render in reverse order but keep track of original indices.
                        */}
                      {[...layers].reverse().map((l, revIndex) => {
                        const originalIndex = layers.length - 1 - revIndex;
                        return (
                        <div 
                            key={l.id} 
                            draggable
                            onDragStart={(e) => handleLayerDragStart(e, originalIndex)}
                            onDragOver={(e) => handleLayerDragOver(e, originalIndex)}
                            onDrop={(e) => handleLayerDrop(e, originalIndex)}
                            onClick={() => setSelectedId(l.id)}
                            className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer border transition-all text-xs ${selectedId === l.id ? 'bg-purple-900/40 border-purple-500/50 text-white' : 'bg-gray-800 border-gray-700 hover:border-gray-600 text-gray-400'}`}
                        >
                          <div className="flex items-center gap-2 truncate">
                              <div className="cursor-grab active:cursor-grabbing text-gray-600 hover:text-gray-400"><GripVertical size={12}/></div>
                              {l.type === 'text' ? <Type size={12} /> : <ImageIcon size={12}/>}
                              <span className="truncate max-w-[120px]">
                                {l.type === 'text' ? (l.text?.replace('\n', ' ') || "Empty") : "Image Layer"}
                              </span>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); deleteLayer(l.id); }} className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-red-400/10 p-1 rounded"><Trash2 size={12} /></button>
                        </div>
                        );
                      })}
                    </div>
                </div>
             )}
          </div>
          
          <div className="pt-2">
            <button onClick={handleDownload} className="w-full py-3 px-4 bg-green-600 hover:bg-green-500 text-white rounded-lg shadow-lg font-bold flex items-center justify-center gap-2"><Download size={20} /> Download Meme</button>
          </div>
        </div>
      </div>

      {/* MAIN CANVAS */}
      <div className="flex-1 bg-gray-950 p-4 md:p-8 flex items-center justify-center overflow-hidden relative h-[60vh] md:h-screen">
        <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#4B5563 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        {/* Scrollable Container for Canvas */}
        <div 
            ref={canvasContainerRef}
            className="relative z-10 overflow-auto flex items-center justify-center w-full h-full custom-scrollbar" 
            style={{ maxWidth: '100%', maxHeight: '100%' }}
        >
          <canvas 
            ref={canvasRef} 
            onMouseDown={handleMouseDown} 
            onContextMenu={handleContextMenu}
            onMouseMove={handleMouseMove} 
            onMouseUp={handleMouseUp} 
            onMouseLeave={handleMouseUp} 
            onTouchStart={handleMouseDown} 
            onTouchMove={handleMouseMove} 
            onTouchEnd={handleMouseUp} 
            className="cursor-move object-contain rounded-sm shadow-2xl shadow-black/50 transition-transform duration-100 ease-linear" 
            style={{ 
                transform: `scale(${zoom})`,
                transformOrigin: 'center',
                touchAction: 'none' 
            }} 
          />
          {!image && <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center"><div className="bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm border border-white/10">Waiting for image...</div></div>}
        </div>
        
        {/* Context Menu */}
        {contextMenu && (
            <div 
                className="fixed bg-gray-800 border border-gray-600 rounded-lg shadow-xl py-1 z-50 min-w-[160px] text-sm animate-in fade-in zoom-in-95 duration-100"
                style={{ top: contextMenu.y, left: contextMenu.x }}
            >
                <button onClick={() => bringToFront(contextMenu.layerId)} className="w-full px-4 py-2 text-left hover:bg-gray-700 flex items-center gap-2"><ArrowUpToLine size={14}/> Bring to Front</button>
                <button onClick={() => bringForward(contextMenu.layerId)} className="w-full px-4 py-2 text-left hover:bg-gray-700 flex items-center gap-2"><ArrowUp size={14}/> Bring Forward</button>
                <button onClick={() => sendBackward(contextMenu.layerId)} className="w-full px-4 py-2 text-left hover:bg-gray-700 flex items-center gap-2"><ArrowDown size={14}/> Send Backward</button>
                <button onClick={() => sendToBack(contextMenu.layerId)} className="w-full px-4 py-2 text-left hover:bg-gray-700 flex items-center gap-2"><ArrowDownToLine size={14}/> Send to Back</button>
                <div className="border-t border-gray-700 my-1"></div>
                <button onClick={() => deleteLayer(contextMenu.layerId)} className="w-full px-4 py-2 text-left hover:bg-red-900/50 text-red-400 flex items-center gap-2"><Trash2 size={14}/> Delete</button>
            </div>
        )}

        {/* ZOOM CONTROLS */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-800/90 backdrop-blur border border-gray-700 p-2 rounded-xl flex items-center gap-2 shadow-xl z-40">
            <button onClick={handleZoomOut} className="p-2 hover:bg-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors" title="Zoom Out"><ZoomOut size={18}/></button>
            <span className="text-xs font-mono min-w-[3rem] text-center">{Math.round(zoom * 100)}%</span>
            <button onClick={handleZoomIn} className="p-2 hover:bg-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors" title="Zoom In"><ZoomIn size={18}/></button>
            <div className="w-px h-4 bg-gray-600 mx-1"></div>
            <button onClick={handleFitToScreen} className="p-2 hover:bg-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors" title="Fit to Screen"><Maximize size={18}/></button>
            <button onClick={() => setZoom(1)} className="p-2 hover:bg-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors" title="Reset to 100%"><Minimize size={18}/></button>
        </div>

        {!isRightPanelOpen && <button onClick={() => setIsRightPanelOpen(true)} className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-800 p-3 rounded-l-xl border border-gray-700 border-r-0 z-50 text-purple-400 shadow-xl hover:bg-gray-700 transition-all" title="Open Editor"><Settings2 size={24} /></button>}
      </div>

      {/* RIGHT SIDEBAR (Editor) */}
      <div className={`bg-gray-800 border-l border-gray-700 flex flex-col z-20 shadow-xl transition-all duration-300 ease-in-out ${isRightPanelOpen ? 'w-full md:w-80 opacity-100' : 'w-0 opacity-0 overflow-hidden pointer-events-none'}`}>
          <div className="p-4 flex items-center justify-between border-b border-gray-700">
             <h3 className="font-bold text-sm text-purple-300 flex items-center gap-2"><Settings2 size={16}/> Layer Properties</h3>
             <button onClick={() => setIsRightPanelOpen(false)} className="text-gray-400 hover:text-white p-1 rounded hover:bg-gray-700 transition-colors"><PanelRightClose size={20} /></button>
          </div>
          
          <div className="p-5 overflow-y-auto custom-scrollbar flex-1">
             {selectedLayer ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    
                    <div className="space-y-1">
                        <label className="text-xs text-gray-500 font-bold uppercase">Opacity</label>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-gray-400 to-transparent border border-gray-600"></div>
                            <input type="range" min="0" max="1" step="0.05" value={selectedLayer.opacity !== undefined ? selectedLayer.opacity : 1} onChange={(e) => updateSelectedLayer('opacity', parseFloat(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500" />
                            <span className="text-xs text-gray-500 w-8 text-right">{Math.round((selectedLayer.opacity || 1) * 100)}%</span>
                        </div>
                    </div>

                    {/* Layer Specific Controls */}
                    {selectedLayer.type === 'text' ? (
                        <>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 font-bold uppercase">Text Content</label>
                                <textarea value={selectedLayer.text} onChange={(e) => updateSelectedLayer('text', e.target.value)} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none resize-none" rows={3} />
                            </div>

                            <div className="space-y-3 pb-3 border-b border-gray-700">
                                <div className="grid grid-cols-1 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs text-gray-500">Font Family</label>
                                        <select value={selectedLayer.fontFamily} onChange={(e) => updateSelectedLayer('fontFamily', e.target.value)} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-xs focus:border-purple-500 outline-none">
                                        {FONTS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-2 justify-between bg-gray-900 p-2 rounded border border-gray-600">
                                    <div className="flex gap-1">
                                        <button onClick={() => updateSelectedLayer('fontWeight', selectedLayer.fontWeight === 'bold' ? 'normal' : 'bold')} className={`p-1 rounded ${selectedLayer.fontWeight === 'bold' ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-400'}`} title="Bold"><Bold size={16} /></button>
                                        <button onClick={() => updateSelectedLayer('fontStyle', selectedLayer.fontStyle === 'italic' ? 'normal' : 'italic')} className={`p-1 rounded ${selectedLayer.fontStyle === 'italic' ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-400'}`} title="Italic"><Italic size={16} /></button>
                                        <button onClick={() => {
                                            let d = selectedLayer.textDecoration.split(' ').filter(s=>s!=='none'&&s!=='');
                                            if(d.includes('underline')) d=d.filter(s=>s!=='underline'); else d.push('underline');
                                            updateSelectedLayer('textDecoration', d.length?d.join(' '):'none');
                                        }} className={`p-1 rounded ${selectedLayer.textDecoration.includes('underline') ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-400'}`} title="Underline"><Underline size={16} /></button>
                                        <button onClick={() => {
                                            let d = selectedLayer.textDecoration.split(' ').filter(s=>s!=='none'&&s!=='');
                                            if(d.includes('line-through')) d=d.filter(s=>s!=='line-through'); else d.push('line-through');
                                            updateSelectedLayer('textDecoration', d.length?d.join(' '):'none');
                                        }} className={`p-1 rounded ${selectedLayer.textDecoration.includes('line-through') ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-400'}`} title="Strikethrough"><Strikethrough size={16} /></button>
                                    </div>
                                    <div className="w-px h-5 bg-gray-700"></div>
                                    <div className="flex gap-1">
                                        <button onClick={() => updateSelectedLayer('textAlign', 'left')} className={`p-1 rounded ${selectedLayer.textAlign === 'left' ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-400'}`} title="Left"><AlignLeft size={16} /></button>
                                        <button onClick={() => updateSelectedLayer('textAlign', 'center')} className={`p-1 rounded ${selectedLayer.textAlign === 'center' ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-400'}`} title="Center"><AlignCenter size={16} /></button>
                                        <button onClick={() => updateSelectedLayer('textAlign', 'right')} className={`p-1 rounded ${selectedLayer.textAlign === 'right' ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-400'}`} title="Right"><AlignRight size={16} /></button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 items-center">
                                    <div className="space-y-1">
                                        <label className="text-xs text-gray-500">Color</label>
                                        <div className="flex items-center gap-2 border border-gray-600 rounded p-1 bg-gray-900 w-full">
                                            <input type="color" value={selectedLayer.color} onChange={(e) => updateSelectedLayer('color', e.target.value)} className="w-full h-6 rounded cursor-pointer bg-transparent border-none" />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs text-gray-500">Size</label>
                                        <div className="flex items-center gap-1">
                                            <input type="range" min="10" max="200" value={selectedLayer.fontSize} onChange={(e) => updateSelectedLayer('fontSize', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500" />
                                            <input type="number" value={selectedLayer.fontSize} onChange={(e) => updateSelectedLayer('fontSize', parseInt(e.target.value))} className="w-12 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Background Box Section */}
                            <div className="space-y-3 pb-3 border-b border-gray-700">
                                <div className="flex justify-between items-center cursor-pointer select-none" onClick={() => toggleSection('background')}>
                                    <div className="flex items-center gap-2">
                                        {expandedSections.background ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                                        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                            <input type="checkbox" checked={selectedLayer.hasBackground} onChange={(e) => updateSelectedLayer('hasBackground', e.target.checked)} className="rounded bg-gray-900 text-purple-500"/>
                                            <span className="text-xs text-gray-500 font-bold uppercase">Background</span>
                                        </div>
                                    </div>
                                </div>
                                
                                {expandedSections.background && selectedLayer.hasBackground && (
                                    <div className="animate-in fade-in pl-2">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                                <label className="text-xs text-gray-500">Color</label>
                                                <div className="flex items-center gap-2 border border-gray-600 rounded p-1 bg-gray-900 w-1/2">
                                                    <input type="color" value={selectedLayer.backgroundColor} onChange={(e) => updateSelectedLayer('backgroundColor', e.target.value)} className="w-full h-6 rounded cursor-pointer bg-transparent border-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-xs text-gray-500">Padding</label>
                                                <div className="flex gap-1">
                                                    <input type="range" min="0" max="50" value={selectedLayer.backgroundPadding} onChange={(e) => updateSelectedLayer('backgroundPadding', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500 mt-2" />
                                                    <input type="number" value={selectedLayer.backgroundPadding} onChange={(e) => updateSelectedLayer('backgroundPadding', parseInt(e.target.value))} className="w-10 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-1 mt-3">
                                            <label className="text-xs text-gray-500">Corner Radius</label>
                                            <div className="flex gap-1">
                                                <input type="range" min="0" max="50" value={selectedLayer.backgroundRadius} onChange={(e) => updateSelectedLayer('backgroundRadius', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500 mt-2" />
                                                <input type="number" value={selectedLayer.backgroundRadius} onChange={(e) => updateSelectedLayer('backgroundRadius', parseInt(e.target.value))} className="w-10 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        // --- IMAGE LAYER CONTROLS ---
                        <>
                            <div className="space-y-3 pb-3 border-b border-gray-700">
                                <div className="flex justify-between items-center cursor-pointer select-none" onClick={() => toggleSection('imageProps')}>
                                    <div className="flex items-center gap-2">
                                        {expandedSections.imageProps ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                                        <span className="text-xs text-gray-500 font-bold uppercase">Image Properties</span>
                                    </div>
                                </div>
                                {expandedSections.imageProps && (
                                    <div className="pl-2 space-y-4 animate-in fade-in">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                                <label className="text-xs text-gray-500">Width</label>
                                                <div className="flex items-center gap-1">
                                                    <input type="number" value={Math.round(selectedLayer.width)} onChange={(e) => updateSelectedLayer('width', parseInt(e.target.value))} className="w-full bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-xs text-gray-500">Height</label>
                                                <div className="flex items-center gap-1">
                                                    <input type="number" value={Math.round(selectedLayer.height)} onChange={(e) => updateSelectedLayer('height', parseInt(e.target.value))} className="w-full bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex items-center justify-between">
                                                <label className="text-xs text-gray-500">Size (Slider)</label>
                                                <button 
                                                    onClick={() => updateSelectedLayer('lockAspect', !selectedLayer.lockAspect)}
                                                    className={`p-1 rounded ${selectedLayer.lockAspect ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-400'}`}
                                                    title={selectedLayer.lockAspect ? "Unlock Aspect Ratio" : "Lock Aspect Ratio"}
                                                >
                                                    {selectedLayer.lockAspect ? <Lock size={12} /> : <Unlock size={12} />}
                                                </button>
                                            </div>
                                            <input type="range" min="20" max="800" value={selectedLayer.width} onChange={(e) => updateSelectedLayer('width', parseInt(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg accent-purple-500" />
                                        </div>
                                        
                                        <div className="space-y-1">
                                            <label className="text-xs text-gray-500">Shape / Crop</label>
                                            <div className="grid grid-cols-4 gap-1">
                                                <button onClick={() => updateSelectedLayer('shape', 'rect')} className={`p-2 rounded border flex items-center justify-center ${selectedLayer.shape === 'rect' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-800 border-gray-600 hover:bg-gray-700'}`} title="Original/Rectangle">
                                                    <RectangleHorizontal size={14}/>
                                                </button>
                                                <button onClick={() => updateSelectedLayer('shape', 'square')} className={`p-2 rounded border flex items-center justify-center ${selectedLayer.shape === 'square' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-800 border-gray-600 hover:bg-gray-700'}`} title="Square">
                                                    <Square size={14}/>
                                                </button>
                                                <button onClick={() => updateSelectedLayer('shape', 'circle')} className={`p-2 rounded border flex items-center justify-center ${selectedLayer.shape === 'circle' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-800 border-gray-600 hover:bg-gray-700'}`} title="Circle">
                                                    <Circle size={14}/>
                                                </button>
                                                <button onClick={() => updateSelectedLayer('shape', 'rounded')} className={`p-2 rounded border flex items-center justify-center ${selectedLayer.shape === 'rounded' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-800 border-gray-600 hover:bg-gray-700'}`} title="Rounded">
                                                    <BoxSelect size={14}/>
                                                </button>
                                            </div>
                                        </div>

                                        {selectedLayer.shape === 'rounded' && (
                                            <div className="space-y-1 animate-in fade-in">
                                                <label className="text-xs text-gray-500">Corner Radius</label>
                                                <div className="flex gap-1">
                                                    <input type="range" min="0" max="100" value={selectedLayer.clipRadius || 20} onChange={(e) => updateSelectedLayer('clipRadius', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500 mt-2" />
                                                    <input type="number" value={selectedLayer.clipRadius || 20} onChange={(e) => updateSelectedLayer('clipRadius', parseInt(e.target.value))} className="w-10 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                                </div>
                                            </div>
                                        )}

                                        <div className="space-y-1">
                                            <label className="text-xs text-gray-500">Filter</label>
                                            <select value={selectedLayer.filter} onChange={(e) => updateSelectedLayer('filter', e.target.value)} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-xs focus:border-purple-500 outline-none">
                                                {IMAGE_FILTERS.map(f => <option key={f.name} value={f.value}>{f.name}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {/* --- COMMON SECTIONS (Stroke, Shadow, Rotation, Alignment) --- */}

                    {/* Stroke / Border */}
                    <div className="space-y-3 pb-3 border-b border-gray-700">
                        <div className="flex justify-between items-center cursor-pointer select-none" onClick={() => toggleSection('stroke')}>
                            <div className="flex items-center gap-2">
                                {expandedSections.stroke ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                    <input type="checkbox" checked={selectedLayer.hasBorder} onChange={(e) => updateSelectedLayer('hasBorder', e.target.checked)} className="rounded bg-gray-900 text-purple-500"/>
                                    <span className="text-xs text-gray-500 font-bold uppercase">{selectedLayer.type === 'image' ? 'Border' : 'Stroke / Border'}</span>
                                </div>
                            </div>
                        </div>
                        {expandedSections.stroke && selectedLayer.hasBorder && (
                            <div className="grid grid-cols-2 gap-3 animate-in fade-in pl-2">
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Color</label>
                                    <div className="flex items-center gap-2 border border-gray-600 rounded p-1 bg-gray-900 w-1/2">
                                        {/* For image borders, we use 'borderColor', for text we use 'stroke' */}
                                        <input type="color" value={selectedLayer.type === 'image' ? selectedLayer.borderColor : selectedLayer.stroke} onChange={(e) => updateSelectedLayer(selectedLayer.type === 'image' ? 'borderColor' : 'stroke', e.target.value)} className="w-full h-6 rounded cursor-pointer bg-transparent border-none" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Width</label>
                                    <div className="flex gap-1">
                                        <input type="range" min="0" max="20" value={selectedLayer.type === 'image' ? selectedLayer.borderWidth : selectedLayer.strokeWidth} onChange={(e) => updateSelectedLayer(selectedLayer.type === 'image' ? 'borderWidth' : 'strokeWidth', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500 mt-2" />
                                        <input type="number" value={selectedLayer.type === 'image' ? selectedLayer.borderWidth : selectedLayer.strokeWidth} onChange={(e) => updateSelectedLayer(selectedLayer.type === 'image' ? 'borderWidth' : 'strokeWidth', parseInt(e.target.value))} className="w-10 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Shadow (Only for Text mostly, but can apply to Image too if supported) */}
                    {selectedLayer.type === 'text' && (
                    <div className="space-y-3 pb-3 border-b border-gray-700">
                        <div className="flex justify-between items-center cursor-pointer select-none" onClick={() => toggleSection('shadow')}>
                            <div className="flex items-center gap-2">
                                {expandedSections.shadow ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                    <input type="checkbox" checked={selectedLayer.hasShadow} onChange={(e) => updateSelectedLayer('hasShadow', e.target.checked)} className="rounded bg-gray-900 text-purple-500"/>
                                    <span className="text-xs text-gray-500 font-bold uppercase">Shadow</span>
                                </div>
                            </div>
                            {selectedLayer.hasShadow && <button onClick={(e) => { e.stopPropagation(); applyNeonPreset(); }} className="text-[10px] bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 px-2 py-1 rounded border border-purple-500/30">Neon</button>}
                        </div>
                        {expandedSections.shadow && selectedLayer.hasShadow && (
                            <div className="space-y-3 animate-in fade-in pl-2">
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Color</label>
                                    <div className="flex items-center gap-2 border border-gray-600 rounded p-1 bg-gray-900 w-1/2">
                                        <input type="color" value={selectedLayer.shadowColor} onChange={(e) => updateSelectedLayer('shadowColor', e.target.value)} className="w-full h-6 rounded cursor-pointer bg-transparent border-none" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Blur</label>
                                    <div className="flex gap-1">
                                        <input type="range" min="0" max="50" value={selectedLayer.shadowBlur} onChange={(e) => updateSelectedLayer('shadowBlur', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500 mt-2" />
                                        <input type="number" value={selectedLayer.shadowBlur} onChange={(e) => updateSelectedLayer('shadowBlur', parseInt(e.target.value))} className="w-10 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Offset X</label>
                                    <div className="flex gap-1">
                                        <input type="range" min="-50" max="50" value={selectedLayer.shadowOffsetX} onChange={(e) => updateSelectedLayer('shadowOffsetX', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500 mt-2" />
                                        <input type="number" value={selectedLayer.shadowOffsetX} onChange={(e) => updateSelectedLayer('shadowOffsetX', parseInt(e.target.value))} className="w-10 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Offset Y</label>
                                    <div className="flex gap-1">
                                        <input type="range" min="-50" max="50" value={selectedLayer.shadowOffsetY} onChange={(e) => updateSelectedLayer('shadowOffsetY', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500 mt-2" />
                                        <input type="number" value={selectedLayer.shadowOffsetY} onChange={(e) => updateSelectedLayer('shadowOffsetY', parseInt(e.target.value))} className="w-10 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    )}
                    
                    {/* Rotation & Alignment */}
                    <div className="space-y-3 pt-2">
                        <div className="flex justify-between items-center cursor-pointer select-none" onClick={() => toggleSection('rotation')}>
                            <div className="flex items-center gap-2">
                                {expandedSections.rotation ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                                <span className="text-xs text-gray-500 font-bold uppercase">Transform</span>
                            </div>
                        </div>
                        
                        {expandedSections.rotation && (
                            <div className="pl-2 space-y-4 animate-in fade-in">
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Rotation</label>
                                    <div className="flex items-center gap-2">
                                        <RotateCw size={14} className="text-gray-500"/>
                                        <input type="range" min="-180" max="180" value={selectedLayer.rotation} onChange={(e) => updateSelectedLayer('rotation', parseInt(e.target.value))} className="flex-1 h-2 bg-gray-700 rounded-lg accent-purple-500" />
                                        <input type="number" value={selectedLayer.rotation} onChange={(e) => updateSelectedLayer('rotation', parseInt(e.target.value))} className="w-12 bg-gray-900 border border-gray-600 rounded text-xs p-1 text-center outline-none" />
                                        <span className="text-xs text-gray-500">deg</span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-gray-500">Align to Canvas</label>
                                    <div className="flex gap-2">
                                        <button onClick={() => alignLayer('centerH')} className="flex-1 py-2 bg-gray-900 border border-gray-600 rounded text-xs hover:bg-gray-700 flex items-center justify-center gap-2" title="Center Horizontally">
                                            <AlignCenterHorizontal size={14}/> Center H
                                        </button>
                                        <button onClick={() => alignLayer('centerV')} className="flex-1 py-2 bg-gray-900 border border-gray-600 rounded text-xs hover:bg-gray-700 flex items-center justify-center gap-2" title="Center Vertically">
                                            <AlignCenterVertical size={14}/> Center V
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="pt-4 border-t border-gray-700 flex justify-center">
                        <button onClick={() => deleteLayer(selectedLayer.id)} className="text-red-400 hover:text-red-300 hover:bg-red-400/10 px-4 py-2 rounded flex items-center gap-2 text-sm transition-colors">
                            <Trash2 size={16} /> Delete Layer
                        </button>
                    </div>
                </div>
             ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4 opacity-50">
                    <Move size={48} className="text-gray-600" />
                    <p className="text-sm font-medium">Select a layer on the canvas<br/>to edit its properties</p>
                </div>
             )}
          </div>
      </div>

    </div>
  );
}
