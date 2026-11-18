import axios from "axios";

export async function getLeadData(id: string) {
    try {
        const res = await fetch(`${process.env.BACKEND_URL}/leads/${id}`);

        if (!res.ok) {

            throw new Error(`Failed to fetch lead: ${res.status}`);
        }

        const data = await res.json();

        return data.data;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 404) {
                return null;
            }

            console.error("Lead API Error:", error.response?.data);
        }

        throw error;
    }
};