
import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  // TODO: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  const params = new URLSearchParams(search)
  const params1 = params.get("city")
  // console.log("test",params1)
  return params1;
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
  console.log(config.backendEndpoint + "/adventures?city=" + city)
  try {
    const response = await fetch(config.backendEndpoint + "/adventures?city=" + city)
    const data = await response.json()
    return data;
  }
  catch (err) {
    return null
  }
}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
    //     <!-- TODO: MODULE_LAYOUT -->
  //     <!-- 1. Create the grid like layout as required. -->
  console.log(adventures)
  for (let i of adventures) {
    let category = i.category
    let costPerHead = i.costPerHead
    // let currency = i.currency
    let duration = i.duration
    let id = i.id
    let image = i.image
    let name = i.name
    let y = document.createElement('div')
    // let urladdress = config.backendEndpoint + "detail/?adventure="+id
    y.className = "col-12 col-sm-6 col-lg-3 mb-4";
    //pages/adventures/?city=${id}
    y.innerHTML = `<a href="detail/?adventure=${id}" id="${id}">
    <div class="activity-card">
                  <div class="category-banner">
                   ${category}
                  </div>
                  <img class="activity-card img" src="${image}" />       
                  <div class="container d-flex justify-content-between">
                    <h5>${name}</h5>
                    <h5>&#x20b9 ${costPerHead}</h5>
                  </div>
                   <div class="container d-flex justify-content-between">
                   <h5>Duration</h5>
                    <h5>&#x20b9 ${duration} hours</h5>
                    </div>
                </div>
                </a>`
    document.getElementById("data").appendChild(y);
  }
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM

}

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  let lists = list.filter(x => x.duration >= low && x.duration <= high)
  // console.log(JSON.stringify(lists))
  return lists
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  let lists = []
  let lists1 = []
  for (let i of categoryList) {
      console.log("inside filterbycategory",i)
    lists = list.filter(x => x.category == i)
    lists1.push(lists)
  }
  lists=lists1.flat()
  console.log("inside filterbycategory",lists)
    return lists
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods
  if (filters["category"].length>0) {
    let category = filters.category //category list
    //list of array 
    if (filters["duration"].length > 0)
    { let duration = filters.duration
      let k = duration.split("-")
      let low = k[0]
      let high = k[1]
      list = filterByDuration(list, low, high)
    }
    // console.log(category)
    return filterByCategory(list, category) 
  }
  
  if (filters["duration"].length>0)
   { 
    if (filters["category"].length > 0)
    {
      let category = filters.category
      list = filterByCategory(list, category)
    }
    let duration = filters.duration
      let k = duration.split("-")
      let low = k[0]
      let high = k[1]
      console.log(low, high)
      return filterByDuration(list, low, high) //list of array 
    //}
  }
    return list;
  // Place holder for functionality to work in the Stubs
}

//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage
  
  localStorage.setItem("filters", JSON.stringify(filters))
  return true;
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object
  
  let k =JSON.parse(localStorage.getItem("filters"))
  return k


  // Place holder for functionality to work in the Stubs
  // return null;
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
    let category=filters.category
  for (let i of category) {
  console.log(filters.category)
  const y = document.createElement("div")
  y.className = "category-filter"
  
    y.innerHTML = `
  <p>${i}</p>
  `
    document.getElementById("category-list").append(y);
  }
  
  document.getElementById("duration-select").addEventListener("DOMContentLoaded", () => {
    document.getElementById("duration-select").textContent = JSON.stringify(filter.duration)
    console.log("test",filter.duration)
  // event.target.value
    // console.log(event.target.value)
    //   filters.duration 
  });
  
}
export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
