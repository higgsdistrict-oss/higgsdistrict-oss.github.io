// Each question: [question, right answer, [wrong, wrong] or null, optional fun fact]
const ROUNDS = {
  xmas1: { name: "Christmas Basics", q: [
    ["How many reindeer pull Santa's sleigh, counting Rudolph?", "9", ["7", "12"], "Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen and Rudolph."],
    ["Which plant do people kiss under at Christmas?", "Mistletoe", ["Holly", "Ivy"]],
    ["What date is Boxing Day?", "26 December", ["24 December", "31 December"]],
    ["What do two people pull at the dinner table that goes bang?", "A Christmas cracker", null],
    ["What was traditionally hidden inside a Christmas pudding for luck?", "A silver coin", ["A marble", "A key"]],
    ["What are naughty children said to get in their stocking?", "Coal", ["Onions", "Socks"]],
    ["In The Twelve Days of Christmas, which bird sits in the pear tree?", "A partridge", ["A robin", "A turtle dove"]],
    ["Which country gives London a Christmas tree for Trafalgar Square every year?", "Norway", ["Canada", "Germany"], "It is a thank you for Britain's help in the Second World War."],
    ["How many doors does a normal advent calendar have?", "24", ["12", "31"]],
    ["What is the name of the red and green Christmas pot plant?", "Poinsettia", ["Orchid", "Geranium"]]
  ]},
  xmas2: { name: "Christmas Films and Telly", q: [
    ["In Home Alone, what is the name of the boy left behind?", "Kevin", ["Harry", "Buzz"]],
    ["In the film Elf, what is the main elf called?", "Buddy", ["Bernard", "Jingle"]],
    ["Which town does the Grinch try to steal Christmas from?", "Whoville", ["Snowville", "Christmas Town"]],
    ["At the end of The Snowman, what does the boy find in his pocket?", "A scarf", ["A carrot", "A bell"], "It was a present from Father Christmas."],
    ["What gift does Santa give the boy in The Polar Express?", "A silver bell", ["A toy train", "A golden ticket"]],
    ["Who plays Bob Cratchit in The Muppet Christmas Carol?", "Kermit the Frog", ["Fozzie Bear", "Gonzo"]],
    ["Who is the skeleton in The Nightmare Before Christmas?", "Jack Skellington", ["Jack Frost", "Mr Bones"]],
    ["What is the name of the snowman in Frozen?", "Olaf", ["Sven", "Frosty"]],
    ["In Gavin and Stacey, where in Wales is Stacey from?", "Barry", ["Swansea", "Tenby"]],
    ["Which city is Kevin lost in during Home Alone 2?", "New York", ["Chicago", "Los Angeles"]]
  ]},
  xmas3: { name: "Food and Traditions", q: [
    ["Which small green vegetable causes the most arguments at Christmas dinner?", "Brussels sprouts", null],
    ["What are the blankets made of in pigs in blankets?", "Bacon", ["Pastry", "Ham"]],
    ["Which country made decorated Christmas trees popular first?", "Germany", ["England", "America"]],
    ["In which country is KFC a popular Christmas dinner?", "Japan", ["Brazil", "Spain"]],
    ["What season is it in Australia on Christmas Day?", "Summer", ["Winter", "Spring"]],
    ["Which fruit is traditionally put in the toe of a Christmas stocking?", "An orange (or satsuma)", ["A banana", "A pear"]],
    ["What colour are the berries on mistletoe?", "White", ["Red", "Blue"]],
    ["Which chocolate Christmas cake looks like a piece of wood?", "Yule log", null],
    ["Who gives a speech on TV at 3 o'clock on Christmas Day?", "The King", ["The Prime Minister", "Ant and Dec"]],
    ["Who wrote A Christmas Carol?", "Charles Dickens", ["Roald Dahl", "William Shakespeare"]]
  ]},
  gk1: { name: "Around the World", q: [
    ["What is the capital city of Scotland?", "Edinburgh", ["Glasgow", "Aberdeen"]],
    ["What is the biggest ocean in the world?", "The Pacific", ["The Atlantic", "The Indian"]],
    ["Which country is shaped like a boot?", "Italy", ["Greece", "Portugal"]],
    ["What is the tallest mountain in the world?", "Mount Everest", ["Ben Nevis", "Kilimanjaro"]],
    ["Which country has a maple leaf on its flag?", "Canada", ["Japan", "Switzerland"]],
    ["In which city can you visit the Colosseum?", "Rome", ["Athens", "Madrid"]],
    ["Which river runs through the middle of London?", "The Thames", ["The Severn", "The Mersey"]],
    ["How many continents are there?", "7", ["5", "9"]],
    ["Which country gave us sushi?", "Japan", ["Italy", "Mexico"]],
    ["In which country would you find the pyramids of Giza?", "Egypt", ["Mexico", "Morocco"]]
  ]},
  gk2: { name: "Animals and Nature", q: [
    ["What is the tallest animal in the world?", "The giraffe", ["The elephant", "The camel"]],
    ["How many legs does a spider have?", "8", ["6", "10"]],
    ["What is a baby kangaroo called?", "A joey", ["A kit", "A cub"]],
    ["What is the fastest animal on land?", "The cheetah", ["The lion", "The horse"]],
    ["What is the biggest animal that has ever lived?", "The blue whale", ["T. rex", "The elephant"]],
    ["How many hearts does an octopus have?", "3", ["1", "8"]],
    ["What do you call a group of lions?", "A pride", ["A pack", "A herd"]],
    ["What do giant pandas mostly eat?", "Bamboo", ["Fish", "Honey"]],
    ["Which tiny bird can fly backwards?", "The hummingbird", ["The robin", "The wren"]],
    ["What is the closest star to Earth?", "The Sun", ["The North Star", "Sirius"]]
  ]},
  gk3: { name: "Everyday Genius", q: [
    ["What colour do you get if you mix blue and yellow?", "Green", ["Purple", "Orange"]],
    ["How many minutes are there in two hours?", "120", ["100", "200"]],
    ["How many bones does an adult human have?", "206", ["106", "406"]],
    ["Which planet is known as the Red Planet?", "Mars", ["Jupiter", "Venus"]],
    ["Who painted the Mona Lisa?", "Leonardo da Vinci", ["Vincent van Gogh", "Pablo Picasso"]],
    ["How many sides does a hexagon have?", "6", ["5", "8"]],
    ["What money do people use in Japan?", "Yen", ["Dollars", "Rupees"]],
    ["What is the main ingredient in guacamole?", "Avocado", ["Cucumber", "Peas"]],
    ["Who was the first person to walk on the Moon?", "Neil Armstrong", ["Buzz Aldrin", "Tim Peake"]],
    ["How many squares are on a chessboard?", "64", ["48", "100"]]
  ]},
  mus1: { name: "Who Sang It?", q: [
    ["Who sang Dancing Queen?", "ABBA", ["Blondie", "The Bee Gees"]],
    ["Who sang Bohemian Rhapsody?", "Queen", ["The Rolling Stones", "Pink Floyd"]],
    ["Who sang Shape of You?", "Ed Sheeran", ["Sam Smith", "Harry Styles"]],
    ["Who sang Rolling in the Deep?", "Adele", ["Amy Winehouse", "Duffy"]],
    ["Who sang Shake It Off?", "Taylor Swift", ["Katy Perry", "Ariana Grande"]],
    ["Who sang Thriller?", "Michael Jackson", ["Prince", "Stevie Wonder"]],
    ["Who sang Hey Jude?", "The Beatles", ["The Kinks", "The Beach Boys"]],
    ["Who sang Wannabe?", "The Spice Girls", ["Girls Aloud", "Little Mix"]],
    ["Who sang Angels?", "Robbie Williams", ["Gary Barlow", "George Michael"]],
    ["Who sang Levitating?", "Dua Lipa", ["Rihanna", "Billie Eilish"]]
  ]},
  mus2: { name: "Christmas Songs", q: [
    ["Who sang All I Want for Christmas Is You?", "Mariah Carey", ["Whitney Houston", "Celine Dion"]],
    ["Who sang Last Christmas?", "Wham!", ["Take That", "Duran Duran"]],
    ["Who sang Merry Xmas Everybody?", "Slade", ["Mud", "Status Quo"]],
    ["Who sang I Wish It Could Be Christmas Everyday?", "Wizzard", ["Slade", "T. Rex"]],
    ["Which singer made White Christmas famous?", "Bing Crosby", ["Elvis Presley", "Cliff Richard"]],
    ["Who sang Fairytale of New York with Kirsty MacColl?", "The Pogues", ["The Dubliners", "U2"]],
    ["Who sang Rockin' Around the Christmas Tree in 1958?", "Brenda Lee", ["Dolly Parton", "Cilla Black"]],
    ["Who sang Driving Home for Christmas?", "Chris Rea", ["Rod Stewart", "Phil Collins"]],
    ["Which boy band had a Christmas number one with Stay Another Day?", "East 17", ["Boyzone", "Westlife"]],
    ["Which group of stars sang Do They Know It's Christmas?", "Band Aid", ["The Traveling Wilburys", "Steps"]]
  ]},
  mus3: { name: "Music Mix", q: [
    ["How many strings does a normal guitar have?", "6", ["4", "8"]],
    ["Which Disney film has the song Let It Go?", "Frozen", ["Moana", "Tangled"]],
    ["Which musical has Danny and Sandy in it?", "Grease", ["Hairspray", "Mamma Mia!"]],
    ["Which instrument is Elton John famous for playing?", "Piano", ["Guitar", "Drums"]],
    ["Which country does ABBA come from?", "Sweden", ["Norway", "Germany"]],
    ["Which city did The Beatles come from?", "Liverpool", ["Manchester", "London"]],
    ["Which musical has the song Defying Gravity?", "Wicked", ["Matilda", "Cats"]],
    ["Who is known as the King of Rock and Roll?", "Elvis Presley", ["Chuck Berry", "Buddy Holly"]],
    ["How many members did One Direction start with?", "5", ["4", "6"]],
    ["How many keys does a full-size piano have?", "88", ["66", "100"]]
  ]},

  friends: { name: "Friends", icon: "☕", q: [
    ["What is the name of the coffee shop in Friends?", "Central Perk", ["Coffee Central", "The Daily Grind"]],
    ["What does Ross study for his job?", "Dinosaurs", ["Stars", "Insects"], "He is a palaeontologist."],
    ["What is Phoebe's most famous song?", "Smelly Cat", ["Sleepy Dog", "Lazy Cow"]],
    ["What is Joey's famous chat-up line?", "How you doin'?", ["Hey there, you", "Want some pizza?"]],
    ["What is Monica's job?", "Chef", ["Teacher", "Nurse"]],
    ["Who is Ross's sister?", "Monica", ["Rachel", "Phoebe"]],
    ["Which city do they live in?", "New York", ["Boston", "Chicago"]],
    ["What is Chandler's surname?", "Bing", ["Green", "Geller"]],
    ["What does Joey never share?", "Food", ["Clothes", "Secrets"]],
    ["How many times does Ross get divorced in the show?", "3", ["1", "5"]]
  ]},
  got: { name: "Game of Thrones", icon: "🐉", q: [
    ["What is the famous throne made of?", "Swords", ["Gold", "Bones"]],
    ["Which animal is on the Stark family badge?", "A wolf (direwolf)", ["A bear", "A stag"]],
    ["Which family says \"Winter is coming\"?", "The Starks", ["The Lannisters", "The Tyrells"]],
    ["Which creatures does Daenerys raise?", "Dragons", ["Wolves", "Lions"]],
    ["Which animal is on the Lannister family badge?", "A lion", ["A snake", "An eagle"]],
    ["What is the name of Jon Snow's wolf?", "Ghost", ["Shadow", "Frost"]],
    ["What is the capital city called?", "King's Landing", ["Winterfell", "Castle Black"]],
    ["What does the Night's Watch guard?", "The Wall", ["The Bridge", "The Gold"]],
    ["What does Arya call her small sword?", "Needle", ["Pin", "Thorn"]],
    ["Who wrote the books?", "George R. R. Martin", ["J. R. R. Tolkien", "Stephen King"]]
  ]},
  tvd: { name: "The Vampire Diaries", icon: "🦇", q: [
    ["Which town is the show set in?", "Mystic Falls", ["Forks", "Sunnydale"]],
    ["What is the surname of brothers Stefan and Damon?", "Salvatore", ["Cullen", "Lockwood"]],
    ["What is Elena's surname?", "Gilbert", ["Forbes", "Bennett"]],
    ["Who plays Elena?", "Nina Dobrev", ["Kristen Stewart", "Lucy Hale"]],
    ["Which plant hurts vampires in the show?", "Vervain", ["Lavender", "Mint"]],
    ["Who looks exactly like Elena?", "Katherine", ["Caroline", "Bonnie"]],
    ["What is Elena's friend Bonnie?", "A witch", ["A werewolf", "A ghost hunter"]],
    ["What do the brothers wear so they can walk in the sun?", "A ring", ["Sunglasses", "A cloak"]],
    ["What does Tyler Lockwood turn into?", "A werewolf", ["A bat", "A zombie"]],
    ["Which spin-off show follows Klaus and his family?", "The Originals", ["Angel", "True Blood"]]
  ]},
  bluey: { name: "Bluey", icon: "🐶", q: [
    ["What is the name of Bluey's little sister?", "Bingo", ["Muffin", "Socks"]],
    ["What is Bluey's dad called?", "Bandit", ["Stripe", "Lucky"]],
    ["What is Bluey's mum called?", "Chilli", ["Pepper", "Ginger"]],
    ["What kind of dog is Bluey?", "A Blue Heeler", ["A Poodle", "A Husky"]],
    ["Which country does Bluey live in?", "Australia", ["America", "New Zealand"]],
    ["What colour is Bingo?", "Orange (or red)", ["Purple", "Yellow"], "She is a Red Heeler, like her mum."],
    ["What is the family's surname?", "Heeler", ["Barker", "Woof"]],
    ["What is the name of Bluey's loud little cousin?", "Muffin", ["Cupcake", "Biscuit"]],
    ["When Bluey and Bingo dress up as grannies, what are they called?", "Janet and Rita", ["Pat and Sue", "Doris and Mabel"]],
    ["Which Australian city does Bluey live in?", "Brisbane", ["Sydney", "Perth"]]
  ]},
  football: { name: "Football", icon: "⚽", q: [
    ["How many players does each team have on the pitch?", "11", ["9", "15"]],
    ["What colour card sends a player off?", "Red", ["Yellow", "Blue"]],
    ["How long is a normal match, without extra time?", "90 minutes", ["60 minutes", "120 minutes"]],
    ["What is it called when one player scores three goals in a match?", "A hat-trick", null],
    ["Which team plays at Old Trafford?", "Manchester United", ["Manchester City", "Everton"]],
    ["Which team plays at Anfield?", "Liverpool", ["Leeds United", "Aston Villa"]],
    ["What is the England women's team nicknamed?", "The Lionesses", ["The Roses", "The Queens"]],
    ["Which country was Cristiano Ronaldo captain of?", "Portugal", ["Spain", "Brazil"]],
    ["Which country won the men's World Cup in 2022?", "Argentina", ["France", "Germany"]],
    ["In which year did the England men's team win the World Cup?", "1966", ["1986", "1946"]]
  ]},
  kpop: { name: "K-pop", icon: "🎤", q: [
    ["What does the K in K-pop stand for?", "Korean", ["Kids", "Karaoke"]],
    ["How many members are in BTS?", "7", ["5", "9"]],
    ["How many members are in BLACKPINK?", "4", ["3", "6"]],
    ["Who sang Gangnam Style?", "PSY", ["RM", "Rain"]],
    ["Which BLACKPINK singer made the hit APT. with Bruno Mars?", "Rosé", ["Lisa", "Jennie"]],
    ["What are BTS fans called?", "ARMY", ["NAVY", "The Squad"]],
    ["Which Netflix film is about a girl group who fight demons?", "KPop Demon Hunters", ["Pop Star Slayers", "Seoul Sisters"]],
    ["Which song from that film was a number one hit?", "Golden", ["Silver", "Diamond"]],
    ["Which BTS hit from 2020 is named after an explosive?", "Dynamite", ["Firework", "Boom"]],
    ["What is the capital city of South Korea?", "Seoul", ["Tokyo", "Beijing"]]
  ]},
  anime: { name: "Anime", icon: "🍥", q: [
    ["Which country does anime come from?", "Japan", ["China", "South Korea"]],
    ["What type of Pokémon is Pikachu?", "Electric", ["Fire", "Water"]],
    ["What are the two main colours of a normal Poké Ball?", "Red and white", ["Blue and yellow", "Green and black"]],
    ["What is Naruto's favourite food?", "Ramen", ["Pizza", "Curry"]],
    ["In One Piece, what kind of hat does Luffy wear?", "A straw hat", ["A top hat", "A beanie"]],
    ["How many Dragon Balls do you need to make a wish?", "7", ["3", "12"]],
    ["Which studio made Spirited Away and My Neighbour Totoro?", "Studio Ghibli", ["Pixar", "DreamWorks"]],
    ["In Sailor Moon, what animal is Luna?", "A cat", ["A rabbit", "An owl"]],
    ["What are Japanese comic books called?", "Manga", ["Origami", "Karaoke"]],
    ["In Demon Slayer, what is Tanjiro's sister called?", "Nezuko", ["Sakura", "Misty"]]
  ]},
  disney: { name: "Disney and Pixar", icon: "🏰", q: [
    ["What is the name of the lion cub in The Lion King?", "Simba", ["Mufasa", "Scar"]],
    ["What is the cowboy in Toy Story called?", "Woody", ["Buzz", "Rex"]],
    ["What kind of fish is Nemo?", "A clownfish", ["A goldfish", "A swordfish"]],
    ["What is Elsa's sister called in Frozen?", "Anna", ["Ariel", "Belle"]],
    ["What is Cinderella's carriage made from?", "A pumpkin", ["A melon", "A teapot"]],
    ["How many dwarfs does Snow White live with?", "7", ["6", "9"]],
    ["In Moana, what is the name of the demigod with the magic hook?", "Maui", ["Tui", "Koa"]],
    ["In Up, what makes the house fly?", "Balloons", ["Wings", "A rocket"]],
    ["In Inside Out, what colour is Anger?", "Red", ["Green", "Blue"]],
    ["What is the family's surname in Encanto?", "Madrigal", ["Rivera", "Garcia"]]
  ]},
  potter: { name: "Harry Potter", icon: "⚡", q: [
    ["What is the name of Harry's school?", "Hogwarts", null],
    ["What kind of animal is Hedwig?", "An owl", ["A cat", "A toad"]],
    ["What shape is Harry's scar?", "A lightning bolt", ["A star", "A moon"]],
    ["Which platform does the Hogwarts train leave from?", "9¾", ["7½", "10¼"]],
    ["Which house is Harry in?", "Gryffindor", ["Slytherin", "Hufflepuff"]],
    ["What is Ron's surname?", "Weasley", ["Malfoy", "Longbottom"]],
    ["Which sport is played on broomsticks?", "Quidditch", null],
    ["What is the name of the friendly half-giant?", "Hagrid", ["Dobby", "Snape"]],
    ["Which animal stands for Slytherin?", "A snake", ["A lion", "A badger"]],
    ["Who wrote the Harry Potter books?", "J. K. Rowling", ["Roald Dahl", "Jacqueline Wilson"]]
  ]},
  gaming: { name: "Video Games", icon: "🎮", q: [
    ["What is Mario's brother called?", "Luigi", ["Wario", "Toad"]],
    ["Which green Minecraft monster explodes?", "A Creeper", ["A Zombie", "A Slime"]],
    ["What kind of animal is Sonic?", "A hedgehog", ["A fox", "A porcupine"]],
    ["What colour is Pac-Man?", "Yellow", ["Red", "Blue"]],
    ["What is the money in Roblox called?", "Robux", ["V-Bucks", "Blox Coins"]],
    ["Which princess does Mario often rescue?", "Princess Peach", ["Princess Zelda", "Princess Lily"]],
    ["Which game has Crewmates and Impostors?", "Among Us", ["Fall Guys", "Rocket League"]],
    ["Which company makes the PlayStation?", "Sony", ["Nintendo", "Microsoft"]],
    ["Which tool do you use to mine diamonds in Minecraft?", "A pickaxe", ["A shovel", "A hoe"]],
    ["How many players start a normal Fortnite Battle Royale match?", "100", ["50", "500"]]
  ]},
  heroes: { name: "Superheroes", icon: "🦸", q: [
    ["What is Spider-Man's real name?", "Peter Parker", ["Clark Kent", "Bruce Wayne"]],
    ["What colour is the Hulk?", "Green", ["Blue", "Red"]],
    ["Which city does Batman protect?", "Gotham City", ["Metropolis", "New York"]],
    ["What weapon is Thor famous for?", "A hammer", ["A sword", "A bow"]],
    ["What makes Superman weak?", "Kryptonite", ["Garlic", "Silver"]],
    ["Who is Batman's sidekick?", "Robin", ["Falcon", "Flash"]],
    ["What does Captain America carry?", "A shield", ["A whip", "A spear"]],
    ["What is Iron Man's real name?", "Tony Stark", ["Steve Rogers", "Bruce Banner"]],
    ["Which country is Black Panther king of?", "Wakanda", ["Asgard", "Atlantis"]],
    ["What does Wonder Woman's lasso make people do?", "Tell the truth", ["Fall asleep", "Dance"]]
  ]},
  telly: { name: "Classic British Telly", icon: "📺", q: [
    ["What is the pub in Coronation Street called?", "The Rovers Return", ["The Queen Vic", "The Woolpack"]],
    ["What is the pub in EastEnders called?", "The Queen Vic", ["The Rovers Return", "The Nag's Head"]],
    ["What is Del Boy's surname in Only Fools and Horses?", "Trotter", ["Boyce", "Fowler"]],
    ["Which seaside town is Fawlty Towers set in?", "Torquay", ["Blackpool", "Brighton"]],
    ["What does Doctor Who travel in?", "The TARDIS", ["A flying car", "A submarine"]],
    ["Who was Eric Morecambe's comedy partner?", "Ernie Wise", ["Ronnie Corbett", "Tommy Cooper"]],
    ["What is the captain called in Dad's Army?", "Captain Mainwaring", ["Captain Pugwash", "Captain Peacock"]],
    ["Which Bake Off judge is famous for his handshake?", "Paul Hollywood", ["Gordon Ramsay", "Jamie Oliver"]],
    ["What do Blue Peter viewers try to earn?", "A badge", ["A mug", "A medal"]],
    ["What trophy do Strictly winners get?", "The Glitterball", ["The Golden Shoe", "The Silver Star"]]
  ]},
  food: { name: "Food and Drink", icon: "🍕", q: [
    ["Which country does pizza come from?", "Italy", ["France", "America"]],
    ["Which dried fruit is made from grapes?", "Raisins", ["Dates", "Prunes"]],
    ["Which bean is chocolate made from?", "The cocoa bean", ["The coffee bean", "The kidney bean"]],
    ["What is hummus made from?", "Chickpeas", ["Potatoes", "Lentils"]],
    ["Which nut is used to make marzipan?", "Almond", ["Walnut", "Peanut"]],
    ["Which cheese is in a Greek salad?", "Feta", ["Cheddar", "Brie"]],
    ["Which meat is traditionally served with Yorkshire puddings?", "Beef", ["Turkey", "Gammon"]],
    ["What is the main fruit in ketchup?", "Tomato", ["Red pepper", "Plum"]],
    ["Which English county is famous for its pasties?", "Cornwall", ["Kent", "Norfolk"]],
    ["Which drink is made from apples and is popular in Somerset?", "Cider", ["Sherry", "Ginger beer"]]
  ]},

  emoji1: { name: "Emoji Films", emoji: true, q: [
    ["🦁👑", "The Lion King"], ["🏠👦😱", "Home Alone"], ["🐟🔍🌊", "Finding Nemo"], ["🎈🏠👴", "Up"],
    ["🕷️🧑", "Spider-Man"], ["🚢🧊💔", "Titanic"], ["🤠🚀🧸", "Toy Story"], ["🍫🏭🎫", "Charlie and the Chocolate Factory (or Willy Wonka)"],
    ["🐀🧑‍🍳🧀", "Ratatouille"], ["🦖🏝️🚙", "Jurassic Park"]
  ]},
  emoji2: { name: "Emoji Christmas Songs", emoji: true, q: [
    ["🔔🔔🔔", "Jingle Bells"], ["🔴👃🦌", "Rudolph the Red-Nosed Reindeer"], ["🤫🌙", "Silent Night"], ["⛄🥶", "Frosty the Snowman"],
    ["🚗🏠🎄", "Driving Home for Christmas"], ["⬜🎄", "White Christmas"], ["👀👩💋🎅", "I Saw Mommy Kissing Santa Claus"], ["🥁👦", "Little Drummer Boy"],
    ["👑👑👑🐫", "We Three Kings"], ["🎅🏙️🔜", "Santa Claus Is Comin' to Town"]
  ]}
};

