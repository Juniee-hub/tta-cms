import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconZip from '@/components/icon/new_cms/icon-zip';
import NewCmsIconXml from '@/components/icon/new_cms/icon-xml';
import CheckBox from '@/components/new_cms/common/CheckBox';
import NewCmsIconSuccess from '@/components/icon/new_cms/icon-success';
import NewCmsIconFail from '@/components/icon/new_cms/icon-fail';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const baseMockData = {
    id: '1',
    docFileName: '32130-i20.zip',
    state: '실패',
    failReason: 'REAUIRE_DOC_NUM',
};

const mockData = Array.from({ length: 10 }, (_, i) => {
    if (i > 4) {
        return {
            ...baseMockData,
            id: '0' + i,
            state: '성공',
        };
    }
    return {
        ...baseMockData,
        id: '0' + i,
    };
});

const keyOfSize = {
    id: 'w-[60px]',
    docFileName: 'w-[206px]',
    state: 'w-[160px]',
    failReason: 'w-[206px]',
};

const keyMappingData = {
    id: 'No',
    docFileName: 'Doc File명',
    state: '성공/실패',
    failReason: '실패 사유',
};

//TODO: 데이터 조회 api 호출 후 데이터 수정 필요, zip과 동일하기 때문에 추후 둘중 하나만 사용하고 데이터로 구분하는 리팩토링 여부 검토
const UploadResultModalContent = ({ isOpen, onClose }: Props) => {
    const [selectedState, setSelectedState] = useState<string>('');

    const onChange = (state: string) => {
        if (selectedState === state) {
            return setSelectedState('');
        }

        return setSelectedState(state);
    };

    const isFilterData = mockData.filter((data) => {
        if (selectedState === '') {
            return true;
        }

        return data.state === selectedState;
    });

    return (
        <>
            <ModalLayout isOpen={isOpen} onClose={onClose} title="XML 파일 등록 결과">
                <div className="flex w-[630px] items-center justify-center gap-[60px] bg-[#ECF2FE] py-6 text-[17px] font-semibold">
                    <p>전체 : 10</p>
                    <p className="text-[#268097]">저장 성공 : 5</p>
                    <p className="text-[#D63D4A]">저장 실패 : 5</p>
                </div>

                <div className="flex items-end justify-between self-stretch py-6 text-[15px]">
                    <div className="flex gap-[10px]">
                        <CheckBox id="1" content="성공" isSelected={selectedState === '성공'} onChange={() => onChange('성공')} />
                        <CheckBox id="2" content="실패" isSelected={selectedState === '실패'} onChange={() => onChange('실패')} />
                    </div>
                    <div className="flex gap-[10px]">
                        <Button rightIcon={<NewCmsIconZip />} width="w-[140px]" fontWeight="bold">
                            실패한 파일만
                        </Button>
                        <Button rightIcon={<NewCmsIconXml />} width="w-[140px]" fontWeight="bold">
                            파일등록 결과
                        </Button>
                    </div>
                </div>

                <div>
                    <div className=" border-t border-[#052561]" />
                    <div className="flex text-center">
                        {Object.keys(baseMockData).map((key) => {
                            return (
                                <div key={key} className={`${keyOfSize[key]} h-12 content-center bg-[#ECF2FE] font-bold text-[#052561]`}>
                                    <h3>{keyMappingData[key]}</h3>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="flex flex-col">
                    {isFilterData.map((data) => (
                        <div key={data.id} className="flex border-b text-center *:h-12 *:place-content-center *:border-r">
                            <div className={`${keyOfSize.id}`}>{data.id}</div>
                            <div className={`${keyOfSize.docFileName} px-5 text-start`}>{data.docFileName}</div>
                            <div className={`${keyOfSize.state} flex items-center gap-2`}>
                                <div className={`${data.state === '성공' ? 'text-[#268097]' : 'text-[#D63D4A]'}`}>{data.state}</div>
                                {data.state === '성공' ? <NewCmsIconSuccess /> : <NewCmsIconFail />}
                            </div>
                            <div className={`${keyOfSize.failReason}`}>{data.failReason}</div>
                        </div>
                    ))}
                </div>

                <Button width="w-[108px]" fontWeight="bold" onClick={onClose} className="mt-6 place-self-center">
                    뒤로
                </Button>
            </ModalLayout>
        </>
    );
};

export default UploadResultModalContent;
