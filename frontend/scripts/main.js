document.getElementById('searchBtn').addEventListener('click', async () => {
    const city = document.getElementById('cityInput').value;
    const result = document.getElementById('result');

    if(!city){
        result.innerHTML = "<p>Por favor, insira o nome da cidade<p/>";
        return
    }

    result.innerHTML = "<p>Buscando previsão do tempo da cidade...<p/>";

    try{
        const response = await fetch(`http://localhost:3000/weather?city=${city}`);
        const data = await response.json();
       
        if(!data.city){
            result.innerHTML = `<p>Cidade não foi encontrada.<p/>`;
            return;
        }else{

             let iconUrl = "";
            if (data.icon) {
                const iconResponse = await fetch(`http://localhost:3000/icon?icon=${data.icon}`);
                const iconBlob = await iconResponse.blob();
                iconUrl = URL.createObjectURL(iconBlob);
            }
           
            result.innerHTML = `
                <h2>${data.city}, ${data.country}</h2>
                <p>Temperatura atual: ${data.temperature} °C</p>
                <p>Sensação térmica: ${data.feels_like} °C</p>
                <p>Umidade: ${data.humidity}%</p>
                <p>Condição do tempo: ${data.description}</p>
                <img src="${iconUrl}" alt="Weather Icon"/>
            `;
        }

    }catch(error){
        result.innerHTML = "<p>Cidade não foi encontrada.<p/>";
    }
})