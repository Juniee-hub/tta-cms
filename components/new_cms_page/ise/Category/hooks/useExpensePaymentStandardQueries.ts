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
      await queryClient.invalidateQueries({ queryKey: expensePaymentStandardKeys.positionStandardList() });
      await queryClient.refetchQueries({ queryKey: expensePaymentStandardKeys.positionStandardList() });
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
