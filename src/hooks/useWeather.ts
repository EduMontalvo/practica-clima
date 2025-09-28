import axios from "axios";
import { TypeFormData } from "../types";
import { z } from 'zod'
import { useMemo, useState } from "react";


const Weather = z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
        temp_min: z.number(),
        temp_max: z.number()
    })
})

export type Weather = z.infer<typeof Weather>

export default function useWeather() {

    const initialState = {
        name: '',
        main: {
            temp: 0,
            temp_min: 0,
            temp_max: 0
        }
    }

    const apiKey = import.meta.env.VITE_API_KEY

    const [loading, setLoading] = useState(false)
    const [weather, setWeather] = useState<Weather>(initialState)
    const [notFound, setNotFound] = useState(false)

    const fetchWeather = async (formData: TypeFormData) => {

        setLoading(true)
        setWeather(initialState)
        setNotFound(false)

        try {
            const url = `http://api.openweathermap.org/geo/1.0/direct?q=${formData.city},${formData.country}&appid=${apiKey}`

            const { data } = await axios(url)

            if (data.length === 0) {
                setNotFound(true)
                return
            }
            const lon = data[0].lon
            const lat = data[0].lat

            const urlClima = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`

            const { data: fetchClimate } = await axios(urlClima)

            const response = Weather.safeParse(fetchClimate)

            console.log(response);


            if (response.success) {
                setWeather(response.data)
            }


        } catch (err) {
            console.log(err);
        }
        finally {
            setLoading(false)
        }

    }

    const hasWeather = useMemo(() => weather.name, [weather])


    return {
        weather,
        fetchWeather,
        hasWeather,
        loading,
        notFound
    }
}
