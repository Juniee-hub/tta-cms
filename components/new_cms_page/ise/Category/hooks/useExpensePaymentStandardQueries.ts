'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseExpensePaymentStandardApi,
    type InsertPositionStandardParams,
    type UpdatePositionStandardParams,
    type UpdateForeignTripCostListParams,
} from '../api/expensePaymentStandard';

/**
 * ISE CMS 카테고리 관리 -> 체재비 지급 기준 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const expensePaymentStandardKeys = {
    all: ['ise', 'category', 'expensePaymentStandard'] as const,
    positionStandardList: () => [...expensePaymentStandardKeys.all, 'positionStandard', 'list'] as const,
    foreignTripCostList: () => [...expensePaymentStandardKeys.all, 'foreignTripCost', 'list'] as const,
};

// ============================================================================
// Queries - 직급별 계상기준
// ============================================================================

/**
 * 직급별 계상 기준 목록 조회 Query
 */
export const useGetPositionStandardList = () => {
    const { getPositionStandardList } = useIseExpensePaymentStandardApi();

    return useQuery({
        queryKey: expensePaymentStandardKeys.positionStandardList(),
        queryFn: () => getPositionStandardList(),
        retry: 1, // 1번만 재시도
        onError: (error: any) => {
            console.error('직급별 계상기준 조회 실패:', error);
            if (error.response?.data?.message?.includes('TooManyResultsException')) {
                console.error('⚠️ 백엔드 API 오류: 데이터베이스에 중복 데이터가 있습니다. 백엔드에서 selectList()를 사용하도록 수정이 필요합니다.');
            }
        },
    });
};

// ============================================================================
// Mutations - 직급별 계상기준
// ============================================================================

/**
 * 직급별 계상 기준 삽입 Mutation
 */
export const useInsertPositionStandard = () => {
    const { insertPositionStandard } = useIseExpensePaymentStandardApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertPositionStandardParams) => insertPositionStandard(params),
        onSuccess: () => {
            // 목록 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ 
                queryKey: expensePaymentStandardKeys.positionStandardList() 
            });
        },
    });
};

/**
 * 직급별 계상 기준 수정 Mutation
 */
export const useUpdatePositionStandard = () => {
    const { updatePositionStandard } = useIseExpensePaymentStandardApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdatePositionStandardParams) => updatePositionStandard(params),
        onSuccess: () => {
            // 목록 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ 
                queryKey: expensePaymentStandardKeys.positionStandardList() 
            });
        },
    });
};

// ============================================================================
// Queries - 국외여비정액표
// ============================================================================

/**
 * 국외 여비 정액표 목록 조회 Query
 */
export const useGetForeignTripCostList = () => {
    const { getForeignTripCostList } = useIseExpensePaymentStandardApi();

    return useQuery({
        queryKey: expensePaymentStandardKeys.foreignTripCostList(),
        queryFn: () => getForeignTripCostList(),
        retry: 1, // 1번만 재시도
        onError: (error: any) => {
            console.error('국외여비정액표 조회 실패:', error);
            if (error.response?.data?.message?.includes('TooManyResultsException')) {
                console.error('⚠️ 백엔드 API 오류: 데이터베이스에 중복 데이터가 있습니다. 백엔드에서 selectList()를 사용하도록 수정이 필요합니다.');
            }
        },
    });
};

// ============================================================================
// Mutations - 국외여비정액표
// ============================================================================

/**
 * 국외 여비 정액표 목록 수정 Mutation
 */
export const useUpdateForeignTripCostList = () => {
    const { updateForeignTripCostList } = useIseExpensePaymentStandardApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateForeignTripCostListParams) => updateForeignTripCostList(params),
        onSuccess: () => {
            // 목록 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ 
                queryKey: expensePaymentStandardKeys.foreignTripCostList() 
            });
        },
    });
};

