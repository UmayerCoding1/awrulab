
import crypto from 'crypto';
export const generateGuestUserId = () => {
    const uuid = crypto.randomUUID();

    return `awrulab_user_${uuid.replace(/-/g, "").slice(0, 8)}`;
};