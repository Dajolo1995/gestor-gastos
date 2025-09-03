import React, { useEffect } from "react";
import LayoutApp from "../../components/layout/LayoutApp";
import Content from "./content/Content";
import { useAllAccounts } from "@/hoocks/accounts";

const Account: React.FC = () => {
  const [getAccounts, { data, refetch, loading }] = useAllAccounts();

  const getAccountsData = async () => {
    try {
      await getAccounts({
        variables: {
          page: 0,
          perPage: 1000,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAccountsData();
  }, []);


  return (
    <LayoutApp>
      <Content dataSource={data?.allAccounts} />
    </LayoutApp>
  );
};

export default Account;
