'use client';

import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';
import { Dispatch, SetStateAction, useState } from 'react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setFormula: Dispatch<SetStateAction<string>>;
}

const FormulaCreateModalContent = ({ isOpen, onClose, setFormula }: Props) => {
    const [formulaValue, setFormulaValue] = useState('');

    const handleCreate = () => {
        setFormula(formulaValue);
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="수식입력">
            <Textarea name="formula" className="h-[230px] w-[710px]" value={formulaValue} onChange={(e) => setFormulaValue(e.target.value)} />
            <Button width="w-[108px]" variant="navy" fontWeight="bold" onClick={handleCreate} className="mt-6 place-self-center">
                함수입력
            </Button>
        </ModalLayout>
    );
};

export default FormulaCreateModalContent;
