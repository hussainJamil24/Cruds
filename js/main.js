let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let adds = document.getElementById('adds');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let create = document.getElementById('submit');

// change mood from create to update
let mood = 'create';
// auxilliary variable
let tmp;

// save data in local storage
// function clear inputs
// function read (dispay data)
//  count that create many products
// function delete product or all products
// function update product 
// function search for product by title or by category
// function clean data

// function get total
function getTotal() {
    if(price.value != '') {
        let result = (+price.value + +taxes.value + +adds.value) - +discount.value;
        total.innerHTML = result;
        total.style.backgroundColor = "#040";
    } else {
        total.innerHTML = '';
        total.style.backgroundColor = "#a00d02";
    }

}

// function create product
let dataProduct; // save the product in an array
if(localStorage.product != null) {
    dataProduct = JSON.parse(localStorage.product);
} else {
    dataProduct = [];
}

create.onclick = function () {
    // collect all data and stor it in an object
    let newProduct = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        adds:  adds.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase()
    }

    // add newProduct in anarray & create many products
    if(title.value != '') {
        if(mood === 'create' && price.value != '' && category.value != '' && newProduct.count < 100) {
            if(newProduct.count > 1) {
                for(let i = 0; i < newProduct.count; i++) {
                    dataProduct.push(newProduct);
                }
            } else {
                dataProduct.push(newProduct);
            }
        } else {
            dataProduct[tmp] = newProduct;
            mood = "create";
            count.style.display = 'block';
            create.innerHTML = 'create'
        }
    }
    
    // save data in local storage
    localStorage.setItem('product', JSON.stringify(dataProduct));

    // call  clear inputs
    clearInputs();

    // function read (dispay data)
    showProducts();
}

// function clear inputs
function clearInputs() {
    title.value ='';
    price.value ='';
    taxes.value ='';
    adds.value ='';
    discount.value ='';
    total.innerHTML ='';
    count.value ='';
    category.value ='';
}

// function read (dispay data)
function showProducts() {
    // call getTotal
    getTotal();
    let table = '';
    for( let i = 0; i < dataProduct.length; i ++) {
        table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataProduct[i].title}</td>
                <td>${dataProduct[i].price}</td>
                <td>${dataProduct[i].taxes}</td>
                <td>${dataProduct[i].adds}</td>
                <td>${dataProduct[i].discount}</td>
                <td>${dataProduct[i].total}</td>
                <td>${dataProduct[i].category}</td>
                <td>
                    <button id="update" onclick="updateProduct(${i})">update</button>
                </td>
                <td>
                    <button id="delete" onclick="deleteProduct(${i})">delete</button>
                </td>
            </tr>
        `
    }

    document.getElementById('tbody').innerHTML = table;

    // create btn to delete all products
    let deletAll = document.getElementById('delete-all');
    if(dataProduct.length > 0) {
        deletAll.innerHTML = `
            <button onclick="deleteAllProducts()">delete all (${dataProduct.length})</button>
        `
    } else {
        deletAll.innerHTML = '';
    }

}

// call function read (dispay data) to display products all time
showProducts();

// function delete product
function deleteProduct(i) {
    // delete product from array
    dataProduct.splice(i,1);
    // delete product from localstorage
    localStorage.product = JSON.stringify(dataProduct);

    // call function read (dispay data) to display products after deleting
    showProducts();
}

// function delete all products
function deleteAllProducts() {
    // delete all products from localstorage
    localStorage.clear();

    // delete all products from array
    dataProduct.splice(0);

    // call function read (dispay data) to display products after deleting
    showProducts();
}

// function update product 
function updateProduct(i) {
    title.value = dataProduct[i].title;
    price.value = dataProduct[i].price;
    taxes.value = dataProduct[i].taxes;
    adds.value = dataProduct[i].adds;
    discount.value = dataProduct[i].discount;
    getTotal();
    category.value = dataProduct[i].category;
    count.style.display = 'none';
    create.innerHTML = "update";
    mood = "update";
    tmp = i;
    scroll ({
        top:0,
        behavior:'smooth'
    })
}

// function search for product by title or by category
let searchMood = 'title';

function getSearchMood(id) {
    let search = document.getElementById('search');
    if(id == 'searchTitle') {
        searchMood = 'title';
    } else {
        searchMood = 'category';
    }

    search.placeholder = 'search by ' + searchMood;

    search.focus();

    search.value = '';

    showProducts();
}

function searchProduct(value) {
    let table = '';
    for(let i = 0; i < dataProduct.length; i++) {
        if(searchMood == 'title') {
                if(dataProduct[i].title.includes(value.toLowerCase())) {
                    table += `
                            <tr>
                                <td>${i}</td>
                                <td>${dataProduct[i].title}</td>
                                <td>${dataProduct[i].price}</td>
                                <td>${dataProduct[i].taxes}</td>
                                <td>${dataProduct[i].adds}</td>
                                <td>${dataProduct[i].discount}</td>
                                <td>${dataProduct[i].total}</td>
                                <td>${dataProduct[i].category}</td>
                                <td>
                                    <button id="update" onclick="updateProduct(${i})">update</button>
                                </td>
                                <td>
                                    <button id="delete" onclick="deleteProduct(${i})">delete</button>
                                </td>
                            </tr>
                        `
                }
            
        } else {
            if(dataProduct[i].category.includes(value.toLowerCase())) {
                table += `
                        <tr>
                            <td>${i}</td>
                            <td>${dataProduct[i].title}</td>
                            <td>${dataProduct[i].price}</td>
                            <td>${dataProduct[i].taxes}</td>
                            <td>${dataProduct[i].adds}</td>
                            <td>${dataProduct[i].discount}</td>
                            <td>${dataProduct[i].total}</td>
                            <td>${dataProduct[i].category}</td>
                            <td>
                                <button id="update" onclick="updateProduct(${i})">update</button>
                            </td>
                            <td>
                                <button id="delete" onclick="deleteProduct(${i})">delete</button>
                            </td>
                        </tr>
                    `
            }
        }
    }
    document.getElementById('tbody').innerHTML = table;
}