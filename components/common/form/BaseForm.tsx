import { ReactNode, useState, useEffect, useRef } from 'react';
import { z } from 'zod';
import React from 'react';

interface BaseFormProps<T extends z.ZodType> {
    schema: T;
    onSubmit: (values: z.infer<T>) => void;
    children: ReactNode;
    className?: string;
    onError?: (errors: Record<string, string>) => void;
    fieldConfigs?: Record<string, any>;
}

export function BaseForm<T extends z.ZodType>({ 
    schema, 
    onSubmit, 
    children,
    className,
    onError,
    fieldConfigs = {},
}: BaseFormProps<T>) {
    const [errors, setErrors] = useState<Record<string, string>>({});
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        // Add small delay to ensure all inputs are rendered
        const timeoutId = setTimeout(() => {
            if (formRef.current) {
                const inputs = formRef.current.querySelectorAll('input:not([type="hidden"]), textarea, select');
                for (let i = 0; i < inputs.length; i++) {
                    const input = inputs[i];
                    const fieldName = input.getAttribute('name');
                    if (fieldName) {
                        const fieldConfig = fieldConfigs[fieldName];
                        if (!fieldConfig?.type || fieldConfig.type !== 'date') {
                            if (document.activeElement !== input) {
                                (input as HTMLElement).focus();
                                break;
                            }
                        }
                    }
                }
            }
        }, 100);

        return () => clearTimeout(timeoutId);
    }, []); // Only run on mount

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        try {
            // form 데이터 후처리
            const processedData = Object.entries(data).reduce((acc, [key, value]) => {
                const fieldConfig = fieldConfigs[key];

                if (key === 'content') {
                    // DEXT5 에디터의 내용을 직접 가져옴
                    const editorContent = (window as any).DEXT5.getBodyValue('content');
                    acc[key] = editorContent || '';
                } else if(fieldConfig?.type === 'date') {
                    acc[key] = value;
                } else if (fieldConfig?.type === 'file') {
                    const fileInput = e.currentTarget.querySelector(`[name="${key}"]`) as HTMLInputElement;
                    const fileData = fileInput?.getAttribute('data-files');
                    const files = fileInput?.files;
                    
                    try {
                        acc[key] = fileData ? JSON.parse(fileData) : [];
                        acc.binaryFiles = files ? Array.from(files) : [];
                    } catch (e) {
                        acc[key] = [];
                        acc.binaryFiles = [];
                    }
                } else if (fieldConfig?.type === 'hidden' && fieldConfig?._type === 'ZodNumber') {
                    acc[key] = Number(value);
                } else {
                    acc[key] = value;
                }
                
                return acc;
            }, {} as Record<string, any>);

            const validatedData = schema.parse(processedData);
            setErrors({});
            await onSubmit(validatedData);
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formattedErrors: Record<string, string> = {};
                error.errors.forEach((err) => {
                    if (err.path.length > 0) {
                        const fieldName = err.path[0].toString();
                        formattedErrors[fieldName] = err.message;
                    }
                });
                setErrors(formattedErrors);
                onError?.(formattedErrors);
            }
            console.error('Validation error:', error);
        }
    };

    // Clone children and pass error prop
    const childrenWithErrors = React.Children.map(children, (child) => {
        if (React.isValidElement(child) && typeof child.type !== 'string') {
            const fieldName = child.props.name;
            return React.cloneElement(child as React.ReactElement<any>, {
                error: fieldName ? errors[fieldName] : undefined
            });
        }
        return child;
    });

    return (
        <form ref={formRef} onSubmit={handleSubmit} className={className}>
            {childrenWithErrors}
        </form>
    );
} 