'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Button } from './Button';
import { Calendar } from './Calendar';
import { Popover, PopoverContent, PopoverTrigger } from './Popover';
import { cn } from '@/lib/utils';

interface Props {
    className?: string;
    datePickerClassName?: string;
}

export default function DateRangePicker({ className, datePickerClassName }: Props) {
    const [startDate, setStartDate] = useState<Date>();
    const [endDate, setEndDate] = useState<Date>();
    const [isStartOpen, setIsStartOpen] = useState(false);
    const [isEndOpen, setIsEndOpen] = useState(false);

    const handleStartSelect = (date: Date | undefined) => {
        setStartDate(date);
        setIsStartOpen(false);

        // If end date is before start date, reset end date
        if (endDate && date && endDate < date) {
            setEndDate(undefined);
        }
    };

    const handleEndSelect = (date: Date | undefined) => {
        setEndDate(date);
        setIsEndOpen(false);

        // If start date is after end date, reset start date
        if (startDate && date && startDate > date) {
            setStartDate(undefined);
        }
    };

    return (
        <div className={cn('flex items-center justify-center gap-[10px]', className)}>
            <Popover open={isStartOpen} onOpenChange={setIsStartOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className={cn(`relative flex w-[250px] justify-between text-left font-normal ${!startDate ? 'text-gray-500' : ''}`, datePickerClassName)}>
                        <p>{startDate ? format(startDate, 'PPP') : '시작일'}</p>

                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M6.5 1.66797C6.86819 1.66797 7.16667 1.96645 7.16667 2.33464V4.16801L12.832 4.16807V2.33464C12.832 1.96645 13.1305 1.66797 13.4987 1.66797C13.8669 1.66797 14.1654 1.96645 14.1654 2.33464V4.16809L15.9994 4.16811C16.8278 4.16812 17.4993 4.83969 17.4993 5.66811V16.0015C17.4993 16.8299 16.8278 17.5015 15.9993 17.5015H4C3.17157 17.5015 2.5 16.8299 2.5 16.0015V5.66797C2.5 4.83954 3.17158 4.16796 4.00002 4.16797L5.83333 4.16799V2.33464C5.83333 1.96645 6.13181 1.66797 6.5 1.66797ZM4 5.5013C3.90795 5.5013 3.83333 5.57592 3.83333 5.66797V7.66813H16.166V5.66811C16.166 5.57607 16.0914 5.50145 15.9994 5.50145L4 5.5013ZM3.83333 16.0015V9.00147H16.166V16.0015C16.166 16.0935 16.0914 16.1681 15.9993 16.1681H4C3.90795 16.1681 3.83333 16.0935 3.83333 16.0015ZM6.33464 11.668C5.8744 11.668 5.5013 12.0411 5.5013 12.5013C5.5013 12.9615 5.8744 13.3346 6.33464 13.3346C6.79487 13.3346 7.16797 12.9615 7.16797 12.5013C7.16797 12.0411 6.79487 11.668 6.33464 11.668ZM10 11.668C9.53976 11.668 9.16667 12.0411 9.16667 12.5013C9.16667 12.9615 9.53976 13.3346 10 13.3346C10.4602 13.3346 10.8333 12.9615 10.8333 12.5013C10.8333 12.0411 10.4602 11.668 10 11.668ZM12.8353 12.5013C12.8353 12.0411 13.2084 11.668 13.6686 11.668C14.1289 11.668 14.502 12.0411 14.502 12.5013C14.502 12.9615 14.1289 13.3346 13.6686 13.3346C13.2084 13.3346 12.8353 12.9615 12.8353 12.5013Z"
                                fill="#58616A"
                            />
                        </svg>
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={startDate} onSelect={handleStartSelect} initialFocus />
                </PopoverContent>
            </Popover>

            <span className="text-[15px] font-medium leading-[10%] text-[#1e2124]">~</span>
            <Popover open={isEndOpen} onOpenChange={setIsEndOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className={cn(`relative flex w-[250px] justify-between text-left font-normal ${!startDate ? 'text-gray-500' : ''}`, datePickerClassName)}>
                        <p> {endDate ? format(endDate, 'PPP') : '종료일'}</p>

                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M6.5 1.66797C6.86819 1.66797 7.16667 1.96645 7.16667 2.33464V4.16801L12.832 4.16807V2.33464C12.832 1.96645 13.1305 1.66797 13.4987 1.66797C13.8669 1.66797 14.1654 1.96645 14.1654 2.33464V4.16809L15.9994 4.16811C16.8278 4.16812 17.4993 4.83969 17.4993 5.66811V16.0015C17.4993 16.8299 16.8278 17.5015 15.9993 17.5015H4C3.17157 17.5015 2.5 16.8299 2.5 16.0015V5.66797C2.5 4.83954 3.17158 4.16796 4.00002 4.16797L5.83333 4.16799V2.33464C5.83333 1.96645 6.13181 1.66797 6.5 1.66797ZM4 5.5013C3.90795 5.5013 3.83333 5.57592 3.83333 5.66797V7.66813H16.166V5.66811C16.166 5.57607 16.0914 5.50145 15.9994 5.50145L4 5.5013ZM3.83333 16.0015V9.00147H16.166V16.0015C16.166 16.0935 16.0914 16.1681 15.9993 16.1681H4C3.90795 16.1681 3.83333 16.0935 3.83333 16.0015ZM6.33464 11.668C5.8744 11.668 5.5013 12.0411 5.5013 12.5013C5.5013 12.9615 5.8744 13.3346 6.33464 13.3346C6.79487 13.3346 7.16797 12.9615 7.16797 12.5013C7.16797 12.0411 6.79487 11.668 6.33464 11.668ZM10 11.668C9.53976 11.668 9.16667 12.0411 9.16667 12.5013C9.16667 12.9615 9.53976 13.3346 10 13.3346C10.4602 13.3346 10.8333 12.9615 10.8333 12.5013C10.8333 12.0411 10.4602 11.668 10 11.668ZM12.8353 12.5013C12.8353 12.0411 13.2084 11.668 13.6686 11.668C14.1289 11.668 14.502 12.0411 14.502 12.5013C14.502 12.9615 14.1289 13.3346 13.6686 13.3346C13.2084 13.3346 12.8353 12.9615 12.8353 12.5013Z"
                                fill="#58616A"
                            />
                        </svg>
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={endDate} onSelect={handleEndSelect} initialFocus disabled={(date) => (startDate ? date < startDate : false)} />
                </PopoverContent>
            </Popover>
        </div>
    );
}
