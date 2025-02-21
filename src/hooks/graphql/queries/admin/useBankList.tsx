"use client";

import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";
import { Country } from "country-state-city";
import { useEffect, useState } from "react";

interface Bank {
  code: string;
  name: string;
}

interface BankResponseData {
  data: Bank[];
  message: string;
  status: string;
}

interface GetBankResponse {
  getBankList: BankResponseData;
}

export const GET_BANKS = gql`
  query GetBankAccounts($countryCode: String) {
    getBankList(countryCode: $countryCode) {
      data {
        code
        name
      }
      message
      status
    }
  }
`;
const useBankList = () => {
  const userInfo = useUserInfo();
  const countries = Country.getAllCountries();
  const [countryCode, setCountryCode] = useState("");

  useEffect(() => {
    if (userInfo?.country) {
      const selectedCountry = countries.find((item) => item.name === userInfo.country);
      setCountryCode(selectedCountry?.isoCode ?? "");
    }
  }, [userInfo?.country]);

  const { data, loading, error, refetch } = useQuery<GetBankResponse>(GET_BANKS, {
    skip: !countryCode,
    variables: {
      countryCode,
    },
  });

  return { ...data?.getBankList, isLoading: loading, error, refetch };
};

export default useBankList;
