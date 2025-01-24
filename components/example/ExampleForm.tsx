import { useState } from 'react';
import { BaseForm } from '@/components/common/form/BaseForm';
import { ExampleFormSchema, ExampleFormType } from '@/types/example/schema';
import { useZodForm } from '@/hooks/useZodForm';

export const ExampleForm = () => {
    const [formData, setFormData] = useState<Partial<ExampleFormType>>({
        displayFlag: 'Y',
        registDate: new Date().toISOString().split('T')[0]
    });
    const [files, setFiles] = useState<File[]>([]);
    
    const { getFieldConfigs, generateFormField } = useZodForm(ExampleFormSchema);
    const fieldConfigs = getFieldConfigs();

    const handleSubmit = async (data: ExampleFormType) => {
        // Handle form submission
        console.log('Form submitted:', {
            ...data,
            attachments: files.map(file => ({
                fileName: file.name,
                fileSize: file.size
            }))
        });
    };

    const handleChange = (field: keyof ExampleFormType) => (value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const fileList = e.target.files;
        if (fileList) {
            setFiles(Array.from(fileList));
        }
    };

    return (
        <BaseForm
            schema={ExampleFormSchema}
            onSubmit={handleSubmit}
            className="space-y-4 max-w-2xl mx-auto p-4"
        >
            {generateFormField(
                'title',
                fieldConfigs.title,
                formData.title,
                (e) => handleChange('title')(e.target.value)
            )}

            {generateFormField(
                'content',
                { ...fieldConfigs.content, type: 'textarea' },
                formData.content,
                (e) => handleChange('content')(e.target.value)
            )}

            {generateFormField(
                'displayFlag',
                {
                    ...fieldConfigs.displayFlag,
                    options: [
                        { label: '표시함', value: 'Y' },
                        { label: '표시안함', value: 'N' }
                    ]
                },
                formData.displayFlag,
                handleChange('displayFlag')
            )}

            {generateFormField(
                'registDate',
                { ...fieldConfigs.registDate, type: 'date' },
                formData.registDate,
                (e) => handleChange('registDate')(e.target.value)
            )}

            {generateFormField(
                'attachments',
                fieldConfigs.attachments,
                files.map(f => f.name).join(', '),
                handleFileChange
            )}

            <div className="flex justify-end gap-2">
                <button type="button" className="btn btn-outline-danger">
                    취소
                </button>
                <button type="submit" className="btn btn-primary">
                    저장
                </button>
            </div>
        </BaseForm>
    );
}; 