interface Props {
    label: string;
    isRequired?: boolean;
    children?: React.ReactNode;
    className?: string;
    labelColor?: string;
}

const FormLabel = ({ label, isRequired, children, className, labelColor }: Props) => {
    return (
        <div className={`${children ? 'gap-3' : ''} flex w-[210px] flex-col justify-center pl-6 font-semibold ${labelColor ? labelColor : 'bg-[#F4F5F6]'} ${className}`}>
            <h3>
                {label}
                {isRequired && <span className="relative bottom-[2.5px] pl-1 text-[#D65C66]">*</span>}
            </h3>
            <div>{children}</div>
        </div>
    );
};

export default FormLabel;
