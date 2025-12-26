export interface Country {
    name: {
        common: string;
    };
    cca3: string;
}

export interface CountryDetails {
    name: {
        common: string;
    };
    capital: string[];
    population: number;
    flags: {
        png: string;
    };
    borders?: string[];
}
