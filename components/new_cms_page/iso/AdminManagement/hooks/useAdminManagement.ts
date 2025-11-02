'use client';

import { useQuery } from '@tanstack/react-query';
import adminManagementApi, { AdminListParams } from '../api/adminManagement';

// 관리자 목록 조회 훅
export const useAdminList = (params?: AdminListParams) => {
    return useQuery({
        queryKey: ['adminManagement', 'adminList', params],
        queryFn: () => adminManagementApi.getAdminList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

