const Database = {
  states: [
    {
      id: 1,
      name: "Maharashtra",
      type: "State",
      places: ["Mumbai", "Pune", "Ajanta Caves", "Lonavala"],
      image:
        "https://images.unsplash.com/photo-1569758267239-d08deb78bb1a?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "Goa",
      type: "State",
      places: ["Baga Beach", "Calangute", "Fort Aguada"],
      image: "https://cdn.wallpapersafari.com/25/43/shVYSl.jpg",
    },
    {
      id: 3,
      name: "Rajasthan",
      type: "State",
      places: ["Jaipur", "Udaipur", "Jaisalmer", "Jodhpur"],
      image: "https://www.travin.in/upload/blog/rajasthan-tourism-places.jpg",
    },
    {
      id: 4,
      name: "Kerala",
      type: "State",
      places: ["Munnar", "Alleppey", "Kochi"],
      image:
        "https://t4.ftcdn.net/jpg/01/64/62/13/360_F_164621341_vA1ZtJNeXpctAy7ASvEMtl5R6RG1pzOa.jpg",
    },
    {
      id: 5,
      name: "Karnataka",
      type: "State",
      places: ["Bangalore", "Mysore", "Coorg"],
      image:
        "https://cdn.guidetour.in/wp-content/uploads/2020/12/Royal-Mysore-Walks.jpg",
    },
    {
      id: 6,
      name: "Tamil Nadu",
      type: "State",
      places: ["Chennai", "Rameswaram", "Ooty", "Madurai"],
      image:
        "https://www.daiwikhotels.com/wp-content/uploads/2024/09/Dhanushkodi.jpg",
    },
    {
      id: 7,
      name: "Uttar Pradesh",
      type: "State",
      places: ["Agra", "Varanasi", "Lucknow"],
      image:
        "https://s7ap1.scene7.com/is/image/incredibleindia/dashashwamedh-ghat-varanasi-uttar-pradesh-city-hero?qlt=82&ts=1726649273578",
    },
    {
      id: 8,
      name: "Himachal Pradesh",
      type: "State",
      places: ["Manali", "Shimla", "Dharamshala"],
      image:
        "https://t4.ftcdn.net/jpg/02/57/91/21/360_F_257912197_ySuBhefKYPQIZNa3xeGiObLpgYBnH9U5.jpg",
    },
    {
      id: 9,
      name: "Delhi",
      type: "UT",
      places: ["Red Fort", "India Gate", "Qutub Minar"],
      image:
        "https://static.toiimg.com/thumb/116693921/red-fort.jpg?width=1200&height=900",
    },
    {
      id: 10,
      name: "Jammu & Kashmir",
      type: "UT",
      places: ["Srinagar", "Gulmarg", "Pahalgam"],
      image:
        "https://images.moneycontrol.com/static-mcnews/2024/08/20240816075751_Jammu-and-Kashmir-Election-2024.jpg?impolicy=website&width=1600&height=900",
    },
    {
      id: 11,
      name: "Gujarat",
      type: "state",
      places: ["Statue of Unity", "Sabarmati Ashram", "Dwarkadhish Temple"],
      image:
        "https://thehawk.sgp1.cdn.digitaloceanspaces.com/0b21d5b3-3117-4519-a565-d340ca5ace44/gujarat-tourism-47a61d6c-dc17-4e2d-aedc-d9dd578da27f.jpg",
    },
    {
      id: 12,
      name: "Uttrakhand",
      type: "State",
      places: ["Nainital", "Rishikesh", "Haridwar", "kedarnath"],
      image:
        "https://images.pexels.com/photos/5643832/pexels-photo-5643832.jpeg",
    },
  ],

  statepage: [
    {
      id: 1,
      name: "Maharashtra",
      description: "Explore forts, caves, beaches, wildlife and hill stations.",
      banner:
        "https://www.transindiatravels.com/wp-content/uploads/mumbai-3.jpg",

      videos: [
        "https://www.pexels.com/download/video/28002609/",
        "https://www.pexels.com/download/video/4460336/",
        "https://www.pexels.com/download/video/30214834/",
        "https://www.pexels.com/download/video/33596615/",
        "https://www.pexels.com/download/video/27813480/",
      ],

      places: [
        {
          id: 101,
          name: "Mumbai",
          category: "City",
          rating: 4.8,
          location: "Mumbai",
          image:
            "https://www.savaari.com/blog/wp-content/uploads/2021/12/1024px-Mumbai_Aug_2018_43397784544-1024x761.jpg",
          description:
            "Mumbai is the financial capital of India famous for beaches, nightlife and Bollywood.",

          about:
            "Mumbai offers iconic landmarks, luxury lifestyle, sea views, shopping streets and amazing street food experiences.",

          bestTime: "October to February",

          price: "₹3000 - ₹15000",

          famousFor: [
            "Marine Drive",
            "Gateway of India",
            "Bollywood",
            "Street Food",
          ],

          highlights: ["Sea View", "Nightlife", "Shopping", "Luxury Hotels"],
          map: "https://maps.google.com/?q=Mumbai",
        },
        {
          id: 102,
          name: "Ajanta Caves",
          category: "Heritage",
          rating: 4.9,
          location: "Chhatrapati Sambhajinagar",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/ajanta-caves-chhatrapati-sambhaji-nagar-maharashtra-attr-hero-1?qlt=82&ts=1727010611256",
          about:
            "Ajanta Caves are world-famous ancient Buddhist caves known for stunning rock-cut architecture, paintings and historical significance dating back to the 2nd century BCE.",

          bestTime: "November to March",

          price: "₹1000 - ₹5000",

          famousFor: [
            "Ancient Buddhist Paintings",
            "Rock Cut Architecture",
            "UNESCO World Heritage Site",
            "Historic Sculptures",
          ],

          highlights: [
            "Ancient Art",
            "Cave Temples",
            "Historical Architecture",
            "Photography",
          ],

          map: "https://maps.app.goo.gl/e1Vweb6yWo7h4Jbe6",
        },
        {
          id: 103,
          name: "Ellora Caves",
          category: "Heritage",
          rating: 4.9,
          location: "Chhatrapati Sambhajinagar",
          image:
            "https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2022/08/16121746/Untitled-design-2022-08-16T121551.697-1600x900.jpg",
          about:
            "Ellora Caves are among the most magnificent rock-cut cave complexes in India, famous for ancient Hindu, Buddhist and Jain monuments including the iconic Kailasa Temple.",

          bestTime: "October to March",

          price: "₹1000 - ₹6000",

          famousFor: [
            "Kailasa Temple",
            "Rock Cut Architecture",
            "UNESCO World Heritage Site",
            "Ancient Sculptures",
          ],

          highlights: [
            "Historic Temples",
            "Cave Exploration",
            "Photography",
            "Ancient Art",
          ],

          map: "https://maps.google.com/?q=Ellora+Caves",
        },
        {
          id: 104,
          name: "Shirdi",
          category: "Spiritual",
          rating: 4.8,
          location: "Ahmednagar",
          image:
            "https://thumbs.dreamstime.com/b/shirdi-sai-baba-samadhi-temple-shirdi-india-shirdi-sai-baba-samadhi-temple-shirdi-india-262447361.jpg",

          about:
            "Shirdi is one of India's most famous spiritual destinations and home to the revered Sai Baba Temple visited by millions of devotees every year.",

          bestTime: "July to March",

          price: "₹1500 - ₹7000",

          famousFor: [
            "Sai Baba Temple",
            "Spiritual Peace",
            "Devotional Atmosphere",
            "Religious Tourism",
          ],

          highlights: [
            "Temple Visit",
            "Aarti Experience",
            "Spiritual Vibes",
            "Peaceful Environment",
          ],

          map: "https://maps.google.com/?q=Shirdi",
        },
        {
          id: 105,
          name: "Lonavala",
          category: "Hill Station",
          rating: 4.7,
          location: "Pune",
          image:
            "https://cdn.pixabay.com/photo/2019/08/26/15/33/visapur-fort-4432061_1280.jpg",
          about:
            "Lonavala is a beautiful hill station famous for waterfalls, mountains, greenery and relaxing monsoon road trips.",

          bestTime: "June to February",

          price: "₹2000 - ₹8000",

          famousFor: [
            "Waterfalls",
            "Mountain Views",
            "Tiger Point",
            "Bhushi Dam",
          ],

          highlights: ["Nature", "Rainy Season", "Adventure", "Camping"],

          map: "https://maps.google.com/?q=Lonavala",
        },
        {
          id: 106,
          name: "Mahabaleshwar",
          category: "Hill Station",
          rating: 4.7,
          location: "Satara",
          image:
            "https://img.magnific.com/free-photo/aerial-view-beautiful-sky-road-top-mountains-with-green-jungle-nan-province-thailand_335224-1063.jpg",
          about:
            "Mahabaleshwar is one of Maharashtra’s most beautiful hill stations famous for misty mountains, strawberry farms, waterfalls, scenic valleys and cool weather throughout the year.",

          bestTime: "October to June",

          price: "₹2500 - ₹12000",

          famousFor: [
            "Strawberry Farms",
            "Venna Lake",
            "Arthur Seat Point",
            "Mapro Garden",
          ],

          highlights: [
            "Mountain Views",
            "Boating",
            "Sunrise Points",
            "Cool Climate",
          ],

          map: "https://maps.google.com/?q=Mahabaleshwar",
        },
        {
          id: 107,
          name: "Alibaug",
          category: "Beach",
          rating: 4.5,
          location: "Raigad",
          image:
            "https://hblimg.mmtcdn.com/content/hubble/img/alibaugh/mmt/activities/m_activities_alibaug_alibaug_beach_l_400_640.jpg",
          about:
            "Alibaug is a beautiful coastal destination near Mumbai known for clean beaches, sea forts, water sports and relaxing weekend vibes.",

          bestTime: "November to March",

          price: "₹2000 - ₹10000",

          famousFor: [
            "Alibaug Beach",
            "Kolaba Fort",
            "Water Sports",
            "Beach Resorts",
          ],

          highlights: ["Sunset Views", "Sea Food", "Boating", "Beach Camping"],

          map: "https://maps.google.com/?q=Alibaug",
        },
        {
          id: 108,
          name: "Kolhapur",
          category: "Spiritual",
          rating: 4.6,
          location: "Kolhapur",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/mahalakshmi-temple-kolhapur-maharashtra-2-tri-hero?qlt=82&ts=1727165288069",
          about:
            "Kolhapur is famous for the Mahalakshmi Temple, royal history, spicy cuisine, traditional culture and beautiful historical attractions.",

          bestTime: "October to February",

          price: "₹2500 - ₹9000",

          famousFor: [
            "Mahalakshmi Temple",
            "Kolhapuri Chappal",
            "Kolhapuri Food",
            "Rankala Lake",
          ],

          highlights: [
            "Spiritual Destination",
            "Historic Culture",
            "Street Food",
            "Shopping",
          ],

          map: "https://maps.google.com/?q=Kolhapur",
        },
        {
          id: 109,
          name: "Tadoba National Park",
          category: "Wildlife",
          rating: 4.8,
          location: "Chandrapur",
          image:
            "https://holidayadventure.in/wp-content/uploads/2020/11/TadobaTiger-2.jpg",
          about:
            "Tadoba National Park is Maharashtra’s most famous tiger reserve known for thrilling jungle safaris, dense forests, lakes and rich wildlife biodiversity.",

          bestTime: "October to June",

          price: "₹4000 - ₹18000",

          famousFor: [
            "Tiger Safari",
            "Wildlife Photography",
            "Jungle Resort",
            "Nature Tours",
          ],

          highlights: [
            "Tiger Spotting",
            "Jeep Safari",
            "Forest Adventure",
            "Bird Watching",
          ],

          map: "https://maps.google.com/?q=Tadoba National Park",
        },
        {
          id: 110,
          name: "Ganpatipule",
          category: "Spiritual",
          rating: 4.7,
          location: "Ratnagiri",
          image:
            "https://www.mumbaipuneadventures.com/wp-content/uploads/2025/07/ganpatipulebeach-5-1200x900.jpg",
        },
        {
          id: 111,
          name: "Bhandardara",
          category: "Nature",
          rating: 4.7,
          location: "Ahmednagar",
          image:
            "https://substackcdn.com/image/fetch/$s_!Pais!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9782d409-dae9-44f3-9040-d38fa0687121_1280x763.jpeg",
        },
        {
          id: 112,
          name: "Igatpuri",
          category: "Hill Station",
          rating: 4.6,
          location: "Nashik",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/igatpuri-waterfall-igatpuri-maharashtra-attr-hero-2?qlt=82&ts=1727351923298",
        },
        {
          id: 113,
          name: "Sindhudurg Fort",
          category: "Fort",
          rating: 4.8,
          location: "Malvan",
          image:
            "https://images.pexels.com/photos/18548245/pexels-photo-18548245/free-photo-of-murud-janjira-fort-on-the-arabian-sea.jpeg",
        },
        {
          id: 114,
          name: "Raigad Fort",
          category: "Fort",
          rating: 4.9,
          location: "Raigad",
          image:
            "https://i.pinimg.com/736x/52/85/9b/52859b4f3dc06bbfeb6183951cd8bfab.jpg",
        },
        {
          id: 115,
          name: "Trimbakeshwar Temple",
          category: "Spiritual",
          rating: 4.9,
          location: "Nashik",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/1-trimbakeshwar-nashik-maharashtra-attr-hero?qlt=82&ts=1726669890287",
        },
        {
          id: 116,
          name: "Shri Grishneshwar Jyotirlinga Temple",
          category: "Spiritual",
          rating: 4.9,
          location: "Chhatrapati Sambhajinagar",
          image:
            "https://sanatanajourney.com/wp-content/uploads/elementor/thumbs/Grishneshwar-Jyotirlinga-Features-r7rjuk9sg0h11ekr1zzh8j7ys49ektl874jkugc5v4.webp",
        },
        {
          id: 117,
          name: "Wet n Joy Water Park",
          category: "Adventure",
          rating: 4.9,
          location: "Shirdi",
          image:
            "https://www.shirdi.wetnjoy.in/wp-content/uploads/2024/03/wetnjoy-waterpark-shirdi.jpg",
        },
      ],
    },

    {
      id: 2,
      name: "Himachal Pradesh",
      description:
        "Explore snowy mountains, valleys, temples, adventure sports and beautiful hill stations.",
      banner: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
      videos: ["https://www.pexels.com/download/video/35058293/"],

      places: [
        {
          id: 201,
          name: "Manali",
          category: "Hill Station",
          rating: 4.9,
          location: "Kullu",
          image:
            "https://thumbs.dreamstime.com/b/manali-leh-road-baralacha-himachal-pradesh-india-348660610.jpg",
          description:
            "Manali is a famous Himalayan hill station known for snow-capped mountains and adventure sports.",

          about:
            "A popular tourist destination offering scenic valleys, rivers, and thrilling adventure activities.",

          bestTime: "October to June",

          price: "₹3000 - ₹20000",

          famousFor: [
            "Snow Views",
            "Adventure Sports",
            "Rohtang Pass",
            "Beas River",
          ],

          highlights: [
            "Snow Activities",
            "Trekking",
            "Paragliding",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Manali",
        },

        {
          id: 202,
          name: "Shimla",
          category: "Hill Station",
          rating: 4.8,
          location: "Shimla",
          image: "https://images.unsplash.com/photo-1597074866923-dc0589150358",
          description:
            "Shimla is the capital of Himachal Pradesh and a charming colonial hill station.",

          about:
            "Known for its toy train, Mall Road, and beautiful snow-covered winters.",

          bestTime: "March to June, December to February",

          price: "₹2000 - ₹15000",

          famousFor: [
            "Mall Road",
            "Toy Train",
            "Snowfall",
            "Colonial Architecture",
          ],

          highlights: [
            "Shopping",
            "Heritage Walk",
            "Snow Experience",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Shimla",
        },

        {
          id: 203,
          name: "Kasol",
          category: "Adventure",
          rating: 4.8,
          location: "Kullu",
          image:
            "https://media.moxtain.com/blogs/Kasol/576/pravati-valley-kasol.webp",
          description:
            "Kasol is a peaceful Himalayan village known for backpacking and Parvati Valley views.",

          about:
            "A favorite destination for trekkers, nature lovers, and Israeli tourists.",

          bestTime: "March to June, September to November",

          price: "₹1500 - ₹10000",

          famousFor: ["Parvati Valley", "Backpacking", "Cafes", "Trekking"],

          highlights: ["River Side Walk", "Camping", "Trekking", "Relaxation"],

          map: "https://maps.google.com/?q=Kasol",
        },

        {
          id: 204,
          name: "Spiti Valley",
          category: "Nature",
          rating: 4.9,
          location: "Lahaul and Spiti",
          image:
            "https://assets.cntraveller.in/photos/60ba0e1280dafa02f9b8bc1a/1:1/w_1024,h_1024,c_limit/Drive-to-spiti-valley-lead1-optimised.jpg",
          description:
            "Spiti Valley is a cold desert mountain valley with dramatic landscapes.",

          about:
            "Known for monasteries, high-altitude villages and extreme adventure routes.",

          bestTime: "May to September",

          price: "₹5000 - ₹25000",

          famousFor: [
            "Cold Desert",
            "Monasteries",
            "Mountain Roads",
            "Star Gazing",
          ],

          highlights: [
            "Road Trip",
            "Photography",
            "Adventure Drive",
            "Cultural Experience",
          ],

          map: "https://maps.google.com/?q=Spiti+Valley",
        },

        {
          id: 205,
          name: "Rohtang Pass",
          category: "Adventure",
          rating: 4.9,
          location: "Manali",
          image:
            "https://images.pexels.com/photos/13102272/pexels-photo-13102272.jpeg",
          description:
            "Rohtang Pass is a high mountain pass famous for snow and scenic views.",

          about:
            "A gateway to Lahaul and Spiti offering breathtaking Himalayan scenery.",

          bestTime: "May to October",

          price: "₹500 - ₹3000",

          famousFor: [
            "Snow Activities",
            "Mountain Pass",
            "Adventure Drive",
            "Himalayan Views",
          ],

          highlights: ["Snow Play", "Photography", "Bike Ride", "Adventure"],

          map: "https://maps.google.com/?q=Rohtang+Pass",
        },

        {
          id: 206,
          name: "Solang Valley",
          category: "Adventure",
          rating: 4.8,
          location: "Manali",
          image:
            "https://manalitourism.co.in/images/places-to-visit/headers/solang-valley-manali-header-manali-tourism.jpg.jpg",
          description: "Solang Valley is a popular adventure hub near Manali.",

          about: "Famous for skiing, paragliding, zorbing and ropeway rides.",

          bestTime: "December to February (snow), May to June (adventure)",

          price: "₹1000 - ₹8000",

          famousFor: [
            "Paragliding",
            "Skiing",
            "Snow Activities",
            "Adventure Sports",
          ],

          highlights: [
            "Adventure Sports",
            "Snow Fun",
            "Cable Car",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Solang+Valley",
        },

        {
          id: 207,
          name: "Khajjiar",
          category: "Nature",
          rating: 4.8,
          location: "Chamba",
          image:
            "https://sushantsinha77.com/wp-content/uploads/2023/07/you-will-be-mesmerized-by-seeing-5-tourist-places-of-khajjiar-himachal-pradesh-1.jpg?w=750",
          description:
            "Khajjiar is often called the Mini Switzerland of India.",

          about:
            "A scenic meadow surrounded by dense forests and snow-capped peaks.",

          bestTime: "March to June",

          price: "₹1500 - ₹10000",

          famousFor: [
            "Mini Switzerland",
            "Meadows",
            "Horse Riding",
            "Nature Views",
          ],

          highlights: ["Photography", "Trekking", "Relaxation", "Nature Walk"],

          map: "https://maps.google.com/?q=Khajjiar",
        },

        {
          id: 208,
          name: "Bir Billing",
          category: "Adventure",
          rating: 4.9,
          location: "Kangra",
          image:
            "https://xcmag.com/wp-content/uploads/2019/09/Camp-360-Bir-Billing-Jerome-Maupoint.jpg",
          description: "Bir Billing is India’s top paragliding destination.",

          about: "A world-famous site for paragliding and Tibetan monasteries.",

          bestTime: "March to June, October to November",

          price: "₹2000 - ₹12000",

          famousFor: [
            "Paragliding",
            "Tibetan Monasteries",
            "Adventure Sports",
            "Valley Views",
          ],

          highlights: [
            "Paragliding",
            "Camping",
            "Photography",
            "Adventure Experience",
          ],

          map: "https://maps.google.com/?q=Bir+Billing",
        },
      ],
    },
    {
      id: 3,
      name: "Uttrakhand",
      description:
        "Explore Himalayan mountains, spiritual temples, rivers, waterfalls, wildlife and adventure destinations.",
      banner: "/videos/uttarakhand.mp4",
      videos: [
        "https://www.pexels.com/download/video/35020393/",
        "https://www.pexels.com/download/video/30199834/",
        "https://www.pexels.com/download/video/19096562/",
      ],

      places: [
        {
          id: 301,
          name: "Nainital",
          category: "Hill Station",
          rating: 4.8,
          location: "Nainital",
          image:
            "https://images.pexels.com/photos/16060830/pexels-photo-16060830.jpeg",
          description:
            "Nainital is a beautiful Himalayan hill station famous for its lake and scenic mountain views.",

          about:
            "Surrounded by hills, Nainital is known for boating, pleasant weather and colonial charm.",

          bestTime: "March to June, September to November",

          price: "₹2000 - ₹12000",

          famousFor: ["Naini Lake", "Boating", "Snow View Point", "Mall Road"],

          highlights: ["Lake View", "Boating", "Shopping", "Photography"],

          map: "https://maps.google.com/?q=Nainital",
        },

        {
          id: 302,
          name: "Mussoorie",
          category: "Hill Station",
          rating: 4.8,
          location: "Dehradun",
          image:
            "https://hblimg.mmtcdn.com/content/hubble/img/destimg/mmt/destination/m_Mussorrie_main_tv_destination_img_1_l_639_958.jpg",
          description:
            "Mussoorie is known as the Queen of Hills with scenic views of the Himalayas.",

          about:
            "A popular hill station offering waterfalls, viewpoints, and pleasant weather throughout the year.",

          bestTime: "March to June",

          price: "₹2000 - ₹15000",

          famousFor: [
            "Kempty Falls",
            "Gun Hill",
            "Camel's Back Road",
            "Mountain Views",
          ],

          highlights: ["Trekking", "Waterfalls", "Cable Car", "Nature Walk"],

          map: "https://maps.google.com/?q=Mussoorie",
        },

        {
          id: 303,
          name: "Rishikesh",
          category: "Adventure",
          rating: 4.9,
          location: "Dehradun",
          image:
            "https://images.pexels.com/photos/33329078/pexels-photo-33329078.jpeg",
          description:
            "Rishikesh is the Yoga Capital of the World and a hub for adventure sports.",

          about:
            "Famous for river rafting, yoga retreats, spiritual ashrams and the Ganga Aarti.",

          bestTime: "September to June",

          price: "₹1500 - ₹10000",

          famousFor: ["River Rafting", "Yoga", "Ganga Aarti", "Laxman Jhula"],

          highlights: [
            "Adventure Sports",
            "Spiritual Experience",
            "Camping",
            "River View",
          ],

          map: "https://maps.google.com/?q=Rishikesh",
        },

        {
          id: 304,
          name: "Haridwar",
          category: "Spiritual",
          rating: 4.8,
          location: "Haridwar",
          image:
            "https://images.pexels.com/photos/13473079/pexels-photo-13473079.jpeg",
          description:
            "Haridwar is one of the holiest cities in India located on the banks of the Ganga River.",

          about:
            "Known for Ganga Aarti, temples and religious festivals attracting millions of devotees.",

          bestTime: "October to March",

          price: "Free",

          famousFor: ["Har Ki Pauri", "Ganga Aarti", "Temples", "Kumbh Mela"],

          highlights: [
            "Spiritual Bath",
            "Aarti Ceremony",
            "Temple Visit",
            "Cultural Experience",
          ],

          map: "https://maps.google.com/?q=Haridwar",
        },

        {
          id: 305,
          name: "Kedarnath Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "Rudraprayag",
          image:
            "https://images.pexels.com/photos/15031440/pexels-photo-15031440.jpeg",
          description:
            "Kedarnath Temple is one of the most sacred Hindu temples dedicated to Lord Shiva.",

          about:
            "Located in the Himalayas, it is part of the Char Dham Yatra and requires trekking to reach.",

          bestTime: "May to October",

          price: "₹2000 - ₹15000 (travel dependent)",

          famousFor: [
            "Char Dham Yatra",
            "Lord Shiva Temple",
            "Himalayan Trek",
            "Spiritual Journey",
          ],

          highlights: [
            "Trekking",
            "Pilgrimage",
            "Mountain View",
            "Spiritual Peace",
          ],

          map: "https://maps.google.com/?q=Kedarnath+Temple",
        },

        {
          id: 306,
          name: "Badrinath Temple",
          category: "Spiritual",
          rating: 4.9,
          location: "Chamoli",
          image:
            "https://images.pexels.com/photos/17935048/pexels-photo-17935048.jpeg",
          description:
            "Badrinath Temple is one of the holiest Char Dham pilgrimage sites.",

          about:
            "Dedicated to Lord Vishnu, it is located between Nar and Narayan mountain ranges.",

          bestTime: "May to October",

          price: "₹2000 - ₹15000",

          famousFor: [
            "Char Dham",
            "Vishnu Temple",
            "Alaknanda River",
            "Himalayan Location",
          ],

          highlights: [
            "Temple Visit",
            "Pilgrimage",
            "Mountain Views",
            "Spiritual Experience",
          ],

          map: "https://maps.google.com/?q=Badrinath+Temple",
        },

        {
          id: 307,
          name: "Jim Corbett National Park",
          category: "Wildlife",
          rating: 4.8,
          location: "Nainital",
          image:
            "https://www.sotc.in/blog/wp-content/uploads/2026/03/naini-lake-nainital-uttarakhand-2-attr-hero.jpg",
          description:
            "Jim Corbett National Park is India’s oldest national park known for Bengal tigers.",

          about:
            "A famous wildlife destination with dense forests, safaris and rich biodiversity.",

          bestTime: "November to June",

          price: "₹1500 - ₹8000",

          famousFor: [
            "Tiger Safari",
            "Wildlife",
            "Jungle Safari",
            "Bird Watching",
          ],

          highlights: [
            "Safari Ride",
            "Wildlife Spotting",
            "Photography",
            "Nature Experience",
          ],

          map: "https://maps.google.com/?q=Jim+Corbett+National+Park",
        },

        {
          id: 309,
          name: "Valley of Flowers",
          category: "Nature",
          rating: 4.9,
          location: "Chamoli",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg/1280px-Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg",
          description:
            "Valley of Flowers is a UNESCO World Heritage Site known for its colorful alpine flowers.",

          about:
            "A breathtaking Himalayan valley filled with rare flowers and scenic trekking routes.",

          bestTime: "July to September",

          price: "₹1500 - ₹6000",

          famousFor: [
            "Alpine Flowers",
            "Trekking",
            "UNESCO Site",
            "Nature Beauty",
          ],

          highlights: [
            "Trekking",
            "Photography",
            "Nature Walk",
            "Floral Beauty",
          ],

          map: "https://maps.google.com/?q=Valley+of+Flowers",
        },

        {
          id: 310,
          name: "Tehri Lake",
          category: "Adventure",
          rating: 4.7,
          location: "Tehri Garhwal",
          image:
            "https://soulofhospitality.s3.ap-south-1.amazonaws.com/uploads/articleImages/1773314172025-891619383.jpg",
          description:
            "Tehri Lake is a massive man-made reservoir ideal for adventure sports.",

          about:
            "A scenic lake surrounded by mountains offering water sports and adventure activities.",

          bestTime: "March to June, September to November",

          price: "₹1000 - ₹7000",

          famousFor: ["Boating", "Jet Ski", "Water Sports", "Mountain Views"],

          highlights: [
            "Adventure Activities",
            "Photography",
            "Lake View",
            "Camping",
          ],

          map: "https://maps.google.com/?q=Tehri+Lake",
        },
      ],
    },
    {
      id: 4,
      name: "Tamil Nadu",
      description:
        "Explore ancient temples, hill stations, beaches, waterfalls, culture and spiritual destinations.",
      banner: "/TamilNadu.mp4",
      videos: [
        "https://www.pexels.com/download/video/18347787/",
        "https://www.pexels.com/download/video/13254840/",
      ],

      places: [
        {
          id: 401,
          name: "Chennai",
          category: "City",
          rating: 4.7,
          location: "Chennai",
          image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220",
          description:
            "Chennai is the capital city of Tamil Nadu known for beaches, culture and modern lifestyle.",

          about:
            "A metropolitan city blending tradition, classical music, temples and IT development.",

          bestTime: "November to February",

          price: "₹2000 - ₹15000",

          famousFor: ["Marina Beach", "Culture", "Temples", "Food"],

          highlights: [
            "Beach Walk",
            "Shopping",
            "City Tour",
            "Food Experience",
          ],

          map: "https://maps.google.com/?q=Chennai",
        },

        {
          id: 402,
          name: "Ooty",
          category: "Hill Station",
          rating: 4.9,
          location: "Nilgiris",
          image:
            "https://www.indiasinvitation.com/wp-content/uploads/2019/09/Places-to-visit-in-Ooty.jpg",
          description:
            "Ooty is a beautiful hill station known as the Queen of the Nilgiris.",

          about:
            "Famous for tea gardens, cool climate, lakes and scenic toy train rides.",

          bestTime: "March to June, September to November",

          price: "₹3000 - ₹18000",

          famousFor: [
            "Tea Gardens",
            "Botanical Garden",
            "Toy Train",
            "Ooty Lake",
          ],

          highlights: [
            "Boating",
            "Toy Train Ride",
            "Nature Walk",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Ooty",
        },

        {
          id: 403,
          name: "Kodaikanal",
          category: "Hill Station",
          rating: 4.8,
          location: "Dindigul",
          image:
            "https://kanyakumaritouristplaces.com/wp-content/uploads/2025/06/Kodaikanal.webp",
          description:
            "Kodaikanal is a serene hill station known for misty hills and lakes.",

          about:
            "Popular for honeymoon trips, forests, waterfalls and peaceful environment.",

          bestTime: "April to June, September to October",

          price: "₹2500 - ₹15000",

          famousFor: [
            "Kodai Lake",
            "Pine Forest",
            "Coaker's Walk",
            "Bryant Park",
          ],

          highlights: ["Lake View", "Cycling", "Trekking", "Nature Walk"],

          map: "https://maps.google.com/?q=Kodaikanal",
        },

        {
          id: 404,
          name: "Madurai Meenakshi Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "Madurai",
          image:
            "https://smarthistory.org/wp-content/uploads/2018/04/india_-_madurai_temple_-_0781.jpg",
          description:
            "Meenakshi Temple is one of the most famous and ancient temples in India.",

          about:
            "A masterpiece of Dravidian architecture dedicated to Goddess Meenakshi and Lord Shiva.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "Gopuram Towers",
            "Dravidian Architecture",
            "Religious Significance",
            "Temple Festivals",
          ],

          highlights: [
            "Temple Visit",
            "Aarti",
            "Architecture",
            "Cultural Experience",
          ],

          map: "https://maps.google.com/?q=Meenakshi+Temple",
        },

        {
          id: 405,
          name: "Rameswaram",
          category: "Spiritual",
          rating: 4.9,
          location: "Ramanathapuram",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5kHkd0-GjfGUUttosbbWuwIpuV0LfdkAAWA&s",
          description:
            "Rameswaram is a sacred pilgrimage site and part of Char Dham Yatra.",

          about:
            "Famous for Ramanathaswamy Temple and the bridge to Sri Lanka (Ram Setu).",

          bestTime: "October to April",

          price: "₹1500 - ₹10000",

          famousFor: [
            "Ramanathaswamy Temple",
            "Ram Setu",
            "Pilgrimage",
            "Sea Bridge",
          ],

          highlights: [
            "Temple Visit",
            "Sea View",
            "Spiritual Journey",
            "Architecture",
          ],

          map: "https://maps.google.com/?q=Rameswaram",
        },

        {
          id: 406,
          name: "Kanyakumari",
          category: "Beach",
          rating: 4.8,
          location: "Kanyakumari",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/26/a8/00/thiruvalluvar-statue.jpg?w=900&h=500&s=1",
          description:
            "Kanyakumari is the southernmost tip of India where three seas meet.",

          about:
            "Famous for sunrise, sunset views and Vivekananda Rock Memorial.",

          bestTime: "October to March",

          price: "₹1000 - ₹8000",

          famousFor: [
            "Sunrise View",
            "Vivekananda Rock",
            "Sea Confluence",
            "Thiruvalluvar Statue",
          ],

          highlights: ["Sunrise", "Boat Ride", "Photography", "Beach Walk"],

          map: "https://maps.google.com/?q=Kanyakumari",
        },

        {
          id: 407,
          name: "Mahabalipuram",
          category: "Heritage",
          rating: 4.8,
          location: "Chengalpattu",
          image:
            "https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2025/04/02154852/Mahabalipuram-tourist-places-FI.jpg",
          description:
            "Mahabalipuram is a UNESCO World Heritage Site known for rock-cut temples.",

          about:
            "Ancient Pallava architecture featuring temples carved from rocks and seaside monuments.",

          bestTime: "November to February",

          price: "₹100 - ₹500",

          famousFor: [
            "Shore Temple",
            "Rock Carvings",
            "UNESCO Site",
            "Ancient Architecture",
          ],

          highlights: [
            "Heritage Walk",
            "Photography",
            "Beach View",
            "History Tour",
          ],

          map: "https://maps.google.com/?q=Mahabalipuram",
        },

        {
          id: 408,
          name: "Coimbatore",
          category: "City",
          rating: 4.6,
          location: "Coimbatore",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQtasyPCDiNgfr7ZaIhefjRs_ct6PrbXiXtw&s",
          description:
            "Coimbatore is a major industrial city surrounded by Western Ghats.",

          about:
            "Known for textile industry, temples and nearby hill stations.",

          bestTime: "September to March",

          price: "₹1500 - ₹10000",

          famousFor: ["Industries", "Temples", "Waterfalls", "Hill Access"],

          highlights: ["City Tour", "Shopping", "Food", "Nearby Nature"],

          map: "https://maps.google.com/?q=Coimbatore",
        },

        {
          id: 409,
          name: "Hogenakkal Falls",
          category: "Waterfall",
          rating: 4.8,
          location: "Dharmapuri",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/50/2f/02/hogenakkal-coracle-ride.jpg",
          description: "Hogenakkal Falls is known as the Niagara of India.",

          about:
            "A stunning waterfall with coracle boat rides and medicinal baths.",

          bestTime: "October to March",

          price: "₹500 - ₹3000",

          famousFor: [
            "Waterfall",
            "Coracle Ride",
            "Natural Bath",
            "Scenic Beauty",
          ],

          highlights: [
            "Boat Ride",
            "Waterfall View",
            "Photography",
            "Adventure",
          ],

          map: "https://maps.google.com/?q=Hogenakkal+Falls",
        },

        {
          id: 410,
          name: "Dhanushkodi",
          category: "Beach",
          rating: 4.8,
          location: "Rameswaram",
          image:
            "https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2024/08/02141704/Railway-line-1.jpg",
          description:
            "Dhanushkodi is a ghost town surrounded by sea on all sides.",

          about:
            "A mysterious and scenic place where Bay of Bengal meets the Indian Ocean.",

          bestTime: "October to March",

          price: "₹500 - ₹2000",

          famousFor: ["Ghost Town", "Sea Confluence", "Ruins", "Sunset"],

          highlights: ["Beach Walk", "Photography", "Sunset View", "Adventure"],

          map: "https://maps.google.com/?q=Dhanushkodi",
        },

        {
          id: 411,
          name: "Thanjavur Brihadeeswarar Temple",
          category: "Heritage",
          rating: 5.0,
          location: "Thanjavur",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/0/0a/Thanjavur%2C_Brihadishwara_Temple_%287013915633%29.jpg",
          description:
            "Brihadeeswarar Temple is a UNESCO World Heritage Chola temple.",

          about:
            "A massive stone temple known for its architecture and cultural importance.",

          bestTime: "October to March",

          price: "₹50 - ₹300",

          famousFor: [
            "UNESCO Site",
            "Chola Architecture",
            "Big Temple",
            "Cultural Heritage",
          ],

          highlights: [
            "Temple Visit",
            "Architecture",
            "History",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Brihadeeswarar+Temple",
        },
      ],
    },
    {
      id: 5,
      name: "Goa",
      description:
        "Explore beautiful beaches, nightlife, forts, churches, waterfalls and adventure activities in Goa.",
      banner: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
      videos: ["https://www.pexels.com/download/video/15740825/"],

      places: [
        {
          id: 501,
          name: "Baga Beach",
          category: "Beach",
          rating: 4.9,
          location: "North Goa",
          image:
            "https://static.toiimg.com/thumb/59486326.cms?resizemode=75&width=1200&height=900",
          description:
            "Baga Beach is one of the most popular beaches in Goa known for nightlife and water sports.",

          about:
            "A lively beach famous for clubs, shacks, jet skiing and vibrant tourist crowd.",

          bestTime: "November to March",

          price: "₹1000 - ₹8000",

          famousFor: [
            "Nightlife",
            "Water Sports",
            "Beach Shacks",
            "Party Scene",
          ],

          highlights: [
            "Sunset View",
            "Adventure Sports",
            "Food Shacks",
            "Music & Dance",
          ],

          map: "https://maps.google.com/?q=Baga+Beach+Goa",
        },

        {
          id: 502,
          name: "Calangute Beach",
          category: "Beach",
          rating: 4.8,
          location: "North Goa",
          image:
            "https://oneboard.app/_next/static/media/baghabeach.e23ac324.webp",
          description:
            "Calangute Beach is the largest and busiest beach in North Goa.",

          about:
            "Known as the Queen of Beaches, it offers water sports and vibrant tourism activity.",

          bestTime: "November to March",

          price: "₹1000 - ₹7000",

          famousFor: [
            "Water Sports",
            "Shopping Stalls",
            "Beach Crowd",
            "Shacks",
          ],

          highlights: ["Beach Walk", "Jet Ski", "Food", "Sunset View"],

          map: "https://maps.google.com/?q=Calangute+Beach",
        },

        {
          id: 503,
          name: "Anjuna Beach",
          category: "Beach",
          rating: 4.8,
          location: "North Goa",
          image:
            "https://www.tourmyindia.com/states/goa/image/anjuna-beach-banner.webp",
          description:
            "Anjuna Beach is famous for its rocky shores and trance parties.",

          about:
            "A hippie beach known for flea markets, nightlife and relaxed vibe.",

          bestTime: "November to March",

          price: "₹500 - ₹5000",

          famousFor: [
            "Flea Market",
            "Night Parties",
            "Rocky Beach",
            "Sunset Views",
          ],

          highlights: [
            "Shopping",
            "Photography",
            "Music Parties",
            "Beach Walk",
          ],

          map: "https://maps.google.com/?q=Anjuna+Beach",
        },

        {
          id: 504,
          name: "Vagator Beach",
          category: "Beach",
          rating: 4.7,
          location: "North Goa",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/vagator-beach-goa-goa-1-attr-hero?qlt=82&ts=1742169773489",
          description:
            "Vagator Beach is known for red cliffs and peaceful environment.",

          about:
            "A scenic beach popular for sunsets and relaxed tourist experience.",

          bestTime: "November to March",

          price: "₹500 - ₹5000",

          famousFor: ["Cliff Views", "Sunset", "Peaceful Beach", "Photography"],

          highlights: [
            "Sunset View",
            "Relaxation",
            "Nature Walk",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Vagator+Beach",
        },

        {
          id: 505,
          name: "Palolem Beach",
          category: "Beach",
          rating: 4.9,
          location: "South Goa",
          image:
            "https://togethertounknown.com/wp-content/uploads/2023/01/DJI_0207-min.jpg",
          description:
            "Palolem Beach is one of the most beautiful and calm beaches in South Goa.",

          about:
            "Famous for its crescent shape, quiet environment and beach huts.",

          bestTime: "November to March",

          price: "₹1000 - ₹8000",

          famousFor: ["Quiet Beach", "Beach Huts", "Kayaking", "Sunset"],

          highlights: ["Relaxation", "Swimming", "Sunset View", "Boating"],

          map: "https://maps.google.com/?q=Palolem+Beach",
        },

        {
          id: 506,
          name: "Dudhsagar Falls",
          category: "Waterfall",
          rating: 4.9,
          location: "Sanguem",
          image:
            "https://imgmediagumlet.lbb.in/media/2021/10/6165b8de6a9fc04e3f38c58c_1634056414914.jpg",
          description:
            "Dudhsagar Falls is one of India’s tallest waterfalls located on the Goa-Karnataka border.",

          about:
            "A four-tiered waterfall surrounded by dense forest and wildlife.",

          bestTime: "June to September",

          price: "₹500 - ₹3000",

          famousFor: [
            "Huge Waterfall",
            "Train Passing View",
            "Forest Trek",
            "Monsoon Beauty",
          ],

          highlights: [
            "Trekking",
            "Waterfall View",
            "Photography",
            "Adventure",
          ],

          map: "https://maps.google.com/?q=Dudhsagar+Falls",
        },

        {
          id: 507,
          name: "Fort Aguada",
          category: "Fort",
          rating: 4.8,
          location: "Candolim",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/fort-aguada-goa-11-musthead-hero?qlt=82&ts=1742184865719",
          description:
            "Fort Aguada is a well-preserved Portuguese fort overlooking the Arabian Sea.",

          about:
            "Built in the 17th century, it served as a defense fort and lighthouse.",

          bestTime: "November to March",

          price: "₹50 - ₹300",

          famousFor: [
            "Sea View Fort",
            "Lighthouse",
            "Portuguese History",
            "Architecture",
          ],

          highlights: ["Fort Visit", "Photography", "Sunset View", "History"],

          map: "https://maps.google.com/?q=Fort+Aguada",
        },

        {
          id: 508,
          name: "Chapora Fort",
          category: "Fort",
          rating: 4.7,
          location: "Vagator",
          image:
            "https://media1.thrillophilia.com/filestore/28o2uhvqffanyqg0pggei8x91k04_Chapora-Fort-Attractions.jpg",
          description:
            "Chapora Fort is famous for its scenic views and Bollywood connection.",

          about:
            "Also known as Dil Chahta Hai Fort, it offers panoramic views of Vagator Beach.",

          bestTime: "November to March",

          price: "Free",

          famousFor: [
            "Bollywood Spot",
            "Sunset View",
            "Hilltop Fort",
            "Photography",
          ],

          highlights: ["Sunset", "Trekking", "Photography", "History"],

          map: "https://maps.google.com/?q=Chapora+Fort",
        },

        {
          id: 509,
          name: "Basilica of Bom Jesus",
          category: "Church",
          rating: 4.8,
          location: "Old Goa",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/basilica-of-bom-jesus-goa-2-musthead-hero?qlt=82&ts=1742156651015",
          description:
            "Basilica of Bom Jesus is a UNESCO World Heritage Site and one of the oldest churches in India.",

          about: "Famous for housing the mortal remains of St. Francis Xavier.",

          bestTime: "November to March",

          price: "Free",

          famousFor: [
            "UNESCO Site",
            "Religious History",
            "Architecture",
            "Christian Heritage",
          ],

          highlights: [
            "Church Visit",
            "Architecture",
            "Peaceful Atmosphere",
            "History",
          ],

          map: "https://maps.google.com/?q=Basilica+of+Bom+Jesus",
        },

        {
          id: 510,
          name: "Casino Cruise",
          category: "Nightlife",
          rating: 4.7,
          location: "Panaji",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4MO7DJo3aYPtcApr7kWTLkfSgq5tLQiJZPQ&s",
          description:
            "Casino Cruise in Goa offers luxury gaming experience on floating casinos.",

          about:
            "A popular nightlife attraction with games, music, food and entertainment.",

          bestTime: "November to March",

          price: "₹2000 - ₹15000",

          famousFor: [
            "Floating Casino",
            "Nightlife",
            "Gaming",
            "Entertainment",
          ],

          highlights: ["Casino Games", "Music", "Luxury Experience", "Party"],

          map: "https://maps.google.com/?q=Casino+Cruise+Goa",
        },

        {
          id: 511,
          name: "Colva Beach",
          category: "Beach",
          rating: 4.7,
          location: "South Goa",
          image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
          description:
            "Colva Beach is one of the oldest and most peaceful beaches in South Goa.",

          about: "Known for white sand, coconut trees and calm surroundings.",

          bestTime: "November to March",

          price: "₹500 - ₹4000",

          famousFor: [
            "White Sand Beach",
            "Peaceful Environment",
            "Coconut Trees",
            "Sunset",
          ],

          highlights: [
            "Relaxation",
            "Beach Walk",
            "Photography",
            "Sunset View",
          ],

          map: "https://maps.google.com/?q=Colva+Beach",
        },

        {
          id: 512,
          name: "Butterfly Beach",
          category: "Nature",
          rating: 4.8,
          location: "South Goa",
          image:
            "https://hblimg.mmtcdn.com/content/hubble/img/goa_New_ttd_imgs/mmt/activities/m_Butterfly%20Beach_1_SS_l_540_959.jpg",
          description:
            "Butterfly Beach is a hidden gem accessible by boat or trekking.",

          about:
            "A secluded beach known for butterflies, dolphins and crystal-clear water.",

          bestTime: "November to March",

          price: "₹1000 - ₹6000",

          famousFor: ["Hidden Beach", "Dolphins", "Boat Ride", "Nature"],

          highlights: [
            "Boat Trip",
            "Peaceful Time",
            "Photography",
            "Nature View",
          ],

          map: "https://maps.google.com/?q=Butterfly+Beach",
        },

        {
          id: 513,
          name: "Arambol Beach",
          category: "Beach",
          rating: 4.7,
          location: "North Goa",
          image:
            "https://media1.thrillophilia.com/filestore/8asovra9hft5e4vfhl54o9hg0gha_arambol_beach.jpg",
          description:
            "Arambol Beach is known for its bohemian vibe and live music.",

          about:
            "A peaceful yet artistic beach popular among international travelers.",

          bestTime: "November to March",

          price: "₹500 - ₹5000",

          famousFor: ["Bohemian Culture", "Music", "Yoga", "Sunset"],

          highlights: ["Music Nights", "Yoga", "Beach Walk", "Relaxation"],

          map: "https://maps.google.com/?q=Arambol+Beach",
        },

        {
          id: 514,
          name: "Dona Paula",
          category: "Nature",
          rating: 4.6,
          location: "Panaji",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/d1/7a/86/dona-paula-beach.jpg?w=900&h=500&s=1",
          description:
            "Dona Paula is a scenic viewpoint where two rivers meet the Arabian Sea.",

          about: "A romantic spot known for sunset views and water sports.",

          bestTime: "November to March",

          price: "₹100 - ₹500",

          famousFor: [
            "Sunset Point",
            "River Meeting Point",
            "Romantic Spot",
            "Photography",
          ],

          highlights: ["Sunset View", "Photography", "Boating", "Relaxation"],

          map: "https://maps.google.com/?q=Dona+Paula",
        },

        {
          id: 515,
          name: "Mandovi River Cruise",
          category: "Adventure",
          rating: 4.8,
          location: "Panaji",
          image:
            "https://img.avianexperiences.com/attractions/8673fdff-0c85-4a02-9044-9df484fbc005",
          description:
            "Mandovi River Cruise offers a scenic and cultural boating experience in Goa.",

          about:
            "Enjoy music, dance performances and sunset views on a luxury cruise.",

          bestTime: "November to March",

          price: "₹1000 - ₹5000",

          famousFor: [
            "River Cruise",
            "Goan Culture Show",
            "Sunset View",
            "Music & Dance",
          ],

          highlights: ["Cruise Ride", "Entertainment", "Sunset", "Photography"],

          map: "https://maps.google.com/?q=Mandovi+River+Cruise",
        },
      ],
    },
    {
      id: 6,
      name: "Jammu & Kashmir",
      description:
        "Explore snowy mountains, lakes, valleys, gardens, adventure sports and heavenly landscapes of Kashmir.",
      banner: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",

      videos: ["https://www.pexels.com/download/video/19175372/"],

      places: [
        {
          id: 601,
          name: "Srinagar",
          category: "City",
          rating: 4.9,
          location: "Srinagar",
          image:
            "https://www.tripsavvy.com/thmb/-AzEW7DpVfnzFwXRy0LISt5RH8c=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1432005421-5c0bc8d84cedfd0001fa5acb.jpg",
        },
        {
          id: 602,
          name: "Dal Lake",
          category: "Lake",
          rating: 5.0,
          location: "Srinagar",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSLMQBOg9QvrPh35DigvaJE4CaIZyDWbmrqA&s",
        },
        {
          id: 603,
          name: "Gulmarg",
          category: "Snow",
          rating: 5.0,
          location: "Baramulla",
          image:
            "https://www.tourmyindia.com/states/jammu-kashmir/image/gulmarg-jummu-kashmir-baner.jpg",
        },
        {
          id: 604,
          name: "Pahalgam",
          category: "Nature",
          rating: 4.9,
          location: "Anantnag",
          image:
            "https://hblimg.mmtcdn.com/content/hubble/img/destimg/mmt/destination/m_Pahalgam_tv_destination_img_1_l_829_1473.jpg",
        },
        {
          id: 605,
          name: "Sonmarg",
          category: "Hill Station",
          rating: 4.9,
          location: "Ganderbal",
          image:
            "https://hblimg.mmtcdn.com/content/hubble/img/maingalleryimgs/mmt/activities/m_Sonmarg_1_l_602_926.jpg",
        },
        {
          id: 606,
          name: "Betaab Valley",
          category: "Nature",
          rating: 4.8,
          location: "Pahalgam",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfW50Q4hFItYF3FNnkv-EWCPgu5zg7TKQbhQ&s",
        },
        {
          id: 607,
          name: "Aru Valley",
          category: "Nature",
          rating: 4.8,
          location: "Anantnag",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/a3/63/d9/back-view-of-a-government.jpg?w=900&h=500&s=1",
        },
        {
          id: 608,
          name: "Patnitop",
          category: "Hill Station",
          rating: 4.7,
          location: "Udhampur",
          image:
            "https://upload.wikimedia.org/wikipedia/en/4/47/Sanasar_Lake.jpeg",
        },
        {
          id: 609,
          name: "Vaishno Devi Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "Katra",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWbKP1kJwMu8dsBtncdhdiIkxNTYnZMD_u3w&s",
        },

        {
          id: 610,
          name: "Amarnath Cave",
          category: "Spiritual",
          rating: 5.0,
          location: "Anantnag",
          image: "https://t.eucdn.in/tourism/lg/amarnath-5704524.webp",
        },

        {
          id: 611,
          name: "Leh Ladakh",
          category: "Adventure",
          rating: 5.0,
          location: "Ladakh",
          image: "https://www.tourmyholiday.com/pdf/1742543298leh1.jpg",
        },
      ],
    },
    {
      id: 6,
      name: "Jammu & Kashmir",
      description:
        "Explore snowy mountains, lakes, valleys, gardens, adventure sports and heavenly landscapes of Kashmir.",
      banner: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",

      videos: ["https://www.pexels.com/download/video/19175372/"],

      places: [
        {
          id: 601,
          name: "Srinagar",
          category: "City",
          rating: 4.9,
          location: "Srinagar",
          image:
            "https://www.tripsavvy.com/thmb/-AzEW7DpVfnzFwXRy0LISt5RH8c=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1432005421-5c0bc8d84cedfd0001fa5acb.jpg",
        },
        {
          id: 602,
          name: "Dal Lake",
          category: "Lake",
          rating: 5.0,
          location: "Srinagar",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSLMQBOg9QvrPh35DigvaJE4CaIZyDWbmrqA&s",
        },
        {
          id: 603,
          name: "Gulmarg",
          category: "Snow",
          rating: 5.0,
          location: "Baramulla",
          image:
            "https://www.tourmyindia.com/states/jammu-kashmir/image/gulmarg-jummu-kashmir-baner.jpg",
        },
        {
          id: 604,
          name: "Pahalgam",
          category: "Nature",
          rating: 4.9,
          location: "Anantnag",
          image:
            "https://hblimg.mmtcdn.com/content/hubble/img/destimg/mmt/destination/m_Pahalgam_tv_destination_img_1_l_829_1473.jpg",
        },
        {
          id: 605,
          name: "Sonmarg",
          category: "Hill Station",
          rating: 4.9,
          location: "Ganderbal",
          image:
            "https://hblimg.mmtcdn.com/content/hubble/img/maingalleryimgs/mmt/activities/m_Sonmarg_1_l_602_926.jpg",
        },
        {
          id: 606,
          name: "Betaab Valley",
          category: "Nature",
          rating: 4.8,
          location: "Pahalgam",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfW50Q4hFItYF3FNnkv-EWCPgu5zg7TKQbhQ&s",
        },
        {
          id: 607,
          name: "Aru Valley",
          category: "Nature",
          rating: 4.8,
          location: "Anantnag",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/a3/63/d9/back-view-of-a-government.jpg?w=900&h=500&s=1",
        },
        {
          id: 608,
          name: "Patnitop",
          category: "Hill Station",
          rating: 4.7,
          location: "Udhampur",
          image:
            "https://upload.wikimedia.org/wikipedia/en/4/47/Sanasar_Lake.jpeg",
        },
        {
          id: 609,
          name: "Vaishno Devi Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "Katra",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWbKP1kJwMu8dsBtncdhdiIkxNTYnZMD_u3w&s",
        },

        {
          id: 610,
          name: "Amarnath Cave",
          category: "Spiritual",
          rating: 5.0,
          location: "Anantnag",
          image: "https://t.eucdn.in/tourism/lg/amarnath-5704524.webp",
        },

        {
          id: 611,
          name: "Leh Ladakh",
          category: "Adventure",
          rating: 5.0,
          location: "Ladakh",
          image: "https://www.tourmyholiday.com/pdf/1742543298leh1.jpg",
        },
      ],
    },
    {
      id: 7,
      name: "Karnataka",
      description:
        "Explore waterfalls, heritage sites, beaches, hill stations, wildlife and modern cities of Karnataka.",
      banner: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",

      videos: ["https://www.pexels.com/download/video/31739650/"],

      places: [
        {
          id: 701,
          name: "Bangalore",
          category: "City",
          rating: 4.8,
          location: "Bangalore",
          image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2",
        },
        {
          id: 702,
          name: "Mysore Palace",
          category: "Heritage",
          rating: 4.9,
          location: "Mysore",
          image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445",
        },
        {
          id: 703,
          name: "Coorg",
          category: "Hill Station",
          rating: 4.9,
          location: "Kodagu",
          image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        },
        {
          id: 704,
          name: "Hampi",
          category: "Heritage",
          rating: 5.0,
          location: "Vijayanagara",
          image: "https://images.unsplash.com/photo-1528127269322-539801943592",
        },
        {
          id: 705,
          name: "Gokarna",
          category: "Beach",
          rating: 4.8,
          location: "Uttara Kannada",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        },
        {
          id: 706,
          name: "Jog Falls",
          category: "Waterfall",
          rating: 4.9,
          location: "Shimoga",
          image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        },
        {
          id: 707,
          name: "Chikmagalur",
          category: "Nature",
          rating: 4.8,
          location: "Chikmagalur",
          image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
        },
        {
          id: 708,
          name: "Udupi",
          category: "Spiritual",
          rating: 4.7,
          location: "Udupi",
          image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
        },
        {
          id: 709,
          name: "Murudeshwar",
          category: "Spiritual",
          rating: 4.9,
          location: "Uttara Kannada",
          image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b",
        },
        {
          id: 710,
          name: "Bandipur National Park",
          category: "Wildlife",
          rating: 4.8,
          location: "Chamarajanagar",
          image: "https://images.unsplash.com/photo-1549366021-9f761d450615",
        },
        {
          id: 711,
          name: "Kabini",
          category: "Wildlife",
          rating: 4.8,
          location: "Mysore",
          image:
            "https://kabinitoursandtravels.com/wp-content/uploads/2025/08/kabinitoursandtravels-gallery-17-royal-bengal-tiger-great-tiger-male-forest-1024x653.webp",
        },
        {
          id: 712,
          name: "Badami",
          category: "Heritage",
          rating: 4.7,
          location: "Bagalkot",
          image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        },
        {
          id: 713,
          name: "Belur Temple",
          category: "Spiritual",
          rating: 4.8,
          location: "Hassan",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/39/a2/3b/southern-entrance-chennakeshav.jpg?w=900&h=500&s=1",
        },
        {
          id: 714,
          name: "Halebidu",
          category: "Heritage",
          rating: 4.8,
          location: "Hassan",
          image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
        },
        {
          id: 715,
          name: "Nandi Hills",
          category: "Hill Station",
          rating: 4.7,
          location: "Chikkaballapur",
          image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        },
      ],
    },
    {
      id: 8,
      name: "Rajasthan",
      description:
        "Explore royal palaces, forts, deserts, lakes, wildlife and colorful culture of Rajasthan.",
      banner: "https://images.unsplash.com/photo-1477587458883-47145ed94245",
      videos: [
        "https://www.pexels.com/download/video/27052515/",
        "https://www.pexels.com/download/video/35280437/",
      ],

      places: [
        {
          id: 801,
          name: "Jaipur",
          category: "City",
          rating: 4.9,
          location: "Jaipur",
          image:
            "https://www.agoda.com/wp-content/uploads/2024/05/Nahargarh-Fort-jaipur-india.jpg",
          description:
            "Jaipur, the Pink City, is known for its royal heritage, palaces, forts and vibrant markets.",

          about:
            "The capital of Rajasthan blends modern city life with royal Rajput architecture and cultural richness.",

          bestTime: "October to March",

          price: "₹2000 - ₹15000",

          famousFor: [
            "Pink City Architecture",
            "Markets",
            "Royal Palaces",
            "Cultural Heritage",
          ],

          highlights: ["Heritage Walk", "Shopping", "Food", "Photography"],

          map: "https://maps.google.com/?q=Jaipur",
        },

        {
          id: 802,
          name: "Hawa Mahal",
          category: "Heritage",
          rating: 4.8,
          location: "Jaipur",
          image:
            "https://static.toiimg.com/thumb/msid-103378759,width-748,height-499,resizemode=4,imgsize-147006/.jpg",
          description:
            "Hawa Mahal is a stunning palace known as the Palace of Winds with 953 small windows.",

          about:
            "Built for royal women to observe street life without being seen, it is an iconic Jaipur landmark.",

          bestTime: "October to March",

          price: "₹50 - ₹200",

          famousFor: [
            "Pink Sandstone Architecture",
            "Royal Windows",
            "City View",
            "Historical Design",
          ],

          highlights: [
            "Photography",
            "Architecture",
            "Heritage Walk",
            "City View",
          ],

          map: "https://maps.google.com/?q=Hawa+Mahal+Jaipur",
        },

        {
          id: 803,
          name: "Amer Fort",
          category: "Fort",
          rating: 4.9,
          location: "Jaipur",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg/1280px-20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg",
          description:
            "Amer Fort is a majestic hill fort known for its artistic Hindu architecture.",

          about:
            "A UNESCO heritage site featuring mirror work, courtyards, and royal palaces inside the fort complex.",

          bestTime: "October to March",

          price: "₹100 - ₹500",

          famousFor: [
            "Elephant Ride",
            "Sheesh Mahal",
            "Hill Fort View",
            "Royal Architecture",
          ],

          highlights: [
            "Fort Tour",
            "Photography",
            "Light & Sound Show",
            "History",
          ],

          map: "https://maps.google.com/?q=Amer+Fort+Jaipur",
        },

        {
          id: 804,
          name: "Udaipur",
          category: "Lake City",
          rating: 5.0,
          location: "Udaipur",
          image:
            "https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/221.jpg",
          description:
            "Udaipur, the City of Lakes, is famous for romantic lakes, palaces and scenic beauty.",

          about:
            "One of India’s most romantic destinations surrounded by Aravalli hills and beautiful lakes.",

          bestTime: "September to March",

          price: "₹3000 - ₹20000",

          famousFor: [
            "Lake Pichola",
            "Palaces",
            "Boat Rides",
            "Romantic Views",
          ],

          highlights: [
            "Sunset View",
            "Boat Ride",
            "Heritage Walk",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Udaipur",
        },

        {
          id: 805,
          name: "City Palace",
          category: "Heritage",
          rating: 4.8,
          location: "Udaipur",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/city-palace-udaipur-rajasthan-1-new-attr-hero?qlt=82&ts=1742171011440",
          description:
            "City Palace is a grand palace complex overlooking Lake Pichola.",

          about:
            "A blend of Rajasthani and Mughal architecture showcasing royal artifacts and stunning lake views.",

          bestTime: "September to March",

          price: "₹300 - ₹1000",

          famousFor: [
            "Royal Museum",
            "Lake View",
            "Architecture",
            "Courtyards",
          ],

          highlights: [
            "Palace Tour",
            "Photography",
            "Museum Visit",
            "Architecture",
          ],

          map: "https://maps.google.com/?q=City+Palace+Udaipur",
        },

        {
          id: 806,
          name: "Jaisalmer Fort",
          category: "Fort",
          rating: 4.9,
          location: "Jaisalmer",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYayQlaw_Jkh7nncObNn0to5oGOXteatxBPA&s",
          description:
            "Jaisalmer Fort is a living fort made of golden sandstone in the Thar Desert.",

          about:
            "Also known as Sonar Quila, it is one of the few living forts in the world with shops and homes inside.",

          bestTime: "October to March",

          price: "₹50 - ₹250",

          famousFor: [
            "Golden Fort",
            "Desert Architecture",
            "Local Markets",
            "Cultural Life",
          ],

          highlights: ["Fort Walk", "Shopping", "Photography", "History"],

          map: "https://maps.google.com/?q=Jaisalmer+Fort",
        },

        {
          id: 807,
          name: "Sam Sand Dunes",
          category: "Desert",
          rating: 4.9,
          location: "Jaisalmer",
          image:
            "https://rajwadadesertcamp.com/wp-content/uploads/2025/02/Desert-Safari-in-Jaisalmer-1024x597.webp",
          description:
            "Sam Sand Dunes is the best place to experience the Thar Desert safari.",

          about:
            "Famous for camel rides, desert camping, folk dance and stunning sunset views.",

          bestTime: "October to March",

          price: "₹1000 - ₹8000",

          famousFor: [
            "Camel Safari",
            "Desert Camping",
            "Sunset Views",
            "Folk Dance",
          ],

          highlights: [
            "Desert Ride",
            "Camping",
            "Photography",
            "Cultural Show",
          ],

          map: "https://maps.google.com/?q=Sam+Sand+Dunes",
        },

        {
          id: 808,
          name: "Jodhpur",
          category: "City",
          rating: 4.8,
          location: "Jodhpur",
          image:
            "https://upload.wikimedia.org/wikipedia/commons/9/99/Mehrangarh_Fort_sanhita.jpg",
          description:
            "Jodhpur, the Blue City, is famous for its blue houses and royal heritage.",

          about:
            "A vibrant city at the edge of the Thar Desert dominated by Mehrangarh Fort.",

          bestTime: "October to March",

          price: "₹2000 - ₹12000",

          famousFor: ["Blue Houses", "Forts", "Desert Culture", "Markets"],

          highlights: ["City View", "Fort Visit", "Shopping", "Photography"],

          map: "https://maps.google.com/?q=Jodhpur",
        },

        {
          id: 809,
          name: "Mehrangarh Fort",
          category: "Fort",
          rating: 5.0,
          location: "Jodhpur",
          image:
            "https://cdn.britannica.com/39/242539-050-97AFAE4E/Mehrangarh-fortress-Jodhpur-Rajasthan-India.jpg",
          description:
            "Mehrangarh Fort is one of the largest forts in India with stunning hilltop views.",

          about:
            "A massive fort with museums, palaces and panoramic views of the Blue City.",

          bestTime: "October to March",

          price: "₹100 - ₹600",

          famousFor: [
            "Massive Fort",
            "Hilltop View",
            "Museums",
            "Royal History",
          ],

          highlights: [
            "Fort Exploration",
            "Photography",
            "Museum",
            "City View",
          ],

          map: "https://maps.google.com/?q=Mehrangarh+Fort",
        },

        {
          id: 810,
          name: "Ranthambore National Park",
          category: "Wildlife",
          rating: 4.9,
          location: "Sawai Madhopur",
          image:
            "https://www.rajasthanplaces.com/wp-content/uploads/2025/09/Ranthambore-National-Park.webp",
          description:
            "Ranthambore National Park is one of the best places in India to see Bengal tigers.",

          about:
            "A wildlife sanctuary combining forest and ancient ruins inside the jungle.",

          bestTime: "October to June",

          price: "₹1500 - ₹5000",

          famousFor: [
            "Tiger Safari",
            "Wildlife",
            "Jungle Tour",
            "Nature Photography",
          ],

          highlights: [
            "Safari",
            "Wildlife Spotting",
            "Photography",
            "Nature Experience",
          ],

          map: "https://maps.google.com/?q=Ranthambore+National+Park",
        },

        {
          id: 811,
          name: "Chittorgarh Fort",
          category: "Fort",
          rating: 4.8,
          location: "Chittorgarh",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/2-chittorgarh-fort-chittorgarh-rajasthan-attr-hero?qlt=82&ts=1727352797180",
          description:
            "Chittorgarh Fort is the largest fort in India and a symbol of Rajput bravery.",

          about:
            "A historic fort known for tales of sacrifice, heroism and Rajput pride.",

          bestTime: "October to March",

          price: "₹50 - ₹200",

          famousFor: [
            "Largest Fort",
            "Rajput History",
            "Jauhar Stories",
            "Ancient Architecture",
          ],

          highlights: [
            "Heritage Walk",
            "Photography",
            "History Tour",
            "Fort Exploration",
          ],

          map: "https://maps.google.com/?q=Chittorgarh+Fort",
        },

        {
          id: 812,
          name: "Bikaner",
          category: "Heritage",
          rating: 4.7,
          location: "Bikaner",
          image:
            "https://rajwadacab.com/wp-content/uploads/2022/05/Bikaner-750x428.jpg.webp",
          description:
            "Bikaner is a desert city known for its forts, sweets and camel breeding farms.",

          about:
            "A royal city offering forts, temples and famous Rajasthani snacks.",

          bestTime: "October to March",

          price: "₹1500 - ₹10000",

          famousFor: [
            "Camel Breeding",
            "Junagarh Fort",
            "Sweets",
            "Desert Culture",
          ],

          highlights: [
            "Fort Visit",
            "Food Experience",
            "Camel Ride",
            "Heritage Tour",
          ],

          map: "https://maps.google.com/?q=Bikaner",
        },
      ],
    },
    {
      id: 9,
      name: "Uttar Pradesh",
      description:
        "Explore historical monuments, spiritual cities, temples, wildlife and rich culture of Uttar Pradesh.",
      banner: "https://images.unsplash.com/photo-1564507592333-c60657eea523",
      videos: ["https://www.pexels.com/download/video/16668745/"],

      places: [
        {
          id: 901,
          name: "Taj Mahal",
          category: "Heritage",
          rating: 5.0,
          location: "Agra",
          image:
            "https://media.architecturaldigest.com/photos/67acb9b0339bcbaaadeb91b5/1:1/w_4000,h_4000,c_limit/GettyImages-873536102.jpg",
          description:
            "The Taj Mahal is one of the Seven Wonders of the World and a symbol of love.",

          about:
            "Built by Emperor Shah Jahan in memory of Mumtaz Mahal, it is a UNESCO World Heritage Site.",

          bestTime: "October to March",

          price: "₹50 - ₹1300",

          famousFor: [
            "White Marble Architecture",
            "Seven Wonders of the World",
            "Love Symbol",
            "UNESCO Site",
          ],

          highlights: [
            "Sunrise View",
            "Photography",
            "Garden Walk",
            "Monument Tour",
          ],

          map: "https://maps.google.com/?q=Taj+Mahal",
        },

        {
          id: 902,
          name: "Agra Fort",
          category: "Fort",
          rating: 4.8,
          location: "Agra",
          image:
            "https://img-cdn.publive.online/fit-in/1200x675/filters:format(webp)/local-samosal/media/media_files/2025/01/10/IyeE4HbeMA6wdYjqYZTm.png",
          description:
            "Agra Fort is a UNESCO World Heritage red sandstone fort in Agra.",

          about:
            "A historic Mughal fortress that served as the main residence of emperors.",

          bestTime: "October to March",

          price: "₹40 - ₹650",

          famousFor: [
            "Mughal Architecture",
            "Red Fort Structure",
            "Royal History",
            "UNESCO Site",
          ],

          highlights: [
            "Fort Tour",
            "History Walk",
            "Architecture",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Agra+Fort",
        },

        {
          id: 903,
          name: "Varanasi",
          category: "Spiritual",
          rating: 4.9,
          location: "Varanasi",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRMg1oKFvTyfzdp221eRFPaeKnuRfOFDl8eA&s",
          description:
            "Varanasi is one of the oldest living cities in the world and a major spiritual hub.",

          about:
            "Known for Ganga ghats, evening aarti and deep cultural heritage.",

          bestTime: "October to March",

          price: "₹1000 - ₹8000",

          famousFor: [
            "Ganga Aarti",
            "Ghats",
            "Spiritual Rituals",
            "Ancient City",
          ],

          highlights: [
            "Boat Ride",
            "Evening Aarti",
            "Temple Visit",
            "Cultural Experience",
          ],

          map: "https://maps.google.com/?q=Varanasi",
        },

        {
          id: 904,
          name: "Kashi Vishwanath Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "Varanasi",
          image:
            "https://cdn.triptotemples.com/ImageManager/66a093c4e15aead00e2de843-kashi-vishwanath-temple-history-(1).jpg",
          description:
            "Kashi Vishwanath Temple is one of the most sacred Shiva temples in India.",

          about:
            "Dedicated to Lord Shiva and located on the banks of the Ganges.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "Lord Shiva Temple",
            "Jyotirlinga",
            "Religious Importance",
            "Ganga Proximity",
          ],

          highlights: [
            "Temple Visit",
            "Aarti",
            "Spiritual Experience",
            "Architecture",
          ],

          map: "https://maps.google.com/?q=Kashi+Vishwanath+Temple",
        },

        {
          id: 905,
          name: "Ayodhya",
          category: "Spiritual",
          rating: 5.0,
          location: "Ayodhya",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/ram-janmaboomi-ayodhya-uttar%20pradesh-1?qlt=82&ts=1726649833165",
          description:
            "Ayodhya is the birthplace of Lord Ram and a major pilgrimage city.",

          about:
            "A sacred city with temples, ghats and deep mythological significance.",

          bestTime: "October to March",

          price: "₹500 - ₹5000",

          famousFor: ["Ram Janmabhoomi", "Temples", "Mythology", "Ghats"],

          highlights: [
            "Temple Visit",
            "Aarti",
            "Spiritual Walk",
            "Cultural Experience",
          ],

          map: "https://maps.google.com/?q=Ayodhya",
        },

        {
          id: 906,
          name: "Ram Mandir",
          category: "Spiritual",
          rating: 5.0,
          location: "Ayodhya",
          image:
            "https://www.kailash-yatra.org/images/place/ram-mandir/shree-ram-janmaboomi-temple-ayodhya.jpg",
          description:
            "Ram Mandir is a newly built grand temple dedicated to Lord Ram.",

          about: "A major spiritual landmark symbolizing devotion and faith.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "Lord Ram Temple",
            "Architecture",
            "Pilgrimage",
            "Religious Significance",
          ],

          highlights: [
            "Temple Visit",
            "Spiritual Experience",
            "Photography",
            "Aarti",
          ],

          map: "https://maps.google.com/?q=Ram+Mandir+Ayodhya",
        },

        {
          id: 907,
          name: "Prayagraj Sangam",
          category: "Spiritual",
          rating: 4.9,
          location: "Prayagraj",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/triveni-sangam-prayagraj-uttar-pradesh-1-attr-hero?qlt=82&ts=1751459171785",
          description:
            "Prayagraj Sangam is the holy confluence of Ganga, Yamuna and Saraswati rivers.",

          about: "A sacred bathing site and host of the Kumbh Mela.",

          bestTime: "October to March",

          price: "₹100 - ₹1000",

          famousFor: [
            "Triveni Sangam",
            "Kumbh Mela",
            "Holy Bath",
            "Religious Importance",
          ],

          highlights: [
            "Boat Ride",
            "Holy Dip",
            "Photography",
            "Spiritual Experience",
          ],

          map: "https://maps.google.com/?q=Prayagraj+Sangam",
        },

        {
          id: 908,
          name: "Vrindavan",
          category: "Spiritual",
          rating: 4.9,
          location: "Mathura",
          image:
            "https://www.ayodhyacarhire.com/wp-content/uploads/2024/04/prem-mandir-1200x900.jpg",
          description: "Vrindavan is the land of Lord Krishna and devotion.",

          about:
            "Famous for temples, Holi celebrations and Krishna bhakti culture.",

          bestTime: "October to March",

          price: "₹500 - ₹5000",

          famousFor: [
            "Krishna Temples",
            "Holi Festival",
            "Prem Mandir",
            "Devotion",
          ],

          highlights: [
            "Temple Tour",
            "Aarti",
            "Cultural Experience",
            "Festival Visit",
          ],

          map: "https://maps.google.com/?q=Vrindavan",
        },

        {
          id: 909,
          name: "Jhansi Fort",
          category: "Fort",
          rating: 4.7,
          location: "Jhansi",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/jhansi-fort-jhansi-uttar-pradesh-4-attr-hero?qlt=82&ts=1726648951647",
          description:
            "Jhansi Fort is a historic fort linked to Rani Lakshmibai.",

          about: "A symbol of bravery and Indian freedom struggle.",

          bestTime: "October to March",

          price: "₹20 - ₹300",

          famousFor: [
            "Rani Lakshmibai",
            "Freedom History",
            "Fort Architecture",
            "Heritage",
          ],

          highlights: [
            "History Tour",
            "Museum Visit",
            "Photography",
            "Fort Walk",
          ],

          map: "https://maps.google.com/?q=Jhansi+Fort",
        },

        {
          id: 910,
          name: "Chitrakoot",
          category: "Nature",
          rating: 4.7,
          location: "Chitrakoot",
          image:
            "https://mmahadevtravels.com/wp-content/uploads/2025/04/banaras.jpg",
          description:
            "Chitrakoot is a spiritual and natural destination linked to Ramayana.",

          about:
            "Known for forests, temples, waterfalls and mythological significance.",

          bestTime: "July to March",

          price: "₹500 - ₹5000",

          famousFor: ["Ramayana Sites", "Forests", "Waterfalls", "Temples"],

          highlights: [
            "Nature Walk",
            "Spiritual Tour",
            "Photography",
            "Cultural Sites",
          ],

          map: "https://maps.google.com/?q=Chitrakoot",
        },
      ],
    },
    {
      id: 10,
      name: "Gujarat",
      description:
        "Explore white deserts, temples, wildlife, beaches, heritage sites and vibrant culture of Gujarat.",
      banner: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
      videos: ["https://www.pexels.com/download/video/16582401/"],

      places: [
        {
          id: 1001,
          name: "Statue of Unity",
          category: "Monument",
          rating: 5.0,
          location: "Kevadia",
          image:
            "https://gujarattourism.com/content/dam/gujrattourism/images/home_page/opti/SOU.jpg",
          description:
            "Statue of Unity is the world’s tallest statue dedicated to Sardar Vallabhbhai Patel.",

          about:
            "A massive engineering marvel surrounded by river views, gardens and museums.",

          bestTime: "October to March",

          price: "₹150 - ₹1000",

          famousFor: [
            "World’s Tallest Statue",
            "River View",
            "Museum",
            "Light Show",
          ],

          highlights: [
            "Sightseeing",
            "Photography",
            "Garden Visit",
            "Evening Light Show",
          ],

          map: "https://maps.google.com/?q=Statue+of+Unity",
        },

        {
          id: 1002,
          name: "Rann of Kutch",
          category: "Desert",
          rating: 5.0,
          location: "Kutch",
          image:
            "https://www.tripsavvy.com/thmb/Yh7C0nh6CKbB5BmhRz3il-V8sm8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-537000923-541774dbe2d44759815fdf0719b04685.jpg",
          description:
            "Rann of Kutch is a vast white salt desert known for its surreal landscapes.",

          about:
            "Famous for Rann Utsav, cultural festivals, folk music and handicrafts.",

          bestTime: "November to February",

          price: "₹1000 - ₹8000",

          famousFor: [
            "White Desert",
            "Rann Utsav",
            "Cultural Festival",
            "Salt Plains",
          ],

          highlights: [
            "Camel Ride",
            "Sunset View",
            "Cultural Show",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Rann+of+Kutch",
        },

        {
          id: 1003,
          name: "Somnath Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "Somnath",
          image:
            "https://www.thehitavada.com/Encyc/2026/1/9/Swabhiman-Parva-begins-at-Somnath-Temple-in-Gujarat_202601091136399612_H@@IGHT_482_W@@IDTH_803.jpg",
          description:
            "Somnath Temple is one of the 12 Jyotirlingas dedicated to Lord Shiva.",

          about:
            "A sacred temple located on the Arabian Sea coast with deep historical and spiritual importance.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "Jyotirlinga Temple",
            "Sea View",
            "Religious Significance",
            "Aarti Ceremony",
          ],

          highlights: [
            "Temple Visit",
            "Spiritual Experience",
            "Sea View",
            "Evening Aarti",
          ],

          map: "https://maps.google.com/?q=Somnath+Temple",
        },

        {
          id: 1004,
          name: "Dwarkadhish Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "Dwarka",
          image:
            "https://gujarattourism.com/content/dam/gujrattourism/images/religious-sites/dwarkadhish-temple/gallery/Dwarkadhish%20Temple0.jpg",
          description:
            "Dwarkadhish Temple is dedicated to Lord Krishna and is part of Char Dham pilgrimage.",

          about:
            "A historic temple believed to be built by Krishna’s great-grandson.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "Lord Krishna Temple",
            "Char Dham",
            "Arabian Sea Coast",
            "Religious Heritage",
          ],

          highlights: ["Temple Darshan", "Aarti", "Sea View", "Pilgrimage"],

          map: "https://maps.google.com/?q=Dwarkadhish+Temple",
        },

        {
          id: 1005,
          name: "Gir National Park",
          category: "Wildlife",
          rating: 4.9,
          location: "Junagadh",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/gir-national-park-rajkot-gujarat-1-attr-hero?qlt=82&ts=1747685045542",
          description:
            "Gir National Park is the only natural habitat of Asiatic lions.",

          about:
            "A dense forest ecosystem offering safari experiences and rich biodiversity.",

          bestTime: "December to March",

          price: "₹1000 - ₹5000",

          famousFor: [
            "Asiatic Lions",
            "Wildlife Safari",
            "Forest Ecosystem",
            "Bird Watching",
          ],

          highlights: [
            "Jeep Safari",
            "Wildlife Spotting",
            "Photography",
            "Nature Experience",
          ],

          map: "https://maps.google.com/?q=Gir+National+Park",
        },

        {
          id: 1006,
          name: "Ahmedabad",
          category: "City",
          rating: 4.8,
          location: "Ahmedabad",
          image:
            "https://cdn.abhibus.com/2024/01/Discover-The-Places-to-Visit-in-Ahmedabad.jpg",
          description:
            "Ahmedabad is a vibrant city known for heritage, food and modern development.",

          about:
            "A UNESCO World Heritage City with rich culture and historical architecture.",

          bestTime: "October to March",

          price: "₹1000 - ₹8000",

          famousFor: [
            "Street Food",
            "Heritage Sites",
            "Sabarmati Riverfront",
            "Culture",
          ],

          highlights: [
            "City Tour",
            "Food Experience",
            "Shopping",
            "Heritage Walk",
          ],

          map: "https://maps.google.com/?q=Ahmedabad",
        },

        {
          id: 1007,
          name: "Sabarmati Ashram",
          category: "Heritage",
          rating: 4.8,
          location: "Ahmedabad",
          image:
            "https://aha.nascentinfo.com/heritage/sites/default/files/heritage_image/DSC_1765%20A.jpg",
          description:
            "Sabarmati Ashram is the residence of Mahatma Gandhi during India’s freedom struggle.",

          about:
            "A peaceful place showcasing Gandhi’s life, ideology and history of independence movement.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "Mahatma Gandhi",
            "Freedom Struggle",
            "Peaceful Environment",
            "Historical Museum",
          ],

          highlights: [
            "Museum Visit",
            "Heritage Walk",
            "Learning History",
            "Peaceful Experience",
          ],

          map: "https://maps.google.com/?q=Sabarmati+Ashram",
        },

        {
          id: 1008,
          name: "Saputara",
          category: "Hill Station",
          rating: 4.7,
          location: "Dang",
          image:
            "https://darpan.blog/wp-content/uploads/2016/03/2-Saputara-Ropeway-Tarun-Chandel.jpg",
          description:
            "Saputara is Gujarat’s only hill station known for greenery and cool climate.",

          about:
            "A scenic getaway in the Western Ghats with lakes, viewpoints and ropeways.",

          bestTime: "October to March",

          price: "₹1000 - ₹6000",

          famousFor: ["Hill Station", "Ropeway", "Lake View", "Nature"],

          highlights: ["Boating", "Trekking", "Sunset View", "Nature Walk"],

          map: "https://maps.google.com/?q=Saputara",
        },

        {
          id: 1009,
          name: "Mandvi Beach",
          category: "Beach",
          rating: 4.7,
          location: "Kutch",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/80/35/db/mandvi-beach.jpg?w=1200&h=-1&s=1",
          description:
            "Mandvi Beach is a peaceful beach known for clean sand and windmills.",

          about:
            "A less crowded beach offering camel rides and relaxing sunset views.",

          bestTime: "October to March",

          price: "₹500 - ₹3000",

          famousFor: ["Clean Beach", "Camel Ride", "Windmills", "Sunset"],

          highlights: [
            "Beach Walk",
            "Photography",
            "Relaxation",
            "Sunset View",
          ],

          map: "https://maps.google.com/?q=Mandvi+Beach",
        },

        {
          id: 1011,
          name: "Adalaj Stepwell",
          category: "Heritage",
          rating: 4.8,
          location: "Gandhinagar",
          image:
            "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0e/84/d7/89.jpg",
          description:
            "Adalaj Stepwell is a beautifully carved historical water structure.",

          about:
            "Built in the 15th century, it showcases Indo-Islamic architecture and craftsmanship.",

          bestTime: "October to March",

          price: "₹50 - ₹200",

          famousFor: [
            "Stepwell Architecture",
            "Carvings",
            "History",
            "Cooling Structure",
          ],

          highlights: [
            "Heritage Visit",
            "Photography",
            "Architecture",
            "History Tour",
          ],

          map: "https://maps.google.com/?q=Adalaj+Stepwell",
        },

        {
          id: 1014,
          name: "Bhuj",
          category: "Culture",
          rating: 4.7,
          location: "Kutch",
          image:
            "https://www.incredibleindia.gov.in/content/dam/incredible-india/images/gujarat/bhuj/attraction/hodka-village/hodka-village-bhuj-gujarat-1-attr-hero.jpg",
          description:
            "Bhuj is a cultural hub of Kutch known for handicrafts and heritage.",

          about:
            "A gateway to Rann of Kutch with rich traditions and artisan culture.",

          bestTime: "November to February",

          price: "₹1000 - ₹8000",

          famousFor: ["Handicrafts", "Culture", "Rann Access", "Heritage"],

          highlights: [
            "Shopping",
            "Cultural Tour",
            "Photography",
            "Local Food",
          ],

          map: "https://maps.google.com/?q=Bhuj",
        },

        {
          id: 1015,
          name: "Palitana Temples",
          category: "Spiritual",
          rating: 4.9,
          location: "Bhavnagar",
          image:
            "https://gujarattourism.com/content/dam/gujrattourism/images/religious-sites/palitana-and-shatrunjaya-hill/Palitana-And-Shatrunjaya-Hill-Thumbnail.jpg",
          description:
            "Palitana Temples are a major Jain pilgrimage site with hundreds of temples.",

          about:
            "Located on Shatrunjaya Hills, it requires climbing steps to reach the temple complex.",

          bestTime: "October to March",

          price: "₹100 - ₹500",

          famousFor: [
            "Jain Temples",
            "Hill Climb",
            "Spiritual Site",
            "Architecture",
          ],

          highlights: [
            "Trekking",
            "Pilgrimage",
            "Photography",
            "Spiritual Peace",
          ],

          map: "https://maps.google.com/?q=Palitana+Temples",
        },
      ],
    },
    {
      id: 11,
      name: "Delhi",
      description:
        "Explore historical monuments, street food, markets, culture, nightlife and modern attractions of Delhi.",
      banner: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
      videos: ["https://www.pexels.com/download/video/6583583/"],

      places: [
        {
          id: 1101,
          name: "India Gate",
          category: "Monument",
          rating: 4.9,
          location: "Central Delhi",
          image:
            "https://t4.ftcdn.net/jpg/07/24/54/37/360_F_724543702_X6g0dRWzWtEFPWXoiHAzXwZWnG3xKLxp.jpg",
          description:
            "India Gate is a war memorial dedicated to Indian soldiers who lost their lives in World War I.",

          about:
            "A national landmark surrounded by lush lawns, it is a popular evening hangout spot and beautifully lit at night.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "War Memorial",
            "Evening Walks",
            "Night Lighting",
            "National Ceremonies",
          ],

          highlights: [
            "Monument View",
            "Photography",
            "Gardens",
            "Family Outing",
          ],

          map: "https://maps.google.com/?q=India+Gate+Delhi",
        },

        {
          id: 1102,
          name: "Red Fort",
          category: "Heritage",
          rating: 4.8,
          location: "Old Delhi",
          image:
            "https://media.istockphoto.com/id/530741074/photo/red-fort-lal-qila-with-indian-flag-delhi-india.jpg?s=612x612&w=0&k=20&c=7BTI-dgQNPPTq2yARrwIBf2yIqO4PUPX1EJY5ITIyoM=",
          description:
            "Red Fort is a UNESCO World Heritage Site and an iconic symbol of India's history.",

          about:
            "Built by Mughal Emperor Shah Jahan, it showcases stunning Mughal architecture and hosts Independence Day celebrations.",

          bestTime: "November to February",

          price: "₹35 (Indian), ₹500+ (Foreign tourists approx.)",

          famousFor: [
            "Mughal Architecture",
            "Light & Sound Show",
            "Independence Day Speech",
            "Historical Museum",
          ],

          highlights: [
            "Heritage Walk",
            "Architecture",
            "Museum",
            "Photography",
          ],

          map: "https://maps.google.com/?q=Red+Fort+Delhi",
        },

        {
          id: 1103,
          name: "Qutub Minar",
          category: "Heritage",
          rating: 4.9,
          location: "South Delhi",
          image:
            "https://plus.unsplash.com/premium_photo-1697729438410-d53c666e3810?fm=jpg&q=60&w=3000&auto=format&fit=crop",
          description:
            "Qutub Minar is the tallest brick minaret in the world and a UNESCO World Heritage Site.",

          about:
            "Built in the 12th century, it represents early Indo-Islamic architecture and is surrounded by ancient ruins.",

          bestTime: "October to March",

          price: "₹35 (Indian), ₹550+ (Foreign tourists approx.)",

          famousFor: [
            "Tall Minaret",
            "UNESCO Site",
            "Iron Pillar",
            "Ancient Ruins",
          ],

          highlights: [
            "Historical Structure",
            "Photography",
            "Gardens",
            "Heritage Exploration",
          ],

          map: "https://maps.google.com/?q=Qutub+Minar",
        },

        {
          id: 1104,
          name: "Lotus Temple",
          category: "Spiritual",
          rating: 4.8,
          location: "South Delhi",
          image:
            "https://images.unsplash.com/photo-1688257609244-3f2a893f19d6?w=600&auto=format&fit=crop",
          description:
            "Lotus Temple is a Baháʼí House of Worship shaped like a lotus flower.",

          about:
            "Known for its peaceful environment, it welcomes people of all religions for meditation and silence.",

          bestTime: "October to March",

          price: "Free",

          famousFor: [
            "Lotus Architecture",
            "Meditation",
            "Peaceful Atmosphere",
            "Spiritual Unity",
          ],

          highlights: [
            "Silent Hall",
            "Architecture",
            "Gardens",
            "Peace Experience",
          ],

          map: "https://maps.google.com/?q=Lotus+Temple+Delhi",
        },

        {
          id: 1105,
          name: "Akshardham Temple",
          category: "Spiritual",
          rating: 5.0,
          location: "East Delhi",
          image: "https://www.airpano.com/files/akshardham_01_big.jpg",
          description:
            "Akshardham Temple is a modern architectural marvel dedicated to Bhagwan Swaminarayan.",

          about:
            "It showcases Indian culture, spirituality, and history through exhibitions, boat rides, and light shows.",

          bestTime: "October to March",

          price: "Free entry (exhibitions paid)",

          famousFor: [
            "Cultural Exhibitions",
            "Light Show",
            "Boat Ride",
            "Stone Architecture",
          ],

          highlights: [
            "Grand Structure",
            "Gardens",
            "Shows",
            "Cultural Learning",
          ],

          map: "https://maps.google.com/?q=Akshardham+Temple+Delhi",
        },

        {
          id: 1106,
          name: "Connaught Place",
          category: "City",
          rating: 4.7,
          location: "Central Delhi",
          image:
            "https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2019/07/Connaught-Place-Vehicle-Free-Zone.jpg",
          description:
            "Connaught Place is one of the largest commercial and financial hubs in Delhi.",

          about:
            "A vibrant area filled with restaurants, shops, cafes, and colonial-era architecture.",

          bestTime: "October to March",

          price: "Free entry",

          famousFor: [
            "Shopping",
            "Restaurants",
            "Nightlife",
            "Colonial Architecture",
          ],

          highlights: [
            "Cafe Hopping",
            "Street Shopping",
            "Night Walks",
            "Entertainment",
          ],

          map: "https://maps.google.com/?q=Connaught+Place+Delhi",
        },
      ],
    },
    {
      id: 12,
      name: "Kerala",
      description:
        "Explore backwaters, hill stations, beaches, wildlife and waterfalls of God's Own Country.",
      banner: "https://images.unsplash.com/photo-1602216056096-3b40cc0c8c62",

      videos: [
        "https://www.pexels.com/download/video/35576146/",
        "https://www.pexels.com/download/video/35278319/",
      ],

      places: [
        {
          id: 1201,
          name: "Munnar",
          category: "Hill Station",
          rating: 4.9,
          location: "Idukki, Kerala",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/db/d3/f9/munnar-largejpg.jpg?w=700&h=400&s=1",
          description:
            "Munnar is a beautiful hill station known for tea plantations, misty hills and scenic valleys.",

          about:
            "Munnar offers endless tea gardens, cool climate, waterfalls and breathtaking viewpoints ideal for nature lovers and honeymoon trips.",

          bestTime: "September to March",

          price: "₹2000 - ₹12000",

          famousFor: [
            "Tea Gardens",
            "Eravikulam National Park",
            "Mattupetty Dam",
            "Echo Point",
          ],

          highlights: ["Tea Estates", "Hill Views", "Wildlife", "Photography"],

          map: "https://maps.google.com/?q=Munnar",
        },
        {
          id: 1202,
          name: "Alleppey",
          category: "Backwaters",
          rating: 4.8,
          location: "Alappuzha, Kerala",
          image:
            "https://deih43ym53wif.cloudfront.net/large_alleppey-kerala-india-shutterstock_1154918653_25793b1171.jpeg",
          description:
            "Alleppey is famous for its peaceful backwaters and traditional houseboat cruises.",

          about:
            "Known as the Venice of the East, Alleppey offers houseboat stays, palm-lined canals, and serene water journeys.",

          bestTime: "November to February",

          price: "₹3000 - ₹15000",

          famousFor: [
            "Houseboats",
            "Backwaters",
            "Vembanad Lake",
            "Village Life",
          ],

          highlights: [
            "Boat Stay",
            "Sunset Views",
            "Coconut Trees",
            "Relaxation",
          ],

          map: "https://maps.google.com/?q=Alleppey",
        },
        {
          id: 1203,
          name: "Wayanad",
          category: "Hill Station / Wildlife",
          rating: 4.7,
          location: "Wayanad, Kerala",
          image:
            "https://visit-wayanad.com/wp-content/uploads/2024/10/glass-bridge-900-kandi-wayanad-768x768.jpg",
          description:
            "Wayanad is a green paradise with forests, waterfalls, caves and wildlife.",

          about:
            "A perfect blend of nature and adventure with trekking trails, wildlife sanctuaries and ancient caves.",

          bestTime: "October to May",

          price: "₹1500 - ₹10000",

          famousFor: [
            "Edakkal Caves",
            "Banasura Sagar Dam",
            "Wildlife Sanctuary",
            "Waterfalls",
          ],

          highlights: ["Trekking", "Forest Safari", "Waterfalls", "Nature"],

          map: "https://maps.google.com/?q=Wayanad",
        },
        {
          id: 1204,
          name: "Kovalam",
          category: "Beach",
          rating: 4.6,
          location: "Thiruvananthapuram, Kerala",
          image:
            "https://s7ap1.scene7.com/is/image/incredibleindia/kovalam-beach-thiruvananthapuram-kerala-1-attr-hero?qlt=82&ts=1742152480819",
          description:
            "Kovalam is a famous beach destination known for its lighthouse and calm sea views.",

          about:
            "A popular tourist beach with golden sand, surfing options, and beautiful sunset views.",

          bestTime: "September to March",

          price: "₹1000 - ₹8000",

          famousFor: [
            "Lighthouse Beach",
            "Sunset Views",
            "Ayurvedic Spas",
            "Water Sports",
          ],

          highlights: ["Beach Walk", "Sunset", "Relaxation", "Photography"],

          map: "https://maps.google.com/?q=Kovalam",
        },
        {
          id: 1205,
          name: "Athirappilly Falls",
          category: "Waterfall",
          rating: 4.9,
          location: "Thrissur, Kerala",
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/4b/a2/1c/athirapally-falls-in.jpg?w=1200&h=-1&s=1",
          description:
            "Athirappilly Falls is the largest waterfall in Kerala, often called the Niagara of India.",

          about:
            "A breathtaking waterfall surrounded by dense forest, popular for movies and nature photography.",

          bestTime: "June to September",

          price: "₹500 - ₹3000",

          famousFor: [
            "Big Waterfall",
            "Rainforest",
            "Film Shooting Spot",
            "Nature Views",
          ],

          highlights: ["Waterfall View", "Trekking", "Photography", "Nature"],

          map: "https://maps.google.com/?q=Athirappilly+Falls",
        },
      ],
    },
  ],
};
export default Database;
