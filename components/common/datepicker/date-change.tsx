// 날짜를 요일로 변환하는 함수 추가
export const getKoreanDayOfWeek = (dateString: string) => {
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const [year, month, day] = dateString.split('.').map(num => parseInt(num));
    const date = new Date(2000 + year, month - 1, day);
    return days[date.getDay()]; // + '요일';
};
