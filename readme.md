# Random Cat Images

## What the App Does

This app uses The Cat API to fetch random cat images. Users can save their favourite cat images, view their saved favourites, and delete images from the favourites list.

---

## Features

This project contains 3 files:

1. **index.html**  
   Contains the structure and elements used in the application.

2. **style.css**  
   Contains the styles used to make the app visually presentable.

3. **main.js**  
   Uses GET, POST, and DELETE HTTP requests with The Cat API.

   Also uses:
   - async/await
   - Fetch API
   - DOM manipulation
   - Event listeners

---

## API Used

This project uses The Cat API:

https://thecatapi.com/

### API Key Setup

1. Get a free API key from The Cat API
2. Open `main.js`
3. Replace:

```js
'YOUR_API_KEY'
```

with your own API key.

---

## How to Run the Project

1. Download or clone the repository
2. Open the project folder
3. Open `index.html` in your browser

---

## App Functionality

The app contains the following buttons:

- **Get Cat**  
  Fetches and displays a random cat image.

- **Save to Favourites**  
  Saves the currently displayed cat image using a POST request.

- **View Favourites**  
  Displays saved favourite cat images.

- **Delete**  
  Removes a cat image from favourites using a DELETE request.

The API processes used in this project are explained in The Cat API documentation under:

- Basics: Getting Images
- Basics: Favouriting & Unfavouriting Images

---

## Useful Resources

The following resources helped me while building this project:

- W3Schools
- MDN web docs