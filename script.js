const accessKey = "csOP6902nNG5FYfGKIHFAQKXjwDjzJ2DBEAUQmU0vu8";

const formEl = document.querySelector("form");
const searchInputEl = document.getElementById("search-inp");
const searchResultsEl = document.querySelector(".search-results");
const showMoreBtn = document.getElementById("showmore-btn")

let inputData = "";
let page = 1;

async function searchImages(){
    inputData = searchInputEl.value;

    // Check if the input data is empty
    if (!inputData) {
        console.warn("Search query is empty. Please enter a search term.");
        // Optionally, display a message to the user in the UI
        return; // Stop execution if there's no search query
    }

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    const response = await fetch(url);
    const data = await response.json(); // Added await here
    if(page === 1) {
        searchResultsEl.innerHTML = "";
    }

    const results = data.results;

    results.map((result) => {
    const imageWrapper = document.createElement("div");
    imageWrapper.classList.add("search-result");
    const image = document.createElement("img");
    image.src = result.urls.small
    image.alt = result.alt_decription;
    const imageLink = document.createElement("a");
    imageLink.href = result.links.html 
    imageLink.target = "_blank"
    imageLink.textContent = result.alt_description;

    imageWrapper.appendChild(image);
    imageWrapper.appendChild(imageLink);
    searchResultsEl.appendChild(imageWrapper);
    });

    page++;

    if(page > 1){
        showMoreBtn.style.display = "block";    
    };
};

formEl.addEventListener("submit", (event)=>{
    event.preventDefault();
    page = 1;
    searchImages();
});

showMoreBtn.addEventListener("click", ()=> {
    searchImages();
})