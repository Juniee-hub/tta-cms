import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@headlessui/react';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { ListFormButton, UpdateFormButton } from './common/button/form';
import CheckModal from './common/modal/check-modal';


interface ColorPickerDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onColorSelect: (color: string) => void;
    currentColor: string;
    errors: any;
}

interface ColorPickerProps {
    value: string;
    onChange: (color: string) => void;
    showButton?: boolean;
    errors: any;
}

interface Position {
    x: number;
    y: number;
}

const ColorPickerDialog: React.FC<ColorPickerDialogProps> = ({ isOpen, onClose, onColorSelect, currentColor, errors={} }) => {
    const [selectedColor, setSelectedColor] = useState(currentColor || '#FF0000');
    const [opacity, setOpacity] = useState(100);
    const [isDragging, setIsDragging] = useState(false);
    const [isHueDragging, setIsHueDragging] = useState(false);
    const [pointerPosition, setPointerPosition] = useState<Position>({ x: 0, y: 0 });
    const [huePosition, setHuePosition] = useState<number>(0);

    const pickerRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);

    const [isChangeColorModalOpen, setIsChangeColorModalOpen] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setSelectedColor(currentColor || '#FF0000');
            if (pickerRef.current) {
                const rect = pickerRef.current.getBoundingClientRect();
                setPointerPosition({ 
                    x: rect.width,
                    y: 0
                });
            }
            if (sliderRef.current) {
                const rect = sliderRef.current.getBoundingClientRect();
                const hue = getHueFromRGB(currentColor || '#FF0000');
                setHuePosition((hue / 360) * rect.width);
            }
        }
    }, [isOpen, currentColor]);

    const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
            ? {
                  r: parseInt(result[1], 16),
                  g: parseInt(result[2], 16),
                  b: parseInt(result[3], 16),
              }
            : { r: 0, g: 0, b: 0 };
    };

    const getHueFromRGB = (hex: string): number => {
        const { r, g, b } = hexToRgb(hex);
        const rNormalized = r / 255;
        const gNormalized = g / 255;
        const bNormalized = b / 255;

        const max = Math.max(rNormalized, gNormalized, bNormalized);
        const min = Math.min(rNormalized, gNormalized, bNormalized);
        let h = 0;

        if (max === min) {
            h = 0; // achromatic
        } else {
            const d = max - min;
            switch (max) {
                case rNormalized:
                    h = (gNormalized - bNormalized) / d + (gNormalized < bNormalized ? 6 : 0);
                    break;
                case gNormalized:
                    h = (bNormalized - rNormalized) / d + 2;
                    break;
                case bNormalized:
                    h = (rNormalized - gNormalized) / d + 4;
                    break;
            }
            h *= 60;
        }

        return h;
    };

    const hsvToHex = (h: number, s: number, v: number): string => {
        h = h === 360 ? 0 : h;
        s = s / 100;
        v = v / 100;

        const c = v * s;
        const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
        const m = v - c;

        let rPrime = 0;
        let gPrime = 0;
        let bPrime = 0;

        if (h >= 0 && h < 60) {
            [rPrime, gPrime, bPrime] = [c, x, 0];
        } else if (h >= 60 && h < 120) {
            [rPrime, gPrime, bPrime] = [x, c, 0];
        } else if (h >= 120 && h < 180) {
            [rPrime, gPrime, bPrime] = [0, c, x];
        } else if (h >= 180 && h < 240) {
            [rPrime, gPrime, bPrime] = [0, x, c];
        } else if (h >= 240 && h < 300) {
            [rPrime, gPrime, bPrime] = [x, 0, c];
        } else if (h >= 300 && h < 360) {
            [rPrime, gPrime, bPrime] = [c, 0, x];
        }

        const r = Math.round((rPrime + m) * 255);
        const g = Math.round((gPrime + m) * 255);
        const b = Math.round((bPrime + m) * 255);

        const toHex = (n: number): string => {
            const hex = n.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };

        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    };

    const updateColorFromPosition = (x: number, y: number) => {
        if (!pickerRef.current) return;

        const rect = pickerRef.current.getBoundingClientRect();
        const saturation = Math.max(0, Math.min(100, (x / rect.width) * 100));
        const brightness = Math.max(0, Math.min(100, 100 - (y / rect.height) * 100));

        const hue = getHueFromRGB(selectedColor);
        const color = hsvToHex(hue, saturation, brightness);
        setSelectedColor(color);
    };

    const updateHueFromPosition = (x: number) => {
        if (!sliderRef.current) return;

        const rect = sliderRef.current.getBoundingClientRect();
        const hue = Math.max(0, Math.min(360, (x / rect.width) * 360));
        const color = hsvToHex(hue, 100, 100);
        setSelectedColor(color);
        setHuePosition(x);
    };

    const handleMouseDown = (e: React.MouseEvent, type: 'picker' | 'hue') => {
        if (type === 'picker') {
            setIsDragging(true);
            const rect = pickerRef.current?.getBoundingClientRect();
            if (rect) {
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                setPointerPosition({ x, y });
                updateColorFromPosition(x, y);
            }
        } else {
            setIsHueDragging(true);
            const rect = sliderRef.current?.getBoundingClientRect();
            if (rect) {
                const x = e.clientX - rect.left;
                updateHueFromPosition(x);
            }
        }
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (isDragging && pickerRef.current) {
            const rect = pickerRef.current.getBoundingClientRect();
            const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
            const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
            setPointerPosition({ x, y });
            updateColorFromPosition(x, y);
        } else if (isHueDragging && sliderRef.current) {
            const rect = sliderRef.current.getBoundingClientRect();
            const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
            updateHueFromPosition(x);
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        setIsHueDragging(false);
    };

    useEffect(() => {
        if (isDragging || isHueDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging, isHueDragging]);

    useEffect(() => {
        if (!isOpen) return;
        const handleEscapeKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEscapeKey);
        return () => window.removeEventListener('keydown', handleEscapeKey);
    }, [isOpen, onClose]);

    const handleOverlayClick = () => {
        onClose();
    };

    return isOpen ? (
        <>
            <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                onClick={handleOverlayClick} // 모달 외부 클릭 시 닫기
            >
                <div
                    className="rounded-lg bg-white p-4 shadow-lg"
                    onClick={(e) => e.stopPropagation()} // 내부 클릭 시 닫히지 않도록 방지
                >
                    <div className="relative">
                        <div
                            ref={pickerRef}
                            className="mb-4 h-48 w-48 cursor-crosshair rounded shadow-inner"
                            style={{
                                background: `
                                    linear-gradient(to bottom, transparent 0%, black 100%),
                                    linear-gradient(to right, white 0%, ${selectedColor} 100%)
                                `,
                            }}
                            onMouseDown={(e) => {
                                e.stopPropagation(); // 클릭 이벤트 전파 중단
                                handleMouseDown(e, 'picker');
                            }}
                        >
                            {/* Color picker pointer */}
                            <div
                                className="absolute h-4 w-4 -translate-x-2 -translate-y-2 transform cursor-pointer rounded-full border-2 border-white shadow-lg"
                                style={{
                                    left: pointerPosition.x,
                                    top: pointerPosition.y,
                                    backgroundColor: selectedColor,
                                }}
                                onMouseDown={(e) => e.stopPropagation()} // 추가적으로 전파 방지
                            />
                        </div>
                    </div>
        
                    <div className="relative">
                        <div
                            ref={sliderRef}
                            className="mb-4 h-4 w-full cursor-pointer rounded"
                            style={{
                                background: 'linear-gradient(to right, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)',
                            }}
                            onMouseDown={(e) => {
                                e.stopPropagation(); // 클릭 이벤트 전파 중단
                                handleMouseDown(e, 'hue');
                            }}
                        >
                            {/* Hue slider pointer */}
                            <div
                                className="absolute -top-1 h-6 w-2 -translate-x-1 transform cursor-pointer rounded border-2 border-white shadow-lg"
                                style={{
                                    left: huePosition,
                                    backgroundColor: 'white',
                                }}
                                onMouseDown={(e) => e.stopPropagation()} // 추가적으로 전파 방지
                            />
                        </div>
                    </div>
        
                    <div className="mb-4 flex items-center gap-2">
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={opacity}
                            onChange={(e) => setOpacity(Number(e.target.value))}
                            className="w-full"
                            onClick={(e) => e.stopPropagation()} // 전파 중단
                        />
                        <span>{opacity}%</span>
                    </div>
        
                    <div className={`flex items-center gap-2 ${errors.color ? 'mb-1' : 'mb-4'}`}>
                        <div
                            className="h-8 w-8 rounded border"
                            style={{ backgroundColor: selectedColor }}
                            onClick={(e) => e.stopPropagation()} // 전파 방지
                        />
                        <input
                            type="text"
                            value={selectedColor.toUpperCase()}
                            onChange={(e) => setSelectedColor(e.target.value)}
                            className="rounded border px-2 py-1 uppercase"
                            onClick={(e) => e.stopPropagation()} // 전파 중단
                        />
                    </div>
                    {errors.color && <div className="mb-4 flex justify-end"><ErrorMessage message={errors.color} /></div>}
        
                    <div className="flex justify-end gap-2">
                        <ListFormButton text="취소" onClick={onClose} />
                        <UpdateFormButton text="변경" onClick={() => {
                            setIsChangeColorModalOpen(true);
                        }} />
                    </div>
                </div>
            </div>

            <CheckModal
                isOpen={isChangeColorModalOpen}
                onClose={() => setIsChangeColorModalOpen(false)}
                onConfirm={() => {
                    onColorSelect(selectedColor);
                    onClose();
                }}
                type="update"
                title="색상 변경"
                message="색상을 변경하시겠습니까?"
            />
        </>
    ) : null;
};

const ColorPicker: React.FC<ColorPickerProps> = ({ value, onChange, showButton = true, errors={} }) => {
    const [showColorPicker, setShowColorPicker] = useState(false);

    return (
        <>
            {showButton ? (
                <div className="flex w-full items-center justify-between gap-2">
                    <div className="h-4 w-4" style={{ backgroundColor: value || '#FF0000' }} />
                    <Button className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => setShowColorPicker(true)}>
                        변경
                    </Button>
                </div>
            ) : (
                <div className="flex justify-center">
                    <div className="h-4 w-4 cursor-pointer" style={{ backgroundColor: value || '#FF0000' }} onClick={() => setShowColorPicker(true)} />
                </div>
            )}

            <ColorPickerDialog 
                isOpen={showColorPicker}
                onClose={() => setShowColorPicker(false)}
                onColorSelect={onChange}
                currentColor={value} 
                errors={errors}
            />
        </>
    );
};

export default ColorPicker;
