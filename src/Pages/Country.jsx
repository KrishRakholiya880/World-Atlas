import React, { useEffect, useState, useTransition } from "react";
// API Data
import { getCountryData } from "../api/postApi";
// UI
import Loader from "../Components/UI/Loader";
import SearchFilter from "../Components/UI/SearchFilter";
// Layout
import CountryCard from "../Components/Layout/CountryCard";

const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);

  // Filtering data
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      setCountries(res.data);
      console.log(res.data.length);
    });
  }, []);

  // console.log(search, filter);

  // Searching data
  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };

  const filterRegion = (country) => {
    if (filter === "all") {
      return country;
    }
    return country.region === filter;
  };

  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  if (isPending) return <Loader />;
  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        // For Ascending or Descending
        countries={countries}
        setCountries={setCountries}
      />
      <ul className="grid grid-four-cols">
        {filterCountries.map((currCountry, index) => (
          <CountryCard country={currCountry} key={index} />
        ))}
      </ul>
    </section>
  );
};

export default Country;
