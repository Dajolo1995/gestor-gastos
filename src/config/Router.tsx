import Account from "@/pages/accounts";
import Income from "@/pages/income";
import Home from "@/pages/home";

const Routers = () => {
  const router = [
    {
      name: "Dashboard",
      path: "/",
      menu: true,
      component: Home,
      private: true,
    },
    {
      name: "CUENTAS",
      path: "/account",
      menu: true,
      component: Account,
      private: true,
    },
    {
      name: "INGRESOS",
      path: "/income",
      menu: true,
      component: Income,
      private: true,
    },
  ];

  return router;
};

//"Ahorrio"
export default Routers;
