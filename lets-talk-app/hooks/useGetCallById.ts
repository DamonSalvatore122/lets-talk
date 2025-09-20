'use client'

import { Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";

export const useGetCallById = (id: string | string[]) => {
    const [call, setCall] = useState<Call>();
    const [isCallLoading, setIsCallLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const client = useStreamVideoClient();

    useEffect(() => {
        if (!client) return;

        const loadCall = async (retryCount = 0) => {
            try {
                setIsCallLoading(true);
                setError(null);
                
                // Add timeout handling for the query
                const timeoutPromise = new Promise<never>((_, reject) => 
                    setTimeout(() => reject(new Error('Request timeout after 15 seconds')), 15000)
                );

                const queryPromise = client.queryCalls({ filter_conditions: { id } });
                
                // Race between query and timeout
                const { calls } = await Promise.race([queryPromise, timeoutPromise]);
                
                if (calls.length > 0) setCall(calls[0]);
                setIsCallLoading(false);

            } catch (error: any) {
                console.error('Error loading call:', error);
                
                // Retry logic (max 3 retries)
                if (retryCount < 3) {
                    console.log(`Retrying... Attempt ${retryCount + 1}`);
                    setTimeout(() => loadCall(retryCount + 1), 2000 * (retryCount + 1));
                } else {
                    setError(error.message || 'Failed to load call');
                    setIsCallLoading(false);
                }
            }
        };

        loadCall();

    }, [client, id]);

    return { call, isCallLoading, error };
};