import { subDays } from "date-fns";
import { useSearchParams } from "react-router-dom";
import {  getStaysAfterDate } from "../../services/apiBookings";
import { useQuery } from "@tanstack/react-query";

export function useRecentStays() {
    const [searchParams] = useSearchParams();

    const numOfDays = searchParams.get('last') ? Number(searchParams.get('last')): 7;

    const queryAfterDay = subDays(new Date(), numOfDays).toISOString();

    const {data: stays, isLoading, error} = useQuery({
        queryKey: ['stays', `last-${numOfDays}`],
        queryFn: () => getStaysAfterDate(queryAfterDay)
    })

    const confirmedStays = stays?.filter(stay => stay?.status === "checked-in" || stay?.status === "checked-out" );


    return {stays, isLoading, error, confirmedStays, numOfDays}
}