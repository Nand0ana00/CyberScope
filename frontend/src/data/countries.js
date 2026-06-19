export const CA_COUNTRIES = [
    { name: "United States", coordinates: [-95.7129, 37.0902] },
    { name: "China", coordinates: [104.1954, 35.8617] },
    { name: "Russia", coordinates: [105.3188, 61.5240] },
    { name: "Brazil", coordinates: [-51.9253, -14.2350] },
    { name: "India", coordinates: [78.9629, 20.5937] },
    { name: "Germany", coordinates: [10.4515, 51.1657] },
    { name: "Japan", coordinates: [138.2529, 36.2048] },
    { name: "United Kingdom", coordinates: [-3.4360, 55.3781] },
    { name: "France", coordinates: [2.2137, 46.2276] },
    { name: "South Korea", coordinates: [127.7669, 35.9078] },
    { name: "Iran", coordinates: [53.6880, 32.4279] },
    { name: "North Korea", coordinates: [127.0500, 40.3399] },
    { name: "Canada", coordinates: [-106.3468, 56.1304] },
    { name: "Australia", coordinates: [133.7751, -25.2744] },
    { name: "Ukraine", coordinates: [31.1656, 48.3794] }
];

export const getCountryCoordinates = (countryName) => {
    const country = CA_COUNTRIES.find(c => c.name === countryName);
    return country ? country.coordinates : [0, 0];
};
