import { useMutation } from "@tanstack/react-query";
import { signup as signupApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
    const {mutate: signup, isPending} = useMutation({
        mutationFn: ({email, password, fullName}) => signupApi({email, password, fullName}),
        onSuccess: () => {
            toast.success('user created successfully!');
        },
        onError: (error) => {
            console.log(error,'error');
            toast.error('unable to create user');
        }
    })

    return {signup, isPending};
}