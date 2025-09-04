import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useCheckin() {

    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const {mutate: checkin, isPending : isCheckin} = useMutation({
        mutationFn: ({bookingId, breakfast}) => updateBooking(bookingId, {
            status: "checked-in",
            isPaid:true,
            ...breakfast
        }),
        onSuccess: (data) => {
            toast.success(`Boooking #${data?.id} checked in successfully!`);
            queryClient.invalidateQueries({active: true});
            navigate('/');
        },
        onError: () => toast.error(`Unable to Checkin Booking`)
    })

    return {checkin, isCheckin}
}