import styles from './App.module.css'
import Alert from './components/Alert/Alert'
import Form from './components/Form'
import Loading from './components/Loading/Loading'
import WeatherResult from './components/WeatherResult/WeatherResult'
import useWeather from './hooks/useWeather'
function App() {

  const { weather, fetchWeather, hasWeather, loading,notFound } = useWeather()

  return (
    <>
      <h1 className={styles.title}>Weather Finder</h1>
      <div className={styles.container}>
        <Form fetchWeather={fetchWeather} />
        {loading && <Loading/>}
        {notFound && <Alert>No se encontro esa ciudad en el pais seleccionado </Alert>}
        {hasWeather &&
          <WeatherResult weather={weather} />
        }
      </div>
    </>
  )
}

export default App
