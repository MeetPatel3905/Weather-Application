import React from "react";
import styled from "styled-components";

const CitySearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const SearchForm = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const SearchInput = styled.input`
  padding: 10px;
  margin: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 90%;
  font-size: 14px;
  font-family: Montserrat;
`;

const SearchButton = styled.button`
  padding: 10px 20px;
  margin: 10px;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  font-family: Montserrat;

  &:hover {
    background-color: #1976d2;
  }
`;

export default function CityComponent({ updateCity, fetchWeather }) {
  return (
    <CitySearchContainer>
      <SearchForm onSubmit={fetchWeather}>
        <SearchInput
          type="text"
          placeholder="Enter City Name"
          onChange={(e) => updateCity(e.target.value)}
          required
        />
        <SearchButton type="submit">Search</SearchButton>
      </SearchForm>
    </CitySearchContainer>
  );
}