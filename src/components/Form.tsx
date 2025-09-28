import { ChangeEvent, FormEvent, useState } from 'react'
import { countrys } from '../data/data'
import styles from './Form.module.css'
import { TypeFormData } from '../types'
import Alert from './Alert/Alert'


type FormProps = {
    fetchWeather: (data: TypeFormData) => Promise<void>
}
export default function Form({ fetchWeather }: FormProps) {

    const [formData, setFormData] = useState<TypeFormData>({
        city: '',
        country: ''
    })

    const [message, setMessage] = useState('')

    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        // if (Object.values(formData).includes('')) {
        //     console.log('Todos los campos son obligatorios');
        //     return
        // }
        if (formData.city.trim() === '' || formData.country.trim() === '') {
            setMessage('Todos los campos son obligatorios')
            return
        }
        setMessage('')
        fetchWeather(formData)
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            {message && <Alert>{message}</Alert>}
            <div className={styles.field}>
                <label htmlFor="city">Ciudad:</label>
                <input type="text" name="city" id="city" placeholder="Ciudad" value={formData.city} onChange={handleChange} />
            </div>
            <div className={styles.field}>
                <label htmlFor="country">Pais:</label>
                <select name="country" id="country" value={formData.country} onChange={handleChange}>
                    <option value="">-- Selecciona un pais: --</option>
                    {countrys.map(country => (
                        <option key={country.code} value={country.code}>{country.name}</option>
                    ))}
                </select>
            </div>
            <input className={styles.submit} type="submit" value="Consultar clima" />
        </form>
    )
}
