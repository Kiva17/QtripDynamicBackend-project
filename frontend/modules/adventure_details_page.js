import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  const params = new URLSearchParams(search)
  const params1 = params.get("adventure")
  return params1;


  // Place holder for functionality to work in the Stubs
  // return null;
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try {
    const response = await fetch(config.backendEndpoint + "/adventures/detail?adventure=" + adventureId)
    const data = await response.json()
    console.log(data)
    return data;
  }
  catch (err) {
    return null
  }

  // Place holder for functionality to work in the Stubs
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  const name = adventure.name
  const subtitle = adventure.subtitle
  const images = adventure.images
  const content = adventure.content

  document.getElementById("adventure-name").innerHTML = name;
  document.getElementById("adventure-subtitle").innerHTML = subtitle;
    images.forEach((images,_index,_array) => {
      let y=document.createElement("div")
      y.innerHTML=`<img class ="activity-card-image" src="${images}">`
      document.getElementById("photo-gallery").append(y)
  })
  document.getElementById("adventure-content").innerText = content;
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  document.getElementById("photo-gallery").innerHTML = `<div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="true">

  <div class="carousel-indicators">

    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>

    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>

    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>

  </div>

  <div class="carousel-inner" id="carousel-inner-id">

  </div>

  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">

    <span class="carousel-control-prev-icon" aria-hidden="true"></span>

    <span class="visually-hidden">Previous</span>

  </button>

  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">

    <span class="carousel-control-next-icon" aria-hidden="true"></span>

    <span class="visually-hidden">Next</span>

  </button>

  </div>`
    images.forEach((images,index,_array) => {
      let y = document.createElement("div")

   if(index==0){

      y.classList.add("carousel-item", "active")

      }

      else{

        y.classList.add("carousel-item")

      }

      y.innerHTML = `<img src="${images}" class ="activity-card-image d-block w-100

     " style="object-fit:contain">`

      document.getElementById("carousel-inner-id").append(y)

    });

}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  let k=document.getElementById("reservation-panel-sold-out")
  let k1=document.getElementById("reservation-panel-available")
    if(adventure["available"])
    {
    k.style.display = "none"
    k1.style.display = "block"
  //  k.setAttribute("style","display:none")
   document.getElementById("reservation-person-cost").innerHTML=adventure.costPerHead
    }
    else{
     k1.style.display = "none"
     k.style.display = "block"
    }
}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
    // console.log(persons, typeof(persons))
    const costPerHead=adventure.costPerHead
    const total=costPerHead*parseInt(persons)
    if(total)
    {
    document.getElementById("reservation-cost").innerHTML=total
    }
    else{
    document.getElementById("reservation-cost").innerHTML=0
    }
   
    // return 
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".

  const formElem = document.getElementById("myForm");

      function makeRequest(data) {
        return fetch(config.backendEndpoint+"/reservations/new", {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            },
          body: JSON.stringify(data)
        }).then((res) => res.json());
      }

      formElem.addEventListener("submit", async (e) => {
       e.preventDefault();
        const { name, date, person, test } = formElem.elements;

        let data = {
          name: name.value,
          date: date.value,
          person: person.value,
          adventure:adventure.id
        };

        const responseData = await makeRequest(data);
        if(responseData)
        {
          alert("Success!");
          location.reload()
          showBannerIfAlreadyReserved(adventure)
        }
        else
        {
          alert("Failed!");
        }
        console.log("responseData", responseData);
     });

  // if(adventure["reserved"]){
  //   const k=document.getElementById("reserved-banner")
  //   k.setAttribute("style","display:block")
  //   // for(let i=0;i<1;i++){
  //   // // location.reload()
  //   // }
  //   }

 
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  if(adventure["reserved"]){
  document.getElementById("reserved-banner").style.display="block"
  
  }
  else{
    document.getElementById("reserved-banner").style.display="none"
  }
  

}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
