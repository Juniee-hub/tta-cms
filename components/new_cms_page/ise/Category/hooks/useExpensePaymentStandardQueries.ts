'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  useIseExpensePaymentStandardApi,
  type InsertPositionStandardParams,
  type UpdatePositionStandardParams,
  type UpdateForeignTripCostListParams,
} from '../api/expensePaymentStandard';

export const expensePaymentStandardKeys = {
  all: ['ise', 'category', 'expensePaymentStandard'] as const,
  positionStandardList: () => [...expensePaymentStandardKeys.all, 'positionStandard', 'list'] as const,
  foreignTripCostList: () => [...expensePaymentStandardKeys.all, 'foreignTripCost', 'list'] as const,
};

export const useGetPositionStandardList = () => {
  const { getPositionStandardList } = useIseExpensePaymentStandardApi();
  return useQuery({
    queryKey: expensePaymentStandardKeys.positionStandardList(),
    queryFn: () => getPositionStandardList(),
    retry: 1,
    staleTime: 0, // 항상 최신 데이터를 가져오도록
    cacheTime: 0, // 캐시를 사용하지 않도록
  });
};

export const useInsertPositionStandard = () => {
  const { insertPositionStandard } = useIseExpensePaymentStandardApi();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: InsertPositionStandardParams) => insertPositionStandard(params),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: expensePaymentStandardKeys.positionStandardList() });
      await queryClient.refetchQueries({ queryKey: expensePaymentStandardKeys.positionStandardList() });
    },
  });
};

export const useUpdatePositionStandard = () => {
  const { updatePositionStandard } = useIseExpensePaymentStandardApi();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: UpdatePositionStandardParams) => updatePositionStandard(params),
    onSuccess: async () => {
      console.log('🔄 [Mutation onSuccess] 쿼리 무효화 및 refetch 시작');

      // 서버 반영을 위한 딜레이
      await new Promise(resolve => setTimeout(resolve, 200));

      // 쿼리 무효화 (exact: false로 하위 쿼리도 모두 무효화)
      await queryClient.invalidateQueries({
        queryKey: expensePaymentStandardKeys.positionStandardList(),
        exact: false,
        refetchType: 'active', // 활성 쿼리만 refetch
      });

      // 추가 딜레이 후 강제 refetch
      await new Promise(resolve => setTimeout(resolve, 100));

      // 강제 refetch
      const result = await queryClient.refetchQueries({
        queryKey: expensePaymentStandardKeys.positionStandardList(),
        exact: false,
        type: 'active',
      });

      console.log('✅ [Mutation onSuccess] refetch 완료', {
        result,
        queryKey: expensePaymentStandardKeys.positionStandardList(),
      });
    },
  });
};

export const useGetForeignTripCostList = () => {
  const { getForeignTripCostList } = useIseExpensePaymentStandardApi();
  return useQuery({
    queryKey: expensePaymentStandardKeys.foreignTripCostList(),
    queryFn: () => getForeignTripCostList(),
    retry: 1,
  });
};

export const useUpdateForeignTripCostList = () => {
  const { updateForeignTripCostList } = useIseExpensePaymentStandardApi();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: UpdateForeignTripCostListParams) => updateForeignTripCostList(params),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: expensePaymentStandardKeys.foreignTripCostList() });
      await queryClient.refetchQueries({ queryKey: expensePaymentStandardKeys.foreignTripCostList() });
    },
  });
};
