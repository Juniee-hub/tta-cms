import axios from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";

// 초안작성완료:23, 
// 초안작성중:21, 
// 의견수렴결과검토:28, 
// 표준안심의:30, 
// 운영위검토:93, 
// 운영위심의:94

export type ChoanUpdateStatusCode = 23 | 21 | 28 | 30 | 93 | 94;
interface ChoanUpdateList {
    "taskNo": string;
    "choanNo": string;
    "choanDealingCode": string;
}


export function usePrepareDraftChoanUpdateMutate() {
    return useMutation({
        mutationFn: async (data: {
            list: ChoanUpdateList[]
        }) => {
            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/choan/update`, data)
            return (await response).data;
        }
    })
}