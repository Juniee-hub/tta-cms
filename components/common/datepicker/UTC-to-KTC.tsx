export function convertKoreanDateToISO(koreanDateString: string) {
    // "2025. 3. 14. 오후 3:17:59"

    // 한국어 날짜 문자열을 Date 객체로 변환
    let date = new Date(koreanDateString);

    // 날짜 정보 추출
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0"); // 0부터 시작하므로 +1
    let day = String(date.getDate()).padStart(2, "0");
    let hours = String(date.getHours()).padStart(2, "0");
    let minutes = String(date.getMinutes()).padStart(2, "0");
    // let seconds = String(date.getSeconds()).padStart(2, "0");

    // ISO 8601 형식 (KST +09:00 유지)
    // return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
    return `${year}-${month}-${day}T${hours}:${minutes}:${'00'}`;
}

// // 테스트
// let koreanDate = "2025. 3. 14. 오후 3:17:59";
// let isoDate = convertKoreanDateToISO(koreanDate);
// console.log(isoDate);
