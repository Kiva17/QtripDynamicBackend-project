import config from "../conf/index.js";

async function init() {
  //Fetches list of all cities along with their images and description
  // console.log("From init()")
  let cities = await fetchCities();
  //Updates the DOM with the cities
  cities.forEach((key) => {
    addCityToDOM(key.id, key.city, key.description, key.image);
  });
}

//Implementation of fetch call
async function fetchCities() {
  // TODO: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  console.log(config.backendEndpoint + "/cities")
  try {
    const response = await fetch(config.backendEndpoint + "/cities")
    const data = await response.json()
    return data;
  }
  catch (err) {
    return null
  }
    // console.log(data)

}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  // TODO: MODULE_CITIES
  // 1. Populate the City details and insert those details into the DOM
  const y = document.createElement('div')
  y.className = "col-6 col-lg-3 mb-4";
  y.innerHTML = `
  <a href="pages/adventures/?city=${id}" id="${id}">
  <div class="tile">
  <div class="tile-text text-center">
  <h5>${city}</h5>
  <p>${description}</p>
  </div>
  <img class="img-responsive" src="${image}"/>
  </div>
  </a>
  `;
  document.getElementById("data").appendChild(y);
  
}

export { init, fetchCities, addCityToDOM };
