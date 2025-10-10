import { baseUrl } from "~/utils/constante";
import { AuthInfo } from "../components/authInfo";
import { Button } from "../components/button";
import { Form } from "../components/form";
import { FormTitle } from "../components/formTitle";
import { Input } from "../components/input";
import { getTokenFromStorage } from "~/utils/getUserLogged";
import { useState } from "react";

export const ForgotPassword = () => {
const [email, setEmail] = useState("")
  const handlerPasseword = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      fetch(`${baseUrl}/users/forgotPassword/${email}`)
        .then((response) => response.json())
        .then((data) => {})
        .catch((error) => {
          console.error("Échec de la connexion:", error);
        });
    };
  return (
    <Form>
      <FormTitle title="Mot de passe oublié" />
      <Input label="Email" type="email" onChange={setEmail} />
      <Button title="Verifier l'email" onclick={handlerPasseword} />
        <AuthInfo action="connectez-vous" answer="Vous vous souvenez de votre mot de passe" url="/" />
      
    </Form>
  );
};
