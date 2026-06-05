import React from "react";
import styled from "styled-components";

const WeatherContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 20px;
`;

const CityName = styled.h2`
  margin: 10px;
  font-size: 24px;
  font-weight: bold;
  color: #333;
`;

const WeatherDescription = styled.p`
  margin: 10px;
  font-size: 16px;
  color: #666;
  text-transform: capitalize;
`;

const TemperatureContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px;
`;

const Temperature = styled.span`
  font-size: 48px;
  font-weight: bold;
  color: #ff6b6b;
`;

const WeatherDetails = styled.div`
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin-top: 20px;
  padding: 20px 0;
  border-top: 1px solid #ddd;
`;

const Detail = styled.div`
  text-align: center;
  flex: 1;
`;

const DetailLabel = styled.p`
  margin: 5px;
  font-size: 12px;
  color: #999;
  text-transform: uppercase;
`;

const DetailValue = styled.p`
  margin: 5px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

export default function WeatherComponent({ weather, city }) {
  return (
    <WeatherContainer>
      <CityName>{city}</CityName>
      <WeatherDescription>
        {weather.weather[0].description}
      </WeatherDescription>

      <TemperatureContainer>
        <Temperature>{Math.round(weather.main.temp)}°C</Temperature>
      </TemperatureContainer>

      <WeatherDetails>
        <Detail>
          <DetailLabel>Humidity</DetailLabel>
          <DetailValue>{weather.main.humidity}%</DetailValue>
        </Detail>
        <Detail>
          <DetailLabel>Wind Speed</DetailLabel>
          <DetailValue>{weather.wind.speed} m/s</DetailValue>
        </Detail>
        <Detail>
          <DetailLabel>Feels Like</DetailLabel>
          <DetailValue>{Math.round(weather.main.feels_like)}°C</DetailValue>
        </Detail>
      </WeatherDetails>
    </WeatherContainer>
  );
}