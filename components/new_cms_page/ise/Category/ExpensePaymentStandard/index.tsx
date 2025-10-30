import Title from '@/components/ui/new-cms/Title';
import InternationalTravelExpenseSection from './InternationalTravelExpenseSection';
import PositionAllowanceSection from './PositionAllowanceSection';
import RegionalGradeStandardSection from './RegionalGradeStandardSection';

const ExpensePaymentStandard = () => {
    return (
        <>
            <Title>체제비 지급기준</Title>
            <InternationalTravelExpenseSection />
            <PositionAllowanceSection />
            <RegionalGradeStandardSection />
        </>
    );
};

export default ExpensePaymentStandard;
