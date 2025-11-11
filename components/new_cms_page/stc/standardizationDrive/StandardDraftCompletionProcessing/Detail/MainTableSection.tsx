'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { TitleLeftTable, DataContent, RowContainer, BlueLabelContent, TitleLeftTableTitleCell, ContentContainer } from '@/components/new_cms/stc/table';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { RadioInput } from '@/components/new_cms/stc/input';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    complteDraftDetail?: any;
}

export default function MainTableSection({ complteDraftDetail }: Props) {
    const params = useSearchParams();

    const TableTop = () => {
        const standardTypeParam = params.get('sort');
        const STANDARD_TYPE_RADIO_DATA = [
            { value: '표준', label: '표준' },
            { value: '기술보고서', label: '기술보고서' },
            { value: '기술규격', label: '기술규격' },
        ];

        const [standardType, setStandardType] = useState(standardTypeParam?.split('_')[1].split(')')[0] || STANDARD_TYPE_RADIO_DATA[0].value);

        interface MainEditorType {
            name: string;
            org: string;
            email: string;
        }

        interface EditorType extends MainEditorType {
            id: string;
        }

        // TC코드
        const [tcCode, setTcCode] = useState(`TC코드`);
        // PG 코드드
        const [pgCode, setPgCode] = useState(`PG코드`);
        // 국문과제명
        const [taskKor, setTaskKor] = useState(complteDraftDetail?.taskName);
        // 영문과제명
        const [taskEng, setTaskEng] = useState(complteDraftDetail?.taskNameEng);
        // 국문초안명
        const [draftKor, setDraftKor] = useState(complteDraftDetail?.choanName);
        // 영문과제명명
        const [draftEng, setDraftEng] = useState(complteDraftDetail?.choanNameEng);
        // 개인 단체 또는 개인 명칭
        const [orgName, setOrgName] = useState(`한국정보통신기술협회`);
        // 연락책임자
        const [contactName, setContactName] = useState(`홍길동`);

        const newId = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()));

        // 주에디터 이름/소속속
        const [mainEditor, setMainEditor] = useState<MainEditorType>({ name: complteDraftDetail?.maineditorName, org: complteDraftDetail?.maineditorPosition, email: complteDraftDetail?.maineditorEmail });
        const [editors, setEditors] = useState<EditorType[]>([{ id: newId(), name: complteDraftDetail?.subeditorName, org: complteDraftDetail?.subeditorPosition, email: complteDraftDetail?.subeditorEmail }]);

        const onClickAddEditorButton = () => {
            setEditors((prev) => [...prev, { id: newId(), name: '', org: '', email: '' }]);
        };

        const onClickRemoveEditorButton = (id: string) => {
            setEditors((prev) => (prev.length <= 1 ? prev : prev.filter((e) => e.id !== id)));
        };

        const onClickChangeEditorButton = (id: string, key: keyof Omit<EditorType, 'id'>, value: string) => {
            setEditors((prev) => prev.map((e) => (e.id === id ? { ...e, [key]: value } : e)));
        };

        const onClickSearchOrgButton = () => { };

        const APPLICABLE_CLASSIFICATION_RADIO_DATA = [
            { value: '고유표준', label: '고유표준' },
            { value: '준용표준', label: '준용표준' },
        ];
        const [applicableClassification, setApplicableClassification] = useState(APPLICABLE_CLASSIFICATION_RADIO_DATA[0].value);
        const onChangeApplicableClassification = (value: string) => {
            setApplicableClassification(value);
        };

        const LANG_RADIO_DATA = [
            { value: '국문', label: '국문' },
            { value: '영문', label: '영문' },
        ];
        // TODO: 어떻게 값이 오는지에 따라, 재적용 필요
        const [lang, setLang] = useState(complteDraftDetail?.korEng);
        const onChangeLang = (value: string) => {
            setLang(value);
        };

        const onChangeStandardType = (value: string) => {
            setStandardType(value);
        };

        const RELATE_IN_KIND_DATA = [
            {
                value: '1',
                label: '국제표준'
            },
            {
                value: '2',
                label: '국외포럼표준'
            },
            {
                value: '3',
                label: '지역/국가표준'
            },
            {
                value: '4',
                label: `기타(${'\u00A0'.repeat(50)})`
            },
        ];
        const findRelatein = RELATE_IN_KIND_DATA.find((kind) => kind.value == complteDraftDetail?.relateIntkind)
        const APPLICATION_STANDARD_TYPE_CHECKBOX_DATA = [`국제표준`, `국외포럼표준`, `지역/국가표준`, `기타(${'\u00A0'.repeat(50)})`];
        const [applicableStandardsType, setApplicableStandardsType] = useState(findRelatein?.label);

        const EditorRow = ({
            editor,
            canDelete,
            onDelete,
            onChange,
            idx,
        }: {
            editor: EditorType;
            canDelete: boolean;
            onDelete: () => void;
            onChange: (key: 'name' | 'org' | 'email', value: string) => void;
            idx: number;
        }) => {
            return (
                <div className={cn('flex items-center gap-2.5  p-2.5', editors.length > 1 && idx < editors.length - 1 && 'border-b-[1px] border-b-[#CDD1D0]')}>
                    <BlueLabelContent label="이름" width="w-[60px]">
                        {canDelete && (
                            <button className="absolute left-[32px] w-[56px] bg-transparent" onClick={onDelete}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="11" fill="#FBEFF0" />
                                    <path d="M16.0545 7.94727L7.94922 16.0525M16.0545 16.0525L7.94922 7.94727" stroke="#F64C58" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </button>
                        )}

                        <div className="flex items-center gap-2">
                            <Input name="에디터-이름" className="w-[130px]" value={editor.name} onChange={(e) => onChange('name', e.target.value)} />
                        </div>
                    </BlueLabelContent>

                    <BlueLabelContent label="소속" width="w-[60px]">
                        <Input name="에디터-소속" className="w-[140px]" value={editor.org} onChange={(e) => onChange('org', e.target.value)} />
                    </BlueLabelContent>

                    <BlueLabelContent label="이메일" width="w-[60px]">
                        <Input name="에디터-이메일" className="w-[213px]" value={editor.email} onChange={(e) => onChange('email', e.target.value)} />
                    </BlueLabelContent>
                </div>
            );
        };

        const TABLE_DATA_TOP = [
            [
                {
                    title: { width: 'w-[210px]', title: `과제번호` },
                    content: <DataContent>{complteDraftDetail?.taskNo}</DataContent>,
                    contentClassName: `max-w-[167px] min-w-[167px]`,
                },
                {
                    title: { width: 'w-[167px]', title: `초안번호` },
                    content: <DataContent>{complteDraftDetail?.choanNo}</DataContent>,
                    contentClassName: `max-w-[167px] min-w-[167px]`,
                },
                {
                    title: { width: 'w-[167px]', title: `제안번호` },
                    content: <DataContent>{complteDraftDetail?.proposeNo}</DataContent>,
                    contentClassName: `max-w-[167px] min-w-[167px]`,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `등록일자` },
                    content: <DataContent>{complteDraftDetail?.entryDate}</DataContent>,
                    contentClassName: `w-[502.8px]`,
                },
                {
                    title: { width: 'w-[167px]', title: `등록자` },
                    content: <DataContent>{complteDraftDetail?.entryName}</DataContent>,
                    rowClassName: `w-auto`,
                    contentClassName: `max-w-[167px] min-w-[167px]`,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `수정일자` },
                    content: <FormInputCalendar name="수정일자" width="w-full" defaultValue={complteDraftDetail?.modDate} />,
                    contentClassName: `w-[502.8px]`,
                },
                {
                    title: { width: 'w-[167px]', title: `수정자` },
                    content: <DataContent>{complteDraftDetail?.modName}</DataContent>,
                    rowClassName: `w-auto`,
                    contentClassName: `max-w-[167px] min-w-[167px]`,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `TC코드` },
                    content: <Input name="TC코드" value={tcCode} onChange={(e) => setTcCode(e.currentTarget.value)} />,
                    contentClassName: `w-[502.8px]`,
                },
                {
                    title: { width: 'w-[167px]', title: `PG코드` },
                    content: <Input name="PG코드" value={pgCode} onChange={(e) => setPgCode(e.currentTarget.value)} />,
                    contentClassName: `max-w-[167px] min-w-[167px]`,
                },
            ],
            {
                title: { width: 'w-[210px]', title: `국문과제명` },
                content: <Input name="국문과제명" value={taskKor} onChange={(e) => setTaskKor(e.currentTarget.value)} disabled={standardType === '기술규격' ? true : false} />,
            },
            {
                title: { width: 'w-[210px]', title: `영문과제명` },
                content: <Input name="영문과제명" value={taskEng} onChange={(e) => setTaskEng(e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[210px]', title: `국문초안명` },
                content: <Input name="국문초안명" value={draftKor} onChange={(e) => setDraftKor(e.currentTarget.value)} disabled={standardType === '기술규격' ? true : false} />,
            },
            {
                title: { width: 'w-[210px]', title: `영문초안명` },
                content: <Input name="영문초안명" value={draftEng} onChange={(e) => setDraftEng(e.currentTarget.value)} />,
            },
            [
                {
                    title: { width: 'w-[210px]', title: `처리단계` },
                    content: <DataContent>{complteDraftDetail?.dealingName}</DataContent>,
                },
                {
                    title: { width: 'w-[210px]', title: `처리일` },
                    content: <DataContent>-</DataContent>,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `대분류` },
                    content: <Input name="대분류" defaultValue={complteDraftDetail?.kind1} />,
                },
                {
                    title: { width: 'w-[210px]', title: `소분류` },
                    content: <Input name="소분류" defaultValue={complteDraftDetail?.kind2} />,
                },
            ],
            {
                title: { width: 'w-[210px]', title: `에디터` },
                content: (
                    <div>
                        <div className="flex border-b-[1px] border-b-[#cdd1d0] ">
                            <TitleLeftTableTitleCell title="주에디터" variant="darkGray" width="w-[105px]" />
                            <div className="flex items-center gap-2.5 p-2.5">
                                <BlueLabelContent label="이름" width="w-[60px]">
                                    <Input name="주에디터-이름" className="w-[130px]" value={mainEditor.name} onChange={(e) => setMainEditor((prev) => ({ ...prev, name: e.currentTarget.value }))} />
                                </BlueLabelContent>
                                <BlueLabelContent label="소속" width="w-[60px]">
                                    <Input name="주에디터-소속" className="w-[140px]" value={mainEditor.org} onChange={(e) => setMainEditor((prev) => ({ ...prev, org: e.currentTarget.value }))} />
                                </BlueLabelContent>
                                <BlueLabelContent label="이메일" width="w-[60px]">
                                    <Input
                                        name="주에디터-이메일"
                                        className="w-[213px]"
                                        value={mainEditor.email}
                                        onChange={(e) => setMainEditor((prev) => ({ ...prev, email: e.currentTarget.value }))}
                                    />
                                </BlueLabelContent>
                            </div>
                        </div>
                        <div className="flex ">
                            <TitleLeftTableTitleCell title="에디터" variant="darkGray" width="w-[105px]">
                                <Button width="w-[66px]" fontWeight="bold" variant="default" onClick={onClickAddEditorButton}>
                                    추가
                                </Button>
                            </TitleLeftTableTitleCell>
                            <div className="flex flex-col justify-center">
                                {editors.map((editor, idx) => (
                                    <EditorRow
                                        key={editor.id}
                                        editor={editor}
                                        idx={idx}
                                        canDelete={editors.length > 1}
                                        onDelete={() => onClickRemoveEditorButton(editor.id)}
                                        onChange={(key, value) => onClickChangeEditorButton(editor.id, key, value)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                ),
                contentClassName: `p-0`,
            },
            [
                {
                    title: { width: 'w-[210px]', title: `개인 단체 또는 개인 명칭` },
                    content: <Input name="개인 단체 또는 개인 명칭" value={orgName} onChange={(e) => setOrgName(e.currentTarget.value)} />,
                },
                {
                    title: { width: 'w-[210px]', title: `연락책임자` },
                    content: <Input name="연락책임자" value={contactName} onChange={(e) => setContactName(e.currentTarget.value)} />,
                },
            ],
            {
                title: { width: 'w-[210px]', title: `준용표준(주)` },
                content: (
                    <>
                        <RowContainer noBorder={true} className="gap-[12px]">
                            <BlueLabelContent label="기구명" width="w-auto">
                                <Input name="준용표준(주)-기구명" className="w-[117px]" />
                                <Button width="w-[66px]" fontWeight="bold" variant="navy" onClick={onClickSearchOrgButton}>
                                    검색
                                </Button>
                            </BlueLabelContent>
                            <BlueLabelContent label="표준명" width="w-auto">
                                <Input name="준용표준(주)-표준명" defaultValue={complteDraftDetail?.relateIntmain} className="w-[131px]" />
                            </BlueLabelContent>
                            <BlueLabelContent label="표준번호" width="w-auto">
                                <Input name="준용표준(주)-표준번호" className="w-[118px]" />
                            </BlueLabelContent>
                            <BlueLabelContent label="제정년월" width="w-auto">
                                <FormInputCalendar name="준용표준(주)-제정년월" width="w-[118px]" />
                            </BlueLabelContent>
                        </RowContainer>
                    </>
                ),
            },
            {
                title: { width: 'w-[210px]', title: `준용표준(부)` },
                content: (
                    <>
                        <RowContainer noBorder={true} className="gap-[12px]">
                            <BlueLabelContent label="기구명" width="w-auto">
                                <Input name="준용표준(부)-기구명" className="w-[117px]" />
                                <Button width="w-[66px]" fontWeight="bold" variant="navy" onClick={onClickSearchOrgButton}>
                                    검색
                                </Button>
                            </BlueLabelContent>
                            <BlueLabelContent label="표준명" width="w-auto">
                                <Input name="준용표준(부)-표준명" defaultValue={complteDraftDetail?.relateIntsub} className="w-[131px]" />
                            </BlueLabelContent>
                            <BlueLabelContent label="표준번호" width="w-auto">
                                <Input name="준용표준(부)-표준번호" className="w-[118px]" />
                            </BlueLabelContent>
                            <BlueLabelContent label="제정년월" width="w-auto">
                                <FormInputCalendar name="준용표준(부)-제정년월" width="w-[118px]" />
                            </BlueLabelContent>
                        </RowContainer>
                    </>
                ),
            },
            [
                {
                    title: { width: 'w-[210px]', title: `준용구분` },
                    content: (
                        <RadioInput
                            options={APPLICABLE_CLASSIFICATION_RADIO_DATA}
                            defaultValue={applicableClassification}
                            name="준용구분"
                            onChange={(value) => onChangeApplicableClassification(value)}
                        />
                    ),
                },
                {
                    title: { width: 'w-[210px]', title: `국문/영문` },
                    content: <RadioInput options={LANG_RADIO_DATA} defaultValue={lang} name="국문/영문" onChange={(value) => onChangeLang(value)} />,
                },
            ],
            {
                title: { width: 'w-[210px]', title: `준용표준의 종류` },
                content: (
                    <div className="flex items-center gap-[20px]">
                        {RELATE_IN_KIND_DATA.map((item, idx) => (
                            <Checkbox label={item.label} isChecked={applicableStandardsType === item.value} key={idx + item.value} setIsChecked={() => setApplicableStandardsType(item.value)} />
                        ))}
                    </div>
                ),
            },
            {
                title: { width: 'w-[210px]', title: `표준 종류` },
                content: <RadioInput options={STANDARD_TYPE_RADIO_DATA} defaultValue={standardType} name="표준 종류" onChange={(value) => onChangeStandardType(value)} />,
            },
        ];

        return <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" />;
    };

    const TableMid = () => {
        const APPLY_DEGREE_RADIO_DATA = [
            { value: '100%', label: '100%' },
            { value: '70%이하', label: '70%이하' },
            { value: '50%이하', label: '50%이하' },
        ];
        const [applyDegree, setApplyDegree] = useState(APPLY_DEGREE_RADIO_DATA[0].value);
        const [applicableName, setApplicableName] = useState(`-`);
        const [etcStandardDomestic, setEtcStandardDomestic] = useState(`표준번호 : 00000000`);
        const [standardCode, setStandardCode] = useState(`표준번호 : 00000000`);
        const [standardName, setStandardName] = useState(`표준명 : 표준명 예시입니다`);
        const onChangeApplyDegree = (value: string) => {
            setApplyDegree(value);
        };

        const TABLE_DATA_MID_RIGHT = [
            {
                title: { width: 'w-[210px]', title: `기타참조표준` },
                content: (
                    <>
                        <ContentContainer variant="gray">
                            <BlueLabelContent label="국제" width="w-[40px]" className="w-full">
                                <Input name="기타참조표준-국제" className="w-full" />
                            </BlueLabelContent>
                        </ContentContainer>
                        <ContentContainer variant="gray">
                            <BlueLabelContent label="국내" width="w-[40px]" className="w-full">
                                <Input name="기타참조표준-국내" className="w-full" value={etcStandardDomestic} onChange={(e) => setEtcStandardDomestic(e.currentTarget.value)} />
                            </BlueLabelContent>
                        </ContentContainer>
                        <ContentContainer variant="gray" className="h-full" isBorder={false}>
                            <BlueLabelContent label="기타" width="w-[40px]" className="w-full">
                                <Textarea name="기타참조표준-기타" height="h-[108px]" />
                            </BlueLabelContent>
                        </ContentContainer>
                    </>
                ),
                rowClassName: ` h-full`,
                contentClassName: `p-0 justify-start gap-0`,
            },
        ];
        const TABLE_DATA_MID_LEFT = [
            {
                title: { width: 'w-[210px]', title: `(주)준용정도` },
                content: (
                    <RadioInput
                        options={APPLY_DEGREE_RADIO_DATA}
                        defaultValue={applyDegree}
                        name="(주)준용정도"
                        onChange={(value) => onChangeApplyDegree(value)}
                        optionClassName="gap-[5px]"
                        className="justify-between gap-[0]"
                    />
                ),
            },
            {
                title: { width: 'w-[210px]', title: `준용내용` },
                content: <Input name="준용내용" value={applicableName} onChange={(e) => setApplicableName(e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[210px]', title: `개정/폐지 대상` },
                content: (
                    <>
                        <Input name="개정/폐지 대상-표준번호" value={standardCode} onChange={(e) => setStandardCode(e.currentTarget.value)} />
                        <span className="h-[1px] w-full bg-[#cdd1d0]" />
                        <Input name="개정/폐지 대상-표준명" value={standardName} onChange={(e) => setStandardName(e.currentTarget.value)} />
                    </>
                ),
            },
        ];

        return (
            <div className="flex items-stretch">
                <TitleLeftTable data={TABLE_DATA_MID_LEFT} variant="gray" className="w-[50%] items-stretch border-t-0" />
                <TitleLeftTable data={TABLE_DATA_MID_RIGHT} variant="gray" className="w-[50%] items-stretch border-t-0" />
            </div>
        );
    };

    const TableBottom = () => {
        const TASK_TYPE_RADIO_DATA = [
            { value: 'A', label: 'A' },
            { value: 'B', label: 'B' },
            { value: 'C', label: 'C' },
            { value: 'D', label: 'D' },
            { value: 'E', label: 'E' },
            { value: 'F', label: 'F' },
        ];
        const [taskType, setTaskType] = useState(TASK_TYPE_RADIO_DATA[0].value);
        const onChangeTaskType = (value: string) => {
            setTaskType(value);
        };

        const STATUS_RADIO_DATA = [
            { value: '제정', label: '제정' },
            { value: '개정', label: '개정' },
            { value: '폐지', label: '폐지' },
        ];
        const [status, setStatus] = useState(STATUS_RADIO_DATA[0].value);
        const onChangeStatus = (value: string) => {
            setStatus(value);
        };

        const TASK_CLASSIFICATION_RADIO_DATA = [
            { value: '일반과제', label: '일반과제' },
            { value: '신속과제', label: '신속과제' },
        ];
        const [taskClassification, setTaskClassification] = useState(TASK_CLASSIFICATION_RADIO_DATA[0].value);
        const onChangeTaskClassification = (value: string) => {
            setTaskClassification(value);
        };

        const IPR_RADIO_DATA = [
            { value: '있음', label: '있음' },
            { value: '없음', label: '없음' },
        ];
        const [ipr, setIpr] = useState(IPR_RADIO_DATA[0].value);
        const onChangeIpr = (value: string) => {
            setIpr(value);
        };

        const SERVICE_RADIO_DATA = [
            { value: '있음', label: '있음' },
            { value: '없음', label: '없음' },
        ];
        const [service, setService] = useState(SERVICE_RADIO_DATA[0].value);
        const onChangeService = (value: string) => {
            setService(value);
        };

        const TEST_RADIO_DATA = [
            { value: '있음', label: '있음' },
            { value: '없음', label: '없음' },
        ];
        const [test, setTest] = useState(TEST_RADIO_DATA[0].value);
        const onChangeTest = (value: string) => {
            setTest(value);
        };

        const UTILIZATION_CLASSIFICATION_DROPDOWN_ITEMS = ['가.를 “있음”으로 표기했을 경우 필수'];
        const [utilizationClassification, setUtilizationClassification] = useState(UTILIZATION_CLASSIFICATION_DROPDOWN_ITEMS[0]);

        const RELATE_CLASSIFICATION_DROPDOWN_ITEMS = ['나.를 “있음”으로 표기했을 경우 필수'];
        const [relateClassification, setRelateClassification] = useState(RELATE_CLASSIFICATION_DROPDOWN_ITEMS[0]);

        const onChangeDropdownLabel = (label: string, currentValue: string) => {
            return `${currentValue !== label ? currentValue : label}`;
        };

        const RELATE_SORT_CHECKBOX_ITEMS = { criminalCompulsory: '범적강제의무인증', criminalVoluntary: '범적임의인증', privateVoluntary: '민간임의인증', yet: '아직 없음 (도입 추진 중)' };
        const [relateSort, setRelateSort] = useState({
            criminalCompulsory: false,
            criminalVoluntary: false,
            privateVoluntary: false,
            yet: false,
        });

        const [draftBusinessName, setDraftBusinessName] = useState(`(세부)사업명: 방송통신표준개발지원사업`);
        const [draftTaskName, setDraftTaskName] = useState(`과제명: 사물인터넷상호운용성`);
        const [taskCaption, setTaskCaption] = useState(`없음`);

        function onChangeRelateSort(key: string, value: boolean) {
            setRelateSort((prev) => ({ ...prev, [key]: value }));
        }

        const TABLE_DATA_BOTTOM = [
            [
                {
                    title: { width: 'w-[210px]', title: `과제유형` },
                    content: (
                        <RadioInput
                            options={TASK_TYPE_RADIO_DATA}
                            defaultValue={taskType}
                            name="과제유형"
                            onChange={(value) => onChangeTaskType(value)}
                            optionClassName="gap-[5px]"
                            className="w-full justify-between gap-0"
                        />
                    ),
                    rowClassName: `w-auto`,
                    contentClassName: `max-w-[314px] min-w-[314px]`,
                },
                {
                    title: { width: 'w-[210px]', title: `제정/개정/폐지` },
                    content: <RadioInput options={STATUS_RADIO_DATA} defaultValue={status} name="제정/개정/폐지" onChange={(value) => onChangeStatus(value)} />,
                    rowClassName: `w-auto`,
                    contentClassName: `max-w-[314px] min-w-[314px]`,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `과제구분` },
                    content: <RadioInput options={TASK_CLASSIFICATION_RADIO_DATA} defaultValue={taskClassification} name="과제구분" onChange={(value) => onChangeTaskClassification(value)} />,
                },
                {
                    title: { width: 'w-[210px]', title: `IPR 관련유무` },
                    content: <RadioInput options={IPR_RADIO_DATA} defaultValue={ipr} name="IPR 관련유무" onChange={(value) => onChangeIpr(value)} />,
                },
            ],
            {
                title: { width: 'w-[210px]', title: `제안초안의 종류` },
                content: (
                    <>
                        <Input name="제안초안의 종류-사업명" value={draftBusinessName} onChange={(e) => setDraftBusinessName(e.currentTarget.value)} />
                        <Input name="제안초안의 종류-과제명" value={draftTaskName} onChange={(e) => setDraftTaskName(e.currentTarget.value)} />
                    </>
                ),
            },
            {
                title: { width: 'w-[210px]', title: `과제 특이사항` },
                content: <Input name="과제 특이사항" value={taskCaption} onChange={(e) => setTaskCaption(e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[210px]', title: `가. 시험표준 서비스 관련` },
                content: <RadioInput options={SERVICE_RADIO_DATA} defaultValue={service} name="가. 시험표준 서비스 관련" onChange={(value) => onChangeService(value)} />,
            },

            {
                title: { width: 'w-[210px]', title: `(1) 활용 구분` },
                content: (
                    <Dropdown
                        label={onChangeDropdownLabel('가.를 “있음”으로 표기했을 경우 필수', utilizationClassification)}
                        items={UTILIZATION_CLASSIFICATION_DROPDOWN_ITEMS}
                        currentValue={utilizationClassification}
                        onChangeValue={(value) => setUtilizationClassification(value)}
                        className="w-full"
                    />
                ),
            },
            {
                title: { width: 'w-[210px]', title: `(2) 관련 인증제도 종류\n(중복 선택 가능)` },
                content: (
                    <>
                        <div className="flex items-center gap-5">
                            <div className="w-[220px]">
                                <Checkbox
                                    label={RELATE_SORT_CHECKBOX_ITEMS.criminalCompulsory}
                                    isChecked={relateSort.criminalCompulsory}
                                    key={RELATE_SORT_CHECKBOX_ITEMS.criminalCompulsory}
                                    setIsChecked={() => onChangeRelateSort('criminalCompulsory', !relateSort.criminalCompulsory)}
                                />
                            </div>
                            <div className="flex items-center gap-[12px]">
                                <label htmlFor="범죄강제의무인증-인증명" className="flex w-[105px] items-center text-[15px] font-normal text-[#131416] ">
                                    인증명
                                </label>
                                <Input name="범죄강제의무인증-인증명" className="w-[162px]" />
                            </div>
                            <div className="flex items-center gap-[12px]">
                                <label htmlFor="범죄강제의무인증-관련범령(고시 등)" className="flex w-[105px] items-center text-[15px] font-normal text-[#131416] ">
                                    관련범령(고시 등)
                                </label>
                                <Input name="범죄강제의무인증-관련범령(고시 등)" className="w-[162px]" />
                            </div>
                        </div>
                        <div className="flex items-center gap-5">
                            <div className="w-[220px]">
                                <Checkbox
                                    label={RELATE_SORT_CHECKBOX_ITEMS.criminalVoluntary}
                                    isChecked={relateSort.criminalVoluntary}
                                    key={RELATE_SORT_CHECKBOX_ITEMS.criminalVoluntary}
                                    setIsChecked={() => onChangeRelateSort('criminalVoluntary', !relateSort.criminalVoluntary)}
                                />
                            </div>
                            <div className="flex items-center gap-[12px]">
                                <label htmlFor="범적임의인증-인증명" className="flex w-[105px] items-center text-[15px] font-normal text-[#131416] ">
                                    인증명
                                </label>
                                <Input name="범적임의인증-인증명" className="w-[162px]" />
                            </div>
                            <div className="flex items-center gap-[12px]">
                                <label htmlFor="범적임의인증-관련범령(고시 등)" className="flex w-[105px] items-center text-[15px] font-normal text-[#131416] ">
                                    관련범령(고시 등)
                                </label>
                                <Input name="범적임의인증-관련범령(고시 등)" className="w-[162px]" />
                            </div>
                        </div>
                        <div className="flex items-center gap-5">
                            <div className="w-[220px]">
                                <Checkbox
                                    label={RELATE_SORT_CHECKBOX_ITEMS.privateVoluntary}
                                    isChecked={relateSort.privateVoluntary}
                                    key={RELATE_SORT_CHECKBOX_ITEMS.privateVoluntary}
                                    setIsChecked={() => onChangeRelateSort('privateVoluntary', !relateSort.privateVoluntary)}
                                />
                            </div>
                            <div className="flex items-center gap-[12px]">
                                <label htmlFor="민간임의인증-인증명" className="flex w-[105px] items-center text-[15px] font-normal text-[#131416] ">
                                    인증명
                                </label>
                                <Input name="민간임의인증-인증명" className="w-[162px]" />
                            </div>
                        </div>
                        <div className="flex items-center gap-5">
                            <div className="w-[220px]">
                                <Checkbox
                                    label={RELATE_SORT_CHECKBOX_ITEMS.yet}
                                    isChecked={relateSort.yet}
                                    key={RELATE_SORT_CHECKBOX_ITEMS.yet}
                                    setIsChecked={() => onChangeRelateSort('yet', !relateSort.yet)}
                                />
                            </div>
                            <div className="flex items-center gap-[12px]">
                                <label htmlFor="아직 없음-인증명" className="flex w-[105px] items-center text-[15px] font-normal text-[#131416] ">
                                    인증명(인)
                                </label>
                                <Input name="아직 없음-인증명" className="w-[162px]" />
                            </div>
                        </div>
                    </>
                ),
            },
            {
                title: { width: 'w-[210px]', title: `나. 시험표준 관련` },
                content: <RadioInput options={TEST_RADIO_DATA} defaultValue={test} name="나. 시험표준 관련" onChange={(value) => onChangeTest(value)} />,
            },
            {
                title: { width: 'w-[210px]', title: `(1) 관련 구분` },
                content: (
                    <Dropdown
                        label={onChangeDropdownLabel('나.를 “있음”으로 표기했을 경우 필수', relateClassification)}
                        items={RELATE_CLASSIFICATION_DROPDOWN_ITEMS}
                        currentValue={relateClassification}
                        onChangeValue={(value) => setRelateClassification(value)}
                        className="w-full"
                    />
                ),
            },
        ];

        return <TitleLeftTable data={TABLE_DATA_BOTTOM} variant="gray" className=" border-t-0" />;
    };

    const styles = { ctn: `w-[1048px]`, tableBorder: `border-t-[1px] border-t-[#131416]` };
    return (
        <div className={styles.ctn}>
            <div className={styles.tableBorder}>
                <TableTop />
                <TableMid />
                <TableBottom />
            </div>
        </div>
    );
}
