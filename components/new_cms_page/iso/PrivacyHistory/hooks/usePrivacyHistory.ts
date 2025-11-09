import { useQuery } from '@tanstack/react-query';
import privacyHistoryApi, { PrivacyHistoryListParams } from '../api/privacyHistory';

export const usePrivacyHistoryList = (params?: PrivacyHistoryListParams) => {
    const queryKey = [
        'isoPrivacyHistoryList',
        params?.page ?? 0,
        params?.size ?? 20,
        params?.keyword ?? '',
        params?.infoSubjectId ?? '',
        params?.infoSubjectNm ?? '',
        params?.handlerId ?? '',
        params?.handlerNm ?? '',
        params?.title ?? '',
        params?.sort?.join(',') ?? '',
    ];

    return useQuery({
        queryKey,
        queryFn: () => privacyHistoryApi.getPrivacyHistoryList(params),
        keepPreviousData: true,
        staleTime: 1000 * 60 * 3,
        gcTime: 1000 * 60 * 10,
    });
};

export default usePrivacyHistoryList;

