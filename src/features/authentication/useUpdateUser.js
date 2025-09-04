import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateCurrentUser } from "../../services/apiAuth";

export function useUpdateUser() {
    const queryClient = useQueryClient();


    const {isPending: isUpdaing, mutate : updateUser} = useMutation({
        mutationFn: ({password, fullName, avatar}) => updateCurrentUser({password, fullName, avatar}),
        onSuccess: () => 
        {
          toast.success('user updated successfully!.'),
          queryClient.invalidateQueries({
            queryKey: ['user']
          });
        },
        onError: () => toast.error('user could not be updated')
      })

      return { updateUser, isUpdaing}
}