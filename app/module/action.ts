export const uploadProject = async (name, file) => {
    // const NEXT_PUBLIC_SPRING_URL = process.env.NEXT_PUBLIC_SPRING_URL;
    // console.log("SPRING_API_URL:", NEXT_PUBLIC_SPRING_URL);
    try {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('file', file); // Needs to be a valid .zip file

        const uploadEndpoint = '/api/spring/projects/upload';

        const response = await fetch(uploadEndpoint, {
            method: 'POST',
            body: formData,
            // Note: Do NOT set Content-Type header manually when using FormData.
            // The browser will automatically set it to multipart/form-data with the correct boundary.
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.error || `Error HTTP ${response.status}`);
        }

        // const data = await response.json();
        //
        // return data;
        return { success: true };
    } catch (error) {
        console.error("API Spring:", error);
        return { error: error.message };
    }
};

export const runPrediction = async (projectId, estimatorId) => {
    // const NEXT_PUBLIC_ESTIMATOR_URL = process.env.NEXT_PUBLIC_ESTIMATOR_URL;
    try {
        const response = await fetch(`/api/estimator/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ projectId, estimatorId })
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.error || `Error HTTP ${response.status}`);
        }
        console.log("Response:", response);
        console.log("Response:", response.ok);
        // const data = await response.json();
        // return data;
        return { success: true };
    } catch (error) {
        return { error: error.message };
    }
};