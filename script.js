let usd = document.querySelectorAll('.usd');
let dropdown = document.querySelectorAll('#usd-menu');



usd.forEach((item, index) => {
  item.addEventListener('click', (e) => {

  dropdown[index].style.display = dropdown[index].style.display === 'block' ? 'none' : 'block';
  e.stopPropagation();
})});
document.addEventListener('click', function (e) {
  dropdown.forEach(d => {
    if (!d.contains(e.target)) {
      d.style.display = 'none';
    }
  }); 
});



let ship = document.querySelector('.ship');
let shipDropdown = document.querySelector('#ship-menu');

ship.addEventListener('click', (e) => {
  e.stopPropagation();
  shipDropdown.style.display = shipDropdown.style.display === 'block' ? 'none' : 'block';
});

document.addEventListener('click', function (e) {
  if (!shipDropdown.contains(e.target)) {
    shipDropdown.style.display = 'none';
  }
});

// ==============================hero-1==============================

let heroItems = document.querySelectorAll('#hero-1-itm');

heroItems.forEach(item => {
  item.addEventListener('click', () => {
    heroItems.forEach(i => i.classList.remove('activeli'));
    item.classList.add('activeli');
    console.log(item);
  });
});


// ========================== heart ====================================


let regular = document.querySelector("#regular");
let solid = document.querySelector("#solid");

const hearts = document.querySelectorAll(".heart>i, .safe>i");

hearts.forEach(function (heart) {

  heart.addEventListener("click", function () {
    console.log(';ajfhalkj')

    if (heart.classList.contains("fa-regular")) {
      heart.classList.remove("fa-regular");
      heart.classList.add("fa-solid");
      heart.style.color = "red";
    } else {
      heart.classList.remove("fa-solid");
      heart.classList.add("fa-regular");
      heart.style.color = "blue";
    }

  });

});

// ============================== show page boxes ============================


let pageShow = document.querySelectorAll('#show-page-i');
pageShow.forEach(item => {
  item.addEventListener('click', () => {
    pageShow.forEach(i => i.classList.remove('activediv'));
    item.classList.add('activediv');
    console.log(item);
  });
});


// ================================ side-filter =========================


let sideFilter = document.querySelectorAll(".side-filter");

sideFilter.forEach(filter => {
  filter.addEventListener("click", function () {

    this.classList.toggle("activefilter");

    console.log("clicked");

  });
});


// ============================== select-filter ======================


let selectedFilterDiv = document.querySelector(".select-filter");
let filterInputs = document.querySelectorAll("#active-filter input[type='checkbox'], #active-filter input[type='radio']");



filterInputs.forEach(input => {
  input.addEventListener("click", function () {

    let name = this.parentElement.querySelector("span").innerText;

    if (this.checked) {

      let box = document.createElement("span");
      box.classList.add("filter-box");
      box.setAttribute("data-name", name);
      box.innerHTML = name + ' <span class="close-btn">✖</span>';

      selectedFilterDiv.appendChild(box);

      box.querySelector(".close-btn").addEventListener("click", function () {
        selectedFilterDiv.removeChild(box);
        input.checked = false;

        
      });

    } else {
      let existing = selectedFilterDiv.querySelector(`[data-name="${name}"]`);
      if (existing) {
        selectedFilterDiv.removeChild(existing);
      }

    }
  

  });
});



// ====================== show imag =====================


let mainImage = document.querySelector(".mainImage");
let thumbnails = document.querySelectorAll(".thumb");

thumbnails.forEach((img) => {
    img.addEventListener("click", () => {

        mainImage.src = img.src;

        thumbnails.forEach((image) => {
            image.classList.remove("active-thumb");
        });

        img.classList.add("active-thumb");

    });
});


// ================== discription li ==========================

let activeBar = document.querySelectorAll("#reviwe");
 
activeBar.forEach(item => {
  item.addEventListener("click", function () {
    activeBar.forEach(i => i.classList.remove("active-discrip"));
    this.classList.add("active-discrip");
    console.log("clicked");
  });
});