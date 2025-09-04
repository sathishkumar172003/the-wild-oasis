import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useEditCabin() {
    const queryClient = useQueryClient();


    const {isLoading: isEditing, mutate : editCabin} = useMutation({
        mutationFn: ({editData, editId}) => createEditCabin(editData, editId),
        onSuccess: () => 
        {
          toast.success('cabin successfully edited.'),
          queryClient.invalidateQueries({
            queryKey: ['cabins']
          });
        },
        onError: () => toast.error('Cabin could not be edited')
      })

      return { editCabin, isEditing}
}