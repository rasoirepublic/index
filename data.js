const restaurant = {
  phone: "917584060563",
  owner: "Radha Krishna Tamang",
  location: "Majitar, Rangpo, Sikkim",
  mapQuery: "NH 10, Majitar, Rangpo, Sikkim",
  visits: ["Regular dine-in", "Breakfast", "Birthday booking", "Private event", "Karaoke", "Monthly paying guest"],
  slides: [
    ["A taste of", "the Himalayas.", "Nepali comfort food, Chinese favourites and a well-stocked bar in Majitar, Sikkim.", "momo"],
    ["A full platter,", "a happy table.", "Gather round for Thakali, a little heat and a good long catch-up.", "thali"],
    ["Raise a glass.", "Stay for a song.", "Cocktails, karaoke and room for your next celebration.", "bar"]
  ],
  menu: {
    "Kitchen": [
      ["Thakali", "A Nepali platter centred on rice, dal and seasonal accompaniments."],
      ["Momo", "Dumplings to share with a side of spicy chutney."],
      ["Chowmein", "Wok-tossed noodles in vegetarian and non-vegetarian options."],
      ["Tandoori", "Smoky, spiced favourites from the tandoor."],
      ["Sakewa", "Nepali-style seasoned grilled bites for the table."],
      ["Vegetarian dishes", "Ask the kitchen about today’s vegetable dishes and sides."]
    ],
    "Bar": [["Beer","Ask about the beers available today."],["Brandy","Explore the bar’s brandy selection."],["Whisky","Enquire about available pours."],["Vodka","Ask about vodka and mixers."],["Cocktails","Find a mix to match your evening."]],
    "Breakfast": [["Breakfast selection","Plan a morning meal and ask about the day’s vegetarian and non-vegetarian choices."]]
  }
};
restaurant.experiences = [
 ["bi-cup-hot","Breakfast & dine-in","Start the day with breakfast or meet friends for a meal.","Regular dine-in"],
 ["bi-cake2","Birthdays & events","Tell us your group size and preferred date to plan a gathering.","Birthday booking"],
 ["bi-mic","Karaoke","Choose an evening and ask about karaoke availability for your group.","Karaoke"],
 ["bi-house-door","Monthly paying guest","Ask about monthly stays, rates and availability in Majitar.","Monthly paying guest"]
];
restaurant.menuPhotos = {Thakali:'thali',Momo:'momo',Chowmein:'noodles',Tandoori:'grill',Sakewa:'grill','Vegetarian dishes':'platter',Cocktails:'cocktail'};

restaurant.foodGallery = [
  ['Momo', 'momo'], ['Thakali', 'thali'], ['Chowmein', 'noodles'],
  ['Sakewa', 'grill'], ['Cocktails', 'cocktail']
];
