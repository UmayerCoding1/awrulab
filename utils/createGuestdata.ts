import { UAParser } from 'ua-parser-js';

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
}

export const createGuestData = async () => {
    // const { browser, device, operatingSystem } = getDeviceInfo();
    const deviceInfo = getDeviceInfo();
    const location = await getLocation();

    console.log('DeviceInfo : ', deviceInfo);
    console.log('Location : ', location);

}

