'use client';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';

interface Props {
    onSave?: () => void;
    editFormData?: {
        content: string;
    };
}

const EditorLayout = ({ onSave, editFormData }: Props) => {
    return (
        <div className="flex flex-col items-end">
            <ExistingFormField.WebEditor
                label=""
                site="newCms"
                minWidth=""
                value={editFormData?.content || ''}
                editorConfig={{
                    id: 'EditorContent',
                    initData: editFormData?.content || '',
                }}
                newCmsConfig={{
                    Height: '550px',
                }}
                className="mt-5 w-full"
            />
            <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onSave}>
                저장
            </Button>
        </div>
    );
};

export default EditorLayout;
