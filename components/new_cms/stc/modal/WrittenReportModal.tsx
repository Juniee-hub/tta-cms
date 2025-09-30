import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function WrittenReportModal({ onClose }: Props) {
    const Content = () => {
        const styles = {
            ctn: `flex flex-col gap-[16px] px-2.5 py-5 border-t-[1px] border-t-[#1e2124]`,
            title: `font-semibold text-[17px] text-center text-[#1e2124] whitespace-pre-wrap`,
            info: `font-medium text-[13px]  text-[#6d7882] whitespace-pre-wrap`,
        };

        return (
            <div className={cn(styles.ctn)}>
                <p className={cn(styles.title)}>표준화 활동 경위서{'\n'}자원 제한적 노드 네트워크 기반 IPv6 통신을 위한 활용성 및 유스케이스</p>
                <div>
                    <div className="flex">
                        <p className={cn(styles.info)}>1. </p>
                        <div>
                            <p className={cn(styles.info)}>표준(안)명 : 자원 제한적 노드 네트워크 기반 IPv6 통신을 위한 활용성 및 유스케이스</p>
                            <p className={cn(styles.info)}>IPv6 over Constrained Node Networks (6lo) Applicability & Use cases</p>
                        </div>
                    </div>
                    <div className="flex">
                        <p className={cn(styles.info)}>2. </p>
                        <div>
                            <p className={cn(styles.info)}>표준화과제명 : 자원 제한적 노드 네트워크 기반 IPv6 통신을 위한 활용성 및 유스케이스</p>
                        </div>
                    </div>
                    <div className="flex">
                        <p className={cn(styles.info)}>3. </p>
                        <div>
                            <p className={cn(styles.info)}>표준화과제번호 : 0000-0000</p>
                        </div>
                    </div>
                    <div className="flex">
                        <p className={cn(styles.info)}>4. </p>
                        <div>
                            <p className={cn(styles.info)}>담당 위원회명 : 통신망 기술위원회 통신망응용 프로젝트그룹</p>
                        </div>
                    </div>
                    <div className="flex">
                        <p className={cn(styles.info)}>5. </p>
                        <div>
                            <p className={cn(styles.info)}>추진 경위</p>
                            <p className={cn(styles.info)}>(1) 과제제안 : YYYY-MM-DD 한국정보통신기술협회</p>
                            <p className={cn(styles.info)}>(2) 과제채택 : YYYY-MM_DD PG224(통신망응용) 제34차 정기회의</p>
                            <p className={cn(styles.info)}>(3) 단체표준안심의 : YYYY-MM-DD 제105차 표준총회</p>
                            <p className={cn(styles.info)}>(4) 표준공고 : YYYY-MM-DD 제105차 표준총회 호의</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const Bottom = () => {
        function onClickSaveButton() {
            if (window.confirm('저장하시겠습니까?')) {
                //TODO:  클릭 시 활동 경위서 PDF 저장
            }
        }

        return (
            <>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="default"
                    onClick={() => {
                        onClose(false);
                    }}
                >
                    확인
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                    PDF 저장
                </Button>
            </>
        );
    };

    return <Modal title="표준화 활동 경위서" onClose={onClose} width="w-[800px]" content={<Content />} bottom={<Bottom />} />;
}
