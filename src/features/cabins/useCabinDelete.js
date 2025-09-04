import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCabin as deleteCabinApi} from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useCabinDelete() {
    const queryClient = useQueryClient();


    const {isLoading: isDeleting, mutate : deleteCabin} = useMutation({
        mutationFn: deleteCabinApi,
        onSuccess: () => {
          toast.success('cabin successfully deleted.');
          queryClient.invalidateQueries('cabins');
        },
        onError: () => {
          toast.error("cabin could not be deleted");
        }
      })

      return {isDeleting, deleteCabin}
}

