import { toast } from 'react-toastify';
import ToastSuccess from '../components/ToastNotification/ToastSuccess.jsx'

export default function useToast() {
    const showToast = (message, type="info") => {
        switch (type) {
            case "success":
                toast.success(<ToastSuccess />, {
                    data: {
                        message: message,
                    },
                });
                break;
            case "error":
                toast.error(message);
                break;
            case "info":
            default:
                toast.info(message);
                break;
        }
    }

    return { showToast }
}