interface Props {
    children: React.ReactNode;
    title?: string;
    hasBorder?: boolean;
    isRequired?: boolean;
    LeftIcon?: React.ElementType;
}

const FormSubField = ({ children, title, hasBorder = false, isRequired = false, LeftIcon }: Props) => {
    return (
        <div className={`${hasBorder ? 'border-b border-[#CDD1D0] pb-[10px]' : ''} flex w-full items-center justify-start gap-3`}>
            {LeftIcon && <LeftIcon />}
            {title && (
                <div className="min-w-[115px] whitespace-nowrap">
                    {title}
                    {isRequired && <span className="relative bottom-[2.5px] pl-1 text-[#D65C66]">*</span>}
                </div>
            )}
            {children}
        </div>
    );
};

export default FormSubField;
