import { renderHook, waitFor } from "@testing-library/react";
import useFetch from "../hooks/useFetch";

const mockFetch = jest.fn();
global.fetch = mockFetch;

describe('useFetch', () => {
    beforeEach(() => {
        // replaces real fetch with a fake one
        mockFetch.mockClear();
    });

    test('should show loading state initially', () => {
        // Mock fetch to not resolve immediately which simulates a network delay
        mockFetch.mockImplementation(() => new Promise(() => { }));

        // React hooks should always be called within a component
        // so here we render the hook component
        const { result } = renderHook(() => useFetch('https://api.example.com/data'));

        // check loading is true
        expect(result.current.loading).toBe(true);
        expect(result.current.data).toBeNull();
        expect(result.current.error).toBeNull();
    });

    test('should return data when fetch succeeds', async () => {
        const mockData = {
            id: 1,
            name: 'John Doe'
        };

        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockData
        });

        const { result } = renderHook(() => useFetch('https://api.example.com/data'));

        // Initially loading should be true
        expect(result.current.loading).toBe(true);

        // Wait for the hook to finish loading
        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        // Check if we got back data
        expect(result.current.data).toEqual(mockData);
        expect(result.current.error).toBeNull();
    });

    test('should handle error gracefully', async () => {
        const errMsg = 'Network Error';
        mockFetch.mockRejectedValueOnce(new Error(errMsg));

        // render hook
        const { result } = renderHook(() => useFetch('https://api.example.com'));

        // Should load initially
        expect(result.current.loading).toBe(true);

        await waitFor(() => {
            // loading complete
            expect(result.current.loading).toBe(false);
        });

        // should get error message
        expect(result.current.data).toBeNull();
        expect(result.current.error).not.toBeNull();
        expect(result.current.error).toEqual(`Error: ${errMsg}`);
    });

    test('should handle error from server gracefully', async () => {
        mockFetch.mockResolvedValueOnce({
            ok: false
        });

        const url = 'https://api.example.com/data';

        // render the hook
        const { result } = renderHook(() => useFetch(url));

        // Initially loading should be true
        expect(result.current.loading).toBe(true);

        // Wait for the hook to finish loading
        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        // Check if we got back an error
        expect(result.current.data).toBeNull();
        expect(result.current.error).not.toBeNull();
        expect(result.current.error).toEqual(`Error: Could not fetch from ${url}`);
    });
});
