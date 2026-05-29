// script.js
// ================= PRODUCTS =================

const productsContainer =
document.getElementById("productsContainer");

const cartCount =
document.getElementById("cartCount");

const cartItems =
document.getElementById("cartItems");

const cartTotal =
document.getElementById("cartTotal");

const searchInput =
document.getElementById("searchInput");

const filterButtons =
document.querySelectorAll(".filter-btn");



// ================= CART =================

let cart =
JSON.parse(localStorage.getItem("cart")) || [];



// ================= RANDOM PRICE =================

function randomPrice(){

    return Math.floor(

        Math.random() * 4000

    ) + 1000;

}



// ================= FETCH PRODUCTS =================

let allProducts = [];



async function fetchProducts(){

    try{

        // ELECTRONICS

        const fakeStore =
        await fetch(

        "https://fakestoreapi.com/products/category/electronics"

        );

        const fakeData =
        await fakeStore.json();



        // FURNITURE

        const furnitureApi =
        await fetch(

        "https://dummyjson.com/products/category/furniture"

        );

        const furnitureData =
        await furnitureApi.json();



        // ACCESSORIES

        const accessoriesApi =
        await fetch(

        "https://dummyjson.com/products/category/mobile-accessories"

        );

        const accessoriesData =
        await accessoriesApi.json();




        // ELECTRONICS PRODUCTS

        const electronics =
        fakeData.map(product => ({

            ...product,

            customCategory:"electronics",

            price:randomPrice()

        }));




        // FURNITURE PRODUCTS

        const furniture =
        furnitureData.products.map(product => ({

            ...product,

            customCategory:"furniture",

            image:product.thumbnail,

            price:randomPrice()

        }));




        // ACCESSORIES PRODUCTS

        const accessories =
        accessoriesData.products.map(product => ({

            ...product,

            customCategory:"accessories",

            image:product.thumbnail,

            price:randomPrice()

        }));




        // FINAL PRODUCTS

        allProducts = [

            ...electronics,
            ...furniture,
            ...accessories

        ];



        displayProducts(allProducts);

    }

    catch(error){

        productsContainer.innerHTML =

        `

        <h2>

            Failed To Load Products

        </h2>

        `;

    }

}



fetchProducts();



// ================= DISPLAY PRODUCTS =================

function displayProducts(products){

    productsContainer.innerHTML = "";



    products.forEach(product => {

        productsContainer.innerHTML += `

        <div class="product-card">

            <div class="product-image">

                <img src="${product.image}"
                     alt="${product.title}">

            </div>


            <div class="product-info">

                <p class="product-category">

                    ${product.customCategory}

                </p>


                <h3 class="product-title">

                    ${product.title}

                </h3>


                <div class="product-price">

                    ₹${product.price}

                </div>


                <div class="card-buttons">

                    <button class="add-cart-btn"
                            onclick="addToCart(${product.id})">

                        Add To Cart

                    </button>


                    <button class="view-btn">

                        👁

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}



// ================= ADD TO CART =================

function addToCart(id){

    const product =
    allProducts.find(item => item.id == id);

    cart.push(product);

    localStorage.setItem(

        "cart",
        JSON.stringify(cart)

    );

    updateCart();

}



// ================= UPDATE CART =================

function updateCart(){

    cartCount.innerText =
    cart.length;

    cartItems.innerHTML = "";



    let total = 0;



    cart.forEach((item,index)=>{

        total += item.price;



        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}">


            <div class="cart-item-info">

                <h4>

                    ${item.title}

                </h4>


                <p>

                    ₹${item.price}

                </p>


                <button onclick="removeCart(${index})">

                    Remove

                </button>

            </div>

        </div>

        `;

    });



    cartTotal.innerText = total;

}



updateCart();



// ================= REMOVE CART =================

function removeCart(index){

    cart.splice(index,1);

    localStorage.setItem(

        "cart",
        JSON.stringify(cart)

    );

    updateCart();

}



// ================= FILTER =================

filterButtons.forEach(button => {

    button.addEventListener("click",()=>{

        document
        .querySelector(".filter-btn.active")
        .classList.remove("active");

        button.classList.add("active");



        const category =
        button.dataset.category;



        if(category === "all"){

            displayProducts(allProducts);

        }

        else{

            const filtered =
            allProducts.filter(product =>

                product.customCategory === category

            );



            displayProducts(filtered);

        }

    });

});



// ================= SEARCH =================

searchInput.addEventListener("keyup",()=>{

    const value =
    searchInput.value.toLowerCase();



    const filtered =
    allProducts.filter(product =>

        product.title
        .toLowerCase()
        .includes(value)

    );



    displayProducts(filtered);

});



// ================= CART OPEN/CLOSE =================

const cartBtn =
document.getElementById("cartBtn");

const cartSidebar =
document.getElementById("cartSidebar");

const closeCart =
document.getElementById("closeCart");



cartBtn.addEventListener("click",()=>{

    cartSidebar.classList.add("active");

});



closeCart.addEventListener("click",()=>{

    cartSidebar.classList.remove("active");

});



// ================= LOGIN MODAL =================

const loginBtn =
document.getElementById("loginBtn");

const loginModal =
document.getElementById("loginModal");

const closeLogin =
document.getElementById("closeLogin");



loginBtn.addEventListener("click",()=>{

    loginModal.classList.add("active");

});



closeLogin.addEventListener("click",()=>{

    loginModal.classList.remove("active");

});



// ================= LOGIN / SIGNUP TABS =================

const loginTab =
document.getElementById("loginTab");

const signupTab =
document.getElementById("signupTab");

const loginForm =
document.getElementById("loginForm");

const signupForm =
document.getElementById("signupForm");



// LOGIN TAB

loginTab.addEventListener("click",()=>{

    loginTab.classList.add("active");

    signupTab.classList.remove("active");

    loginForm.classList.add("active-form");

    signupForm.classList.remove("active-form");

});



// SIGNUP TAB

signupTab.addEventListener("click",()=>{

    signupTab.classList.add("active");

    loginTab.classList.remove("active");

    signupForm.classList.add("active-form");

    loginForm.classList.remove("active-form");

});



// ================= SIGNUP =================

signupForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
    document.getElementById("signupName").value;

    const email =
    document.getElementById("signupEmail").value;

    const password =
    document.getElementById("signupPassword").value;



    const user = {

        name,
        email,
        password

    };



    localStorage.setItem(

        "nextcartUser",
        JSON.stringify(user)

    );



    alert("Account Created Successfully");



    signupForm.reset();

});



// ================= LOGIN =================

loginForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const email =
    document.getElementById("loginEmail").value;

    const password =
    document.getElementById("loginPassword").value;



    const savedUser =
    JSON.parse(

    localStorage.getItem("nextcartUser")

    );



    if(

        savedUser &&
        savedUser.email === email &&
        savedUser.password === password

    ){

        alert(

        `Welcome ${savedUser.name}`

        );

        loginModal.classList.remove("active");

    }

    else{

        alert("Invalid Email Or Password");

    }

});



// ================= SMOOTH SCROLL =================

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click",function(e){

        const href =
        this.getAttribute("href");



        if(href.startsWith("#")){

            e.preventDefault();

            document.querySelector(href)
            .scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
// end of script
