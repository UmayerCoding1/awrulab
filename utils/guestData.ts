import { UAParser } from 'ua-parser-js';


const GUEST_USER_KEY = `guest_user_$`;

export interface GuestDataType {
    id: string;
    firstVisit: Date,
    device: string,
    browser: string,
    op: string,
    ip: string,
    location: {
        lat: number,
        lon: number
    }
}

const generateGuestUserId = () => {
    const uuid = window.crypto.randomUUID();

    return `awrulab_user_${uuid.replace(/-/g, "").slice(0, 8)}`;
}

const getDeviceInfo = () => {
    const parser = new UAParser(navigator.userAgent);
    const result = parser.getResult();

    return {
        device: result.device.type || "desktop",
        operatingSystem: result.os.name || "Unknown",
        browser: result.browser.name || "Unknown",
    };
};


const getLocation = (): Promise<{
    lat: number;
    lon: number
} | null> => {


    return new Promise((resolve) => {
        if (!navigator.geolocation) {
            resolve(null)
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                });
            },
            () => resolve(null),
            {
                enableHighAccuracy: false,
                timeout: 5000,
                maximumAge: 60000
            }
        )
    })
};

const getClientIp = async (): Promise<string | null> => {
    try {
        const response = await fetch("https://api.ipify.org?format=json");

        if (!response.ok) return null;

        const data = await response.json();

        return data.ip;
    } catch {
        return null;
    }
};

export const createGuestData = async () => {
    const userId = generateGuestUserId();
    const { browser, device, operatingSystem } = getDeviceInfo();
    const location = await getLocation();
    const ip = await getClientIp();



    const data = {
        id: userId,
        firstVisit: new Date(),
        device,
        browser,
        op: operatingSystem,
        ip,
        location
    }
    console.log(data)

    localStorage.setItem(GUEST_USER_KEY, JSON.stringify(data));


}



export const getGuestData = () => {
    const guestData = localStorage.getItem(GUEST_USER_KEY);

    if (!guestData) {
        return;
    }

    const parseGuestdata: GuestDataType = JSON.parse(guestData);

    return parseGuestdata;


}
