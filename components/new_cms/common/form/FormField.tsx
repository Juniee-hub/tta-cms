import FormLabel from './FormLabel';

interface Props {
    label: string;
    labelChildren?: React.ReactNode;
    children: React.ReactNode;
    isFullWidth?: boolean;
    isRequired?: boolean;
    gap?: string;
    className?: string;
    labelColor?: string;
}

const FormField = ({ label, children, isFullWidth = true, isRequired, gap, labelChildren, className, labelColor }: Props) => {
    return (
        <div className={`${isFullWidth ? 'w-full' : 'w-1/2'} flex border-b border-[#CDD1D0] *:min-h-16 *:content-center ${className}`}>
            <FormLabel label={label} isRequired={isRequired} labelColor={labelColor}>
                {labelChildren}
            </FormLabel>
            <div className={`${gap} flex flex-1 place-items-center p-[10px]`}>{children}</div>
        </div>
    );
};

export default FormField;
