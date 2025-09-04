import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateSetting as updateSettingApi} from "../../services/apiSettings";

export function useUpdateSetting() {
    const queryClient = useQueryClient();


    const {isLoading: isUpdating, mutate: updateSetting } = useMutation({
        mutationFn: updateSettingApi,
        onSuccess: () => 
        {
          toast.success('settings successfully updated.'),
          queryClient.invalidateQueries({
            queryKey: ['settings']
          });
        },
        onError: () => toast.error('settings could not be updated')
      })

      return { updateSetting, isUpdating}
}