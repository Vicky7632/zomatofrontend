const fs = require('fs');
const restaurant=[];
for(let i=0;i<100;i++){
    const obj={};
    obj["images"]=["First","second","third","fourth","fifth","sixth","seventh","Eigth","nine","tenth"][Math.floor(Math.random()*10)];
    obj["name"]=[
        "The Gourmet Spot",
  "Ocean Breeze Diner",
  "Sunset Grill",
  "The Hungry Spoon",
  "Firewood Steakhouse",
  "Golden Wok",
  "Spice Symphony",
  "The Pasta House",
  "Sushi Haven",
  "Rustic Table",
  "Fusion Delight",
  "The Burger Barn",
  "Vegan Bliss",
  "BBQ Pitstop",
  "Mediterranean Bites",
  "Taco Fiesta",
  "Urban Eats",
  "Cozy Cafe",
  "Midnight Munchies",
  "The Pancake Stack"

][Math.floor(Math.random()*20)];
    obj["rating"]=Math.floor(Math.random()*5+1);
    obj["food_type"]=[ "Italian",
        "Mexican",
        "Chinese",
        "Japanese",
        "Indian",
        "Thai"][Math.floor(Math.random()*6)];

    obj["price_for_two"]=Math.floor(Math.random()*2401+100);
    obj["location"]=["Connaught Place",
  "Chandni Chowk",
  "Hauz Khas",
  "Saket",
  "Karol Bagh",
  "Rajouri Garden",
  "Lajpat Nagar",
  "Greater Kailash",
  "Dwarka",
  "Vasant Kunj",
  "Janakpuri",
  "Rohini",
  "Pitampura",
  "South Extension",
  "Khan Market",
  "Sarojini Nagar",
  "Majnu Ka Tila",
  "Paharganj",
  "Lodhi Colony",
  "Nehru Place"
][Math.floor(Math.random()*20)];
   obj["distance_from_customer_house"]=(Math.random()*10).toFixed(1);
   obj["alcohol"] = Math.random() > 0.7;
    obj["restaurant_open_time"] = Math.floor(Math.random()*24);
    obj["restaurant_close_time"] = (obj["restaurant_open_time"]+12)%24;
 restaurant.push(obj);
    
}
console.log(restaurant);
const jsonData = JSON.stringify(restaurant, null, 4);  
fs.writeFileSync('arrayData.json', jsonData, 'utf8');

