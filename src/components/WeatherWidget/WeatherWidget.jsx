import { useState, useRef, useEffect } from 'react'
import '@/components/WeatherWidget/WeatherWidget.scss'
import close from '@/assets/images/close-white.svg'

const WEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

function WeatherWidget() {
  const [isClosed, setIsClosed] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isFetching, setIsFetching] = useState(false)
  const [city, setCity] = useState('Тюмень')
  const [weather, setWeather] = useState(null)
  const [weatherError, setWeatherError] = useState(false)
  const [coordError, setCoordError] = useState(false)
  const [cityError, setCityError] = useState('')
  const [wrongCity, setWrongCity] = useState(false)

  const failCityRef = useRef(new Set())
  const abortFetchRef = useRef(null)

  useEffect(() => {
    return () => {
      abortFetchRef.current?.abort()
    }
  }, [])

  const getWeather = async () => {
    const trimCity = city.trim()

    if (!trimCity) {
      return
    }

    if (failCityRef.current.has(trimCity.toLowerCase())) {
      setCityError(trimCity)
      setCity('')
      setWrongCity(true)
      return
    }

    abortFetchRef.current?.abort()
    const controller = new AbortController()
    abortFetchRef.current = controller 

    setIsFetching(true)
    try {
      const params = new URLSearchParams ({
        q: trimCity,
        appid: WEATHER_API_KEY,
        limit: '1',
      })

      const response = await fetch(`http://api.openweathermap.org/geo/1.0/direct?${params}`,
        { signal: controller.signal }
      )

      if (!response.ok) throw new Error('api error')

      const data = await response.json()
      if (data.length === 0) throw new Error('city error')

      getCoordWeather(data[0].lat, data[0].lon)
    } catch (error) {
      if (error.name === 'AbortError') {
        return
      }
      if (error.message === 'city error') {
        failCityRef.current.add(trimCity.toLowerCase())
      }
      setCityError(trimCity)
      setCity('')
      setWeatherError(true)
      setIsFetching(false)
      console.log(error)
      return
    }
  }

  const getCoordWeather = async (lat, lon) => {
    try {
      const params = new URLSearchParams ({
        lat: lat,
        lon: lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
        lang: 'ru',
      })

      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`,
        { signal: abortFetchRef.current?.signal}
      )

      if (!response.ok) throw new Error('coord error')

      const data = await response.json()

      setWeather({
        description: data.weather[0]?.description,
        iconUrl: `https://openweathermap.org/img/wn/${data.weather[0]?.icon}@2x.png`,
        temp: data.main?.temp,
        feelsLike: data.main?.feels_like,
        wind: data.wind?.speed,
      })

      setCity(data.name)
      setCoordError(false)
    } catch (error) {
      if (error.name === 'AbortError') {
        return
      }
      setCoordError(true)
      setWeather(null)
      console.log(error)
      return
    } finally {
      setIsFetching(false)
    }
  }

  const inputOnChange = (value) => {
    setWeatherError(false)
    setWrongCity(false)
    setCity(value)
  }

  const onClose = () => {
    setIsClosed(true)
    abortFetchRef.current?.abort()
  }

  const getCurrentPosition = () => {
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve({ lat: position.coords.latitude, lon: position.coords.longitude }),
        () => resolve(null)
      )
    })
  }

  const handleChoice = async (useGeo) => {
    const coords = useGeo ? await getCurrentPosition() : null
    setIsLoading(false)
    if (coords) {
      setIsFetching(true)
      getCoordWeather(coords.lat, coords.lon)
    } else {
      getWeather()
    }
  }

  if (isClosed) {
    return null
  }

  return (
    <>
      {isLoading ?
          <div className='weather-widget'>
            <div className='weather-widget__loader' />
            <p className='weather-widget__text'>Разрешить геолокацию?</p>
            <button className='weather-widget__button primary-button' type='button' onClick={() => handleChoice(true)}>
              Разрешить
            </button>
            <button className='weather-widget__button primary-button' type='button' onClick={() => handleChoice(false)}>
              Запретить
            </button>
          </div>
        :
        <div className='weather-widget'>
          <button className='weather-widget__close' type='button' onClick={() => onClose()}>
            <img src={close} alt="weather-widget" />
          </button>
          {weather &&
            <>
              <h3>Погода</h3>
                <img className='weather-widget__weather-icon' src={weather.iconUrl} alt="" />
              <h3>Дополнительно</h3>
              <p className='weather-widget__text'>
                <b>Описание:</b> {weather.description}
              </p>
              <p className='weather-widget__text'>
                <b>Температура:</b> {weather.temp} &deg;C
              </p>
              <p className='weather-widget__text'>
                <b>Ощущения:</b> {weather.feelsLike} &deg;C
              </p>
              <p className='weather-widget__text'>
                <b>Ветер:</b> {weather.wind} м/с
              </p>
            </>
          }
          { coordError &&
              <p className='weather-widget__text'>
                Не удалось получить данные
              </p>
          }
          <input className='weather-widget__input primary-input'
            id='city'
            type="text"
            value={city}
            onChange={(event) => inputOnChange(event.target.value)}
            placeholder='Город'
            disabled={isFetching}
          />
          <p className='weather-widget__text'>
            { weatherError &&
              `Не удалось получить данные для города ${cityError}`
            }
            { wrongCity &&
              `К городу ${cityError} нельзя найти погоду`
            }
          </p>
          <button className='weather-widget__button primary-button' type='button' onClick={getWeather} disabled={isFetching}>
            { isFetching ?
              <div className='weather-widget__loader' /> :
              'Получить погоду'
            }
          </button>
        </div>
      }
    </>
  )
}

export default WeatherWidget
