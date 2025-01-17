import { fetchApi } from "@/services/utlis/fetchApi";

export const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData();

    console.log("The uploadfile value is:", file);

    const fileType = file.type.startsWith("image/") ? "imagefile" : file.type.startsWith("audio/") ? "audiofile" : "file"


    formData.append(fileType, file);

    const response = await fetchApi('/files', {
        method: 'POST',
        body: formData,
    });

    console.log("The Result of the Upload File value is:", response);

    if (response.success) {
        return response.result.audioFileUrl || response.result.imageFileUrl || response.result.fileUrl;
    } else {
        throw new Error(response.message || 'File Upload Failed');
    }
};

export const processNestedFields = async (content: any): Promise<any> => {
    console.log("Content before processing:", JSON.stringify(content, null, 2));
    const result = { ...content };

    for (const key of Object.keys(content || {})) {
        if (content[key] instanceof File) {
            // First priority: Check if it's a File
            console.log("Test 2 (instanceof check)", content[key]);
            result[key] = await uploadFile(content[key]);
        } else if (content[key]?.name && content[key]?.type && content[key]?.size) {
            // Fallback for manual File-like checks
            console.log("Test 2 (manual check)", content[key]);
            result[key] = await uploadFile(content[key]);
        } else if (typeof content[key] === 'object' && content[key] !== null) {
            // Recursive processing for nested objects
            console.log("Test 1", typeof content[key], content[key], content[key] instanceof File);
            result[key] = await processNestedFields(content[key]);
        }
    }

    console.log("The final Result value is:", result);
    return result;
};

