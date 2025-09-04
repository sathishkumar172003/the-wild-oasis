import { useMutation } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogin() {
    
    const navigate = useNavigate();

    const {mutate : login, isPending} = useMutation({
        mutationFn: async ({email, password}) => await loginApi({email, password}),
        onSuccess: () => {
            // it takes some time to set the local storage with the session, so wait for 2 seconds before redirecting.
            setTimeout(() => navigate('/dashboard'), 2000);
            // return navigate('/dashboard');
        },
        onError: () => toast.error('provided password or email is incorrect')
    })

    return {login, isPending}

}