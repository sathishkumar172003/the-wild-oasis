import { useState } from "react";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import Input from "../../ui/Input";
import FormRowVertical from "../../ui/FormRowVertical";
import { useLogin } from "./useLogin";
import { useQueryClient } from "@tanstack/react-query";

function LoginForm() {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("sthsdfshkmr172003@gmail.com");
  const [password, setPassword] = useState("password");

  const {login, isPending} = useLogin();



  function handleSubmit(event) {
    event.preventDefault();
    if(!email || !password) return ;
    queryClient.invalidateQueries('user');
     login({email, password}, {
      onSettled: () => {
        setEmail('');
        setPassword('');
      }
    });
  }

  return (
    <Form type="regular" onSubmit={handleSubmit}>

      <FormRowVertical label="Email address">
        <Input
          type="email"
          id="email"
          // This makes this form better for password managers
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isPending}
        />
      </FormRowVertical>

      <FormRowVertical label="Password">
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isPending}
        />
      </FormRowVertical>

      <FormRowVertical>
        <Button size="large">Login</Button>
      </FormRowVertical>
      
    </Form>
  );
}

export default LoginForm;
