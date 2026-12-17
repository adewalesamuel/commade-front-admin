import { toast } from 'react-toastify';

const showSuccess = (message: string) =>  {
    toast.success(message)
}

const showInfo = (message: string) => {
    toast.info(message);
}

const showWarning = (message: string) =>  {
    toast.warning(message);
}

const showError = (message: string) =>  {
    toast.error(message);
}

export const  Toaster = {
    showSuccess,
    showInfo,
    showWarning,
    showError,
}