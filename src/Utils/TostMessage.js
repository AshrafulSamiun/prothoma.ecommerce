import { toast } from "sonner";

export const successTost = (message) => {
    toast.success(message);
};

export const errorTost = (message) => {
    toast.error(message);
};
