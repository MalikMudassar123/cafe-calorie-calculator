// Calories by size. Source: Panera's published Nutrition Guide, collected December 2026.
const MENU = {
  "Soups and mac": { sizes: ["Cup", "Bowl", "Bread bowl"], items: [
    ["Broccoli Cheddar Soup", 280, 420, 930],
    ["Creamy Tomato Soup", 240, 340, 880],
    ["Homestyle Chicken Noodle Soup", 120, 180, 770],
    ["Bistro French Onion Soup", 200, 300, 850],
    ["Cream of Chicken & Wild Rice Soup", 200, 300, 850],
    ["Three Cheese Lasagna Soup", 230, 360, 880],
    ["Autumn Squash Soup", 220, 330, 860],
    ["Rustic Baked Potato Soup", 280, 430, 920],
    ["Hearty Fireside Chili", 270, 410, 940],
    ["Mac & Cheese", 490, 980, 1140],
    ["Bacon Mac & Cheese", 530, 1050, 1170]
  ]},
  "Sandwiches": { sizes: ["Half", "Whole"], items: [
    ["Mediterranean Veggie", 260, 520],
    ["Tuna Salad", 300, 590],
    ["Cranberry Walnut Chicken Salad", 350, 690],
    ["Toasted Caprese Focaccia", 370, 730],
    ["Tomato Basil BLT", 390, 780],
    ["Grilled Cheese", 400, 810],
    ["Smokehouse BBQ Chicken", 410, 820],
    ["Turkey & Cheddar", 420, 840],
    ["Bacon Turkey Bravo", 430, 860],
    ["Toasted Frontega Chicken", 430, 860],
    ["Grilled Chicken & Avo BLT", 470, 940],
    ["Spicy Fiesta Chicken", 470, 940],
    ["Chipotle Chicken Avo Melt", 500, 1000],
    ["Chicken Bacon Rancher", 510, 1010],
    ["Ciabatta Cheesesteak", 580, 1160],
    ["Toasted Italiano", 670, 1330]
  ]},
  "Bagels": { sizes: ["One"], items: [
    ["Multigrain Bagel Flat", 190],
    ["Plain Bagel", 280],
    ["Blueberry Bagel", 290],
    ["Everything Bagel", 300],
    ["Cinnamon Swirl Raisin Bagel", 300],
    ["Sesame Bagel", 310],
    ["Chocolate Chip Bagel", 330],
    ["Asiago Cheese Bagel", 350],
    ["Asiago Everything Bagel", 370],
    ["Cinnamon Crunch Bagel", 430]
  ]},
  "Cream cheese": { sizes: ["1.5 oz"], items: [
    ["Plain Cream Cheese", 110],
    ["Honey Pecan Cream Cheese", 110],
    ["Honey Walnut Cream Cheese", 130]
  ]}
};
