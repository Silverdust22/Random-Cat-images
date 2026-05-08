const getCatButton = document.getElementById("getCat");
const saveCatButton = document.getElementById("saveCat");
const catImage = document.getElementById("catImage");
const viewFavouritesButton = document.getElementById("viewFavourites");
const container = document.getElementById("favImage");
let currentCat = null;
let savedCats = [];

/*loads the saved cats from the API when the page loads and stores their IDs in the savedCats array. 
This allows us to check if a cat is already saved before trying to save it again. */ 
const loadSavedCats = async () => {
  const response = await fetch(
    "https://api.thecatapi.com/v1/favourites?sub_id=user-123",
    {
      headers: {
        'x-api-key': 'your_api_key_here',
        "Content-Type": "application/json"
      }
    }
  );
  const data = await response.json();
  savedCats = data.map(item => item.image_id);
  console.log("Loaded savedCats:", savedCats);
};


/*fetches a random cat image from the API and displays it on the page. 
It also updates the currentCat variable with the fetched cat's data, which is used later when saving the cat to favourites. 
If there's an error during fetching, it logs the error message to the console.*/

const getCatImage = async() =>{
    try{
    const response = await fetch("https://api.thecatapi.com/v1/images/search");

    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    const data = await response.json();
    const cat = data[0];
    console.log(cat);
    console.log("ID:", cat.id);
    catImage.src = cat.url;
    catImage.style.display = "block";
    currentCat = cat; 
    return cat;
  }
    catch(error){   
    console.log(error.message);
  }
}

// Saves the current cat to the user's favourites by sending a POST request to the API.
const saveCat = async (cat)=> {   
  try {
      console.log("Sending data..."); 
      const rawBody = JSON.stringify({ 
      "image_id": cat.id,
      "sub_id":"user-123"
    });
      const response = await fetch("https://api.thecatapi.com/v1/favourites",{    
        method: 'POST',
        headers: { 'x-api-key': 'your_api_key_here',
            "Content-Type": "application/json"
        } ,
        body: rawBody 
            
    });
    
    if (!response.ok) {
      throw new Error("Failed to create post"); 
    }
      const data = await response.json();
      console.log("Saved:", data);
      if (!savedCats.includes(cat.id)) {
      savedCats.push(cat.id);
    }
     console.log(savedCats);
     } catch (error) {
    console.log("Error:", error.message);
   }
};  

/*fetches the list of favourite cats from the API and displays them on the page. 
It also adds a "Delete" button for each favourite cat, allowing the user to remove cats from their favourites. 
If there are no favourite cats, it displays a message indicating that no favourites have been saved yet. 
The function also handles errors by logging them to the console.*/

const viewFavourites = async() =>{
const status2 = document.getElementById("statusMessage2");
const yourFavCat = document.getElementById("yourFavCat");
status2.textContent = "Loading...";  
const response = await fetch(
'https://api.thecatapi.com/v1/favourites?limit=20&sub_id=user-123&order=DESC',{
    headers:{
        "Content-Type":"application/json",
        'x-api-key': 'your_api_key_here'
    }
});
const favourites = await response.json();
console.log(favourites);
  if (favourites.length === 0) {
  yourFavCat.textContent = "";
  container.innerHTML = "";
  status2.textContent = "No favourite cats saved yet 🐱";
  setTimeout(() => {
    status2.textContent = "";
  }, 2000);
  return;
 }
else{ 
yourFavCat.textContent = "Favourite Cats List";   
const favCats = favourites.filter(item => item.image); 
container.innerHTML = "";
 favCats.forEach(item => {
    const div = document.createElement("div");
    const img = document.createElement("img");
    img.src = item.image.url;
    img.width = 300;
    div.appendChild(img);
    const button = document.createElement("button");
    button.classList.add("delButton");
    button.textContent = "Delete";
    div.appendChild(button);
    container.appendChild(div);
    button.addEventListener("click", async () => {
  try {
    button.textContent = "Deleting...";
    button.disabled = true;
    await deleteFavCat(item.id);
    savedCats = savedCats.filter(id => id !== item.image_id);
    div.remove(); 
    if (container.children.length === 0) {
       yourFavCat.textContent = "";
       status2.textContent = "Favourite cats list is empty! 😾"; 
      setTimeout(() => {
       status2.textContent = "";
       }, 2000);
    }
  } catch (error) {
    console.log("Delete failed:", error.message);
    button.textContent = "Delete";
    button.disabled = false;
  }
});
  });
 status2.textContent = ""; 
}
};

// Deletes a favourite cat from the API using its favourite ID.
const deleteFavCat = async(favid) =>{
const favouriteId = favid;  
const requestOptions = {
    method: 'DELETE',
    headers:{
        "Content-Type":"application/json",
        'x-api-key': 'your_api_key_here'
    }
  };
const response = await fetch(`https://api.thecatapi.com/v1/favourites/${favouriteId}`,requestOptions)
if (!response.ok) {
      throw new Error("Failed to fetch");
    }
  const data = await response.json();
  console.log(data);  
  };

 // Event listeners for button clicks to get a cat image, save a cat to favourites, and view favourite cats.
 getCatButton.addEventListener("click", async () => {
  const status = document.getElementById("statusMessage");
  status.textContent = "Loading...";
  await getCatImage();
  status.textContent = "";
});

saveCatButton.addEventListener("click", async () => {
  const status = document.getElementById("statusMessage");
  if (!currentCat) {
    status.textContent = "No cat loaded!";
    setTimeout(() => {
    status.textContent = "";
  }, 2000);
    return;
  }

  if (savedCats.includes(currentCat.id)) {
  status.textContent = "Already saved ❤️";
  setTimeout(() => {
  status.textContent = "";
  }, 2000);
  return;
 }
  status.textContent = "Saving...";
  await saveCat(currentCat);
  status.textContent = "Saved 🐈! Click View Favourites to see your favourite cats ❤️";
  setTimeout(() => {
  status.textContent = "";
  }, 2000);
});
viewFavouritesButton.addEventListener("click", viewFavourites);
window.addEventListener("DOMContentLoaded", loadSavedCats);



