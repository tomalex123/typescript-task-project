"use strict";
async function getProduct(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    else {
        return await response.json();
    }
}
const productsWrapper = document.querySelector("#products");
getProduct("https://dummyjson.com/products")
    .then(({ products }) => {
    console.log(products);
    products.map((product) => {
        console.log(product.availabilityStatus);
        productsWrapper.innerHTML += `
       <div class="first">
        <h2>${product.title}</h2>
        <div class="image_wrapper">
            <img src=${product.thumbnail} alt=${product.title}>
        </div> 
        <p class="descr">${product.description.slice(0, 155) + "..."}</p>
        <p class="price">${product.price}</p>
        <p class="tags">${product.tags.map((tag) => "#" + tag).join(" ")}</p>
        <p> rating ${product.rating}</p>
        <p> ${product.availabilityStatus == "In Stock" ? `<span style="color: green">${product.availabilityStatus}</span>` : `<span style="color: red">${product.availabilityStatus}</span>`}</p>
        </div>
       `;
    });
});
// const promise = new Promise<number>((resolve,reject) =>{
//     resolve(5)
// });
/*
type FromPromise = Awaited<Promise<number>>; // type FromPromise = number

interface IUser {
    name: string;
}

async function fetchUsers(): Promise<IUser[]> {
    const users: IUser[] = [
        {name: "Joe"},
        {name: "Alex"}
    ];
    return users;
}

const users = fetchUsers();

type FetchUsersType = Awaited<ReturnType<typeof fetchUsers>>; // returned type is IUser[]

//before Awaited

type UnwrappedPromise<T> = T extends Promise<infer Return> ? Return : T;
type FetchUsersTypeOld = UnwrappedPromise<ReturnType<typeof fetchUsers>> // returned type is : FetchUsersTypeOld = IUser[]

*/ 
