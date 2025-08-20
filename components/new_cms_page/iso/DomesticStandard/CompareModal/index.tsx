import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { DOMESTIC_STANDARD } from '@/lib/data/iso/dropdown';
import TableSection from './TableSection';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const CompareModal = ({ isOpen, onClose }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        recentVersion: '1.0',
        version: '버전 선택',
    });
    const [currentDefaultTable, setCurrentDefaultTable] = useState(1);
    const [currentAddTable, setCurrentAddTable] = useState(1);

    const handleClose = () => {
        setDropdownItems({
            recentVersion: '1.0',
            version: '버전 선택',
        });
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={handleClose} title="국가표준 비교">
            <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                <div className="*:h-11">
                    <Dropdown
                        label={dropdownItems.recentVersion}
                        width="w-[272px]"
                        items={DOMESTIC_STANDARD.VERSION}
                        currentValue={dropdownItems.recentVersion}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, recentVersion: value })}
                    />
                </div>
                <TableSection totalCount={30} currentPage={currentDefaultTable} onPageChange={setCurrentDefaultTable} renderCount={10} />

                <div className="*:h-11">
                    <Dropdown
                        label={dropdownItems.version}
                        width="w-[272px]"
                        items={DOMESTIC_STANDARD.VERSION}
                        currentValue={dropdownItems.version}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, version: value })}
                    />
                </div>
                {dropdownItems.version !== '버전 선택' && <TableSection totalCount={30} currentPage={currentAddTable} onPageChange={setCurrentAddTable} renderCount={10} />}
            </div>
            <section className="mt-6 flex justify-center">
                <Button width="w-[120px]" fontWeight="bold" onClick={handleClose}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default CompareModal;
