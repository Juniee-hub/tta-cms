import Image from 'next/image';
import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import Input from '@/components/ui/new-cms/Input';

const ColorPicker = () => {
    const [color, setColor] = useState('#000000');
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex flex-col gap-3">
            <div className="relative flex items-center gap-2">
                <div className="h-4 w-4 rounded-full" style={{ backgroundColor: color }} />
                <Input name="color" value={color} className="h-11 w-[340px]" onChange={(e) => setColor(e.target.value)} />
                <Image src="/cms/assets/newIcon/palette.svg" alt="palette" width={20} height={20} className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer" onClick={() => setIsOpen(!isOpen)} />
            </div>
            {isOpen && <HexColorPicker color={color} onChange={setColor} className="!w-full" />}
        </div>
    );
};

export default ColorPicker;
