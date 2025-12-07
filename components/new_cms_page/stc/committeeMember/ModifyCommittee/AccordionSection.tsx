'use client';
import { useState, useId, useMemo, useCallback } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';

const SearchBox = () => {
    const styles = { ctn: `flex items-center gap-2.5 self-stretch bg-[#ecf2fe] px-[34px] py-4` };
    function onClickSubmitButton() {
        //TODO: 검색 이벤트 추가
    }
    return (
        <div className={cn(styles.ctn)}>
            <Input placeholder="검색어를 입력해주세요." name="검색어" className="h-[44px] w-[340px]" />
            <Button variant="navy" width="w-[80px]" className="h-[44px]" onClick={onClickSubmitButton}>
                검색
            </Button>
        </div>
    );
};

export interface AccordionNodeType {
    label: string;
    variant?: string;
    isOpen?: boolean;
    children?: AccordionNodeType[];
}

interface AccordionItemType {
    depth: number;
    label: string;
    isOpen: boolean;
    variant?: string;
    children?: AccordionItemType[];
    onClick?: () => void;
}

const SINGLE_OPEN_PER_LEVEL = true;
const INDENT_BASE = 20;
const INDENT_STEP = 17;

function makePathKey(path: number[]) {
    return path.join('.');
}

function getIconPath(isOpen: boolean, variant: string = 'outer') {
    if (variant === 'inner') return '/cms/assets/icon/stc/FOLDERINNER.svg';
    return isOpen ? '/cms/assets/icon/stc/FOLDEROUTEROPEN.svg' : '/cms/assets/icon/stc/FOLDEROUTERCLOSED.svg';
}

function AccordionRow({ node, path, openKeys, onToggle }: { node: AccordionNodeType; path: number[]; openKeys: Set<string>; onToggle: (path: number[], hasChildren: boolean) => void }) {
    const key = makePathKey(path);
    const depth = path.length - 1;
    const isOpen = openKeys.has(key);
    const hasChildren = !!node.children?.length;

    const bgColor = isOpen ? 'bg-[#ecf2fe]' : 'bg-white';
    const borderColor = isOpen ? 'border-[#052561]' : 'border-[#d9d9d9]';

    return (
        <>
            <div
                role="treeitem"
                aria-expanded={hasChildren ? isOpen : undefined}
                tabIndex={0}
                onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && hasChildren) {
                        e.preventDefault();
                        onToggle(path, hasChildren);
                    }
                    if (e.key === 'ArrowRight' && hasChildren && !isOpen) onToggle(path, hasChildren);
                    if (e.key === 'ArrowLeft' && hasChildren && isOpen) onToggle(path, hasChildren);
                }}
                className={cn('flex h-[44px] cursor-pointer select-none items-center gap-2.5 self-stretch border-t border-solid', bgColor, borderColor)}
                style={{ paddingLeft: INDENT_BASE + INDENT_STEP * depth }}
                onClick={() => onToggle(path, hasChildren)}
            >
                <span className="w-4 shrink-0 text-sm text-[#1e2124]">-</span>

                <Image src={getIconPath(isOpen, node.variant ?? 'outer')} width={16} height={16} alt="folder" className="shrink-0" />

                <p className="text-[15px] font-medium text-[#1e2124]">{node.label}</p>
            </div>

            {hasChildren && isOpen && (
                <div role="group">
                    {node.children!.map((child, i) => (
                        <AccordionRow key={i} node={child} path={[...path, i]} openKeys={openKeys} onToggle={onToggle} />
                    ))}
                </div>
            )}
        </>
    );
}

const Accordion = () => {
    const DATA: AccordionItemType[] = [
        {
            depth: 0,
            label: `위원회 조직`,
            isOpen: true,
            variant: `outer`,
            children: [
                {
                    depth: 1,
                    label: `표준총회(TA)`,
                    isOpen: true,
                    variant: `outer`,
                    children: [
                        {
                            depth: 2,
                            label: `통신망 기술위원회(TC2)`,
                            isOpen: true,
                            variant: `outer`,
                            children: [
                                {
                                    depth: 3,
                                    label: `광전송 프로젝트그룹(PG201)`,
                                    isOpen: true,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `ICT 융합 기술위원회(TC4)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `정보보호 기술위원회(TC5)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `소프트웨어/콘텐츠 기술위원회(TC6)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `방송 기술위원회(TC8)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `ICT 융합 기술위원회(TC4)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `전파/무선통신 기술위원회(TC9)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `지능정보기반 기술위원회(TC10)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                                {
                                    depth: 3,
                                    label: `이동통신 기술위원회(TC011)`,
                                    isOpen: false,
                                    variant: `outer`,
                                    children: [{ depth: 4, label: `전달망 트래픽 볼륨 예측(WG2017)`, isOpen: false, variant: `inner` }],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ];

    const initialOpenSet = useMemo(() => {
        const set = new Set<string>();
        const dfs = (nodes: AccordionNodeType[], path: number[]) => {
            nodes.forEach((n, i) => {
                const next = [...path, i];
                if (n.isOpen) set.add(makePathKey(next));
                if (n.children?.length) dfs(n.children, next);
            });
        };
        dfs(DATA, []);
        return set;
    }, []);

    const [openKeys, setOpenKeys] = useState<Set<string>>(initialOpenSet);

    const toggle = useCallback((path: number[], hasChildren: boolean) => {
        if (!hasChildren) return;
        const key = makePathKey(path);

        setOpenKeys((prev) => {
            const next = new Set(prev);
            const willOpen = !next.has(key);

            if (willOpen && SINGLE_OPEN_PER_LEVEL) {
                // 같은 레벨 형제는 모두 닫기
                const level = path.length;
                const parentPathKey = makePathKey(path.slice(0, -1));
                for (const k of Array.from(next)) {
                    const parts = k.split('.').map(Number);
                    if (parts.length === level && makePathKey(parts.slice(0, -1)) === parentPathKey) {
                        next.delete(k);
                    }
                }
            }

            if (willOpen) next.add(key);
            else next.delete(key);

            return next;
        });
    }, []);

    const id = useId();

    return (
        <div role="tree" aria-multiselectable={!SINGLE_OPEN_PER_LEVEL}>
            {DATA.map((node, i) => (
                <AccordionRow key={id + i} node={node} path={[i]} openKeys={openKeys} onToggle={toggle} />
            ))}
        </div>
    );
};

const ViewOption = () => {
    const [option, setOption] = useState(``);
    function handleDropDownLabel(label: string, value: string) {
        return value === `` ? label : value;
    }
    const DROPDOWN_ITEMS = [
        '정렬(소트)코드 보기',
        '활동위원회만 보기',
        '활동위원회만 펼쳐보기',
        '비활동위원회만 보기',
        '비활동위원회만 펼쳐보기',
        '활동/비활동위원회 전체조직도 보기',
        '활동/비활동위원회 전체조직도 펼쳐보기',
    ];
    return <Dropdown className="min-h-[44px] w-[500px]" items={DROPDOWN_ITEMS} label={handleDropDownLabel('보기옵션', option)} currentValue={option} onChangeValue={(value) => setOption(value)} />;
};

export default function AccordionSection() {
    const styles = { ctn: `w-[500px] h-auto align-self flex flex-col gap-[24px]` };

    return (
        <aside className={cn(styles.ctn)}>
            <SearchBox />
            <Accordion />
            <ViewOption />
        </aside>
    );
}
