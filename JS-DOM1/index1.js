
 function getWeather(){
    let city=document.getElementById("city")
    showWeather(city.value)
}
async function showWeather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '095c56ec5dmsh944dd5f9c42d5a9p1d5d66jsn9a01aee40fc3',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};
try {
	const response = await fetch(url, options);
    if(!response){
        throw new Error ("weather not supported")
    }
	const result = await response.json();
	displayResult(result)
} catch (error) {
	console.error(error);
}
}
function displayResult(result){
    let item=document.getElementById("main")
    item.innerHTML=
    `<p>city: ${result.name}</p>
    <p>temparature:${result.main.temp}</p>
    `
}