const QUIZZES = {
  xmas:  { name: "Christmas Quiz", rounds: ["xmas1", "xmas2", "xmas3"], color: "berry", blurb: "Traditions, films and food" },
  gk:    { name: "General Knowledge", rounds: ["gk1", "gk2", "gk3"], color: "sky", blurb: "The world, animals and clever stuff" },
  music: { name: "Music Quiz", rounds: ["mus1", "mus2", "mus3"], color: "gold", blurb: "Hits from every decade" }
};
const TOPICS = ["friends", "got", "tvd", "bluey", "football", "kpop", "anime", "disney", "potter", "gaming", "heroes", "telly", "food"];

const GAMES = {
  emoji:  { name: "Emoji Guess", icon: "🎬", blurb: "Guess it from the little pictures" },
  stand:  { name: "Stand or Sit", icon: "🧍", blurb: "True or false. Last one in wins",
    how: ["Everyone stands up.", "Read the sentence out loud.", "Players stay standing for TRUE, or sit down for FALSE.", "The answer is on your screen. Anyone wrong is out."],
    items: [
      ["Penguins live at the North Pole.", "False", "Almost all wild penguins live in the southern half of the world."],
      ["The unicorn is the national animal of Scotland.", "True"],
      ["A tomato is a fruit.", "True"],
      ["Sharks are mammals.", "False", "Sharks are fish."],
      ["Female reindeer can grow antlers.", "True"],
      ["Goldfish only remember things for three seconds.", "False", "They can remember things for months."],
      ["An octopus has blue blood.", "True"],
      ["You can easily see the Great Wall of China from the Moon.", "False"],
      ["A baby has more bones than an adult.", "True", "Some bones join together as we grow."],
      ["Lightning never strikes the same place twice.", "False"],
      ["The Eiffel Tower gets slightly taller in summer.", "True", "The metal grows a little in the heat."],
      ["Bulls get angry because they see the colour red.", "False", "They cannot see red well. The movement annoys them."],
      ["Venus is hotter than Mercury.", "True"],
      ["Christmas Day only became a public holiday in Scotland in 1958.", "True"],
      ["The Statue of Liberty was a gift from Spain.", "False", "It was a gift from France."],
      ["Carrots can be purple.", "True"]
    ]},
  closest: { name: "Closest Wins", icon: "🎯", blurb: "Guess the number. Nearest gets the point",
    how: ["Read the question out loud.", "Each team says one number.", "The answer is on your screen.", "Tap the team that was closest."],
    items: [
      ["How many gifts are given in total in The Twelve Days of Christmas?", "364"],
      ["How tall is the Eiffel Tower, in metres?", "330"],
      ["How many episodes of Friends were made?", "236"],
      ["In which year did the Titanic sink?", "1912"],
      ["In which year did the first iPhone go on sale?", "2007"],
      ["How many dots are there on two dice, added together?", "42"],
      ["How many minutes are there in one day?", "1,440"],
      ["How many countries are members of the United Nations?", "193"],
      ["How old was Queen Elizabeth II when she died?", "96"],
      ["What is the total age of everyone in this room?", "Add it up together!", "Go round the room and each say your age."]
    ]},
  clues: { name: "Mystery Clues", icon: "🕵️", blurb: "Who or what am I? Guess early for more points",
    how: ["Read out the first clue.", "The first to ring their bell can guess.", "If nobody gets it, tap Next clue.", "Right on clue 1 gets 4 points. On the last clue, 1 point."],
    items: [
      [["I am very old and I travel a lot.", "I only work one night a year.", "I like mince pies.", "I say ho ho ho."], "Father Christmas"],
      [["I came to London from another country.", "I wear a hat and a blue coat.", "I love marmalade.", "I am a bear from Peru."], "Paddington"],
      [["I am a bird, but I cannot fly.", "I am a very good swimmer.", "I look like I am wearing a suit.", "I waddle on the ice."], "A penguin"],
      [["I am a famous singer.", "I was born in 1989.", "My fans are called Swifties.", "My tour was called the Eras Tour."], "Taylor Swift"],
      [["I like to be left alone.", "I live in a swamp.", "My best friend is a donkey.", "I am a big green ogre."], "Shrek"],
      [["I live on the table on Christmas Day.", "You need two people to use me.", "I have a hat and a bad joke inside.", "I go bang."], "A Christmas cracker"],
      [["I was born in 1926.", "I have a very famous voice.", "I have worked on TV for over 70 years.", "I make programmes about nature, like Planet Earth."], "David Attenborough"],
      [["I am made of metal.", "I was finished in 1889.", "I am in Europe.", "I am the most famous tower in Paris."], "The Eiffel Tower"],
      [["I hardly ever speak.", "I drive a small green car.", "I love my teddy bear.", "I once got a turkey stuck on my head."], "Mr Bean"],
      [["I live under the sea.", "I work in a kitchen.", "My best friend is a starfish.", "I live in a pineapple."], "SpongeBob SquarePants"]
    ]},
  charades: { name: "Christmas Charades", icon: "🎭", blurb: "Act it out. No talking", secs: 60,
    how: ["Give the phone to one player.", "They act out the word. No talking.", "Their team shouts out guesses.", "Tap Got it for each right answer. You have 60 seconds."],
    items: ["Wrapping a present", "Building a snowman", "Pulling a cracker", "Santa stuck in a chimney", "Ice skating", "A reindeer", "Carving the turkey", "Decorating the tree", "Falling asleep on the sofa", "Eating a sprout you hate", "Having a snowball fight", "The Grinch", "Singing carols", "Opening a bad present", "A penguin", "An elf making toys", "Hanging up a stocking", "Riding a sleigh", "Putting up the star", "A robin", "Kissing under the mistletoe", "Untangling the lights", "Doing the washing up", "A gingerbread man", "Elsa from Frozen", "Playing football", "Spider-Man", "A dinosaur", "Brushing your teeth", "Taking a selfie", "A melting snowman", "Harry Potter", "Walking the dog in the snow", "Peeling potatoes", "Playing a video game", "A ballet dancer", "Eating too much", "Building toys with no instructions", "A sneaky cat in the tree", "Dancing at a party"] },
  hum: { name: "Hum That Tune", icon: "🎶", blurb: "Hum it. Your team guesses the song", secs: 60,
    how: ["Give the phone to one player.", "They hum the song. No words.", "Their team shouts out guesses.", "Tap Got it for each right answer. You have 60 seconds."],
    items: ["Jingle Bells", "Let It Go", "Last Christmas", "Baby Shark", "Dancing Queen", "Happy Birthday to You", "We Will Rock You", "Rudolph the Red-Nosed Reindeer", "Shake It Off", "Silent Night", "Mamma Mia", "Gangnam Style", "We Wish You a Merry Christmas", "Bohemian Rhapsody", "Twinkle Twinkle Little Star", "Golden (KPop Demon Hunters)", "Sweet Caroline", "Deck the Halls", "The Friends theme tune", "Wannabe", "All I Want for Christmas Is You", "Old MacDonald Had a Farm", "The EastEnders theme tune", "Three Lions", "Hey Jude", "Frosty the Snowman", "Shape of You", "The Bluey theme tune", "Uptown Funk", "The Game of Thrones theme tune", "Merry Xmas Everybody", "Hakuna Matata", "YMCA", "The Harry Potter theme tune", "Away in a Manger", "Dynamite"] },
  name3: { name: "Quick! Name Three", icon: "⏱️", blurb: "Name three things in 10 seconds", secs: 10,
    how: ["Choose one player.", "Read out what they must name, then tap Start.", "They have 10 seconds to say three things.", "Three right answers gets 1 point."],
    items: ["Christmas films", "Things on a Christmas dinner", "Santa's reindeer", "Christmas songs", "Things on a Christmas tree", "Chocolate bars", "Football teams", "Disney films", "Pizza toppings", "Things in a bathroom", "Animals with four legs", "Countries in Europe", "Singers", "Superheroes", "Ice cream flavours", "TV programmes", "Things you wear in the snow", "Pokémon", "Fruits that are not red", "Things that are green", "Characters from Friends", "Board games", "Harry Potter characters", "Things with wheels", "Dog breeds", "Boy bands or girl groups", "Things in a fridge", "Video games", "Kinds of cheese", "Things that fly", "Bluey characters", "Crisp flavours"] }
};
