import { SetStateAction } from 'react';
interface Props {
    title: string;
    onClose: React.Dispatch<SetStateAction<boolean>>;
}
const ModalTitle = ({ title, onClose }: Props) => {
    return (
        <div className="flex items-center justify-between self-stretch bg-white pb-3.5 pl-6 pr-3.5 pt-5">
            <p className="text-[19px] font-bold leading-[7.894736842105263%] text-[#121212]">{title}</p>

            <div className="cursor-pointer" onClick={() => onClose(false)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M7.13775e-05 14.3576L14.3109 0.0467486L15.9087 1.64453L1.59785 15.9554L7.13775e-05 14.3576Z" fill="#888888" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1.68904 0.0484112L15.9999 14.3592L14.4021 15.957L0.0912622 1.64619L1.68904 0.0484112Z" fill="#888888" />
                </svg>
            </div>
        </div>
    );
};

export default ModalTitle;
