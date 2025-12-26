import { useEffect, useState } from 'react';
import axios from 'axios';
import CountryList from './components/CountryList';
import CountryInfo from './components/CountryInfo';
import { Country, CountryDetails } from './types';

function App() {
    const [countries, setCountries] = useState<Country[]>([]);
    const [selectedCountry, setSelectedCountry] = useState<CountryDetails | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        setLoading(true);
        axios.get('https://restcountries.com/v3.1/all?fields=name,cca3')
            .then(res => {
                const sortedCountries = res.data.sort((a: Country, b: Country) => a.name.common.localeCompare(b.name.common));
                setCountries(sortedCountries);
            })
            .finally(() => setLoading(false));
    }, []);

    const handleSelectCountry = (code: string) => {
        setSelectedCountry(null);
        axios.get(`https://restcountries.com/v3.1/alpha/${code}`)
            .then(res => {
                setSelectedCountry(res.data[0]);
            });
    };

    return (
        <div style={{ display: 'flex', height: '100vh' }}>
            {loading ? (
                <div className="d-flex justify-content-center align-items-center" style={{ width: '250px' }}>
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <CountryList countries={countries} onSelectCountry={handleSelectCountry} />
            )}
            <CountryInfo country={selectedCountry} />
        </div>
    );
}

export default App;
