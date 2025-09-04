import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useCheckout() {

    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const {mutate: checkout, isPending : isCheckingOut} = useMutation({
        mutationFn: (bookingId) => updateBooking(bookingId, {
            status: "checked-out",
        }),
        onSuccess: (data) => {
            toast.success(`Boooking #${data?.id} checked out successfully!`);
            queryClient.invalidateQueries({active: true});
            navigate('/');
        },
        onError: () => toast.error(`Unable to Checkout Booking`)
    })

    return {checkout, isCheckingOut}
}