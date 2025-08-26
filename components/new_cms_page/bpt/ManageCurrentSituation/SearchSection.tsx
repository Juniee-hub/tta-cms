'use client';
import { Select } from 'antd';
import dayjs from 'dayjs';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';

export type FormValues = {
    year: string | null; // "2025" 처럼 문자열로 관리 (antd Select와 타입 충돌 방지)
    partType: string; // 정회원/준회원/협력회원
    bizType: string; // 업체구분
    status: string; // 활동현황
    name: string; // 업체명 검색어 (입력창)
};

interface Props {
    /** 초기값이 필요하면 전달 (없으면 기본값은 모두 빈 문자열) */
    defaultValues?: Partial<FormValues>;
    /** 제출 시 실행할 핸들러 */
    onSubmit: (values: FormValues) => void;
}

const searchYearRange = Array.from({ length: dayjs().year() - 2007 }, (_, i) => String(2008 + i)).reverse();

const SearchSection = ({ defaultValues, onSubmit }: Props) => {
    const { control, register, handleSubmit } = useForm<FormValues>({
        defaultValues: {
            year: null,
            partType: '',
            bizType: '',
            status: '',
            name: '',
            ...defaultValues,
        },
    });

    const filter = (input: string, option?: { label?: React.ReactNode }) => (option?.label ? String(option.label) : '').toLowerCase().includes(input.toLowerCase());

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <div className="flex  w-[1100px] flex-col  gap-[10px]">
                    {/* 첫 줄: 조건 */}
                    <div className="flex h-11  items-center  gap-[20px]">
                        <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                            검색조건
                        </label>

                        <div className="flex h-[44px] grow items-center gap-2.5">
                            {/* year */}
                            <Controller
                                name="year"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        className="h-10 w-[200px]"
                                        showSearch
                                        placeholder="YYYY년"
                                        filterOption={filter}
                                        options={searchYearRange.map((y) => ({ value: y, label: `${y}년` }))}
                                        // antd v5: value/onChange는 field에서 제공
                                    />
                                )}
                            />

                            {/* partType */}
                            <Controller
                                name="partType"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        className="h-10 w-[200px]"
                                        showSearch
                                        placeholder="참가구분별"
                                        filterOption={filter}
                                        options={[
                                            { value: '', label: '전체' },
                                            { value: 'FULL_MEMBER', label: '정회원' },
                                            { value: 'ASSOCIATE_MEMBER', label: '준회원' },
                                            { value: 'AFFILIATE_MEMBER', label: '협력회원' },
                                        ]}
                                    />
                                )}
                            />

                            {/* bizType */}
                            <Controller
                                name="bizType"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        className="h-10 w-[200px]"
                                        showSearch
                                        placeholder="업체구분별"
                                        filterOption={filter}
                                        options={[
                                            { value: '', label: '선택' },
                                            { value: 'TELECOMMUNICATION', label: '통신사업자' },
                                            { value: 'GENERAL_COMPANY', label: '일반업체' },
                                            { value: 'ASSOCIATION', label: '협회/단체' },
                                            { value: 'RESEARCH_INSTITUTE', label: '연구소' },
                                            { value: 'UNIVERSITY', label: '대학교' },
                                            { value: 'GOVERNMENT_AGENCY', label: '정부기관' },
                                            { value: 'BROADCASTING_COMPANY', label: '방송회사' },
                                            { value: 'ETC', label: '기타' },
                                        ]}
                                    />
                                )}
                            />

                            {/* status */}
                            <Controller
                                name="status"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        className="h-10 w-[200px]"
                                        showSearch
                                        placeholder="활동현황별"
                                        filterOption={filter}
                                        options={[
                                            { value: '', label: '전체' },
                                            { value: 'PAID', label: '납입 완료' },
                                            { value: 'DEFERRED', label: '납입 유예' },
                                            { value: 'NO_VOTING_RIGHT', label: '투표권 상실' },
                                            { value: 'SUSPENDED', label: '자격 정지' },
                                            { value: 'EXPELLED', label: '제명' },
                                            { value: 'WITHDRAWN', label: '탈퇴' },
                                        ]}
                                    />
                                )}
                            />

                            <button type="submit" className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white">
                                검색
                            </button>
                        </div>
                    </div>

                    {/* 둘째 줄: 업체명 검색 */}
                    {/*<div className="flex h-11 w-[695.5px] items-center  gap-[20px]">*/}
                    {/*    <label className=" text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="name">*/}
                    {/*        업체명 검색*/}
                    {/*    </label>*/}
                    {/*    <div className="flex h-[44px] grow items-center gap-2.5">*/}
                    {/*        <input*/}
                    {/*            id="name"*/}
                    {/*            type="text"*/}
                    {/*            placeholder="검색어를 입력하세요."*/}
                    {/*            className="flex w-[510px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"*/}
                    {/*            {...register('name')}*/}
                    {/*        />*/}
                    {/*        <button type="submit" className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white">*/}
                    {/*            검색*/}
                    {/*        </button>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>
            </section>
        </form>
    );
};

export default SearchSection;
