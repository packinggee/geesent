let cart=[];

//ADD TO CART
function addToCart(product) {
    cart.push(product);
    displayCart();
}

//DISPLAY CART 
function displayCart(){
    const list = document.getElementById("cart-list");
    list.innerHTML = "";

    cart.forEach((item, index)=>{
        let li = document.createElement("li");

        li.innerHTML = `
        ${item}
        <button onclick="removeItem(${index})"> X </button>
        `;
        list.appendChild(li);
    });
}

//REMOVE ITEM 
function removeItem(index){
    cart.splice(index, 1);
    displayCart();
}

//CHECKOUT (WHATSAPP)
function checkout(){
    if (cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    let message = " Hello, I want to order:%0A";

    cart.forEach(item => {
        message += "- " + item + "%0A";
    });

    // PUT YOUR REAL NUMBER HERE
    let phoneNumber = "2349122156759";

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "-blank");
}