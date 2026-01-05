/********** */
interface IProductReviews {
    rating: number,
     comment: string,
     date: string, 
     reviewerName: string, 
     reviewerEmail: string
}

interface IProduct{
    availabilityStatus: string;
    brand:string;
    category:string;
    description:string;
    dimensions:{
        width: number,
        height:number,
        depth: number
    }
    discountPercentage:number;
    id:number;
    images:string[];
    meta:{
        barcode:string
        createdAt:string
        qrCode:string
        updatedAt:string
    };
    minimumOrderQuantity:number;
    price:number;
    rating:number;
    returnPolicy:string;
    reviews:IProductReviews[];
    shippingInformation:string;
    sku:string;
    stock:number;
    tags:string[];
    thumbnail:string;
    title:string;
    warrantyInformation:string;
    weight:number;
}

interface IProducts {
    products: IProduct[];
}
async function getProduct(url:string) {
    const response:Response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    } else{
       
        return await response.json();
    }
}

const productsWrapper = document.querySelector("#products") as HTMLDivElement;

getProduct("https://dummyjson.com/products")
.then(({ products } : IProducts)=>{
    console.log(products);
    products.map((product: IProduct) => {
        console.log(product.availabilityStatus);
       productsWrapper.innerHTML += `
       <div class="first">
        <h2>${product.title}</h2>
        <div class="image_wrapper">
            <img src=${product.thumbnail} alt=${product.title}>
        </div> 
        <p class="descr">${product.description.slice(0, 155) + "..."}</p>
        <p class="price">${product.price}</p>
        <p class="tags">${product.tags.map((tag)=> "#" + tag).join(" ")}</p>
        <p> rating ${product.rating}</p>
        <p> ${product.availabilityStatus == "In Stock" ? `<span style="color: green">${product.availabilityStatus}</span>` : `<span style="color: red">${product.availabilityStatus}</span>`}</p>
        </div>
       `
    })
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