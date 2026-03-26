import { useQuery } from "@tanstack/react-query";
import { apiGet } from "../service/api.service";

export function useGet<T>(endpoint: string, queryKey?: string) {
    return useQuery<T>({
        queryKey: [queryKey || endpoint],
        queryFn: () => apiGet<T>(endpoint) 
    });
};