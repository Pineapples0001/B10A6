let animalArray=[];
let NewImg = '';


// for loading categories
const loadCategories=()=>{
    fetch("https://openapi.programming-hero.com/api/peddy/categories")
    .then((res)=>res.json())
    .then((data)=>displayCategories(data.categories))
    .catch((error)=>console.log(error));
};

// for loading animals
const LoadAnimals=()=>{
    fetch("https://openapi.programming-hero.com/api/peddy/pets")
    .then((res)=>res.json())
    .then((data)=>DisplayAnimals(data.pets))
    .catch((error)=>console.log(error));
};

// button for categories
const displayCategories = (categories)=>{
    const categoryContainer=document.getElementById('cat-con');
    categories.forEach(category=> {

        const button=document.createElement("button");
        button.className='btn flex flex-col justify-center items-center gap-3 py-10 bg-white border-teal-800 lg:px-20';
        button.innerHTML = `
        <img src="${category.category_icon}" alt="">
        ${category.category}`;

        button.addEventListener("click",()=>filterAnimalCategory(category.category,button));

        categoryContainer.appendChild(button);
    });

};


// loading animals in the box

const DisplayAnimals = (animals) => {
  const animalCons = document.getElementById('pets');
  animalCons.innerHTML = "";
  let count = 0;
  const spin=document.createElement('span');
  spin.className='loading loading-spinner loading-lg my-auto ml-20 w-5/12 lg:ml-96';
  animalCons.append(spin);

  setTimeout(()=>{

    spin.remove();

  animals.forEach((animal) => {
    if (animal['category'] === animalArray[0]) {
      count++;

      const card = document.createElement('div');
      card.classList = "card bg-base-100 w-full border border-grey-500 rounded-xl";
      const modalId = `modal_${animal['pet_name'].replace(/\s+/g, '_')}`;

      card.innerHTML = `
      <figure class="px-2 pt-2">
        <img src="${animal['image']}" class="rounded-xl" />
      </figure>
      <div class="card-body">
        <h2 class="card-title">${animal['pet_name']}</h2>
        <p>Breed: ${animal['breed']}</p>
        <p>Gender: ${animal.date_of_birth ?? 'Not available'}</p>
        <p>Gender: ${animal.gender ?? 'Not available'}</p>
        <p>Price: ${animal.price ?? 'Not available'}</p>
        <div class="flex items-center justify-center space-x-4">
          <button class="btn btn-outline text-teal-800" onclick="addToLikedImage('${animal['image']}')">Like</button>
          <!-- The button to open modal -->
          <label for="my_modal_7" class="btn btn-outline text-teal-800">Adopt</label>

          <!-- Put this part before </body> tag -->
          <input type="checkbox" id="my_modal_7" class="modal-toggle" />
          <div class="modal" role="dialog">
            <div class="modal-box">
              <h3 class="text-lg font-bold text-center">Adoption Confirmation</h3>
              <p class="py-4" id="countdown-text">Closing in 3 seconds...</p>
            </div>
            <label class="modal-backdrop" for="my_modal_7">Close</label>
          </div>
          <button class="btn btn-outline text-teal-800" onclick="openModal('${modalId}')">Details</button>
    
          <!-- Modal -->
          <dialog id="${modalId}" class="modal">
            <div class="modal-box max-w-none lg:w-[800px]">
              <img src="${animal['image']}" class="w-full">
              <h3 class="mt-5 text-xl font-bold">${animal['pet_name']}</h3>
              <div class="mt-5 flex gap-16 pb-5 border-b">
                <div>
                  <p>Breed: ${animal['breed']}</p>
                  <p>Gender: ${animal['gender']}</p>
                  <p>Vaccinated Status: ${animal['vaccinated_status']}</p>
                </div>
                <div>
                  <p>Birth: ${animal['date_of_birth']}</p>
                  <p>Price: ${animal['price']}</p>
                </div>
              </div>
              <div>
                <p class="py-5 font-bold">Details Information</p>
                <p class="py-2">There are several things to know about him. Of course, you can talk to our healthcare support but there are things you should know about him beforehand.</p>
                <p>1. Allergic to peanuts</p>
                <p>2. Has vision problems</p>
              </div>
              <div class="modal-action">
                <form method="dialog">
                  <button class="btn max-w-none lg:w-[750px]">Close</button>
                </form>
              </div>
            </div>
          </dialog>
        </div>
      </div>
    `;
const modalCheckbox=card.querySelector('#my_modal_7');
const countdownText=card.querySelector('#countdown-text');

modalCheckbox.addEventListener('change',function(){
  if (modalCheckbox.checked) {
    let countdown=3;
    countdownText.innerHTML=`
        <div class="flex justify-center text-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
        </svg>
        </div>
        <p class="text-center">Congratulations</p>
        <p class="text-center">Your Adoption process for your pet is starting in</p> 
        <p class="text-center font-bold text-xl">${countdown}</p>`;

    const interval = setInterval(() => {
      countdown--;
      if (countdown > 0) {
        countdownText.innerHTML = `
        <div class="flex justify-center text-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
        </svg>
        </div>
        <p class="text-center">Congratulations</p>
        <p class="text-center">Your Adoption process for your pet is starting in</p> 
        <p class="text-center font-bold text-xl">${countdown}</p>`;

      } else {
        clearInterval(interval);
        modalCheckbox.checked = false;
      }
    }, 1000);
  }
});
    
      animalCons.append(card);
    }
    else if (animalArray.length==0) {

      


        count++;
        const modalId = `modal_${animal['pet_name'].replace(/\s+/g, '_')}`;
        const card = document.createElement('div');
        card.classList = "card bg-base-100 w-full border border-grey-500 rounded-xl";
        card.innerHTML = `
          <figure class="px-2 pt-2">
            <img src="${animal['image']}" class="rounded-xl" />
          </figure>
          <div class="card-body">
            <h2 class="card-title">${animal['pet_name']}</h2>
            <p>Breed: ${animal['breed']}</p>
            <p>Gender: ${animal.date_of_birth ?? 'Not available'}</p>
            <p>Gender: ${animal.gender ?? 'Not available'}</p>
            <p>Price: ${animal.price ?? 'Not available'}</p>
            <div class="flex items-center justify-center space-x-4">
              <button class="btn btn-outline text-teal-800" onclick="addToLikedImage('${animal['image']}')">
                <!-- SVG icon -->
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" class="h-6 w-6">
                  <path d="M107.5 63H88v-5h19.5c3.9 0 7-3.2 7-7s-3.2-7-7-7H66.3v-5h41.2c6.6 0 12 5.4 12 12s-5.4 12-12 12z"/>
                  <path d="M35.7 44H22v-5h11.6l39-39 4 4c5.2 5.2 6.9 12.7 4.6 19.6L75 42.3l-4.7-1.6L76.6 22c1.7-5.1.4-10.7-3.4-14.5l-.5-.5-37 37zM107.5 82h-19v-4.9h19c3.9 0 7-3.2 7-7s-3.2-7-7-7V58c6.6 0 12 5.4 12 12s-5.4 12-12 12z"/>
                  <path d="M101.2 101H89v-4.9h12.2c3.9 0 7-3.2 7-7s-3.2-7-7-7v-4.9c6.6 0 12 5.4 12 12 0 6.4-5.4 11.8-12 11.8z"/>
                  <path d="M91.7 120h-38l-25.9-6.4-5.7.1v-4.9h6.3l25.9 6.4 37.4-.1c3.9 0 7-3.2 7-7s-3.2-7-7-7v-4.9c6.6 0 12 5.4 12 12-.1 6.4-5.4 11.8-12 11.8z"/>
                  <path d="M15.1 120H.5V32.7h14.6c5.2 0 9.4 4.2 9.4 9.4v68.6c0 5.1-4.2 9.3-9.4 9.3zm-9.6-4.9h9.7c2.4 0 4.4-2 4.4-4.4V42.1c0-2.4-2-4.4-4.4-4.4H5.5v77.4z"/>
                </svg>
              </button>
              <!-- The button to open modal -->
              <label for="my_modal_7" class="btn btn-outline text-teal-800">Adopt</label>

              <!-- Put this part before </body> tag -->
              <input type="checkbox" id="my_modal_7" class="modal-toggle" />
              <div class="modal" role="dialog">
                <div class="modal-box">
                  <h3 class="text-lg font-bold text-center">Adoption Confirmation</h3>
                  <p class="py-4" id="countdown-text">Closing in 3 seconds...</p>
                </div>
                <label class="modal-backdrop" for="my_modal_7">Close</label>
              </div>
              <button class="btn btn-outline text-teal-800" onclick="openModal('${modalId}')">Details</button>

              <!-- Modal -->
            <dialog id="${modalId}" class="modal">
              <div class="modal-box max-w-none lg:w-[800px]">
                <img src="${animal['image']}" class="w-full">
                <h3 class="mt-5 text-xl font-bold">${animal['pet_name']}</h3>
                <div class="mt-5 flex gap-16 pb-5 border-b">
                  <div>
                    <p>Breed: ${animal['breed']}</p>
                    <p>Gender: ${animal['gender']}</p>
                    <p>Vaccinated Status: ${animal['vaccinated_status']} </p>
                  </div>
                  <div>
                    <p>Birth: ${animal['date_of_birth']}</p>
                    <p>Price: ${animal['price']}</p>
                  </div>
                </div>
                <div>
                  <p class="py-5 font-bold">Details Information</p>
                  <p class="py-2">There are several things to know about him. Of course, you can talk to our healthcare support but there are things you should know about him beforehand.</p>
                  <p>1. Allergic to peanuts</p>
                  <p>2. Has vision problems</p>
                </div>
                <div class="modal-action">
                  <form method="dialog">
                    <button class="btn max-w-none lg:w-[750px]">Close</button>
                  </form>
                </div>
              </div>
            </dialog>
          </div>
        </div>`;

        const modalCheckbox=card.querySelector('#my_modal_7');
        const countdownText=card.querySelector('#countdown-text');
        
        modalCheckbox.addEventListener('change',function(){
          if (modalCheckbox.checked) {
            let countdown=3;
            countdownText.innerHTML=`
                <div class="flex justify-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
                </svg>
                </div>
                <p class="text-center">Congratulations</p>
                <p class="text-center">Your Adoption process for your pet is starting in</p> 
                <p class="text-center font-bold text-xl">${countdown}</p>`;
        
            const interval = setInterval(() => {
              countdown--;
              if (countdown > 0) {
                countdownText.innerHTML = `
                <div class="flex justify-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
                </svg>
                </div>
                <p class="text-center">Congratulations</p>
                <p class="text-center">Your Adoption process for your pet is starting in</p> 
                <p class="text-center font-bold text-xl">${countdown}</p>`;
        
              } else {
                clearInterval(interval);
                modalCheckbox.checked = false;
              }
            }, 1000);
          }
        });
        
        animalCons.append(card);
    }
  });
  if (count === 0) {
    animalCons.innerHTML = `
    <div class="flex flex-col justify-center items-center col-span-3 py-28 bg-slate-300">
      <div>
        <img src="images/error.webp" class="mx-auto w-full">
      </div>
      <div>
        <p class="font-extrabold text-center text-2xl mt-4">No Information Available</p>
        <p class="text-center text-xl mt-4">Sorry, they all have been adopted. Feel free to browse for another pet.<p>
      </div>
    </div>`;
  
  }
  },2000);
  

};


