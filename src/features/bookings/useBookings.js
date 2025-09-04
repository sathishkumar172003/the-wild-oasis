import { useQuery, useQueryClient } from "@tanstack/react-query";
import {getBookings} from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";


export default function useBookings() {

    const queryClient = useQueryClient();

    const [searchParams] = useSearchParams();

    const filterValue = searchParams.get('status');

    const sortByRaw = searchParams.get('sortBy') || "";

    const filter = (!filterValue || filterValue == "all") ? null : {
        field : "status",
        value : filterValue
    }

    const [field, direction] = sortByRaw.split('-');

    const sortBy = field ? {
        field,
        direction
    } : null;

    let currentPage = searchParams.get('page') ? Number(searchParams.get('page')):  1;

    const options  = {
        filter,
        sortBy,
        currentPage 
    }


    // QUERY
    const {data : {data: bookings, count} = {} , isLoading, error} = useQuery({
        queryKey: ['bookings', filter, sortBy, currentPage],
        queryFn: () => getBookings(options),
    })

    // PRE-FETCHING
    const lastPage = Math.ceil(count / PAGE_SIZE);
    if(currentPage < lastPage){
        queryClient.prefetchQuery({
            queryKey: ['bookings', filter, sortBy, currentPage + 1],
            queryFn: () => getBookings({...options, currentPage: currentPage + 1})
        })
    }


    return {bookings, isLoading, error, count}
}