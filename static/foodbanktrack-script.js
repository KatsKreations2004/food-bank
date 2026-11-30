const node1 = document.getElementById("node1");
const node2 = document.getElementById("node2");
const node3 = document.getElementById("node3");
const node4 = document.getElementById("node4");

const foodbanks = {
    downtown: { 
        name: "Downtown Food Bank",
        address: "110 Main Street",
        csz: "Dinkleberg, FL 33307" ,
        hours: "Monday - Friday, 9 AM - 5 PM",
        phonenumber: "(561) 536-2198"
    },

    mtgreenwood: { 
        name: "Mount Greenwood Food Bank",
        address: "1405 Rocky Ridge Avenue" ,
        csz: "Dinkleberg, FL 33305",
        hours: "Monday - Friday, 8 AM - 4 PM",
        phonenumber: "(561) 933-7034"
    },

    jfk: { 
        name: "JFK Food Bank", 
        address: "5901 John F Kennedy Blvd",
        csz: "Dinkleberg, FL 33309",
        hours: "Monday - Thursday, 8:30 AM - 4:30 PM",
        phonenumber: "(561) 209-8812"
    },
    
    trojan: { 
        name: "Trojan Food Bank",
        address: "2805 S University Avenue",
        csz: "Dinkleberg, FL 33310",
        hours: "Monday - Friday, 9:30 AM - 4 PM",
        phonenumber: "(561) 102-5275"
    },    


}

// function for getting foodbank information when button/node is clicked
function clickFoodBank(foodbank) {
    document.getElementById("foodbankName").innerHTML = foodbank.name;
    document.getElementById("foodbankAddress").innerHTML = foodbank.address;
    document.getElementById("foodbankCSZ").innerHTML = foodbank.csz;
    document.getElementById("foodbankHours").innerHTML = foodbank.hours;
    document.getElementById("foodbankPhoneNumber").innerHTML = foodbank.phonenumber;
}


//makes nodes on map get information for specific food banks once clicked
node1.addEventListener("click", function() {
    clickFoodBank(foodbanks.downtown);
});

node2.addEventListener("click", function() {
    clickFoodBank(foodbanks.mtgreenwood);
});

node3.addEventListener("click", function() {
    clickFoodBank(foodbanks.jfk);
});

node4.addEventListener("click", function() {
    clickFoodBank(foodbanks.trojan);
});

//makes "view details" button on page get information for that specific food banks once clicked
document.getElementById("viewDowntown").addEventListener("click", function() {
    clickFoodBank(foodbanks.downtown);
});

document.getElementById("viewGreenwood").addEventListener("click", function() {
    clickFoodBank(foodbanks.mtgreenwood);
});

document.getElementById("viewJFK").addEventListener("click", function() {
    clickFoodBank(foodbanks.jfk);
});

document.getElementById("viewTrojan").addEventListener("click", function() {
    clickFoodBank(foodbanks.trojan);
});
