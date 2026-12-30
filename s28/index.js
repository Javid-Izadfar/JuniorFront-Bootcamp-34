const TOTAL_ELEMENTS = 1487
const API = {
    base : "https://digi-api.com/api/",
    version: "v1/",
    endPoints: {
        getDigimonList: "digimon",
        getDigimonDetail: (id) => `digimon/${id}`,
        deleteDigimon: (id) => `digimon/${id}`,
        getLevelList: "level",
    }
}

const getRandom = (min, max) => {
    return 7
    // return Math.floor((Math.random * (max - min + 1))) + min
}
const getData = async (endpoint, options = {queryParams: {}}) => {

    let queryParams = ''
    if (typeof options.queryParams === 'object' && !Array.isArray(options.queryParams)) {
        // queryParams = Object.entries(options.queryParams).map(group => group.join('=')).join('&')
        queryParams = new URLSearchParams(options.queryParams).toString()
        if (queryParams.length) {
            queryParams = '?' + queryParams
        }
    }
    console.log(`${API.base}${API.version}${endpoint}${queryParams}`)

    try {
        const response = await fetch(`${API.base}${API.version}${endpoint}${queryParams}`,
            {
                method: 'GET'
            }
        );
        if (!response.ok) {
            throw Error(response.error)
        }
        const result = await response.json();
        return result
    } catch (error) {
        console.log('something Happened: ', error)
    }
}
getData('foo', {
    // queryParams: ['jay']
    queryParams: {
        pageSize: 1,
        page: 12
    }
})

const getDigimonDetail = async (id) => {
    try {
        const character = await getData(API.endPoints.getDigimonDetail(id))
        console.log(character)
    } catch (err) {
        console.log(err)
    }
}
const getRandomDigimon = async () => {
    const randomPage = getRandom(1, TOTAL_ELEMENTS);
    try {
        const characterList = await getData(`${API.endPoints.getDigimonList}?pageSize=1&page=${randomPage}`);
        const digimon = characterList.content[0];
        console.log(digimon)
    } catch (err) {
        console.log(err);
    }
};

// getDigimonDetail(16)
// getRandomDigimon()
