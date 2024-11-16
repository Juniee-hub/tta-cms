import React from 'react';

type ChangeFileProp = {
    onBack: () => void;
};
const ChangeFile = ({ onBack }: ChangeFileProp) => {
    return (
        <div className="pt-5">
            <h2 className="mb-4 text-lg font-semibold">데이터 파일 변경</h2>
            <form action="" className="flex gap-4">
                <div className="w-full items-center justify-between gap-5 sm:flex md:gap-10">
                    <label htmlFor="title" className="w-24 shrink-0">
                        데이터
                    </label>
                    <input id="title" type="text" placeholder="파일선택" className="form-input" />
                </div>
                <button className="btn btn-primary shrink-0">파일첨부</button>
            </form>
            <div className="mt-5 flex justify-center">
                <button className="btn btn-primary" onClick={onBack}>
                    확인
                </button>
            </div>
        </div>
    );
};

export default ChangeFile;
