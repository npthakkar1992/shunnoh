// The Guest of Onam — the practical guide (the plan page).
// Text from "The Guest of Ona1.docx" (guest-of-onam/), section "The Practical Guide", kept as written.
// Inline links: write [text](url) in any string; the page turns it into a link.

export const BEFORE = [
  ["Dates", "Onam shifts every year with the Malayalam calendar. Plan around three dates: Thiruvonam (the main day of Onam), Uthradam (the eve of Thiruvonam), and the Aranmula boat race (fourth day from Thiruvonam)."],
  ["Book early", "Trains sell out weeks ahead, flights get expensive, and homestays near Thrikkakara and Aranmula fill first."],
  ["Reaching Kochi", "Well connected by air, rail and road. The state usually adds extra buses across Kerala during the festival. Skip your own car: festival traffic is heavy. Public transport and two-wheelers move faster."],
  ["Be prepared for the rains", "Though the heavy monsoon is usually over by Onam, medium to light showers would still persist, so carry an umbrella or poncho."],
];

export const NOTES = [
  "The best way to go around Kerala would be by bus. It is not just budget-friendly and easily accessible but also experiential: those wide-open shutter-like windows, amidst the local crowd, help you build a real connection with the state. The conductor would know you are not a local, and would switch to English or Hindi, easing you in while guiding you to the closest stop to your destination and the way forward. Strangers on the road wave and smile so warmly you wonder if it is meant for someone they know. The greenery and backwater bridges never leave, and the high seats give you an even better view. The scene keeps shifting from nature to a showcase of grand bungalows as if they are competing against each other, where picking one is clearly not easy.",
  "To navigate to the remote areas, specifically in odd hours, like the bund roads, village streets and morning fish cultivation, it is best on a two-wheeler.",
  "The people would definitely win your heart. From going the extra mile to communicate the correct directions, to handing you tokens for meals at temples, to telling you stories about the villages while you kayak. All of it while trying their best to communicate with you in the language you would understand. Something as mere as me forgetting an umbrella in one of the metro stations was also communicated through stations and kept safe.",
  "At main events like the sadya on Thiruvonam at Thrikkakara temple or the boat race in Aranmula, it can get overwhelmingly crowded and sometimes messy. Be prepared to stand in the queue for about 2 hours. Wherever sadya is served to the masses as seva, a token is needed even if it is free, so get it in advance.",
  "Most of the locals attend these events dressed up, specifically in their white and golden attire. If you would want to enjoy it like a local, being one amongst them, I would suggest treating yourself to one of these. I did, and it was a core memory of the trip.",
  "Many eateries and shops might be closed on major event days like Thiruvonam or Uthrittathi (the boat race day in Aranmula), so plan your itinerary well. We missed out on a restaurant that we had saved for the Thiruvonam meal and also on the Aranmula kannadi making.",
];

export const GLANCE = {
  head: ["Stop", "Time needed", "Best moment", "Key meal"],
  rows: [
    ["Fort Kochi, Mattancherry", "1 to 2 days", "Golden hour", "Paragon, Fort Kochi"],
    ["Ernakulam", "2 to 3 days", "Onam eve, brunch by the backwaters", "Temple feast; The Backwaters, Chathamma, Kochi"],
    ["Vaikom", "1 day", "Noon closing for the temple and golden hour for kayaking", "Annadanam"],
    ["Changanassery", "1 night", "Dawn at the fields", "Early dosa"],
    ["Aranmula", "2 days", "Ghat eve, then race", "Vallasadya"],
  ],
};

export type Item = string | [string, string];   // plain text, or [label, text]
export type Stop = { name: string; info: [string, string][]; eat?: Item[]; cost: Item[]; good: { head?: string; items: Item[] }[] };
export type Part = { day: { d: string; paras: string[]; note?: string }[]; stop: Stop };
// A phase can cover more than one stop: "cont" marks a second part that belongs to the phase before it.
export type Phase = Part & { id: string; num: string; title: string; days: string; place: string; cont?: boolean };

