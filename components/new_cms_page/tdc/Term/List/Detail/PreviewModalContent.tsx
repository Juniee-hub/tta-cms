import Image from 'next/image';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import NewCmsIconPrint from '@/components/icon/new_cms/icon-print';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const mockData = {
    title: '인공지능 반도체, 人工知能-, AI semiconductor',
    subTitle: '동의어 : AI 반도체',
    content: `
    <strong>인공지능</strong> 알고리즘에 특화된 고성능 반도체.
    <br />
    <br />
<strong>인공지능</strong> 반도체는 방대한 양의 학습 데이터와 컴퓨팅 자원을 기반으로 하는 초거대 <strong>인공지능</strong>(hyper-scale AI)이 등장하면서 필요성이 부각되었다.
<br />
예를 들어 GPT-3와 같은 초거대 <strong>인공지능</strong>은 1,750억 개의 신경망 매개 변수가 있고 학습을 위해 하루에 3,640 페타플롭스(PetaFLOPS)의 연산이 필요하다.
<br />
* 1 페타플롭스는 1초에 1,000조 개 연산을 처리할 수 있음을 의미한다.
<br />
<br />
이 연산을 기존의 CPU로 처리하면 매트릭스(matrix) 연산 등으로 속도가 매우 느려진다. 또한 GPU로 처리하면 속도는 빠를 수 있으나, 효율성이 떨어지고 전력 소모가 커져서 운영 비용이 높아진다. 반면 <strong>인공지능</strong> 반도체는 <strong>인공지능</strong> 알고리즘만을 위한 병렬 처리 구조와 저전력으로 설계되어 대량의 데이터 처리가 필요한 <strong>인공지능</strong> 알고리즘을 효율적으로 빠르게 처리할 수 있다. <strong>인공지능</strong> 추론 및 학습 데이터 이동을 최소화하기 위해 효율적인 메모리 관리를 할 수 있는 하드웨어 가속기를 사용해 특정 <strong>인공지능</strong> 알고리즘에 적합한 하드웨어를 설계할 수도 있다.
<br />
<br />
<strong>인공지능</strong> 반도체를 만드는 기술 중 하나로 PIM(Processing In Memory)이 있다. PIM은 메모리 내부에서 일부 연산 처리를 수행하여 데이터 처리와 메모리 액세스를 동시에 수행하게 하는 반도체 기술이다. PIM 기술을 기반으로 만들어진 <strong>인공지능</strong> 반도체는 멀티-다이 집적(multi-die integration)을 통해 절대 성능을 높이고, 대용량 인-칩 메모리(in-chip memory)로 칩 내에 많은 인-칩 메모리를 장착하여 데이터 접근 속도를 높인다. 또 칩 내부에서의 신경망 처리 장치(NPU: Neural Processing Unit)와 인-칩 메모리 간의 고밀도 와이어 집적을 통해 데이터 이동 속도를 높이고, NPU 내에도 대용량 온-칩 메모리(on-chip memory)를 집적하여 병렬 데이터 처리 성능을 높이는 구조다. <strong>인공지능</strong> 반도체는 초거대 <strong>인공지능</strong>뿐만 아니라 모든 기기에 <strong>인공지능</strong>이 적용되고, 6G 등으로 상호 연결되어 급격히 늘어난 데이터를 빠르게 처리할 때 사용할 수 있다.
`,
    image: '/assets/images/tmp-tdc-preview.png',
};

const PreviewModalContent = ({ isOpen, onClose }: Props) => {
    //TODO: 미리보기 관련 기획이 없어 각 액션에 해당하는 동작, 미리보기 모달 오픈 시 데이터 전달 필요
    const actions = {
        print: {
            onClick: () => {
                console.log('print');
            },
        },
        edit: {
            onClick: () => {
                console.log('edit');
            },
        },
        news: {
            onClick: () => {
                console.log('news');
            },
        },
        close: {
            onClick: () => {
                onClose();
            },
        },
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="미리보기">
            <div className="max-h-[calc(100vh-200px)] w-[1440px] flex-wrap overflow-y-auto border border-[#E6E8EA] p-5">
                <section className="p6 flex justify-between">
                    <Button width="w-[100px]" fontWeight="bold" onClick={actions.print.onClick} leftIcon={<NewCmsIconPrint />}>
                        인쇄
                    </Button>
                    <div className="flex gap-[10px]">
                        <Button width="w-[123px]" fontWeight="bold" onClick={actions.edit.onClick} className="border-[#256EF4]/30 bg-[#ECF2FE] text-[#1E2124]">
                            수정 문의
                        </Button>
                        <Button width="w-[123px]" variant="bgBlue" fontWeight="bold" onClick={actions.news.onClick}>
                            관련 뉴스
                        </Button>
                    </div>
                </section>

                <div className="my-6 h-[1px] w-full bg-[#CDD1D0]" />

                <section className="flex flex-col gap-6 px-2">
                    <h1 className="text-2xl font-bold">{mockData.title}</h1>
                    <h3 className="text-[17px] text-[#17505E]">{mockData.subTitle}</h3>
                    <p className="text-[17px] leading-[25.5px] text-[#58616A] [&_strong]:font-semibold [&_strong]:text-[#256EF4]" dangerouslySetInnerHTML={{ __html: mockData.content }} />
                </section>

                <section className="mt-2 flex justify-center">
                    <Image src={mockData.image} alt="preview" width={1001} height={763} />
                </section>
            </div>

            <section className="mt-6 flex justify-center">
                <Button width="w-[108px]" fontWeight="bold" onClick={actions.close.onClick}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default PreviewModalContent;
