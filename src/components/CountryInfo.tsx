import { CountryDetails } from '../types';
import { useEffect, useState } from 'react';
import axios from 'axios';

interface Props {
    country: CountryDetails | null;
}

const CountryInfo = ({ country }: Props) => {
    const [borderNames, setBorderNames] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        if (country?.borders && country.borders.length > 0) {
            setLoading(true);
            axios.get(`https://restcountries.com/v3.1/alpha?codes=${country.borders.join(',')}&fields=name`)
                .then(res => {
                    const names = res.data.map((c: any) => c.name.common);
                    setBorderNames(names);
                })
                .finally(() => setLoading(false));
        } else {
            setBorderNames([]);
        }
    }, [country]);

    if (!country) {
        return <div style={{
            padding: '20px',
            fontSize: '18px',
            color: '#666'
        }}>Выберите страну из списка</div>;
    }

    return (
        <div style={{
            padding: '30px',
            flex: 1,
            backgroundColor: '#fff',
            boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            margin: '20px',
            borderRadius: '8px',
            maxWidth: '600px'
        }}>
            <h2 style={{ marginBottom: '15px' }}>{country.name.common}</h2>
            <p><strong>Столица:</strong> {country.capital?.[0]}</p>
            <p><strong>Население:</strong> {country.population.toLocaleString()}</p>
            <img src={country.flags.png} alt="flag" style={{
                width: '150px',
                height: '100px',
                objectFit: 'contain',
                margin: '15px 0'
            }} />
            <div>
                <strong>Граничит с:</strong>
                {loading ? (
                    <div className="d-flex justify-content-center mt-3">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : borderNames.length > 0 ? (
                    <ul style={{ marginTop: '10px' }}>
                        {borderNames.map(name => <li key={name}>{name}</li>)}
                    </ul>
                ) : (
                    <p>Нет граничащих стран</p>
                )}
            </div>
        </div>
    );
};

export default CountryInfo;
