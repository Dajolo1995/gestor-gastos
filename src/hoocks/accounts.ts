import { useLazyQuery } from "@apollo/client";
import { AllAccountsDocument } from "../graphql/graphql";

export const useAllAccounts = () => {
  return useLazyQuery(AllAccountsDocument);
};
