import { Country } from '../types';

interface Props {
    countries: Country[];
    onSelectCountry: (code: string) => void;
}

const CountryList = ({ countries, onSelectCountry }: Props) => {
    return (
        <div style={{
            width: '250px',
            overflowY: 'auto',
            borderRight: '1px solid #ddd',
            backgroundColor: '#f8f9fa',
            boxShadow: '2px 0 5px rgba(0,0,0,0.1)'
        }}>
            {countries.map(country => (
                <div
                    key={country.cca3}
                    onClick={() => onSelectCountry(country.cca3)}
                    style={{
                        padding: '10px 15px',
                        cursor: 'pointer',
                        borderBottom: '1px solid #eee',
                        transition: 'background-color 0.2s',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#e9ecef')}
                    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                    {country.name.common}
                </div>
            ))}
        </div>
    );
};

export default CountryList;