export const PHASES: Phase[] = [
  {
    id: "phase-1", num: "I", title: "Kochi and Nearby", days: "Days 1–3", place: "Fort Kochi, Mattancherry and the Islands of Kochi",
    day: [
      { d: "Day 1", paras: ["Four days prior to Thiruvonam; land in Kochi by morning, have your lunch at any traditional restaurant and head to Fort Kochi. By the time you reach Fort Kochi, it would be late afternoon to late evening. Explore the neighbourhoods in the golden hour, have some tea/coffee and snacks from somewhere on Princess Street. And watch the town glide into darkness while the warm lights glow over the streets and restaurants, relax, have dinner and rest for the night."] },
      { d: "Day 2", paras: [
        "Start early, the fishing culture is really vibrant here, but it begins in the dark, so leave by 4:30-5:00 in the morning and head to the narrow backwaters, where local fishermen pick up their nets while huge Chinese nets come into action on the other side.",
        "As the morning light shows, head to Fort Kochi beach and promenade; huge fishing vessels go out for the catch, and the Chinese nets keep going up and down, at least 200-300 times a day. Do not miss the small cannon sticking out of a weathered wall. It might look harmless and you might question its purpose, but it is Fort Emmanuel, the first Portuguese fort built in India.",
        "By 7-7:30 you would be done, and the fish market just next to the dock would be all active and loaded with the freshest catch of the day. A little ahead is the water metro station, and opposite it is Achukka's Tea Shop (thattukada), a local breakfast cart with a twist, serving regular vadas with chicken, beef or mutton curries. After freshening up, explore the churches: St. Francis, which holds the empty grave of Vasco da Gama, and Santa Cruz Cathedral Basilica. Have a look at the weathered Dutch cemetery behind St. Francis and then head to the Indian Naval Maritime Museum.",
        "Then head towards Jew Town and aim to reach by 1 or 2 in the afternoon, which gives you enough time to explore the Mattancherry Palace and the Paradesi Synagogue, with time in hand for the streets and shops.",
        "On the way from Fort Kochi, have lunch at Kayees, a plate of traditional Kochi-style biryani, and then head to the museum, the Mattancherry Palace, as the synagogue has a midday break. It holds the history not just of the place but of the whole of Kerala.",
        "Next, move to the Paradesi Synagogue, the oldest active synagogue in India. Look out for the tiles you would be walking on; they are ages-old Chinese hand-painted tiles, each different from the other. Notice the clock tower with three faces, in Malayalam, Hebrew and Latin, owing to the history of the place. Do not miss the synagogue's museum, mainly about the history of the place and Jews in general, and their journey in India. Watch out for the gold crown of the royals and the copper plates they gave the Jews as permission to trade.",
        "As the sun softens, the lanes lined with antique shops look irresistibly good. Walk into one and you would be amazed by the hidden layers and corridors, all filled with antiques, each piece having a history and telling a story. After a cup of coffee and snacks once the sun has set, head back to Fort Kochi.",
      ] },
      { d: "Day 3", note: "You can also extend your stay in Fort Kochi, where you have better options, and do the Day 3 trail from there.", paras: [
        "Leave the hotel by 7-7:30 in the morning for some picture-perfect shots of Princess Street; it is the best time, as the crowds are thinner and the soft sunlight is perfect for the graffiti walls to shine. Check out from Fort Kochi and check in at a stay in Ernakulam.",
        "Book a new scooter and head towards the secluded Islands of Kochi. Starting from Chathamma, explore the bund roads, farms, palms and mangroves. Here the backwaters become an effortless part of the scenery. Have a lazy brunch or lunch at The Backwaters, watching their sails drift. Leave by late afternoon to explore the island of Kumbalangi, where kayaking through the mangroves is also an option, though it might get a little crowded. Kayaking is closed during mid-day, so plan around 4-5 PM once it starts and the sun softens.",
        "Head back to the city and plan some shopping for the evening. Thiruvonam is in two days, the designs are updated, and you would see the locals shopping too. Each purchase ending with a ‘Happy Onam’. Return to the hotel and rest.",
      ] },
    ],
    stop: {
      name: "Fort Kochi, Mattancherry and Islands of Kochi",
      info: [
        ["Getting there", "By ferry or by road over the bridge from Ernakulam. The water metro is the scenic way in and the one the trail uses."],
        ["Getting around", "Best to rent a two-wheeler for the narrow lanes and dawn expeditions. Many hostels and hotels provide scooters on rent to guests, and there are other rental shops too. One can also opt for local autos that are widely available. Mattancherry and Jew Town are just a short ride away."],
        ["Stay", "Hostels, mid-range homestays and hotels. Staying in the old quarter lets you catch the fishing docks at dawn and the late-night walks, which a day trip misses."],
      ],
      cost: [["Stay (budget to mid-range)", "₹500-₹700 per hostel bed, ₹1,500-₹3,000 for hotel rooms"], ["Travel", "₹500-₹600 per day scooter rental, ₹50 for a one-way water metro ride to Fort Kochi"], ["Food", "Approx. ₹200-₹800 per head per meal"]],
      eat: [
        ["Paragon, Fort Kochi", "Biryani and authentic Kerala curries. Signature dish: the tangy and creamy mango fish curry with appam."],
        ["Kashi Art Cafe, Fort Kochi", "Go for the art and the vibe, specifically in the morning when it is relatively empty. The ambience is amazing and there is a wide range of options for food and coffee, but it can seem a little overpriced."],
        ["Francis, Fort Kochi", "Plan around the weekend for their live band and the electric vibe. Try their classic pork sausages with chilled beer. Look out for the quantity while ordering; it is usually a lot."],
        ["Achukka’s Tea Shop (thattukada), opposite the water metro station, Fort Kochi", "Go there for an unusual combination of medu vadas served with chicken, beef or mutton curries. Also, it is one of the few eateries that open really early."],
        ["Kayees, on the way to Jew Town from Fort Kochi", "Classic Kochi-style biryani at a no-frills eatery that has been running for over 75 years. Mutton is the speciality, alongside chicken, fish, prawn and beef. Walk-in only, no reservations; expect a short wait at peak hours."],
        ["Mocha Art Café, Jew Town", "It is an art-filled heritage setting with a wide range of options for food and coffee. A little pricey but still one of the best in the Jew Town area."],
        ["The Backwaters, Kochi, Chathamma Island", "Order whatever, the food is good and the ambience is exceptional. You can book activities like sailing and motor boating, or just sit under the canopy of trees and watch the sails drift. Easily one of the best meals you’ll remember from the trip."],
      ],
      good: [{ items: [
        ["Chinese nets", "The catch from these nets is surprisingly low; many of them now rely on tourism more than on the catch, and you might be approached by them to lift up the net in exchange for a fee."],
        ["Princess Street, Fort Kochi", "Best experienced during early morning or evening hours, for the walls and lanes at golden hour."],
        ["Jew Town", "Best during late afternoon, when the godowns and shops are still open but the heat has eased, and later the lanes turn to sunset with the antique shops coming to life."],
        ["Paradesi Synagogue", "Timings: Sunday to Thursday, 10 AM to 6 PM (with midday break from 12 PM to 3 PM). Friday: Half day, and Saturday: Closed. Check for other Jewish holidays as well."],
        ["Mattancherry Palace", "Timings: 10 AM to 5 PM; closed on Fridays. Check that your Jew Town day falls on a day when both the synagogue and the palace are open."],
        ["Backwater-facing resorts", "Many of these resorts and restaurants might be explicitly catering to only sadya meals or hosting Onam parties during this time, especially on the weekends. It is also the wedding season, so many venues might be booked for destination weddings. Check before you plan for a meal."],
      ] }],
    },
  },
  {
    id: "phase-2", num: "II", title: "The Thiruvonam", days: "Days 4–5", place: "Thrikkakara temple (where Onam began) and Ernakulam",
    day: [
      { d: "Day 4", paras: ["Explore Ernakulam in the first half of the day: the Hill Palace, the Kerala Folklore Museum, Marine Drive and some grand churches. For the second half, head to the Thrikkakara temple, ideally by 4 or 5 in the evening to witness the elephant march, followed by instrumental music that goes on till night. On the stage behind the procession, performances recreate the Onam story. Check if you can view the whole kitchen in action, and whether you can volunteer. The functions go on till midnight."] },
      { d: "Day 5", paras: [
        "Onam day; go to Thrikkakara temple in the morning. The tokens for the meals (free, but still required) are distributed on the day of the feast itself, so head early before they get over. The temple opens at 5, and so do the prayers and rituals. Lunch starts by 11 AM and is usually served till 3-4 PM. It's better to have it early, when the waiting is less; during lunch hours, the wait is easily more than 2 hours.",
        "Post the lunch, in the evening, check out the LuLu Mall and local restaurants. Everyone would have stepped out after celebrating Onam at home during the day. A few restaurants would be closed while the others would have long waits. The mall would be crowded with performances going on; it's like Diwali here, but without the crackers.",
      ] },
    ],
    stop: {
      name: "Thrikkakara temple (where Onam began) and Ernakulam",
      info: [
        ["Getting around", "Autos, rented vehicles, app-based cabs, local buses or the Kochi metro."],
        ["Stay", "Various options are available across all price ranges, but prefer to stay near Thrikkakara on the eve of Thiruvonam."],
      ],
      eat: [
        ["The Onam feast, Thrikkakara temple", "Lunch on Thiruvonam. It is served for hours, until the last vessel is scraped clean."],
        ["Saravana Bhavan, Ernakulam", "Though a multi-cuisine restaurant, their meals and sadya are very close to the authentic ones you make at home, simple yet delicious."],
      ],
      cost: [["Stay (budget to mid-range)", "₹500-₹700 per hostel bed, ₹2,200-₹3,500 for hotel rooms near the temple"], ["Travel", "₹500-₹600 per day scooter rental, ₹10-₹60 for single-journey metro tickets"], ["Food", "Approx. ₹200-₹1,000 per head per meal, ₹400-₹700 for sadya per person"]],
      good: [{ items: [
        "Two moments matter most: the eve (elephants, musical instrument jamming, lamps, the Mahabali corner) and the massive feast the next day.",
        "Almost all restaurants run sadya menus during Onam, but only at lunch, roughly 12:30 to 3:30 PM. Book ahead if you want a sit-down one.",
      ] }],
    },
  },
  {
    id: "phase-3", num: "III", title: "The quiet water", days: "Days 6–7", place: "Vaikom and the Changanassery water lilies",
    day: [
      { d: "Day 6", paras: [
        "Check out and head towards Vaikom in the morning. If travelling by bus, you would easily get one from Vytilla every 15-20 minutes, and the journey takes about an hour. The bus stand is walking distance from the temple. Arrive before noon, as the temple closes at around 12 PM. Visit the shrine (there might be a queue), then wait for the temple closing, an interesting old ritual they perform 3 times a day.",
        "After the closing, head for the annadanam, the prasad of the temple, which will be your lunch for the day. After that, make your way to the kayaking spot. You can get a bus to it, or book a local auto; app-based cabs might be difficult to get. If you take a bus, the stop is about 600-700 metres from the kayaking spot.",
        "Make sure to reach the kayaking spot by 3, 3:30 at the latest. Kayaking stops by 6 PM and the session itself is about 2.5 hours, so make the most of it. Post the kayaking session, head to the main bus stop of Vaikom and then on to Changanassery.",
      ] },
    ],
    stop: {
      name: "Vaikom",
      info: [
        ["Getting there", "Take a KSRTC bus from Vytilla (one of Kochi’s main bus stands) to Vaikom, or drive, or book an intercity cab from Kochi."],
        ["Getting around", "Local buses, autos and rented vehicles. Do not rely on app-based cabs."],
        ["Stay", "The temple and kayaking both fit into one day, so a stay is not required. But if time allows, a relaxing, nature-oriented homestay or resort in Kumarakom (about 20 km from the temple) makes a good add-on."],
        ["Eat", "Daily annadanam at the temple, served after the noon temple closing."],
      ],
      cost: [["Stay (mid-range)", "Skip it or ₹4,000-₹7,000 for semi-luxury homestays/resort rooms"], ["Travel", "₹50-₹150 single-journey bus, ₹1,200-₹2,000 for intercity cabs from Kochi"], ["Food", "Approx. ₹200-₹800 per head per meal"], ["Activity", "₹600 per head (minimum of 2 people required to book)"]],
      good: [
        { head: "Temple", items: [
          "Temple timings are from 4:30 AM to 8:00 PM, with midday break from 12 PM to 5 PM.",
          "Men enter bare-chested. Everyone should dress modestly, in traditional or full-length clothes.",
          "Photography inside the sanctum is not allowed.",
          "Arrive by noon to catch the closing ritual and the meal.",
          "Enquire about the annadanam tokens the moment you reach the temple. It is free for everyone, yet a token is required. If you don't have one, you'll be allowed in the second batch. The only issue is that the meals run only till the food lasts, so a few of the items might get over for the second or the third batch, if there are batches at all.",
        ] },
        { head: "Kayaking with Kizhakku Kayaking", items: [
          "Sessions last about 2.5 hours.",
          "Single kayaks suit the narrow village canals; doubles suit open water.",
          "Book the afternoon slot for golden hour and reach by 3 PM. Paddling stops by 6 PM, so call the operator in advance to check availability.",
          "Your clothes can get soaked, so carry a dry set.",
        ] },
      ],
    },
  },
  {
    id: "phase-3b", num: "", title: "", days: "", place: "", cont: true,
    day: [
      { d: "Day 7", paras: [
        "Early morning, head to the Paral bund for water lilies. You can walk the 4 km each way, or rent a scooter. As you will reach Changanassery late the night before, check online rental services and book in advance. The fields are nearly empty at that hour, so you will mostly have to book a private boat; a fair price is ₹300-₹500, depending on ride time and distance covered.",
        "After the boat ride, have a hot plate of breakfast in the city centre. Check out, then start your journey to Aranmula.",
        "You will reach Aranmula by late afternoon. Use the day to rest, or visit the small home factories of Aranmula kannadi and learn how the mirrors are made.",
      ] },
    ],
    stop: {
      name: "Changanassery water lilies",
      info: [
        ["Getting there", "Take a bus from Vaikom to Kottayam, then a local bus from Kottayam to Changanassery."],
        ["Stay", "Book a night in the town centre. It is bustling, and rooms are easy to find. Options are basic, but it is only for one night."],
        ["Getting to the lilies", "The fields at Paral bund are about 4 km from the centre, and no autos run before dawn. Book a two-wheeler online in advance, or walk (roughly an hour) through the wholesale market and a dark marsh road. Avoid walking alone."],
        ["Eat", "An early dosa or idli at a small eatery in the town centre after the boat ride, when the town is just waking up."],
      ],
      cost: [["Stay (budget)", "₹2,000-₹3,000 for a hotel room"], ["Travel", "₹600-₹750 per day scooter rental, ₹100-₹300 for single journey bus from Vaikom"], ["Food", "Approx. ₹200-₹500 per head per meal"], ["Activity", "₹400 for a private canoe, for 20-30 mins"]],
      good: [{ items: [
        "If you are heading straight from Vaikom after kayaking, catch a bus from Vaikom bus stand by 7 to 8 PM. You will reach Changanassery by 10:30 to 11 PM, so book your room, and a scooter for the next morning, in advance.",
        "The lilies open in the dark and fold shut by 8 or 9 AM.",
        "Carry a torch and wear closed shoes. Plan to leave the hotel in darkness.",
        "The lilies are a weed that grows on the rice fields during the monsoon, until the water is pumped out. July to September are the only months you can see the fields filled with lilies.",
        "Two days are enough for Aranmula. But the boat race falls on Day 9, so spend the extra day in Aranmula, or add a day in Kumarakom or Vaikom.",
      ] }],
    },
  },
  {
    id: "phase-4", num: "IV", title: "Where Onam celebrations end", days: "Days 7–9", place: "Aranmula",
    day: [
      { d: "Day 8", paras: [
        "Head towards the Parthasarathy temple and be there by 10 to 11 AM, with the ticket for the vallasadya. First pay your respects at the inner sanctum, which will most likely have a queue, as it is the day before the boat race. Many families, all dressed up, wait to host and welcome their vallasadya crew. It is a sacred offering people here make to Lord Parthasarathy (Krishna), either to fulfil a vow after their prayers have been answered, or to seek blessings for major life milestones.",
        "After visiting the shrine, head to the bank, where the snake boats (palliyodams) arrive one after the other, singing and clapping, while the hosting families receive and welcome them. It is one of the crucial parts of the vallasadya.",
        "After the arrival, the groups perform rituals and the temple courtyard fills up. Soon after, the first batch of the vallasadya starts. Be mindful of the slot and timing on your ticket, and reach the hall or dedicated area in advance. It is an elaborate meal of 60+ items, which starts and ends with a prayer. Enjoy the meal.",
        "After the meal, head back to your stay if you have already seen the Aranmula kannadi being made. If not, walk into one of the lanes near the temple to see the process.",
      ] },
      { d: "Day 9", paras: [
        "Check out of your stay, leave your bags at the reception and head directly to the finishing spot. The town is barricaded for chief guests, so a bus or auto might drop you far away, and you will have to walk the rest of the way. There are temporary stands to sit and watch the race.",
        "Get to the shaded stands next to the VIP pavilion well in advance. The race starts at 1-2 PM, but aim to be seated by 11 AM to 12 PM at the latest, as it gets crowded later.",
        "You will see the oarsmen singing, praying and decorating their boats as they prepare for the afternoon. It is a cultural boat race between about 50 palliyodams, each representing a village on the bank of the Pamba river linked to the temple, sailed and sung by its own villagers, not professionals. The programme begins around 1 to 1:30 PM with the national anthem and a tribute to Kerala's cultures, followed by the race at 2 to 2:30 PM, which usually goes on till it gets dark, around 6:30 to 7 PM. Enjoy the race, collect your bags, then head for Chengannur for your departure.",
        "Chengannur is the nearest railway station and main bus hub from Aranmula, so use it for your return journey. From there you can take a train, or more easily a bus, to cities like Kochi and Trivandrum, and fly from there. Chengannur also has direct overnight buses to Bengaluru. Otherwise, book an intercity cab to your destination.",
      ] },
    ],
    stop: {
      name: "Aranmula",
      info: [
        ["Getting there", "Take a bus from Changanassery to Chengannur, then a local bus to Aranmula. Long-distance buses to Kochi, Bengaluru, Alappuzha and other cities leave from Chengannur, so onward travel is easy."],
        ["Getting around", "Local buses and autos."],
        ["Stay", "Homestays near the temple fill fast around the race. Kozhencherry is the usual fallback, with a good spread of stays a few kilometres from the temple."],
      ],
      eat: [
        ["The vallasadya", "Served at lunch through a season of about two months that spans Onam."],
        ["St George Gourmet, Kozhencherry", "A bakery and all-in-one restaurant with a wide menu and good food."],
      ],
      cost: [["Stay (budget to mid-range)", "₹1,500-₹3,000 for hotel rooms"], ["Travel", "₹20-₹50 for single-journey bus tickets"], ["Food", "Approx. ₹200-₹800 per head per meal, ₹300 for vallasadya per person"], ["Activity", "The race and a place on the stand are both completely free, but they get crowded early."]],
      good: [{ items: [
        ["Day before", "Many snake boats arrive for their vallasadya, and the temple is decorated and lit. It is lively without being as crowded as on Janmashtami (Ashtami Rohini). One of the best days to experience the vallasadya."],
        ["Vallasadya", "You need to buy tickets online in advance. They sell out fast, especially on such dates. You can book yours from [aranmulaboatrace.com](https://aranmulaboatrace.com/vallasadya-booking). Though I managed to get a paid token at the temple on the same day, it is always recommended to get yours in advance."],
        ["Pro tip", "If you fail to get one and still wish for a token at the very last moment, your best bet is to ask the policemen around and tell them how far you have come. If there is a possibility, they may help you out."],
        ["Aranmula kannadi", "Do not miss an Aranmula kannadi workshop in the lanes behind the temple while the craftsmen are working. The workshops usually close by the time you finish the vallasadya, as the next day is a big day for them, so visit either before the vallasadya or earlier, on Day 7."],
        ["Race day", "Carry food, water, a hat and sunscreen. Shade is limited to a temporary shed that fills quickly. There are no restaurants nearby, only stalls, and if you leave, you will not get your seat back."],
      ] }],
    },
  },
];

// The phases with their parts gathered (Phase III has Vaikom, then the lilies).
export const GROUPS = PHASES.reduce<(Phase & { parts: Part[] })[]>((out, p) => {
  if (p.cont && out.length) out[out.length - 1].parts.push(p);
  else out.push({ ...p, parts: [p] });
  return out;
}, []);
