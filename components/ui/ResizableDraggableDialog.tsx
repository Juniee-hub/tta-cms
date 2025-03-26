"use client";

import { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as React from "react";

interface ResizableDraggableContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  initialWidth?: string;
  initialHeight?: string;
  minWidth?: string;
  minHeight?: string;
  maxWidth?: string;
  maxHeight?: string;
  onOpenChange?: (open: boolean) => void;
}

const ResizableDraggableDialog = DialogPrimitive.Root;
const ResizableDraggableDialogTrigger = DialogPrimitive.Trigger;
const ResizableDraggableDialogPortal = DialogPrimitive.Portal;
const ResizableDraggableDialogClose = DialogPrimitive.Close;

const ResizableDraggableDialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
));
ResizableDraggableDialogOverlay.displayName = "ResizableDraggableDialogOverlay";

const ResizableDraggableDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ResizableDraggableContentProps
>(({ 
  className, 
  children, 
  initialWidth = "600px", 
  initialHeight = "400px", 
  minWidth = "300px", 
  minHeight = "200px", 
  maxWidth = "90vw", 
  maxHeight = "90vh",
  ...props 
}, ref) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ 
    width: initialWidth, 
    height: initialHeight 
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [resizing, setResizing] = useState<string | null>(null);
  const [initialSize, setInitialSize] = useState({ width: 0, height: 0 });
  const [initialPos, setInitialPos] = useState({ x: 0, y: 0 });
  const [tempSize, setTempSize] = useState<{ width: string; height: string } | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  
  const contentRef = useRef<HTMLDivElement | null>(null);

  // Set initial position on mount
  useEffect(() => {
    setPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    });
  }, []);

  // Reset position when dialog opens
  useEffect(() => {
    const handleOpenChange = (open: boolean) => {
      if (open) {
        // Calculate center position
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        // Set initial position to center of screen
        setPosition({ 
          x: centerX, 
          y: centerY 
        });

        // Reset size to initial values
        setSize({
          width: initialWidth,
          height: initialHeight
        });
        
        // Clear any temporary size
        setTempSize(null);
      }
    };

    if (props.onOpenChange) {
      const originalOnOpenChange = props.onOpenChange;
      props.onOpenChange = (open: boolean) => {
        handleOpenChange(open);
        originalOnOpenChange(open);
      };
    }
  }, [initialWidth, initialHeight]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).classList.contains('resizer')) return;
    if ((e.target as HTMLElement).closest('.dialog-title') || (e.target as HTMLElement).closest('.dialog-header')) {
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleResizeStart = (e: React.MouseEvent<HTMLDivElement>, direction: string) => {
    e.preventDefault();
    e.stopPropagation();
    setResizing(direction);
    setShowOverlay(true);
    setInitialSize({
      width: contentRef.current ? contentRef.current.offsetWidth : 0,
      height: contentRef.current ? contentRef.current.offsetHeight : 0
    });
    setInitialPos({
      x: e.clientX,
      y: e.clientY
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        e.preventDefault();
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;
        
        setPosition(prev => ({
          x: prev.x + deltaX,
          y: prev.y + deltaY
        }));
        setDragStart({ x: e.clientX, y: e.clientY });
      } else if (resizing) {
        e.preventDefault();
        
        const deltaX = e.clientX - initialPos.x;
        const deltaY = e.clientY - initialPos.y;
        
        const newSize = { ...size };
        
        if (resizing.includes('e')) {
          const newWidth = `${initialSize.width + deltaX}px`;
          newSize.width = newWidth;
        }
        if (resizing.includes('n')) {
          const newHeight = `${initialSize.height - deltaY}px`;
          newSize.height = newHeight;
        }
        
        setTempSize(newSize);
      }
    };

    const handleMouseUp = () => {
      if (resizing && tempSize) {
        setSize(tempSize);
        if (resizing.includes('n')) {
          setPosition(prev => ({ 
            ...prev, 
            y: prev.y + (initialPos.y - dragStart.y) 
          }));
        }
      }
      setIsDragging(false);
      setResizing(null);
      setTempSize(null);
      setShowOverlay(false);
    };

    if (isDragging || resizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragStart, resizing, initialPos, initialSize, tempSize]);

  return (
    <DialogPrimitive.Portal>
      <ResizableDraggableDialogOverlay />
      <DialogPrimitive.Content
        ref={(node) => {
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
          contentRef.current = node;
        }}
        className={cn(
          "fixed z-50 grid bg-background shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 rounded-[12px] cursor-default",
          className
        )}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          width: tempSize?.width || size.width,
          height: tempSize?.height || size.height,
          minWidth,
          minHeight,
          maxWidth,
          maxHeight,
          position: 'fixed',
          userSelect: 'none',
          padding: '20px'
        }}
        onMouseDown={handleMouseDown}
        {...props}
      >
        {children}
        
        {/* Iframe Overlay */}
        {showOverlay && (
          <div
            className="absolute inset-0 z-[2147483647] bg-transparent"
            style={{
              cursor: resizing?.includes('e') ? 'ew-resize' : 'ns-resize'
            }}
          />
        )}
        
        {/* Only top and right resizers */}
        <div 
          className="resizer resizer-n absolute top-0 left-0 right-0 h-2 cursor-ns-resize" 
          onMouseDown={(e) => handleResizeStart(e, 'n')} 
        />
        <div 
          className="resizer resizer-e absolute top-0 right-0 bottom-0 w-2 cursor-ew-resize" 
          onMouseDown={(e) => handleResizeStart(e, 'e')} 
        />
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});
ResizableDraggableDialogContent.displayName = "ResizableDraggableDialogContent";

const ResizableDraggableDialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "dialog-title tta-typography-heading-md mb-[16px] px-[16px] pt-[8px] cursor-move",
      className
    )}
    {...props}
  />
));
ResizableDraggableDialogTitle.displayName = "ResizableDraggableDialogTitle";

const ResizableDraggableDialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("dialog-header flex flex-col text-center sm:text-left cursor-move", className)}
    {...props}
  />
);
ResizableDraggableDialogHeader.displayName = "ResizableDraggableDialogHeader";

export {
  ResizableDraggableDialog,
  ResizableDraggableDialogTrigger,
  ResizableDraggableDialogContent,
  ResizableDraggableDialogHeader,
  ResizableDraggableDialogTitle,
  ResizableDraggableDialogClose,
  ResizableDraggableDialogPortal
}; 