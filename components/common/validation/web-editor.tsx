import { UseFormSetValue } from 'react-hook-form';

interface WebEditorProps {
    setValue: UseFormSetValue<any>;
    setFormData?: (formData: any) => void;
    formData?: any;
    parameterName?: string;
}

export const handleUpdateContent = ({ setValue, setFormData, formData, parameterName = 'content' }: WebEditorProps) => {
    const editorContent = (window as any).DEXT5 && (window as any).DEXT5.getBodyValue ? 
                        (window as any).DEXT5.getBodyValue(parameterName) : '';
    const validContent = editorContent
        .replace(/<(?!img\s*\/?>|img\s+[^>]*src=[^>]*>)[^>]*>/g, '')
        .replace(/&nbsp;/g, '')
        .trim();

    setValue(parameterName, validContent);
    setFormData && setFormData({ ...formData, [parameterName]: editorContent });
};
