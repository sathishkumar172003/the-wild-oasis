import { subDays } from "date-fns";
import { useSearchParams } from "react-router-dom";
import { getBookingsAfterDate } from "../../services/apiBookings";
import { useQuery } from "@tanstack/react-query";

export function useRecentBookings() {
    const [searchParams] = useSearchParams();

    const numOfDays = searchParams.get('last') ? Number(searchParams.get('last')): 7;

    const queryAfterDay = subDays(new Date(), numOfDays).toISOString();

    const {data: bookings, isLoading, error} = useQuery({
        queryKey: ['bookings', `last-${numOfDays}`],
        queryFn: () => getBookingsAfterDate(queryAfterDay)
    })


    return {bookings, isLoading, error}
}