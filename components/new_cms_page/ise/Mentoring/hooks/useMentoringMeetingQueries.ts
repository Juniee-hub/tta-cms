'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseMentoringMeetingApi,
    type GetMeetingListParams,
    type GetMeetingDetailParams,
    type UpdateMeetingListParams,
} from '../api/mentoringMeeting';

/**
 * ISE CMS 멘토링 관리 -> 회의 현황 관리 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const mentoringMeetingKeys = {
    all: ['ise', 'mentoring', 'meeting'] as const,
    lists: (params?: GetMeetingListParams) => [...mentoringMeetingKeys.all, 'list', params] as const,
    detail: (params: GetMeetingDetailParams) => [...mentoringMeetingKeys.all, 'detail', params] as const,
    conditions: () => [...mentoringMeetingKeys.all, 'conditions'] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 회의 목록 조회 Query
 */
export const useGetMeetingList = (params?: GetMeetingListParams) => {
    const { getMeetingList } = useIseMentoringMeetingApi();

    return useQuery({
        queryKey: mentoringMeetingKeys.lists(params),
        queryFn: () => getMeetingList(params),
    });
};

/**
 * 회의 상세 조회 Query
 */
export const useGetMeetingDetail = (params: GetMeetingDetailParams, enabled = true) => {
    const { getMeetingDetail } = useIseMentoringMeetingApi();

    return useQuery({
        queryKey: mentoringMeetingKeys.detail(params),
        queryFn: () => getMeetingDetail(params),
        enabled: enabled && !!params.mtrgCommSeq,
    });
};

/**
 * 멘토링 검색 조건 목록 조회 Query
 */
export const useGetMentoringCondList = () => {
    const { getMentoringCondList } = useIseMentoringMeetingApi();

    return useQuery({
        queryKey: mentoringMeetingKeys.conditions(),
        queryFn: () => getMentoringCondList(),
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 회의 목록 수정 Mutation
 */
export const useUpdateMeetingList = () => {
    const { updateMeetingList } = useIseMentoringMeetingApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateMeetingListParams) => updateMeetingList(params),
        onSuccess: (data, variables) => {
            // 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: mentoringMeetingKeys.lists() });
            // 상세 쿼리들 무효화
            variables.updateMeetingList.forEach((item) => {
                queryClient.invalidateQueries({
                    queryKey: mentoringMeetingKeys.detail({ mtrgCommSeq: item.mtrgCommSeq }),
                });
            });
        },
    });
};

