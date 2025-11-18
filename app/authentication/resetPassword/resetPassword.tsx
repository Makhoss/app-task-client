import { useState } from "react";
import { Button } from "../components/button";
import { Form } from "../components/form";
import { FormTitle } from "../components/formTitle";
import { Input } from "../components/input";

export const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handlerResetpassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    console.log("Mot de passe :", password);
    console.log("Confirmer :", confirmPassword);
  };

  return (
    <Form>
      <FormTitle title="Réinitialisation de mot de passe" />
      <Input label="Mot de passe" type="password" onChange={setPassword} />
      <Input label="Confirmer le mot de passe" type="password" onChange={setConfirmPassword} />
      <Button title="Réinitialiser" onclick={handlerResetpassword} />
    </Form>
  );
};
