import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Deal } from '@/types';

export function useDeals(stage?: string, assignedToId?: string) {
  return useQuery({
    queryKey: ['deals', stage, assignedToId],
    queryFn: async () => {
      const params: any = {};
      if (stage) params.stage = stage;
      if (assignedToId) params.assignedToId = assignedToId;
      const response = await api.get('/deals', { params });
      return response.data as Deal[];
    },
  });
}

export function useDeal(id: string) {
  return useQuery({
    queryKey: ['deal', id],
    queryFn: async () => {
      const response = await api.get(`/deals/${id}`);
      return response.data as Deal;
    },
    enabled: !!id,
  });
}

export function useCreateDeal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<Deal>) => {
      const response = await api.post('/deals', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['deals'] });
    },
  });
}

export function useUpdateDeal(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<Deal>) => {
      const response = await api.patch(`/deals/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['deals'] });
      queryClient.invalidateQueries({ queryKey: ['deal', id] });
    },
  });
}
