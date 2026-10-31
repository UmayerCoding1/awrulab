export const safeTimezone = (tz: string): string => {
    try {
        Intl.DateTimeFormat(undefined, { timeZone: tz });
        return tz;
    } catch {
        return "Asia/Dhaka";
    }
};