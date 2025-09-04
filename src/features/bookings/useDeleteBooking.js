import toast from "react-hot-toast";
import { deleteBooking as deleteBookingApi } from "../../services/apiBookings";
// import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteBooking() {
    // const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {mutate: deleteBooking, isPending: isDeleting } = useMutation({
        mutationFn: (bookingId) => deleteBookingApi(bookingId),
        onSuccess: () => {
            queryClient.invalidateQueries({active: true})
            toast.success(`Booking  Deleted Successfully!`);
            // navigate('/');
        },
        onError: () => toast.error('Unable to delete booking')
    })

    return {deleteBooking, isDeleting}
}