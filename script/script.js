var products =["hand cream","sunscreen","hand wash"];
var prices =[60, 300, 50];
// var company ="Bobana";
// -----------------read--------------
function showproducts(){
    products.forEach(function ( product, i) {
        console.log((i + 1) + "=>" + product +":" + prices[i]);
    });}
     showproducts();
//  -----------------add--------------
function addNewproduct(){
    console.clear();
    var Newproduct = prompt("Enter New product");
    products.push(Newproduct);
    var Newprices = prompt("Enter New prices");
    prices.push(Number(Newprices));
    showproducts();
}
// addNewproduct()
//  -----------------delet--------------
function deletProduct(){
    console.clear();
    var product = +prompt("Enter Product Number To Delet");
    products.splice(product -1,1);
    prices.splice(product -1,1);
    showproducts();
}
// deletProduct();
//  -----------------deletAll--------------
function deletAll(){
    console.clear();
    products.splice(0, products.length);
    prices.splice(0, prices.length);
    showproducts();
}
// }deletAll()
// -----------------update--------------
function updateproducts(){
    console.clear();
    var productindex = +prompt(" Enter Product Number To update");
    var productNameUpdated = prompt("Enter Product To update");
    var productpricesUpdated = +prompt("Enter New Product prices");
    products.splice (productindex -1,1,productNameUpdated);
    prices.splice (productindex -1,1,productpricesUpdated);
    showproducts();
}
// updateproducts();