export const siteData = (type: string) => {
    return (
        [
            {
                turn: '1',
                title: '표준화포탈',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/portal`,
            },
            {
                turn: '2',
                title: '표준화위원회',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/committee`,
            },
            {
                turn: '3',
                title: '사업참가자',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/business-participants`,
            },
            {
                turn: '4',
                title: 'ICT표준화포럼',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/ict-standardization-forum`,
            },
            {
                turn: '5',
                title: 'ICT표준기술자문시스템',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/ict-advisory-system`,
            },
            {
                turn: '6',
                title: '국제표준전문가',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/international-standards-expert`,
            },
            {
                turn: '7',
                title: 'ISO/IEC/JTC1',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/iso-iec-jct1`,
            },
            {
                turn: '8',
                title: '3GPP',
                activate: 'X',
                detail: `/apps/bulletin-board-management/${type}/3gpp`,
            },
            {
                turn: '9',
                title: '용어사전',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/glossary`,
            },
            {
                turn: '10',
                title: '표준화전략',
                activate: 'O',
                detail: `/apps/bulletin-board-management/${type}/strategy`,
            },
        ]
    );
};

export const siteURL = (type: string, data: any) => {
    return `/apps/bulletin-board-management/${type}?siteNameEng=${data.siteNameEng}&siteNameKr=${data.siteNameKr}&siteCodeId=${data.siteCodeId}`
}