'use client';

import NewCmsIconCalendar from '@/components/icon/new_cms/icon-calendar';
import { Korean } from 'flatpickr/dist/l10n/ko';
import React from 'react';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/themes/light.css';

interface Props {
    name: string;
    defaultValue?: string | Date | null;
    disabled?: boolean;
    width?: string;
    onChange?: (value: Date | null) => void;
    value?: string | Date | null;
}

const FormInputCalendar = ({ defaultValue, disabled, width = 'w-full', name, onChange, value }: Props) => {
    const selectedValue = value ?? defaultValue ?? undefined;

    return (
        <div className={`${width} relative cursor-pointer`}>
            <Flatpickr
                value={selectedValue}
                name={name}
                options={{
                    dateFormat: 'Y.m.d',
                    locale: Korean,
                    clickOpens: disabled ? false : true,
                    onChange: (date) => {
                        onChange?.(date[0] ?? null);
                    },
                }}
                className={`${
                    disabled ? 'cursor-default bg-[#F4F5F6] text-[#6D7882]' : 'cursor-pointer'
                } h-11 w-full rounded-[5px] border border-[#CDD1D0] px-5 text-[#1E2124] focus:outline-none focus:ring-0`}
            />
            <div className="absolute right-5 top-1/2 -translate-y-1/2">
                <NewCmsIconCalendar className="text-[#58616A]" />
            </div>
        </div>
    );
};

export default FormInputCalendar;
