type Headers = { [key: string]: string };

interface FetchOptions {
    method?: string;
    headers?: Headers;
    body?: any;
}

interface ApiInstanceOptions {
    baseURL: string;
    headers?: Headers;
}

export function createApiInstance(options: ApiInstanceOptions) {
    return async <T = any>(endpoint: string, fetchOptions: FetchOptions = {}): Promise<T> => {
        const { baseURL, headers: defaultHeaders } = options;
        const { method = "GET", headers = {}, body } = fetchOptions;

        let finalBody = body;
        if (!(body instanceof FormData)) {
            finalBody = JSON.stringify(body);
        }

        const response = await fetch(`${baseURL}${endpoint}`, {
            method,
            headers: { ...defaultHeaders, ...headers, 'Content-Type': 'application/json' },
            body: finalBody,
        });

        if (!response.ok) {
            let errorMsg = `HTTP error! status: ${response.status}`;
            try {
                const errorData = await response.json();
                if (errorData.message) {
                    errorMsg = errorData.message;
                }
            } catch (err) {
                //ignore
            }
            throw new Error(errorMsg);
        }

        return response.json() as Promise<T>;
    };
}

console.log("process.env", process.env.NEXT_PUBLIC_APP_API_URL, process.env.NEXTAUTH_URL);
export const fetchApi = createApiInstance({
    baseURL: `${process.env.NEXT_PUBLIC_APP_API_URL}/api/V1`,
    //headers: { "X-API-Key": "key" },
});