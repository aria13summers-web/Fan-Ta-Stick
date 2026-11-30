export type Dish = { name: string; price: string; detail?: string };
export type MenuSection = { title: string; note?: string; items: Dish[] };
const section = (title: string, rows: [string, string][], note?: string): MenuSection => ({ title, note, items: rows.map(([name, price]) => ({ name, price })) });
export const menu: Record<string, MenuSection[]> = {
  Sushi: [
    section('Hoso Maki Roll', [['Avocado','15'],['Cucumber','15'],['Crab stick','16'],['Prawn','24'],['Salmon','25'],['Add cream cheese','8']], '4 pieces'),
    section('Beancurd', [['Avocado','25'],['Strawberry & honey','28'],['Crab stick','28'],['Crab stick tempura sweet chilli','33'],['Crab stick tempura avalanche','33'],['Crab stick tempura spicy mayo','35'],['Prawn','35'],['Prawn tempura & sweet chilli','38'],['Prawn tempura avalanche','40'],['Prawn tempura spicy mayo','40'],['Salmon','40'],['Add cream cheese','8']], '2 pieces'),
    section('Futo Maki', [['Vegetarian','36'],['Crab stick','36'],['Prawn','45'],['Salmon','45'],['Bamboo prawn','56'],['Spicy bamboo prawn','58'],['Bamboo salmon','58'],['Spicy bamboo salmon','60'],['Bamboo prawn salmon (no rice)','75'],['Spicy bamboo mix (no rice)','77'],['Add cream cheese','8']], '4 pieces'),
    section('California Volcano Roll', [['Crab stick','30'],['Jalapeño & cream cheese','35'],['Prawn','45'],['Smoked salmon & cream cheese','45'],['Salmon','45'],['Add cream cheese','8']], '4 pieces'),
    section('California Dragon Roll', [['Crab stick tempura','35'],['Prawn tempura','49'],['Salmon tempura','55'],['Kabayaki fish','49'],['Add cream cheese','8']], '4 pieces'),
    section('California Avalanche Roll', [['Crab stick','42'],['Prawn','58'],['Salmon','58'],['Add cream cheese','8']], '4 pieces'),
    section('California Rainbow Roll', [['Salmon','35'],['Salmon-prawn tempura','45'],['Salmon-crab stick tempura','38'],['Salmon red roof','49'],['Prawn','45'],['Prawn-prawn tempura','45'],['Prawn-crab stick tempura','40'],['Add cream cheese','8']], '4 pieces'),
    section('California Roll', [['Vegetarian','22'],['Strawberry Rainbow Roll','30'],['Crab stick','25'],['Crab stick tempura','30'],['Prawn','35'],['Prawn tempura','35'],['Salmon','35'],['Salmon tempura','49'],['Smoked salmon & cream cheese','40'],['Add cream cheese','8']], '4 pieces'),
    section('Rose', [['Prawn rose','62'],['Salmon rose','58'],['Exotic rose','62'],['Prawn avalanche rose','80'],['Salmon avalanche rose','78'],['Add cream cheese','8']], '4 pieces'),
    section('Sandwich', [['Prawn','60'],['Salmon','60'],['Smoked salmon & cream cheese','60'],['Add cream cheese','8']], '4 pieces'),
    section('Sashimi', [['Salmon sashimi','90'],['Seared salmon sashimi','95'],['Extra avocado','10']], '4 pieces'),
    section('Sushi Poke Bowl', [['Salmon & Mayo','125'],['Seared salmon & Mayo','135'],['Prawns & Mayo','125'],['Crab stick & Mayo','95']], 'Sushi rice'),
    section('Sushi Salad', [['Prawns','80'],['Salmon','80'],['Seared salmon','85'],['Crab stick','60'],['Extra Jalapeño & Gherkin','20']], 'No sushi rice · avocado, cucumber, lettuce & mayo')
  ],
  'Dim Sum': [
    section('Spring Rolls', [['Vegetarian Spring Rolls','13'],['Veg & Cheese Spring Rolls','18'],['Chicken & Veg Spring Rolls','18'],['Crab Stick & Cheese Spring Rolls','22'],['Chicken, Sweet Corn & Mayo Spring Rolls','25'],['Prawn, Sweet Corn & Mayo Spring Rolls','28']], '1 piece'),
    section('Bao Zi (Fluffy Bun)', [['Steamed Cha Siu Bao (1 pc)','32'],['Pan-Fried Cha Siu Bao (1 pc)','35'],['Steamed Cha Siu Bao (3 pcs)','90'],['Pan-Fried Cha Siu Bao (3 pcs)','95']]),
    section('Dumplings', [['Steamed Pork/Chicken (6/10 pcs)','55 / 85'],['Fried Pork/Chicken/Beef (6/10 pcs)','60 / 90'],['Steamed Pork & Chicken (6/10 pcs)','60 / 90'],['Fried Pork & Chicken (6/10 pcs)','65 / 95'],['Steamed Crystal Prawns (5 pcs)','78']]),
    section('Small Plates', [['Crispy Pork/chicken','53'],['Crispy Prawns','75'],['Sweet & Sour Pork/chicken','53'],['Sweet & Sour Prawns','75']], '10 pieces')
  ],
  'Main Meals': [
    section('Chinese Poke Bowl', [['Braised Pork Belly & Rice','120'],['Braised Beef & Rice','120'],['Braised Chicken & Rice','120']], 'Tender braised meat, served over jasmine rice with egg and veggies'),
    section('Ramen', [['Braised pork belly & flat noodles','140'],['Braised pork belly & round noodles','140'],['Braised beef & flat noodles','140'],['Braised beef & round noodles','140'],['Braised chicken & flat noodles','140'],['Braised chicken & round noodles','140'],['Extra spicy chilli sauce','10']], 'Flat noodles: silky & smooth · Round noodles: firm & springy'),
    section('Chow Mein & Fried Rice', [['Vegetables Chow Mein','60'],['Chicken Chow Mein / fried rice','95'],['Beef Chow Mein / fried rice','95'],['Vegetables egg fried rice','65'],['Prawns chow Mein / fried rice','130'],['Extra spicy chilli','10']]),
    section('Crispy & Sweet & Sour', [['S & S chicken with rice/noodles','95'],['S & S pork with rice/noodles','95'],['Crispy chicken with rice/noodles','95'],['Crispy pork with rice/noodles','95'],['S & S prawns with rice/noodles','130'],['Crispy prawns with rice/noodles','130']])
  ],
  'Drinks & Tea': [section('Drinks', [['Regular Cans (300 ml)','25'],['Appetiser / Red Grapetiser','35'],['Aloe Juice','38'],['Still / Sparkling Water','25'],['Schweppes Cans (200 ml)','22']]), section('Tea', [['Chinese green tea','35'],['Oolong tea','35'],['Jasmine tea','35'],['Roses petal tea','38'],['Five roses','35'],['Rooibos tea','35'],['Spicy tea','40']])],
  Desserts: [section('Dessert', [['Crispy Ice Cream','35'],['Crispy Custard Milk Tart','35']])]
};
