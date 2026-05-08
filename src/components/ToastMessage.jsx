import { toast } from "react-toastify";

const toastOptions = {
  position: "bottom-right",
  autoClose: 2500,
  hideProgressBar: false,
  pauseOnHover: true,
  theme: "colored"
};

export function showSuccessToast(message) {
  toast.success(message, toastOptions);
}

export function showErrorToast(message) {
  toast.error(message, toastOptions);
}

export function showInfoToast(message) {
  toast.info(message, toastOptions);
}
