import TabsStandard from '@/components/apps/ict-strategy/standard-structure/tabs-standard';
import Link from 'next/link';

const ICTStandardStructure = () => {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        표준구조모델
                    </Link>
                </li>
            </ul>
            <TabsStandard />
        </div>
    );
};

export default ICTStandardStructure;
