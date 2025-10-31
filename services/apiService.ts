import { useToast } from "@/hooks/use-toast";
import axiosInstance from "./axiosInstance";

// Generic API Response Structure
export interface ApiResponse<T> {
  status: number; // e.g., 200 for success
  result: T; // Actual payload data
  message?: string; // Optional message
}

export interface ApiGetResponse<T> {
  status: number; // e.g., 200 for success
  data: string; // Actual payload data
  message?: string; // Optional message
}

export const useApi = () => {
  const { toast } = useToast();
  // Get Image File
  const getImageFile = async <T>(url: string, params?: Record<string, any>): Promise<T> => {

    if (!url) {
      return;
    }

    try {
      const response = await axiosInstance.get(url, {
        params,
        responseType: 'blob', // receive blob data
      });
  
      return response.data as T;  // return blob
    } catch (error) {
      handleApiError(error);
      throw error;
    }
  };

  const getPdfFile = async <T>(url: string, params?: Record<string, any>, onProgress?: (progress: number) => void, signal?: AbortSignal): Promise<{ data: Blob; headers: any; filename: string }> => {
    if (!url) {
        throw new Error('URL is required');
    }

    try {
        const response = await axiosInstance.get(url, {
            params,
            responseType: 'arraybuffer',
            headers: {
                'Accept': 'application/octet-stream'
            },
            onDownloadProgress: (progressEvent) => {
              if (onProgress && progressEvent.total) {
                const percentCompleted = Math.round(
                  (progressEvent.loaded * 100) / progressEvent.total
                );
                onProgress(percentCompleted);
              }
            },
            signal: signal,
        });

        const contentDisposition = response.headers['content-disposition'];
        let fileName = '';
        
        if (contentDisposition) {
            // filename*=UTF-8'' 형식 처리
            if (contentDisposition.includes("filename*=UTF-8''")) {
                fileName = contentDisposition
                    .split("filename*=UTF-8''")[1]
                    .replace(/"/g, '');
            } 
            // filename= 형식 처리
            else {
                const matches = /filename=([^;]+)/.exec(contentDisposition);
                if (matches?.[1]) {
                    fileName = matches[1].replace(/"/g, '');
                }
            }
            // URL 디코딩
            fileName = decodeURIComponent(fileName);
        }

        const blob = new Blob([response.data], { 
            type: 'application/pdf'
        });

        return {
            data: blob,
            headers: response.headers,
            filename: fileName
        };
    } catch (error) {
        handleApiError(error);
        throw error;
    }
  };

  // Generic GET Request
  const getData = async <T>(
    url: string,
    params?: Record<string, any>
  ): Promise<T> => {
    try {
      const response = await axiosInstance.get<ApiGetResponse<T>>(url, { params });
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error(response.data.message || "Failed to fetch data");
      }
    } catch (error: any) {
      handleApiError(error);
      throw error;
    }
  };

  // Generic POST Request
  const postData = async <T>(
    url: string,
    data: Record<string, any> | FormData,
    contentType: "application/json" | "multipart/form-data" = "application/json"
  ): Promise<T> => {
    try {
      const headers = { "Content-Type": contentType };
      const response = await axiosInstance.post<ApiResponse<T>>(url, data, {
        headers,
      });
      if (response.data.status === 200) {
        return response.data.result;
      } else {
        throw new Error(response.data.message || "Failed to post data");
      }
    } catch (error: any) {
      handleApiError(error);
      throw error;
    }
  };

  const getBlobFile = async <T>(
    url: string,
  ): Promise<{ blob: Blob; fileName: string }> => {
    try {
        const response = await axiosInstance.get(url, {
            responseType: 'blob',
        });

        const contentDisposition = response.headers['content-disposition'];
        let fileName = '';
        
        if (contentDisposition) {
            // filename*=UTF-8'' 형식 처리
            if (contentDisposition.includes("filename*=UTF-8''")) {
                fileName = contentDisposition
                    .split("filename*=UTF-8''")[1]
                    .replace(/"/g, '');
            } 
            // filename= 형식 처리
            else {
                const matches = /filename=([^;]+)/.exec(contentDisposition);
                if (matches?.[1]) {
                    fileName = matches[1].replace(/"/g, '');
                }
            }
            // URL 디코딩
            fileName = decodeURIComponent(fileName);
        }

        // UTF-8 BOM 추가 (0xEF, 0xBB, 0xBF)
        const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
        const blob = new Blob([bom, response.data], { 
            type: 'application/octet-stream'
        });

        return { blob, fileName };
    } catch (error) {
        handleApiError(error);
        throw error;
    }
  };

  const getCSVData = async <T>(
    url: string,
  ): Promise<{ blob: Blob; fileName: string }> => {
    try {
        const response = await axiosInstance.get(url);

        const contentDisposition = response.headers['content-disposition'];
        let fileName = '';
        
        if (contentDisposition) {
            // filename*=UTF-8'' 형식 처리
            if (contentDisposition.includes("filename*=UTF-8''")) {
                fileName = contentDisposition
                    .split("filename*=UTF-8''")[1]
                    .replace(/"/g, '');
            } 
            // filename= 형식 처리
            else {
                const matches = /filename=([^;]+)/.exec(contentDisposition);
                if (matches?.[1]) {
                    fileName = matches[1].replace(/"/g, '');
                }
            }
            // URL 디코딩
            fileName = decodeURIComponent(fileName);
        }

        // UTF-8 BOM 추가 (0xEF, 0xBB, 0xBF)
        const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
        const blob = new Blob([bom, response.data], { 
            type: 'application/octet-stream'
        });

        return { blob, fileName };
    } catch (error) {
        handleApiError(error);
        throw error;
    }
  };

  const postCSVData = async <T>(
    url: string,
    data: Record<string, any> | FormData,
  ): Promise<{ blob: Blob; fileName: string }> => {
    try {
        const response = await axiosInstance.post(url, data);

        const contentDisposition = response.headers['content-disposition'];
        let fileName = '';
        
        if (contentDisposition) {
            const matches = /filename=([^;]+)/.exec(contentDisposition);
            if (matches?.[1]) {
                fileName = decodeURIComponent(matches[1].replace(/"/g, ''));
            }
        }

        // UTF-8 BOM 추가 (0xEF, 0xBB, 0xBF)
        const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
        const blob = new Blob([bom, response.data], { 
            type: 'application/octet-stream'
        });

        return { blob, fileName };
    } catch (error) {
        handleApiError(error);
        throw error;
    }
  };

  // Generic PUT Request
  const putData = async <T>(
    url: string,
    data: Record<string, any> | FormData,
    contentType: "application/json" | "multipart/form-data" = "application/json",
    params?: Record<string, any>
  ): Promise<T> => {
    try {
      const headers = { "Content-Type": contentType };
      const response = await axiosInstance.put<ApiResponse<T>>(url, data, {
        headers,
        params,
      });
      if (response.data.status === 200) {
        return response.data.result;
      } else {
        throw new Error(response.data.message || "Failed to update data");
      }
    } catch (error: any) {
      handleApiError(error);
      throw error;
    }
  };

  // Generic DELETE Request
  const deleteData = async <T>(url: string): Promise<T> => {
    try {
      const response = await axiosInstance.delete<ApiResponse<T>>(url);
      if (response.data.status === 200) {
        return response.data.result;
      } else {
        throw new Error(response.data.message || "Failed to delete data");
      }
    } catch (error: any) {
      handleApiError(error);
      throw error;
    }
  };

  // Handle API Errors
  const handleApiError = (error: any) => {
    if (error.response) {
      const errorMessage = error.response.data.message || "API error occurred";
      const errorStatus = error.response.status;
      
      toast({
        title: errorStatus === 400 ? "Validation Error" : "Error",
        description: errorMessage,
        variant: "destructive",
      });
      console.log("API Error Response:", error.response.data);
    } else if (error.request) {
      toast({
        title: "Network Error",
        description: "No response from server. Please try again later.",
        variant: "destructive",
      });
      console.log("API Error Request:", error.request);
    } else {
      toast({
        title: "Unexpected Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
      console.log("API Error Message:", error.message);
    }
  };
  return {
    getImageFile,
    getPdfFile,
    getData,
    postData,
    getCSVData,
    postCSVData,
    putData,
    deleteData,
    getBlobFile,
  };
};
