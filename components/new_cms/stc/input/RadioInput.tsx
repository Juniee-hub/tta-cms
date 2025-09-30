'use client';
import { cn } from '@/lib/utils';

import type React from 'react';
import { useState } from 'react';

type RadioOptionType = {
    value: string;
    label: string;
};

type Props = {
    options: RadioOptionType[];
    defaultValue?: string;
    name: string;
    onChange?: (value: string) => void;
    className?: string;
    optionClassName?: string;
};

const RadioInput: React.FC<Props> = ({ options, defaultValue, name, onChange, className = '', optionClassName }) => {
    const [selectedValue, setSelectedValue] = useState<string>(defaultValue || '');

    const onChangeValue = (value: string) => {
        setSelectedValue(value);
        if (onChange) {
            onChange(value);
        }
    };

    return (
        <div className={cn(`flex  items-center gap-[20px] self-stretch`, className)}>
            {options.map((option) => (
                <label key={option.value} className={cn('flex flex cursor-pointer items-center items-center gap-3', optionClassName)}>
                    <div className="relative flex items-center justify-center ">
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={selectedValue === option.value}
                            onChange={() => onChangeValue(option.value)}
                            className="sr-only" // Hide the default radio button
                        />
                        {selectedValue === option.value ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23" fill="none">
                                <g filter="url(#filter0_dd_3185_2943)">
                                    <circle cx="11" cy="11" r="9" fill="white" />
                                    <circle cx="11" cy="11" r="8.55" stroke="#CDD1D5" strokeWidth="0.9" />
                                </g>
                                <g filter="url(#filter1_dd_3185_2943)">
                                    <circle cx="10.9999" cy="10.9984" r="3.6" fill="#0B50D0" />
                                </g>
                                <defs>
                                    <filter id="filter0_dd_3185_2943" x="0.2" y="0.2" width="21.6" height="22.5" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                        <feOffset />
                                        <feGaussianBlur stdDeviation="0.9" />
                                        <feComposite in2="hardAlpha" operator="out" />
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_3185_2943" />
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                        <feOffset dy="0.9" />
                                        <feGaussianBlur stdDeviation="0.9" />
                                        <feComposite in2="hardAlpha" operator="out" />
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                                        <feBlend mode="normal" in2="effect1_dropShadow_3185_2943" result="effect2_dropShadow_3185_2943" />
                                        <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_3185_2943" result="shape" />
                                    </filter>
                                    <filter id="filter1_dd_3185_2943" x="5.5999" y="5.59844" width="10.8" height="11.6992" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                        <feOffset />
                                        <feGaussianBlur stdDeviation="0.9" />
                                        <feComposite in2="hardAlpha" operator="out" />
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_3185_2943" />
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                        <feOffset dy="0.9" />
                                        <feGaussianBlur stdDeviation="0.9" />
                                        <feComposite in2="hardAlpha" operator="out" />
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                                        <feBlend mode="normal" in2="effect1_dropShadow_3185_2943" result="effect2_dropShadow_3185_2943" />
                                        <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_3185_2943" result="shape" />
                                    </filter>
                                </defs>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23" fill="none">
                                <g filter="url(#filter0_dd_3185_5106)">
                                    <circle cx="11" cy="11" r="9" fill="white" />
                                    <circle cx="11" cy="11" r="8.55" stroke="#CDD1D5" strokeWidth="0.9" />
                                </g>
                                <defs>
                                    <filter id="filter0_dd_3185_5106" x="0.2" y="0.2" width="21.6" height="22.5" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                        <feOffset />
                                        <feGaussianBlur stdDeviation="0.9" />
                                        <feComposite in2="hardAlpha" operator="out" />
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_3185_5106" />
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                        <feOffset dy="0.9" />
                                        <feGaussianBlur stdDeviation="0.9" />
                                        <feComposite in2="hardAlpha" operator="out" />
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                                        <feBlend mode="normal" in2="effect1_dropShadow_3185_5106" result="effect2_dropShadow_3185_5106" />
                                        <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_3185_5106" result="shape" />
                                    </filter>
                                </defs>
                            </svg>
                        )}
                    </div>
                    <span className="text-[15px] font-normal leading-[10%] text-[#131416]">{option.label}</span>
                </label>
            ))}
        </div>
    );
};
export default RadioInput;
