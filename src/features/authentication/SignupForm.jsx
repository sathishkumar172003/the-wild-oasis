import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import { useSignup } from "./useSignup";

// Email regex: /\S+@\S+\.\S+/

function SignupForm() {

  const {signup, isPending} = useSignup();

  const {register, getValues, handleSubmit, reset, formState} = useForm();
  const {errors} = formState;


  const onSubmit = (data) => {
    const {email, password, fullName}  = data;
    signup({email, password, fullName}, {
      onSettled: () => reset()
    });
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Full name" error={errors?.fullName?.message}>
        <Input type="text" id="fullName" 
          {...register('fullName', {
            required: "Full Name is required"
          })}
          disabled={isPending}
        />
      </FormRow>

      <FormRow label="Email address" error={errors?.email?.message}>
        <Input type="email" id="email" 
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: 'Enter a valid email'
            }
          })}
          disabled={isPending}
        />
      </FormRow>

      <FormRow label="Password (min 8 characters)" error={errors?.password?.message}>
        <Input type="password" id="password" 
        {...register('password', {
          minLength: {
            value: 8,
            message: 'Password needs to be minimum of 8 characters long.'
          }
        })}
        disabled={isPending}
        />
      </FormRow>

      <FormRow label="Repeat password" error={errors?.passwordConfirm?.message}>
        <Input type="password" id="passwordConfirm" 
        {...register('passwordConfirm', {
          validate: (value) => value === getValues().password || "Password must match"
        })}
        disabled={isPending}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isPending}>Create new user</Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
