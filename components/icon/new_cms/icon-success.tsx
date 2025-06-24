import { FC } from 'react';

interface Props {
    className?: string;
}

const NewCmsIconSuccess: FC<Props> = ({ className }) => {
    return (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <rect width="13.3333" height="13.3333" rx="6.66667" transform="matrix(1 0 0 -1 0.333984 13.668)" fill="#268097" />
            <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.50285 4.55984C9.74605 4.72602 9.80848 5.05789 9.6423 5.30108L6.90896 9.30108C6.81943 9.4321 6.67621 9.51645 6.51822 9.5312C6.36022 9.54596 6.20386 9.48959 6.09161 9.37742L4.42391 7.71076C4.21556 7.50254 4.21546 7.16485 4.42367 6.95651C4.63188 6.74816 4.96957 6.74806 5.17792 6.95627L6.39095 8.16854L8.76161 4.69928C8.92779 4.45608 9.25966 4.39365 9.50285 4.55984Z"
                fill="white"
            />
        </svg>
    );
};

export default NewCmsIconSuccess;
