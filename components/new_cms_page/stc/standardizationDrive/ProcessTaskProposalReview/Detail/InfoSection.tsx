import Image from 'next/image';
import InfoBox from '@/components/new_cms/stc/text/InfoBox';

const DESC = `표준화 과제의 검토결과를 상기와 같이 통보합니다.`;
const DATE = `제출일`;
const TO = `회장 귀하`;

export default function InfoSection() {
    const styles = {
        ctn: `flex flex-col items-center gap-6 self-stretch pb-10`,
        date: {
            ctn: `flex items-center gap-5`,
            label: `font-semibold text-[15px] text-[#131416]`,
            data: `font-normal text-[15px]  text-[#1e2124]`,
        },
        to: {
            ctn: `flex items-center gap-2.5`,
            text: `font-semibold text-[15px] text-[#1e2124]`,
        },
    };
    return (
        <div className={styles.ctn}>
            <InfoBox>{DESC}</InfoBox>
            <div className={styles.date.ctn}>
                <p className={styles.date.label}>{DATE}</p>
                <p className={styles.date.data}>YYYY-MM-DD 의장</p>
            </div>
            <div className={styles.to.ctn}>
                <Image src="/cms/assets/images/stc/print-logo.png" alt="logo" width={240} height={30} unoptimized />
                <p className={styles.to.text}>{TO}</p>
            </div>
        </div>
    );
}