function filterAnimalCategory(categoryID, button) {
  const allButtons = document.querySelectorAll("#cat-con .btn");
  allButtons.forEach(btn => {
      if (btn === button) {
          btn.className = "btn flex flex-col justify-center items-center gap-3 py-10 bg-teal-100 border-teal-800 rounded-full lg:px-20";
      } else {
          btn.className = "btn flex flex-col justify-center items-center gap-3 py-10 bg-white border-teal-800 lg:px-20";
      }
  });
  animalArray = [];
  animalArray.push(categoryID);

  // Fetch and display data
  fetch("https://openapi.programming-hero.com/api/peddy/pets")
      .then((res) => res.json())
      .then((data) => DisplayAnimals(data.pets))
      .catch((error) => console.log(error));
}


function addToLikedImage(imgURL) {
  const likedImage = document.getElementById("likedImage");
  const imgElement = document.createElement("img");
  imgElement.src = imgURL;
  imgElement.classList="px-2 py-2 border rounded-3xl"
  likedImage.appendChild(imgElement);
}


function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.showModal();
}

function sortByPrice() {
  fetch("https://openapi.programming-hero.com/api/peddy/pets")
      .then((response) => response.json())
      .then((data) => {
          const sortedPets = data.pets.sort((a, b) => b.price - a.price);
          DisplayAnimals(sortedPets);
      })
      .catch((error) => console.error("Error fetching data:", error));
}



loadCategories();
LoadAnimals();