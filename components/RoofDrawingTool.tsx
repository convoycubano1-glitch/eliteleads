import React, { useState, useRef, useEffect, useCallback } from 'react';

interface RoofDrawingToolProps {
  onMeasurementComplete: (area: number, perimeter: number, points: Point[]) => void;
  isActive: boolean;
  onToggle: () => void;
  mapZoom?: number;
}

interface Point {
  x: number;
  y: number;
}

interface RoofSection {
  id: string;
  name: string;
  color: string;
  points: Point[];
  area: number;
  perimeter: number;
}

// Section colors palette
const SECTION_COLORS = [
  { fill: 'rgba(251, 191, 36, 0.35)', stroke: '#f59e0b', name: 'Main Roof', label: 'bg-amber-500' },
  { fill: 'rgba(59, 130, 246, 0.35)', stroke: '#3b82f6', name: 'Section 2', label: 'bg-blue-500' },
  { fill: 'rgba(34, 197, 94, 0.35)', stroke: '#22c55e', name: 'Section 3', label: 'bg-green-500' },
  { fill: 'rgba(168, 85, 247, 0.35)', stroke: '#a855f7', name: 'Section 4', label: 'bg-purple-500' },
  { fill: 'rgba(236, 72, 153, 0.35)', stroke: '#ec4899', name: 'Section 5', label: 'bg-pink-500' },
  { fill: 'rgba(20, 184, 166, 0.35)', stroke: '#14b8a6', name: 'Section 6', label: 'bg-teal-500' },
];

// Base scale factors at 400px height container
const BASE_SCALE_FACTORS: Record<number, number> = {
  18: 2.54,
  19: 1.27,
  20: 0.635,
  21: 0.318,
};

