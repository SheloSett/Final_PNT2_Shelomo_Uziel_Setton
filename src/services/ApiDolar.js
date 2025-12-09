import axios from "axios"


export const traerValorDolarOficial = async() => {
    const url = 'https://api.bluelytics.com.ar/v2/latest';
    const { data } = await axios.get(url)
    const {oficial} = data;
    const {value_sell} = oficial;
    console.log(value_sell)
    return value_sell;
}