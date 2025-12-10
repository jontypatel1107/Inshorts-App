const input1 = document.querySelector('#txt');
const input2 = document.querySelector('#txt2');
const btn = document.querySelector('#btn');
const newsContainer = document.querySelector('#news-container')
var para = document.querySelector('p');
var para1 = document.querySelector('#paragraph');

function createCard(data){
    
    var div = document.createElement('article'); 
    div.classList.add('news-card'); 

    var img = document.createElement('img');
    img.setAttribute("src", data.image);
    img.classList.add('card-image'); 

    var contentDiv = document.createElement('div');
    contentDiv.classList.add('card-content'); 

    var p1 = document.createElement('h2'); 
    p1.textContent = data.title; 
    p1.classList.add('card-title'); 

    var p2 = document.createElement('p');
    p2.textContent = data.description; 
    p2.classList.add('card-description');

    var p3 = document.createElement('p');
    p3.textContent = `Published: ${data.publishedAt}`;

    var p4 = document.createElement('a');
    p4.textContent = "Read Full Article";
    p4.setAttribute('href', data.url);
    p4.setAttribute('target', '_blank');
    p4.classList.add('read-more');

    contentDiv.appendChild(p1);
    contentDiv.appendChild(p2);
    contentDiv.appendChild(p3); 
    contentDiv.appendChild(p4); 

    div.appendChild(img);
    div.appendChild(contentDiv);

    newsContainer.appendChild(div); 
}


function loadData() {
    newsContainer.innerHTML = '';
    para.textContent = ''; 
    para1.textContent = "Loading Data...Have Patience" 

    var country = input1.value;
    var number = input2.value;
    
    if (!country || !number) {
        para.textContent = "Please enter both a country code and a number of articles.";
        para.style.color = 'orange';
        return; 
    }

    const timestamp = new Date().getTime(); 

    const apiUrl = `https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=${country}&max=${number}&apikey=89a4ecd2de308b6f65e629525e3697d6&cachebuster=${timestamp}`;

    fetch(apiUrl)
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
            para1.textContent = "";
            
            if (data.articles && data.articles.length > 0) {
                const articlesToDisplay = Math.min(data.articles.length, parseInt(number));
                for (let i = 0; i < articlesToDisplay; i++) {
                    createCard(data.articles[i]);
                }
            } else {
                 para.textContent = "No articles found for that country/number combination.";
                 para.style.color = 'orange';
            }
        })
        .catch((error) => {
            para.textContent = "Data fetching failed. Check network or API key.";
            para.style.color = 'red';
            console.error('Fetch error:', error);
        })
        .finally(()=>{
            input1.value = "";
            input2.value = "";
        })
}
btn.addEventListener('click', loadData);
document.addEventListener("keypress", (event)=>{
    if(event.key == "Enter"){
        loadData();
    }
})