// Full API: https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags
// Full API for Spicific Country's Data: https://restcountries.com/v3.1/name/india?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags

import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1/",
});

// HTTP GET METHOD
export const getCountryData = () => {
  return api.get("/all?fields=name,population,region,capital,flags");
};

// HTTP GET METHOD for the individual country name
export const getCountryIndividualData = (countryName) => {
  return api.get(
    `/name/${countryName}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
  );
};