const RoofDrawingTool: React.FC<RoofDrawingToolProps> = ({
  onMeasurementComplete,
  isActive,
  onToggle,
  mapZoom = 20,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Multi-section support
  const [sections, setSections] = useState<RoofSection[]>([]);
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);
  
  // Drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoint, setCurrentPoint] = useState<Point | null>(null);
  
  // Editing state
  const [editMode, setEditMode] = useState<'draw' | 'edit'>('draw');
  const [selectedPointIndex, setSelectedPointIndex] = useState<number | null>(null);
  const [selectedSectionIndex, setSelectedSectionIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<Point>({ x: 0, y: 0 });
  
  // Zoom & Pan
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState<Point>({ x: 0, y: 0 });
  
  // Calibration
  const [showCalibration, setShowCalibration] = useState(false);
  const [calibrationFactor, setCalibrationFactor] = useState(1.0);
  
  // Show sections panel
  const [showSectionsPanel, setShowSectionsPanel] = useState(false);

  // Get scale factor
  const getScaleFactor = useCallback(() => {
    const baseScale = BASE_SCALE_FACTORS[mapZoom] || 0.318;
    return baseScale * calibrationFactor / scale;
  }, [mapZoom, calibrationFactor, scale]);

  // Transform point from screen to canvas coordinates
  const screenToCanvas = useCallback((screenX: number, screenY: number): Point => {
    return {
      x: (screenX - offset.x) / scale,
      y: (screenY - offset.y) / scale,
    };
  }, [scale, offset]);

  // Transform point from canvas to screen coordinates
  const canvasToScreen = useCallback((canvasX: number, canvasY: number): Point => {
    return {
      x: canvasX * scale + offset.x,
      y: canvasY * scale + offset.y,
    };
  }, [scale, offset]);

  // Calculate polygon area
  const calculatePolygonArea = useCallback((pts: Point[]): number => {
    if (pts.length < 3) return 0;
    
    let area = 0;
    const n = pts.length;
    
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      area += pts[i].x * pts[j].y;
      area -= pts[j].x * pts[i].y;
    }
    
    area = Math.abs(area) / 2;
    const scaleFactor = getScaleFactor();
    return area * scaleFactor * scaleFactor;
  }, [getScaleFactor]);

  // Calculate perimeter
  const calculatePerimeter = useCallback((pts: Point[]): number => {
    if (pts.length < 2) return 0;
    
    let perimeter = 0;
    const n = pts.length;
    
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const dx = pts[j].x - pts[i].x;
      const dy = pts[j].y - pts[i].y;
      perimeter += Math.sqrt(dx * dx + dy * dy);
    }
    
    const scaleFactor = getScaleFactor();
    return perimeter * scaleFactor;
  }, [getScaleFactor]);

  // Get total measurements
  const getTotalMeasurements = useCallback(() => {
    let totalArea = 0;
    let totalPerimeter = 0;
    let allPoints: Point[] = [];
    
    sections.forEach(section => {
      totalArea += section.area;
      totalPerimeter += section.perimeter;
      allPoints = [...allPoints, ...section.points];
    });
    
    // Add current drawing
    if (currentPoints.length >= 3) {
      totalArea += calculatePolygonArea(currentPoints);
      totalPerimeter += calculatePerimeter(currentPoints);
      allPoints = [...allPoints, ...currentPoints];
    }
    
    return { totalArea, totalPerimeter, allPoints };
  }, [sections, currentPoints, calculatePolygonArea, calculatePerimeter]);

  // Find point near cursor
  const findNearPoint = useCallback((x: number, y: number, threshold: number = 12): { sectionIndex: number; pointIndex: number } | null => {
    const canvasPoint = screenToCanvas(x, y);
    
    // Check current drawing points first
    for (let i = 0; i < currentPoints.length; i++) {
      const dx = currentPoints[i].x - canvasPoint.x;
      const dy = currentPoints[i].y - canvasPoint.y;
      if (Math.sqrt(dx * dx + dy * dy) < threshold / scale) {
        return { sectionIndex: -1, pointIndex: i };
      }
    }
    
    // Check section points
    for (let s = 0; s < sections.length; s++) {
      for (let i = 0; i < sections[s].points.length; i++) {
        const dx = sections[s].points[i].x - canvasPoint.x;
        const dy = sections[s].points[i].y - canvasPoint.y;
        if (Math.sqrt(dx * dx + dy * dy) < threshold / scale) {
          return { sectionIndex: s, pointIndex: i };
        }
      }
    }
    
    return null;
  }, [currentPoints, sections, screenToCanvas, scale]);

  // Update total measurement
  const updateTotalMeasurement = useCallback((sectionsList: RoofSection[]) => {
    let totalArea = 0;
    let totalPerimeter = 0;
    let allPoints: Point[] = [];
    
    sectionsList.forEach(section => {
      totalArea += section.area;
      totalPerimeter += section.perimeter;
      allPoints = [...allPoints, ...section.points];
    });
    
    onMeasurementComplete(totalArea, totalPerimeter, allPoints);
  }, [onMeasurementComplete]);

  // Draw everything
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    
    // Apply transformations
    ctx.translate(offset.x, offset.y);
    ctx.scale(scale, scale);
    
    // Draw completed sections
    sections.forEach((section, sectionIndex) => {
      if (section.points.length < 3) return;
      
      const colorIndex = sectionIndex % SECTION_COLORS.length;
      const colors = SECTION_COLORS[colorIndex];
      
      // Fill
      ctx.beginPath();
      ctx.moveTo(section.points[0].x, section.points[0].y);
      for (let i = 1; i < section.points.length; i++) {
        ctx.lineTo(section.points[i].x, section.points[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = colors.fill;
      ctx.fill();
      
      // Stroke
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2 / scale;
      ctx.stroke();
      
      // Draw edge measurements
      for (let i = 0; i < section.points.length; i++) {
        const j = (i + 1) % section.points.length;
        const midX = (section.points[i].x + section.points[j].x) / 2;
        const midY = (section.points[i].y + section.points[j].y) / 2;
        
        const dx = section.points[j].x - section.points[i].x;
        const dy = section.points[j].y - section.points[i].y;
        const distance = Math.sqrt(dx * dx + dy * dy) * getScaleFactor();
        
        // Background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        const padding = 4 / scale;
        const fontSize = 10 / scale;
        ctx.font = `${fontSize}px Arial`;
        const textWidth = ctx.measureText(`${distance.toFixed(1)} ft`).width;
        ctx.fillRect(midX - textWidth/2 - padding, midY - fontSize/2 - padding, textWidth + padding*2, fontSize + padding*2);
        
        // Text
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${distance.toFixed(1)} ft`, midX, midY);
      }
      
      // Draw points
      section.points.forEach((point, pointIndex) => {
        const isSelected = selectedSectionIndex === sectionIndex && selectedPointIndex === pointIndex;
        const radius = (isSelected ? 8 : 6) / scale;
        
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#ffffff' : colors.stroke;
        ctx.fill();
        ctx.strokeStyle = isSelected ? colors.stroke : '#ffffff';
        ctx.lineWidth = 2 / scale;
        ctx.stroke();
        
        // Point number
        ctx.fillStyle = isSelected ? colors.stroke : '#ffffff';
        ctx.font = `bold ${9 / scale}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((pointIndex + 1).toString(), point.x, point.y);
      });
      
      // Section label
      const centerX = section.points.reduce((sum, p) => sum + p.x, 0) / section.points.length;
      const centerY = section.points.reduce((sum, p) => sum + p.y, 0) / section.points.length;
      
      ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
      const labelFontSize = 11 / scale;
      ctx.font = `bold ${labelFontSize}px Arial`;
      const labelText = `${section.name}: ${Math.round(section.area)} sq ft`;
      const labelWidth = ctx.measureText(labelText).width;
      ctx.fillRect(centerX - labelWidth/2 - 6/scale, centerY - labelFontSize/2 - 4/scale, labelWidth + 12/scale, labelFontSize + 8/scale);
      
      ctx.fillStyle = colors.stroke;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, centerX, centerY);
    });
    
    // Draw current drawing section
    if (currentPoints.length > 0) {
      const colorIndex = sections.length % SECTION_COLORS.length;
      const colors = SECTION_COLORS[colorIndex];
      
      // Fill if 3+ points
      if (currentPoints.length >= 3) {
        ctx.beginPath();
        ctx.moveTo(currentPoints[0].x, currentPoints[0].y);
        for (let i = 1; i < currentPoints.length; i++) {
          ctx.lineTo(currentPoints[i].x, currentPoints[i].y);
        }
        if (currentPoint && isDrawing) {
          ctx.lineTo(currentPoint.x, currentPoint.y);
        }
        ctx.closePath();
        ctx.fillStyle = colors.fill;
        ctx.fill();
      }
      
      // Stroke
      ctx.beginPath();
      ctx.moveTo(currentPoints[0].x, currentPoints[0].y);
      for (let i = 1; i < currentPoints.length; i++) {
        ctx.lineTo(currentPoints[i].x, currentPoints[i].y);
      }
      if (currentPoint && isDrawing) {
        ctx.lineTo(currentPoint.x, currentPoint.y);
      }
      if (currentPoints.length >= 3 && !isDrawing) {
        ctx.closePath();
      }
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2 / scale;
      ctx.stroke();
      
      // Line to current point
      if (isDrawing && currentPoint && currentPoints.length > 0) {
        ctx.beginPath();
        ctx.moveTo(currentPoints[currentPoints.length - 1].x, currentPoints[currentPoints.length - 1].y);
        ctx.lineTo(currentPoint.x, currentPoint.y);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
        ctx.lineWidth = 2 / scale;
        ctx.setLineDash([5 / scale, 5 / scale]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      
      // Draw measurements on edges
      if (currentPoints.length >= 2) {
        for (let i = 0; i < currentPoints.length; i++) {
          const j = (i + 1) % currentPoints.length;
          if (j === 0 && isDrawing) continue;
          
          const midX = (currentPoints[i].x + currentPoints[j].x) / 2;
          const midY = (currentPoints[i].y + currentPoints[j].y) / 2;
          
          const dx = currentPoints[j].x - currentPoints[i].x;
          const dy = currentPoints[j].y - currentPoints[i].y;
          const distance = Math.sqrt(dx * dx + dy * dy) * getScaleFactor();
          
          ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
          const padding = 4 / scale;
          const fontSize = 10 / scale;
          ctx.font = `${fontSize}px Arial`;
          const textWidth = ctx.measureText(`${distance.toFixed(1)} ft`).width;
          ctx.fillRect(midX - textWidth/2 - padding, midY - fontSize/2 - padding, textWidth + padding*2, fontSize + padding*2);
          
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${distance.toFixed(1)} ft`, midX, midY);
        }
      }
      
      // Draw points
      currentPoints.forEach((point, index) => {
        const isFirst = index === 0;
        const isSelected = selectedSectionIndex === -1 && selectedPointIndex === index;
        const radius = (isSelected ? 8 : isFirst ? 8 : 6) / scale;
        
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isFirst ? '#22c55e' : (isSelected ? '#ffffff' : colors.stroke);
        ctx.fill();
        ctx.strokeStyle = isSelected ? colors.stroke : '#ffffff';
        ctx.lineWidth = 2 / scale;
        ctx.stroke();
        
        ctx.fillStyle = isFirst ? '#ffffff' : (isSelected ? colors.stroke : '#ffffff');
        ctx.font = `bold ${9 / scale}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((index + 1).toString(), point.x, point.y);
      });
    }
    
    ctx.restore();
    
    // Draw zoom indicator (not transformed)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(canvas.width - 70, 10, 60, 24);
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(scale * 100)}%`, canvas.width - 40, 26);
    
  }, [sections, currentPoints, currentPoint, isDrawing, offset, scale, selectedPointIndex, selectedSectionIndex, getScaleFactor]);

  // Finish current section
  const finishCurrentSection = useCallback(() => {
    if (currentPoints.length < 3) return;
    
    const area = calculatePolygonArea(currentPoints);
    const perimeter = calculatePerimeter(currentPoints);
    const colorIndex = sections.length % SECTION_COLORS.length;
    
    const newSection: RoofSection = {
      id: `section-${Date.now()}`,
      name: SECTION_COLORS[colorIndex].name,
      color: SECTION_COLORS[colorIndex].stroke,
      points: [...currentPoints],
      area,
      perimeter,
    };
    
    const newSections = [...sections, newSection];
    setSections(newSections);
    setCurrentPoints([]);
    setIsDrawing(false);
    setCurrentPoint(null);
    
    updateTotalMeasurement(newSections);
  }, [currentPoints, sections, calculatePolygonArea, calculatePerimeter, updateTotalMeasurement]);

  // Handle mouse down
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isActive) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Middle mouse or alt+click for panning
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      setIsPanning(true);
      setPanStart({ x: x - offset.x, y: y - offset.y });
      return;
    }
    
    // Right click to delete point in edit mode
    if (e.button === 2 && editMode === 'edit') {
      const nearPoint = findNearPoint(x, y);
      if (nearPoint) {
        if (nearPoint.sectionIndex === -1) {
          const newPoints = [...currentPoints];
          newPoints.splice(nearPoint.pointIndex, 1);
          setCurrentPoints(newPoints);
        } else {
          const newSections = [...sections];
          newSections[nearPoint.sectionIndex].points.splice(nearPoint.pointIndex, 1);
          
          if (newSections[nearPoint.sectionIndex].points.length >= 3) {
            newSections[nearPoint.sectionIndex].area = calculatePolygonArea(newSections[nearPoint.sectionIndex].points);
            newSections[nearPoint.sectionIndex].perimeter = calculatePerimeter(newSections[nearPoint.sectionIndex].points);
          } else if (newSections[nearPoint.sectionIndex].points.length < 3) {
            newSections.splice(nearPoint.sectionIndex, 1);
          }
          
          setSections(newSections);
          updateTotalMeasurement(newSections);
        }
      }
      return;
    }
    
    if (editMode === 'edit') {
      const nearPoint = findNearPoint(x, y);
      if (nearPoint) {
        setSelectedSectionIndex(nearPoint.sectionIndex);
        setSelectedPointIndex(nearPoint.pointIndex);
        setIsDragging(true);
        
        const point = nearPoint.sectionIndex === -1 
          ? currentPoints[nearPoint.pointIndex]
          : sections[nearPoint.sectionIndex].points[nearPoint.pointIndex];
        
        const screenPoint = canvasToScreen(point.x, point.y);
        setDragOffset({ x: x - screenPoint.x, y: y - screenPoint.y });
        return;
      }
    }
    
    if (editMode === 'draw') {
      const canvasPoint = screenToCanvas(x, y);
      
      // Check if clicking near first point to close polygon
      if (currentPoints.length >= 3) {
        const dx = canvasPoint.x - currentPoints[0].x;
        const dy = canvasPoint.y - currentPoints[0].y;
        if (Math.sqrt(dx * dx + dy * dy) < 15 / scale) {
          finishCurrentSection();
          return;
        }
      }
      
      setCurrentPoints([...currentPoints, canvasPoint]);
      setIsDrawing(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Panning
    if (isPanning) {
      setOffset({ x: x - panStart.x, y: y - panStart.y });
      return;
    }
    
    // Dragging point
    if (isDragging && selectedPointIndex !== null) {
      const newCanvasPoint = screenToCanvas(x - dragOffset.x, y - dragOffset.y);
      
      if (selectedSectionIndex === -1) {
        const newPoints = [...currentPoints];
        newPoints[selectedPointIndex] = newCanvasPoint;
        setCurrentPoints(newPoints);
      } else if (selectedSectionIndex !== null) {
        const newSections = [...sections];
        newSections[selectedSectionIndex].points[selectedPointIndex] = newCanvasPoint;
        
        newSections[selectedSectionIndex].area = calculatePolygonArea(newSections[selectedSectionIndex].points);
        newSections[selectedSectionIndex].perimeter = calculatePerimeter(newSections[selectedSectionIndex].points);
        
        setSections(newSections);
      }
      return;
    }
    
    // Update current point while drawing
    if (isActive && isDrawing && editMode === 'draw') {
      setCurrentPoint(screenToCanvas(x, y));
    }
    
    // Change cursor based on hover
    if (isActive && editMode === 'edit') {
      const nearPoint = findNearPoint(x, y);
      canvas.style.cursor = nearPoint ? 'move' : 'default';
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
    
    if (isDragging) {
      setIsDragging(false);
      updateTotalMeasurement(sections);
    }
  };

  const handleDoubleClick = () => {
    if (currentPoints.length >= 3 && editMode === 'draw') {
      finishCurrentSection();
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  // Add new section
  const addNewSection = () => {
    if (currentPoints.length >= 3) {
      finishCurrentSection();
    }
    setEditMode('draw');
    setSelectedPointIndex(null);
    setSelectedSectionIndex(null);
  };

  // Delete section
  const deleteSection = (index: number) => {
    const newSections = [...sections];
    newSections.splice(index, 1);
    setSections(newSections);
    updateTotalMeasurement(newSections);
  };

  // Clear all
  const clearAll = () => {
    setSections([]);
    setCurrentPoints([]);
    setIsDrawing(false);
    setCurrentPoint(null);
    setSelectedPointIndex(null);
    setSelectedSectionIndex(null);
    onMeasurementComplete(0, 0, []);
  };

  // Undo last point
  const undoLastPoint = () => {
    if (currentPoints.length > 0) {
      setCurrentPoints(currentPoints.slice(0, -1));
    }
  };

  // Reset zoom
  const resetZoom = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  // Zoom in/out
  const zoomIn = () => setScale(Math.min(4, scale * 1.2));
  const zoomOut = () => setScale(Math.max(0.5, scale / 1.2));

  // Redraw when state changes
  useEffect(() => {
    draw();
  }, [draw]);

  // Handle wheel zoom with native event (to allow preventDefault)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isActive) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
      const newScale = Math.max(0.5, Math.min(4, scale * zoomFactor));
      
      // Zoom toward mouse position
      const scaleChange = newScale / scale;
      setOffset(prev => ({
        x: mouseX - (mouseX - prev.x) * scaleChange,
        y: mouseY - (mouseY - prev.y) * scaleChange,
      }));
      setScale(newScale);
    };

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [isActive, scale]);

  // Setup canvas size
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      if (canvas.width !== rect.width || canvas.height !== rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
        draw();
      }
    };
    
    const timer = setTimeout(resizeCanvas, 100);
    resizeCanvas();
    
    window.addEventListener('resize', resizeCanvas);
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', resizeCanvas);
      resizeObserver.disconnect();
    };
  }, [draw]);

  const { totalArea, totalPerimeter } = getTotalMeasurements();

  return (
    <div className="absolute inset-0 w-full h-full z-10" ref={containerRef}>
      {/* Drawing Canvas */}
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        onContextMenu={handleContextMenu}
        className="absolute inset-0"
        style={{ 
          touchAction: 'none',
          cursor: isActive ? (editMode === 'draw' ? 'crosshair' : 'default') : 'default',
          pointerEvents: isActive ? 'auto' : 'none',
          background: 'transparent'
        }}
      />
      
      {/* Main Controls */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2" style={{ pointerEvents: 'auto' }}>
        <button
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all shadow-lg ${
            isActive
              ? 'bg-amber-500 text-slate-900 hover:bg-amber-400'
              : 'bg-slate-800/90 text-white hover:bg-slate-700 border border-slate-600'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          {isActive ? '✏️ Drawing Mode ON' : '📐 Draw Roof Outline'}
        </button>
        
        {isActive && (
          <>
            {/* Mode Toggle */}
            <div className="flex gap-1 bg-slate-800/90 rounded-lg p-1 border border-slate-600 shadow-lg">
              <button
                onClick={() => setEditMode('draw')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                  editMode === 'draw' ? 'bg-amber-500 text-slate-900' : 'text-slate-400 hover:text-white'
                }`}
              >
                ✏️ Draw
              </button>
              <button
                onClick={() => setEditMode('edit')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                  editMode === 'edit' ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                ✋ Edit Points
              </button>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2">
              {editMode === 'draw' && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); undoLastPoint(); }}
                    disabled={currentPoints.length === 0}
                    className="px-3 py-2 rounded-lg font-medium text-xs bg-slate-800/90 text-white hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 shadow-lg border border-slate-600"
                  >
                    ↩️ Undo
                  </button>
                  
                  {currentPoints.length >= 3 && (
                    <button
                      onClick={(e) => { e.stopPropagation(); finishCurrentSection(); }}
                      className="px-3 py-2 rounded-lg font-medium text-xs bg-green-600/90 text-white hover:bg-green-500 flex items-center gap-1.5 shadow-lg"
                    >
                      ✅ Complete Section
                    </button>
                  )}
                </>
              )}
              
              {sections.length > 0 && (
                <button
                  onClick={(e) => { e.stopPropagation(); addNewSection(); }}
                  className="px-3 py-2 rounded-lg font-medium text-xs bg-violet-600/90 text-white hover:bg-violet-500 flex items-center gap-1.5 shadow-lg"
                >
                  ➕ Add Section
                </button>
              )}
              
              <button
                onClick={(e) => { e.stopPropagation(); clearAll(); }}
                className="px-3 py-2 rounded-lg font-medium text-xs bg-red-600/90 text-white hover:bg-red-500 flex items-center gap-1.5 shadow-lg"
              >
                🗑️ Clear All
              </button>
            </div>
          </>
        )}
      </div>
      
      {/* Zoom Controls */}
      {isActive && (
        <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-1" style={{ pointerEvents: 'auto' }}>
          <button
            onClick={zoomIn}
            className="w-10 h-10 bg-slate-800/90 hover:bg-slate-700 text-white rounded-lg shadow-lg border border-slate-600 flex items-center justify-center text-xl font-bold"
          >
            +
          </button>
          <button
            onClick={resetZoom}
            className="w-10 h-8 bg-slate-800/90 hover:bg-slate-700 text-white rounded-lg shadow-lg border border-slate-600 flex items-center justify-center text-xs"
          >
            {Math.round(scale * 100)}%
          </button>
          <button
            onClick={zoomOut}
            className="w-10 h-10 bg-slate-800/90 hover:bg-slate-700 text-white rounded-lg shadow-lg border border-slate-600 flex items-center justify-center text-xl font-bold"
          >
            −
          </button>
        </div>
      )}
      
      {/* Right Panel - Sections & Calibration */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2" style={{ pointerEvents: 'auto' }}>
        {/* Sections Toggle */}
        {sections.length > 0 && (
          <button
            onClick={() => setShowSectionsPanel(!showSectionsPanel)}
            className="bg-slate-800/90 backdrop-blur rounded-lg px-3 py-2 shadow-lg border border-slate-600 text-white text-sm flex items-center gap-2 hover:bg-slate-700"
          >
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            {sections.length} Section{sections.length > 1 ? 's' : ''}
          </button>
        )}
        
        {/* Sections Panel */}
        {showSectionsPanel && sections.length > 0 && (
          <div className="bg-slate-800/95 backdrop-blur rounded-lg p-3 shadow-lg border border-slate-600 w-64 max-h-80 overflow-y-auto">
            <div className="text-xs text-amber-400 font-medium mb-2">📊 Roof Sections</div>
            
            <div className="space-y-2">
              {sections.map((section, index) => {
                const colorIndex = index % SECTION_COLORS.length;
                return (
                  <div key={section.id} className="bg-slate-900/50 rounded-lg p-2 border border-slate-700">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: SECTION_COLORS[colorIndex].stroke }}
                        ></span>
                        <span className="text-sm text-white font-medium">{section.name}</span>
                      </div>
                      <button
                        onClick={() => deleteSection(index)}
                        className="text-red-400 hover:text-red-300 p-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="text-xs text-slate-400">
                      <span className="text-amber-400 font-semibold">{Math.round(section.area).toLocaleString()} sq ft</span>
                      <span className="mx-2">•</span>
                      {Math.round(section.perimeter)} ft perimeter
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-3 pt-3 border-t border-slate-700">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Total Area:</span>
                <span className="text-amber-400 font-bold">{Math.round(totalArea).toLocaleString()} sq ft</span>
              </div>
            </div>
          </div>
        )}
        
        {/* Calibration */}
        <button
          onClick={() => setShowCalibration(!showCalibration)}
          className="bg-slate-800/90 backdrop-blur rounded-lg px-3 py-2 shadow-lg border border-slate-600 text-white text-sm flex items-center gap-2 hover:bg-slate-700"
        >
          ⚙️ {showCalibration ? 'Hide' : 'Calibrate'}
        </button>
        
        {showCalibration && (
          <div className="bg-slate-800/95 backdrop-blur rounded-lg p-3 shadow-lg border border-slate-600 w-64">
            <div className="text-xs text-amber-400 font-medium mb-2">🎯 Fine-tune Accuracy</div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Scale Factor</span>
                <span className="text-white font-mono">{calibrationFactor.toFixed(2)}x</span>
              </div>
              
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.05"
                value={calibrationFactor}
                onChange={(e) => {
                  const newFactor = parseFloat(e.target.value);
                  setCalibrationFactor(newFactor);
                  
                  // Recalculate all sections
                  const baseScale = BASE_SCALE_FACTORS[mapZoom] || 0.318;
                  const newScale = baseScale * newFactor / scale;
                  
                  const newSections = sections.map(section => ({
                    ...section,
                    area: (() => {
                      let area = 0;
                      for (let i = 0; i < section.points.length; i++) {
                        const j = (i + 1) % section.points.length;
                        area += section.points[i].x * section.points[j].y;
                        area -= section.points[j].x * section.points[i].y;
                      }
                      return Math.abs(area) / 2 * newScale * newScale;
                    })(),
                    perimeter: (() => {
                      let perimeter = 0;
                      for (let i = 0; i < section.points.length; i++) {
                        const j = (i + 1) % section.points.length;
                        const dx = section.points[j].x - section.points[i].x;
                        const dy = section.points[j].y - section.points[i].y;
                        perimeter += Math.sqrt(dx * dx + dy * dy);
                      }
                      return perimeter * newScale;
                    })(),
                  }));
                  
                  setSections(newSections);
                  updateTotalMeasurement(newSections);
                }}
                className="w-full accent-amber-500"
              />
              
              <div className="flex justify-between text-xs text-slate-500">
                <span>Smaller</span>
                <button 
                  onClick={() => setCalibrationFactor(1.0)}
                  className="text-amber-400 hover:underline"
                >
                  Reset
                </button>
                <span>Larger</span>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-slate-700">
              <p className="text-xs text-slate-500">
                💡 Tip: Compare to a known measurement (garage door = ~16ft, car = ~15ft)
              </p>
            </div>
          </div>
        )}
      </div>
      
      {/* Measurements Display */}
      {totalArea > 0 && (
        <div className="absolute bottom-4 left-4 z-20 bg-slate-900/95 backdrop-blur rounded-xl p-4 border border-amber-500/30 shadow-lg" style={{ pointerEvents: 'auto' }}>
          <div className="text-xs text-slate-400 mb-1">✅ Total Measured Area</div>
          <div className="text-2xl font-bold text-amber-400">
            {Math.round(totalArea).toLocaleString()} sq ft
          </div>
          <div className="text-sm text-slate-400 mt-1">
            Perimeter: {Math.round(totalPerimeter).toLocaleString()} ft
          </div>
          {sections.length > 1 && (
            <div className="text-xs text-violet-400 mt-2">
              {sections.length} sections measured
            </div>
          )}
        </div>
      )}
      
      {/* Instructions */}
      {isActive && sections.length === 0 && currentPoints.length === 0 && (
        <div className="absolute bottom-4 right-20 z-20 bg-slate-800/90 backdrop-blur rounded-lg p-3 max-w-xs shadow-lg border border-slate-600" style={{ pointerEvents: 'auto' }}>
          <div className="text-sm text-white font-medium mb-2">📐 How to Measure</div>
          <ol className="text-xs text-slate-300 space-y-1">
            <li>1. Click to place corner points</li>
            <li>2. Click green first point to close</li>
            <li>3. Use scroll wheel to zoom</li>
            <li>4. Alt+drag to pan the view</li>
            <li>5. Switch to "Edit" to move points</li>
          </ol>
        </div>
      )}
      
      {/* Edit mode hint */}
      {isActive && editMode === 'edit' && (
        <div className="absolute bottom-20 right-4 z-20 bg-blue-500/20 backdrop-blur rounded-lg p-2 border border-blue-500/30 shadow-lg" style={{ pointerEvents: 'auto' }}>
          <p className="text-xs text-blue-400">
            👆 Drag points to move • Right-click to delete
          </p>
        </div>
      )}
    </div>
  );
};

export default RoofDrawingTool;
