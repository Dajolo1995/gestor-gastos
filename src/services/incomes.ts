import { clienteAxios } from "@/config/clienteAxios";
import { getSessionStorage } from "@/utils/storage";
import { getAllAccount } from "./Account";
import { incomeTypes } from "./db/IncomeTypes";

export const getAllIncomes = async () => {
  try {
    const response = await clienteAxios.get("/incomes", {
      params: {
        user: getSessionStorage(),
      },
    });

    const accounts = await getAllAccount();

    const income: any = [];

    response.data.forEach((f) => {
      const account = accounts.find((a) => f.account === a.id);

      const incometype = incomeTypes.find((i) => f.incomeType === i.id )

      income.push({
        ...f,
        account,
        incometype
      });
    });

    return income;
  } catch (error) {
    console.log(error);
  }
};
