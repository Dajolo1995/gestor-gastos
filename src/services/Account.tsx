import { clienteAxios } from "@/config/clienteAxios";
import { getSessionStorage } from "@/utils/storage";
import { banks } from "./db/bank";

export const getAllAccount = async () => {
  try {
    const response = await clienteAxios.get("accounts", {
      params: {
        user_id: getSessionStorage(),
      },
    });

    const account: any = [];

    response.data.forEach((f) => {
      const bank = banks.find((b) => b.id === f.bank_id);

      account.push({
        ...f,
        bank,
      });
    });

    return account;
  } catch (error) {
    console.log(error);
  }
};
