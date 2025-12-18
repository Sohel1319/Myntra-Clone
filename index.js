let bagItems=[];
onLoad();

function onLoad(){
    let bagItemsStr=localStorage.getItem('bagItems');
    bagItems=bagItemsStr ? JSON.parse(bagItemsStr): [];

    displayOnHomePage();
    displayBagIcon();
}

function addToBag(itemID){
    bagItems.push(itemID);
    localStorage.setItem('bagItems',JSON.stringify(bagItems));
    displayBagIcon();

}
function displayBagIcon(){
    let bagItemCountElement=document.querySelector('.bag_item_count');
    if(bagItems.length>0){
           bagItemCountElement.innerText=bagItems.length;
           bagItemCountElement.style.visibility='visible';
    }
    else{
        bagItemCountElement.style.visibility='hidden';
    }
 
}
function displayOnHomePage(){
    let itemContainerelement=document.querySelector('.items_container');



/*let item={
    item_image:'images/1.jpg',
    rating:{
        stars:4.5,
        noOfReviews:1400,
    },
    company_name:'Carton London',
    item_name:'Rhodium-Plated CZ Floaral Studs',
    current_price:606,
    original_price:1045,
    discount_percentage:42,

} */
    let innerHtml='';
    items.forEach(item=>{
        innerHtml+=`<div class="item_container">
                <img class="item_image" src="${item.image}" alt="item image">
                <div class="rating">${item.rating.stars} |${item.rating.count}</div>
                <div class="company_name">${item.company} </div>
                <div class="item_name">${item.item_name}</div>
                <div class="price">
                    <span class="current_price">Rs ${item.current_price}</span>
                    <span class="original_price">Rs ${item.original_price}</span>
                    <span class="discount">(${item.discount_percentage}% OFF)</span>
                    
                </div>
                <button class="btn_add_bag" onclick="addToBag (${item.id})">Add to Bag</button>
            </div>`

    });

itemContainerelement.innerHTML=innerHtml;
            
}