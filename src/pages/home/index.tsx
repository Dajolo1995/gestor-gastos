import React, { useState } from "react";
import { InputNumber, Button, notification } from "antd";
import { users } from "@/services/db/users";
import { setSessionStorage } from "@/utils/storage";
import LayoutApp from "@/components/layout/LayoutApp";
import Swal from "sweetalert2";

const Home = () => {
  const [state, setStateUser] = useState<number>(0);

  const onClick = () => {
    try {
      const user = users.find((f) => f.id === state);

      setSessionStorage(user.id);

      Swal.fire({
        icon: "success",
        title: "Usuario guardado en la sesion",
        text: `La simulacion se hara con el usuario ${user.name}`,
      });
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Ooops",
        text: `Hubo un error`,
      });
    }
  };

  return (
    <LayoutApp>
      <>
        <InputNumber
          onChange={(e) => setStateUser(e)}
          min={1}
          max={5}
          placeholder="Ingresa un numro del 1 al 5"
        />
        <Button onClick={onClick}>simulacion de usuario</Button>
      </>
    </LayoutApp>
  );
};

export default Home;
