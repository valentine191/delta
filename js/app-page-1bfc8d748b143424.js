(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    549: (e, a, n) => {
      Promise.resolve().then(n.bind(n, 3792));
    },
    3792: (e, a, n) => {
      "use strict";
      n.r(a), n.d(a, { default: () => c });
      var t = n(5853),
        i = n(6766),
        l = n(6874),
        r = n.n(l),
        o = n(5695),
        s = n(2115);
      function d() {
        let e = (0, o.useRouter)(),
          a = (0, o.useSearchParams)(),
          [n, l] = (0, s.useState)("roundtrip");
        return (
          (0, s.useEffect)(() => {
            let e = new Date(),
              a = new Date(e);
            a.setDate(e.getDate() + 7);
            let n = new Date(a);
            n.setDate(a.getDate() + 7);
            let t = document.getElementById("departure-date"),
              i = document.getElementById("return-date");
            t &&
              ((t.value = a.toISOString().split("T")[0]),
              (t.min = e.toISOString().split("T")[0])),
              i &&
                ((i.value = n.toISOString().split("T")[0]),
                (i.min = a.toISOString().split("T")[0]));
            let l = document.getElementById("trip-type"),
              r = document.getElementById("return-date-container");
            if (l && r) {
              function o() {
                "oneway" === l.value
                  ? (r.style.display = "none")
                  : (r.style.display = "block");
              }
              l.addEventListener("change", o), o();
            }
            t &&
              i &&
              t.addEventListener("change", function () {
                let e = new Date(this.value),
                  a = new Date(e);
                if (
                  (a.setDate(e.getDate() + 1),
                  (i.min = a.toISOString().split("T")[0]),
                  new Date(i.value) <= e)
                ) {
                  let a = new Date(e);
                  a.setDate(e.getDate() + 7),
                    (i.value = a.toISOString().split("T")[0]);
                }
              });
          }, []),
          (0, t.FD)("div", {
            className: "min-h-screen bg-white",
            children: [
              (0, t.Y)("header", {
                className: "bg-white py-4 px-4 lg:px-8",
                children: (0, t.FD)("div", {
                  className:
                    "max-w-7xl mx-auto flex items-center justify-between",
                  children: [
                    (0, t.Y)("div", {
                      className:
                        "text-xl font-bold text-gray-800 tracking-wide",
                      children: "FLIGHT RESERVATIONS",
                    }),
                    (0, t.FD)("div", {
                      className: "flex items-center gap-4",
                      children: [
                        (0, t.FD)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            (0, t.Y)("div", {
                              className: "w-2 h-2 bg-blue-500 rounded-full",
                            }),
                            (0, t.Y)("span", {
                              className: "text-blue-500 text-sm font-medium",
                              children: "Agent is available now",
                            }),
                          ],
                        }),
                        (0, t.Y)("a", {
                          href: "tel:+18337005847",
                          className:
                            "text-gray-700 font-semibold text-xl hidden md:block",
                          children: "(833) 700-5847",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.Y)("section", {
                className: "relative min-h-[600px] flex items-center",
                style: {
                  background:
                    "linear-gradient(135deg, rgba(43, 68, 93, 0.75) 0%, rgba(43, 68, 93, 0.6) 40%, rgba(43, 68, 93, 0.2) 100%),\n                      url('https://ext.same-assets.com/3869182445/4133045490.webp') center/cover no-repeat",
                },
                children: (0, t.Y)("div", {
                  className: "max-w-7xl mx-auto px-8 w-full",
                  children: (0, t.Y)("div", {
                    className: "flex items-center justify-center",
                    children: (0, t.FD)("div", {
                      className: "text-white text-center max-w-4xl",
                      children: [
                        (0, t.Y)("h1", {
                          className:
                            "text-5xl lg:text-6xl font-bold mb-6 leading-tight",
                          children: "24/7 Airline Reservations & Support Desk",
                        }),
                        (0, t.Y)("p", {
                          className: "text-2xl lg:text-3xl mb-10 font-light",
                          children: "We Try To beat any online ticket price.",
                        }),
                        (0, t.Y)("div", {
                          className: "mb-8",
                          children: (0, t.FD)("a", {
                            href: "tel:+18337005847",
                            className:
                              "inline-flex items-center gap-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-10 rounded-xl text-xl shadow-xl transition-all duration-200 hover:shadow-2xl",
                            children: [
                              (0, t.Y)("svg", {
                                className: "w-6 h-6 fill-white",
                                viewBox: "0 0 24 24",
                                children: (0, t.Y)("path", {
                                  d: "M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z",
                                }),
                              }),
                              "(833) 700-5847",
                            ],
                          }),
                        }),
                        (0, t.Y)("p", {
                          className: "text-white text-xl font-semibold",
                          children: "24/7 SUPPORT | NO HOLD TIME",
                        }),
                      ],
                    }),
                  }),
                }),
              }),
              (0, t.Y)("section", {
                className: "bg-white py-8 -mt-16 relative z-10",
                children: (0, t.Y)("div", {
                  className: "max-w-6xl mx-auto px-4",
                  children: (0, t.Y)("div", {
                    className: "bg-white rounded-2xl shadow-2xl p-10",
                    children: (0, t.FD)("div", {
                      className: "grid grid-cols-2 md:grid-cols-4 gap-8",
                      children: [
                        (0, t.FD)("div", {
                          className: "text-center",
                          children: [
                            (0, t.Y)(i.default, {
                              src: "https://ext.same-assets.com/3869182445/901828617.svg",
                              alt: "New Bookings",
                              width: 60,
                              height: 60,
                              className: "mx-auto mb-4",
                            }),
                            (0, t.Y)("p", {
                              className: "text-blue-600 font-bold text-sm",
                              children: "NEW BOOKINGS",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "text-center",
                          children: [
                            (0, t.Y)(i.default, {
                              src: "https://ext.same-assets.com/3869182445/2595195981.svg",
                              alt: "Changes",
                              width: 60,
                              height: 60,
                              className: "mx-auto mb-4",
                            }),
                            (0, t.Y)("p", {
                              className: "text-blue-600 font-bold text-sm",
                              children: "CHANGES",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "text-center",
                          children: [
                            (0, t.Y)(i.default, {
                              src: "https://ext.same-assets.com/3869182445/3163435398.svg",
                              alt: "Cancellations",
                              width: 60,
                              height: 60,
                              className: "mx-auto mb-4",
                            }),
                            (0, t.Y)("p", {
                              className: "text-blue-600 font-bold text-sm",
                              children: "CANCELLATIONS",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "text-center",
                          children: [
                            (0, t.Y)(i.default, {
                              src: "https://ext.same-assets.com/3869182445/3270333170.svg",
                              alt: "Refunds",
                              width: 60,
                              height: 60,
                              className: "mx-auto mb-4",
                            }),
                            (0, t.Y)("p", {
                              className: "text-blue-600 font-bold text-sm",
                              children: "REFUNDS",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
              }),
              (0, t.Y)("section", {
                className: "bg-gradient-to-b from-slate-100 to-slate-200 py-20",
                children: (0, t.Y)("div", {
                  className: "max-w-5xl mx-auto px-4",
                  children: (0, t.FD)("div", {
                    className:
                      "bg-white rounded-3xl shadow-2xl p-8 border border-gray-100",
                    children: [
                      (0, t.FD)("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8",
                        children: [
                          (0, t.Y)("div", {
                            className: "relative",
                            children: (0, t.FD)("select", {
                              id: "trip-type",
                              value: n,
                              onChange: (e) => l(e.target.value),
                              className:
                                "w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-200 bg-white",
                              children: [
                                (0, t.Y)("option", {
                                  value: "roundtrip",
                                  children: "Roundtrip",
                                }),
                                (0, t.Y)("option", {
                                  value: "oneway",
                                  children: "One-way",
                                }),
                              ],
                            }),
                          }),
                          (0, t.Y)("div", {
                            className: "relative",
                            children: (0, t.FD)("select", {
                              id: "passengers",
                              className:
                                "w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-200 bg-white",
                              children: [
                                (0, t.Y)("option", {
                                  value: "1",
                                  children: "1 Adult",
                                }),
                                (0, t.Y)("option", {
                                  value: "2",
                                  children: "2 Adults",
                                }),
                                (0, t.Y)("option", {
                                  value: "3",
                                  children: "3 Adults",
                                }),
                                (0, t.Y)("option", {
                                  value: "4",
                                  children: "4 Adults",
                                }),
                                (0, t.Y)("option", {
                                  value: "5",
                                  children: "5 Adults",
                                }),
                                (0, t.Y)("option", {
                                  value: "6",
                                  children: "6+ Adults",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      (0, t.FD)("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8",
                        children: [
                          (0, t.FD)("div", {
                            children: [
                              (0, t.Y)("label", {
                                className:
                                  "block text-lg font-semibold text-gray-700 mb-3",
                                children: "From",
                              }),
                              (0, t.Y)("input", {
                                id: "from-city",
                                type: "text",
                                placeholder: "e.g. London, UK (LHR)",
                                list: "from-cities",
                                className:
                                  "w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-200",
                              }),
                              (0, t.FD)("datalist", {
                                id: "from-cities",
                                children: [
                                  (0, t.Y)("option", {
                                    value: "New York, NY (JFK)",
                                    children: "New York, NY - John F. Kennedy",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Los Angeles, CA (LAX)",
                                    children: "Los Angeles, CA - LAX",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Chicago, IL (ORD)",
                                    children: "Chicago, IL - O'Hare",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Miami, FL (MIA)",
                                    children: "Miami, FL - Miami International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "San Francisco, CA (SFO)",
                                    children: "San Francisco, CA - SFO",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Las Vegas, NV (LAS)",
                                    children: "Las Vegas, NV - McCarran",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Seattle, WA (SEA)",
                                    children: "Seattle, WA - Sea-Tac",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Boston, MA (BOS)",
                                    children: "Boston, MA - Logan",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Orlando, FL (MCO)",
                                    children:
                                      "Orlando, FL - Orlando International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Denver, CO (DEN)",
                                    children:
                                      "Denver, CO - Denver International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Atlanta, GA (ATL)",
                                    children:
                                      "Atlanta, GA - Hartsfield-Jackson",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Dallas, TX (DFW)",
                                    children: "Dallas, TX - DFW",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Houston, TX (IAH)",
                                    children:
                                      "Houston, TX - Bush Intercontinental",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Phoenix, AZ (PHX)",
                                    children: "Phoenix, AZ - Sky Harbor",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Washington, DC (DCA)",
                                    children:
                                      "Washington, DC - Reagan National",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Toronto, Canada (YYZ)",
                                    children: "Toronto, Canada - Pearson",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Vancouver, Canada (YVR)",
                                    children:
                                      "Vancouver, Canada - Vancouver International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Montreal, Canada (YUL)",
                                    children:
                                      "Montreal, Canada - Pierre Elliott Trudeau",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Mexico City, Mexico (MEX)",
                                    children:
                                      "Mexico City, Mexico - Benito Ju\xe1rez",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Cancun, Mexico (CUN)",
                                    children:
                                      "Cancun, Mexico - Cancun International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "London, UK (LHR)",
                                    children: "London, UK - Heathrow",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "London, UK (LGW)",
                                    children: "London, UK - Gatwick",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Paris, France (CDG)",
                                    children:
                                      "Paris, France - Charles de Gaulle",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Amsterdam, Netherlands (AMS)",
                                    children:
                                      "Amsterdam, Netherlands - Schiphol",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Frankfurt, Germany (FRA)",
                                    children:
                                      "Frankfurt, Germany - Frankfurt Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Madrid, Spain (MAD)",
                                    children: "Madrid, Spain - Barajas",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Barcelona, Spain (BCN)",
                                    children: "Barcelona, Spain - El Prat",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Rome, Italy (FCO)",
                                    children: "Rome, Italy - Fiumicino",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Milan, Italy (MXP)",
                                    children: "Milan, Italy - Malpensa",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Munich, Germany (MUC)",
                                    children:
                                      "Munich, Germany - Munich Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Zurich, Switzerland (ZUR)",
                                    children:
                                      "Zurich, Switzerland - Zurich Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Vienna, Austria (VIE)",
                                    children:
                                      "Vienna, Austria - Vienna International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Brussels, Belgium (BRU)",
                                    children:
                                      "Brussels, Belgium - Brussels Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Copenhagen, Denmark (CPH)",
                                    children: "Copenhagen, Denmark - Kastrup",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Stockholm, Sweden (ARN)",
                                    children: "Stockholm, Sweden - Arlanda",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Oslo, Norway (OSL)",
                                    children: "Oslo, Norway - Gardermoen",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Helsinki, Finland (HEL)",
                                    children: "Helsinki, Finland - Vantaa",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Dublin, Ireland (DUB)",
                                    children:
                                      "Dublin, Ireland - Dublin Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Lisbon, Portugal (LIS)",
                                    children: "Lisbon, Portugal - Portela",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Athens, Greece (ATH)",
                                    children:
                                      "Athens, Greece - Eleftherios Venizelos",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Istanbul, Turkey (IST)",
                                    children:
                                      "Istanbul, Turkey - Istanbul Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Moscow, Russia (SVO)",
                                    children: "Moscow, Russia - Sheremetyevo",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Tokyo, Japan (NRT)",
                                    children: "Tokyo, Japan - Narita",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Tokyo, Japan (HND)",
                                    children: "Tokyo, Japan - Haneda",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Seoul, South Korea (ICN)",
                                    children: "Seoul, South Korea - Incheon",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Beijing, China (PEK)",
                                    children:
                                      "Beijing, China - Capital International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Shanghai, China (PVG)",
                                    children: "Shanghai, China - Pudong",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Hong Kong (HKG)",
                                    children:
                                      "Hong Kong - Hong Kong International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Singapore (SIN)",
                                    children: "Singapore - Changi Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Bangkok, Thailand (BKK)",
                                    children:
                                      "Bangkok, Thailand - Suvarnabhumi",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Kuala Lumpur, Malaysia (KUL)",
                                    children: "Kuala Lumpur, Malaysia - KLIA",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Jakarta, Indonesia (CGK)",
                                    children:
                                      "Jakarta, Indonesia - Soekarno-Hatta",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Manila, Philippines (MNL)",
                                    children:
                                      "Manila, Philippines - Ninoy Aquino",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Mumbai, India (BOM)",
                                    children:
                                      "Mumbai, India - Chhatrapati Shivaji",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Delhi, India (DEL)",
                                    children:
                                      "Delhi, India - Indira Gandhi International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Bangalore, India (BLR)",
                                    children:
                                      "Bangalore, India - Kempegowda International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Dubai, UAE (DXB)",
                                    children:
                                      "Dubai, UAE - Dubai International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Abu Dhabi, UAE (AUH)",
                                    children:
                                      "Abu Dhabi, UAE - Abu Dhabi International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Doha, Qatar (DOH)",
                                    children:
                                      "Doha, Qatar - Hamad International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Sydney, Australia (SYD)",
                                    children:
                                      "Sydney, Australia - Kingsford Smith",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Melbourne, Australia (MEL)",
                                    children:
                                      "Melbourne, Australia - Tullamarine",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Brisbane, Australia (BNE)",
                                    children:
                                      "Brisbane, Australia - Brisbane Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Perth, Australia (PER)",
                                    children:
                                      "Perth, Australia - Perth Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Auckland, New Zealand (AKL)",
                                    children:
                                      "Auckland, New Zealand - Auckland Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "S\xe3o Paulo, Brazil (GRU)",
                                    children:
                                      "S\xe3o Paulo, Brazil - Guarulhos",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Rio de Janeiro, Brazil (GIG)",
                                    children:
                                      "Rio de Janeiro, Brazil - Gale\xe3o",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Buenos Aires, Argentina (EZE)",
                                    children:
                                      "Buenos Aires, Argentina - Ezeiza",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Lima, Peru (LIM)",
                                    children: "Lima, Peru - Jorge Ch\xe1vez",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Bogot\xe1, Colombia (BOG)",
                                    children: "Bogot\xe1, Colombia - El Dorado",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Santiago, Chile (SCL)",
                                    children:
                                      "Santiago, Chile - Arturo Merino Ben\xedtez",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Cairo, Egypt (CAI)",
                                    children:
                                      "Cairo, Egypt - Cairo International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Johannesburg, South Africa (JNB)",
                                    children:
                                      "Johannesburg, South Africa - OR Tambo",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Cape Town, South Africa (CPT)",
                                    children:
                                      "Cape Town, South Africa - Cape Town International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Lagos, Nigeria (LOS)",
                                    children:
                                      "Lagos, Nigeria - Murtala Muhammed",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Casablanca, Morocco (CMN)",
                                    children:
                                      "Casablanca, Morocco - Mohammed V",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Nairobi, Kenya (NBO)",
                                    children: "Nairobi, Kenya - Jomo Kenyatta",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.FD)("div", {
                            children: [
                              (0, t.Y)("label", {
                                className:
                                  "block text-lg font-semibold text-gray-700 mb-3",
                                children: "To",
                              }),
                              (0, t.Y)("input", {
                                id: "to-city",
                                type: "text",
                                placeholder: "e.g. Tokyo, Japan (NRT)",
                                list: "to-cities",
                                className:
                                  "w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-200",
                              }),
                              (0, t.FD)("datalist", {
                                id: "to-cities",
                                children: [
                                  (0, t.Y)("option", {
                                    value: "New York, NY (JFK)",
                                    children: "New York, NY - John F. Kennedy",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Los Angeles, CA (LAX)",
                                    children: "Los Angeles, CA - LAX",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Chicago, IL (ORD)",
                                    children: "Chicago, IL - O'Hare",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Miami, FL (MIA)",
                                    children: "Miami, FL - Miami International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "San Francisco, CA (SFO)",
                                    children: "San Francisco, CA - SFO",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Las Vegas, NV (LAS)",
                                    children: "Las Vegas, NV - McCarran",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Seattle, WA (SEA)",
                                    children: "Seattle, WA - Sea-Tac",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Boston, MA (BOS)",
                                    children: "Boston, MA - Logan",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Orlando, FL (MCO)",
                                    children:
                                      "Orlando, FL - Orlando International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Denver, CO (DEN)",
                                    children:
                                      "Denver, CO - Denver International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Atlanta, GA (ATL)",
                                    children:
                                      "Atlanta, GA - Hartsfield-Jackson",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Dallas, TX (DFW)",
                                    children: "Dallas, TX - DFW",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Houston, TX (IAH)",
                                    children:
                                      "Houston, TX - Bush Intercontinental",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Phoenix, AZ (PHX)",
                                    children: "Phoenix, AZ - Sky Harbor",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Washington, DC (DCA)",
                                    children:
                                      "Washington, DC - Reagan National",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Toronto, Canada (YYZ)",
                                    children: "Toronto, Canada - Pearson",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Vancouver, Canada (YVR)",
                                    children:
                                      "Vancouver, Canada - Vancouver International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Montreal, Canada (YUL)",
                                    children:
                                      "Montreal, Canada - Pierre Elliott Trudeau",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Mexico City, Mexico (MEX)",
                                    children:
                                      "Mexico City, Mexico - Benito Ju\xe1rez",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Cancun, Mexico (CUN)",
                                    children:
                                      "Cancun, Mexico - Cancun International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "London, UK (LHR)",
                                    children: "London, UK - Heathrow",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "London, UK (LGW)",
                                    children: "London, UK - Gatwick",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Paris, France (CDG)",
                                    children:
                                      "Paris, France - Charles de Gaulle",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Amsterdam, Netherlands (AMS)",
                                    children:
                                      "Amsterdam, Netherlands - Schiphol",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Frankfurt, Germany (FRA)",
                                    children:
                                      "Frankfurt, Germany - Frankfurt Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Madrid, Spain (MAD)",
                                    children: "Madrid, Spain - Barajas",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Barcelona, Spain (BCN)",
                                    children: "Barcelona, Spain - El Prat",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Rome, Italy (FCO)",
                                    children: "Rome, Italy - Fiumicino",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Milan, Italy (MXP)",
                                    children: "Milan, Italy - Malpensa",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Munich, Germany (MUC)",
                                    children:
                                      "Munich, Germany - Munich Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Zurich, Switzerland (ZUR)",
                                    children:
                                      "Zurich, Switzerland - Zurich Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Vienna, Austria (VIE)",
                                    children:
                                      "Vienna, Austria - Vienna International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Brussels, Belgium (BRU)",
                                    children:
                                      "Brussels, Belgium - Brussels Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Copenhagen, Denmark (CPH)",
                                    children: "Copenhagen, Denmark - Kastrup",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Stockholm, Sweden (ARN)",
                                    children: "Stockholm, Sweden - Arlanda",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Oslo, Norway (OSL)",
                                    children: "Oslo, Norway - Gardermoen",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Helsinki, Finland (HEL)",
                                    children: "Helsinki, Finland - Vantaa",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Dublin, Ireland (DUB)",
                                    children:
                                      "Dublin, Ireland - Dublin Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Lisbon, Portugal (LIS)",
                                    children: "Lisbon, Portugal - Portela",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Athens, Greece (ATH)",
                                    children:
                                      "Athens, Greece - Eleftherios Venizelos",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Istanbul, Turkey (IST)",
                                    children:
                                      "Istanbul, Turkey - Istanbul Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Moscow, Russia (SVO)",
                                    children: "Moscow, Russia - Sheremetyevo",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Tokyo, Japan (NRT)",
                                    children: "Tokyo, Japan - Narita",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Tokyo, Japan (HND)",
                                    children: "Tokyo, Japan - Haneda",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Seoul, South Korea (ICN)",
                                    children: "Seoul, South Korea - Incheon",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Beijing, China (PEK)",
                                    children:
                                      "Beijing, China - Capital International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Shanghai, China (PVG)",
                                    children: "Shanghai, China - Pudong",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Hong Kong (HKG)",
                                    children:
                                      "Hong Kong - Hong Kong International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Singapore (SIN)",
                                    children: "Singapore - Changi Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Bangkok, Thailand (BKK)",
                                    children:
                                      "Bangkok, Thailand - Suvarnabhumi",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Kuala Lumpur, Malaysia (KUL)",
                                    children: "Kuala Lumpur, Malaysia - KLIA",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Jakarta, Indonesia (CGK)",
                                    children:
                                      "Jakarta, Indonesia - Soekarno-Hatta",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Manila, Philippines (MNL)",
                                    children:
                                      "Manila, Philippines - Ninoy Aquino",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Mumbai, India (BOM)",
                                    children:
                                      "Mumbai, India - Chhatrapati Shivaji",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Delhi, India (DEL)",
                                    children:
                                      "Delhi, India - Indira Gandhi International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Bangalore, India (BLR)",
                                    children:
                                      "Bangalore, India - Kempegowda International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Dubai, UAE (DXB)",
                                    children:
                                      "Dubai, UAE - Dubai International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Abu Dhabi, UAE (AUH)",
                                    children:
                                      "Abu Dhabi, UAE - Abu Dhabi International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Doha, Qatar (DOH)",
                                    children:
                                      "Doha, Qatar - Hamad International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Sydney, Australia (SYD)",
                                    children:
                                      "Sydney, Australia - Kingsford Smith",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Melbourne, Australia (MEL)",
                                    children:
                                      "Melbourne, Australia - Tullamarine",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Brisbane, Australia (BNE)",
                                    children:
                                      "Brisbane, Australia - Brisbane Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Perth, Australia (PER)",
                                    children:
                                      "Perth, Australia - Perth Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Auckland, New Zealand (AKL)",
                                    children:
                                      "Auckland, New Zealand - Auckland Airport",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "S\xe3o Paulo, Brazil (GRU)",
                                    children:
                                      "S\xe3o Paulo, Brazil - Guarulhos",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Rio de Janeiro, Brazil (GIG)",
                                    children:
                                      "Rio de Janeiro, Brazil - Gale\xe3o",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Buenos Aires, Argentina (EZE)",
                                    children:
                                      "Buenos Aires, Argentina - Ezeiza",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Lima, Peru (LIM)",
                                    children: "Lima, Peru - Jorge Ch\xe1vez",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Bogot\xe1, Colombia (BOG)",
                                    children: "Bogot\xe1, Colombia - El Dorado",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Santiago, Chile (SCL)",
                                    children:
                                      "Santiago, Chile - Arturo Merino Ben\xedtez",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Cairo, Egypt (CAI)",
                                    children:
                                      "Cairo, Egypt - Cairo International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Johannesburg, South Africa (JNB)",
                                    children:
                                      "Johannesburg, South Africa - OR Tambo",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Cape Town, South Africa (CPT)",
                                    children:
                                      "Cape Town, South Africa - Cape Town International",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Lagos, Nigeria (LOS)",
                                    children:
                                      "Lagos, Nigeria - Murtala Muhammed",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Casablanca, Morocco (CMN)",
                                    children:
                                      "Casablanca, Morocco - Mohammed V",
                                  }),
                                  (0, t.Y)("option", {
                                    value: "Nairobi, Kenya (NBO)",
                                    children: "Nairobi, Kenya - Jomo Kenyatta",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.FD)("div", {
                            children: [
                              (0, t.Y)("label", {
                                className:
                                  "block text-lg font-semibold text-gray-700 mb-3",
                                children: "Departure Date",
                              }),
                              (0, t.Y)("div", {
                                className: "relative",
                                children: (0, t.Y)("input", {
                                  id: "departure-date",
                                  type: "date",
                                  className:
                                    "w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-200",
                                }),
                              }),
                              "roundtrip" === n &&
                                (0, t.FD)("div", {
                                  id: "return-date-container",
                                  className: "mt-4",
                                  children: [
                                    (0, t.Y)("label", {
                                      className:
                                        "block text-lg font-semibold text-gray-700 mb-3",
                                      children: "Return Date",
                                    }),
                                    (0, t.Y)("div", {
                                      className: "relative",
                                      children: (0, t.Y)("input", {
                                        id: "return-date",
                                        type: "date",
                                        className:
                                          "w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-200",
                                      }),
                                    }),
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.Y)("div", {
                        className: "text-center",
                        children: (0, t.Y)("button", {
                          onClick: () => {
                            var n, t, i, l, r, o;
                            let s =
                                (null ==
                                (n = document.getElementById("from-city"))
                                  ? void 0
                                  : n.value) || "",
                              d =
                                (null ==
                                (t = document.getElementById("to-city"))
                                  ? void 0
                                  : t.value) || "",
                              c =
                                (null ==
                                (i = document.getElementById("departure-date"))
                                  ? void 0
                                  : i.value) || "",
                              u =
                                (null ==
                                (l = document.getElementById("return-date"))
                                  ? void 0
                                  : l.value) || "",
                              h =
                                (null ==
                                (r = document.getElementById("trip-type"))
                                  ? void 0
                                  : r.value) || "roundtrip",
                              p =
                                (null ==
                                (o = document.getElementById("passengers"))
                                  ? void 0
                                  : o.value) || "1",
                              m = a.get("subid"),
                              g = a.get("gclid"),
                              v = new URLSearchParams();
                            s && v.set("from", s),
                              d && v.set("to", d),
                              c && v.set("departure", c),
                              u && "roundtrip" === h && v.set("return", u),
                              h && v.set("type", h),
                              p && v.set("passengers", p),
                              m && v.set("subid", m),
                              g && v.set("gclid", g),
                              e.push("/search-results?".concat(v.toString()));
                          },
                          className:
                            "w-full md:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-5 px-12 rounded-xl text-xl shadow-xl transition-all duration-200 hover:shadow-2xl transform hover:scale-105",
                          children: "Search flights",
                        }),
                      }),
                    ],
                  }),
                }),
              }),
              (0, t.Y)("section", {
                className: "bg-white py-20",
                children: (0, t.FD)("div", {
                  className: "max-w-7xl mx-auto px-4",
                  children: [
                    (0, t.FD)("div", {
                      className: "grid grid-cols-1 md:grid-cols-3 gap-12 mb-20",
                      children: [
                        (0, t.FD)("div", {
                          className: "text-center",
                          children: [
                            (0, t.Y)("div", {
                              className: "mb-8",
                              children: (0, t.Y)(i.default, {
                                src: "https://ext.same-assets.com/3869182445/3629332244.svg",
                                alt: "Book Your Flight",
                                width: 100,
                                height: 100,
                                className: "mx-auto",
                              }),
                            }),
                            (0, t.Y)("h3", {
                              className:
                                "text-2xl font-bold text-gray-800 mb-6",
                              children: "Book Your Flight",
                            }),
                            (0, t.Y)("p", {
                              className:
                                "text-lg text-gray-600 leading-relaxed",
                              children:
                                "Book a flight with us and enjoy an authentic flying experience.",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "text-center",
                          children: [
                            (0, t.Y)("div", {
                              className: "mb-8",
                              children: (0, t.Y)(i.default, {
                                src: "https://ext.same-assets.com/3869182445/2253428012.svg",
                                alt: "Unpublished Deals",
                                width: 100,
                                height: 100,
                                className: "mx-auto",
                              }),
                            }),
                            (0, t.Y)("h3", {
                              className:
                                "text-2xl font-bold text-gray-800 mb-6",
                              children: "Unpublished Deals",
                            }),
                            (0, t.Y)("p", {
                              className:
                                "text-lg text-gray-600 leading-relaxed",
                              children:
                                "Grab exclusive and unpublished airline deals only offered via our agents.",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "text-center",
                          children: [
                            (0, t.Y)("div", {
                              className: "mb-8",
                              children: (0, t.Y)(i.default, {
                                src: "https://ext.same-assets.com/3869182445/2542127888.svg",
                                alt: "24/7 Hours Support Desk",
                                width: 100,
                                height: 100,
                                className: "mx-auto",
                              }),
                            }),
                            (0, t.Y)("h3", {
                              className:
                                "text-2xl font-bold text-gray-800 mb-6",
                              children: "24/7 Hours Support Desk",
                            }),
                            (0, t.Y)("p", {
                              className:
                                "text-lg text-gray-600 leading-relaxed",
                              children:
                                "Make any changes to your flight, cancel it, or get a refund with lightning speed. Our customer support is standing by",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.FD)("div", {
                      className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                      children: [
                        (0, t.FD)("div", {
                          className:
                            "bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl overflow-hidden shadow-2xl",
                          children: [
                            (0, t.Y)(i.default, {
                              src: "https://ext.same-assets.com/3869182445/3596655341.webp",
                              alt: "Best Price Guarantee",
                              width: 400,
                              height: 250,
                              className: "w-full h-56 object-cover",
                            }),
                            (0, t.FD)("div", {
                              className: "p-8",
                              children: [
                                (0, t.Y)("h3", {
                                  className: "text-2xl font-bold mb-4",
                                  children: "Best Price Guarantee",
                                }),
                                (0, t.Y)("p", {
                                  className: "text-blue-100 text-lg",
                                  children:
                                    "Cheap flight tickets for all destinations",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className:
                            "bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl overflow-hidden shadow-2xl",
                          children: [
                            (0, t.Y)(i.default, {
                              src: "https://ext.same-assets.com/3869182445/3247628096.webp",
                              alt: "Excellent Customer Service",
                              width: 400,
                              height: 250,
                              className: "w-full h-56 object-cover",
                            }),
                            (0, t.FD)("div", {
                              className: "p-8",
                              children: [
                                (0, t.Y)("h3", {
                                  className: "text-2xl font-bold mb-4",
                                  children: "Excellent Customer Service",
                                }),
                                (0, t.Y)("p", {
                                  className: "text-blue-100 text-lg",
                                  children: "Quick changes and cancellations",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className:
                            "bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl overflow-hidden shadow-2xl",
                          children: [
                            (0, t.Y)(i.default, {
                              src: "https://ext.same-assets.com/3869182445/4133045490.webp",
                              alt: "Secure Booking",
                              width: 400,
                              height: 250,
                              className: "w-full h-56 object-cover",
                            }),
                            (0, t.FD)("div", {
                              className: "p-8",
                              children: [
                                (0, t.Y)("h3", {
                                  className: "text-2xl font-bold mb-4",
                                  children: "Secure Booking",
                                }),
                                (0, t.Y)("p", {
                                  className: "text-blue-100 text-lg",
                                  children:
                                    "Your Personal Information is secure.",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.Y)("section", {
                className: "bg-gray-50 py-20",
                children: (0, t.FD)("div", {
                  className: "max-w-6xl mx-auto px-4 text-center",
                  children: [
                    (0, t.Y)("p", {
                      className:
                        "text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed",
                      children:
                        "People love our Platform because it's so easy to use and has so many extra features, but that's only one of many reasons. Clients speak about the Platform for the following reasons:",
                    }),
                    (0, t.FD)("div", {
                      className: "max-w-lg mx-auto text-left space-y-4 mb-12",
                      children: [
                        (0, t.FD)("div", {
                          className: "flex items-center gap-4",
                          children: [
                            (0, t.Y)("span", {
                              className: "w-3 h-3 bg-gray-800 rounded-full",
                            }),
                            (0, t.Y)("span", {
                              className: "text-lg text-gray-700",
                              children: "No wait time",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "flex items-center gap-4",
                          children: [
                            (0, t.Y)("span", {
                              className: "w-3 h-3 bg-gray-800 rounded-full",
                            }),
                            (0, t.Y)("span", {
                              className: "text-lg text-gray-700",
                              children: "No hidden charges",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "flex items-center gap-4",
                          children: [
                            (0, t.Y)("span", {
                              className: "w-3 h-3 bg-gray-800 rounded-full",
                            }),
                            (0, t.Y)("span", {
                              className: "text-lg text-gray-700",
                              children: "Knowledgeable customer support",
                            }),
                          ],
                        }),
                        (0, t.FD)("div", {
                          className: "flex items-center gap-4",
                          children: [
                            (0, t.Y)("span", {
                              className: "w-3 h-3 bg-gray-800 rounded-full",
                            }),
                            (0, t.Y)("span", {
                              className: "text-lg text-gray-700",
                              children: "24/7 Online support",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.Y)("div", {
                      className: "mb-8",
                      children: (0, t.FD)("a", {
                        href: "tel:+18337005847",
                        className:
                          "inline-flex items-center gap-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-10 rounded-xl text-xl shadow-xl transition-all duration-200 hover:shadow-2xl",
                        children: [
                          (0, t.Y)("svg", {
                            className: "w-6 h-6 fill-white",
                            viewBox: "0 0 24 24",
                            children: (0, t.Y)("path", {
                              d: "M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z",
                            }),
                          }),
                          "(833) 700-5847",
                        ],
                      }),
                    }),
                    (0, t.Y)("p", {
                      className: "text-lg text-gray-600 font-semibold mb-6",
                      children: "24/7 HELPLINE | NO HOLD TIME",
                    }),
                    (0, t.FD)("div", {
                      className: "flex items-center justify-center gap-4",
                      children: [
                        (0, t.Y)(i.default, {
                          src: "https://static.vecteezy.com/system/resources/thumbnails/060/423/150/small/professional-avatar-icon-featuring-a-man-in-a-suit-with-a-blue-tie-framed-in-a-circular-design-on-a-transparent-background-free-png.png",
                          alt: "Customer Service Agent",
                          width: 40,
                          height: 40,
                          className: "rounded-full",
                        }),
                        (0, t.Y)("span", {
                          className: "text-blue-500 font-semibold text-lg",
                          children: "Agent is available now.",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.Y)("section", {
                className: "bg-white py-20",
                children: (0, t.Y)("div", {
                  className: "max-w-7xl mx-auto px-4",
                  children: (0, t.Y)(i.default, {
                    src: "https://ext.same-assets.com/3869182445/4232278915.webp",
                    alt: "Professional airline crew walking through airport terminal",
                    width: 1400,
                    height: 700,
                    className: "w-full rounded-3xl shadow-2xl",
                  }),
                }),
              }),
              (0, t.Y)("section", {
                className: "bg-gradient-to-br from-blue-900 to-blue-800 py-20",
                children: (0, t.FD)("div", {
                  className: "max-w-5xl mx-auto px-4 text-center",
                  children: [
                    (0, t.Y)("h2", {
                      className:
                        "text-white text-4xl lg:text-5xl font-bold mb-12",
                      children: "Call Now & Save On Your Flight Reservation",
                    }),
                    (0, t.Y)("div", {
                      className: "mb-10",
                      children: (0, t.FD)("a", {
                        href: "tel:+18337005847",
                        className:
                          "inline-flex items-center gap-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-6 px-12 rounded-2xl text-2xl shadow-2xl transition-all duration-200 hover:shadow-3xl transform hover:scale-105",
                        children: [
                          (0, t.Y)("svg", {
                            className: "w-8 h-8 fill-white",
                            viewBox: "0 0 24 24",
                            children: (0, t.Y)("path", {
                              d: "M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z",
                            }),
                          }),
                          "(833) 700-5847",
                        ],
                      }),
                    }),
                    (0, t.Y)("p", {
                      className: "text-white text-xl font-semibold mb-8",
                      children: "24/7 HELPLINE | NO HOLD TIME",
                    }),
                    (0, t.FD)("div", {
                      className: "flex items-center justify-center gap-4",
                      children: [
                        (0, t.Y)(i.default, {
                          src: "https://static.vecteezy.com/system/resources/thumbnails/060/423/150/small/professional-avatar-icon-featuring-a-man-in-a-suit-with-a-blue-tie-framed-in-a-circular-design-on-a-transparent-background-free-png.png",
                          alt: "Customer Service Agent",
                          width: 40,
                          height: 40,
                          className: "rounded-full",
                        }),
                        (0, t.Y)("span", {
                          className: "text-blue-300 font-semibold text-lg",
                          children: "Agent is available now.",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.Y)("section", {
                className: "bg-gray-100 py-20",
                children: (0, t.Y)("div", {
                  className: "max-w-7xl mx-auto px-4",
                  children: (0, t.FD)("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-16",
                    children: [
                      (0, t.FD)("div", {
                        children: [
                          (0, t.Y)("h2", {
                            className: "text-4xl font-bold text-gray-800 mb-12",
                            children: "Contact Information",
                          }),
                          (0, t.FD)("div", {
                            className: "mb-10",
                            children: [
                              (0, t.Y)("h3", {
                                className:
                                  "text-2xl font-bold text-gray-800 mb-3",
                                children: "Airdesk365.com",
                              }),
                              (0, t.Y)("p", {
                                className: "text-xl text-gray-600",
                                children: "an ",
                              }),
                            ],
                          }),
                          (0, t.FD)("div", {
                            className: "space-y-6 text-gray-700",
                            children: [
                              (0, t.FD)("div", {
                                children: [
                                  (0, t.Y)("p", {
                                    className: "text-xl font-semibold mb-2",
                                    children: "Our address:",
                                  }),
                                  (0, t.Y)("p", {
                                    className: "text-lg",
                                    children: "Marketcall Inc.",
                                  }),
                                  (0, t.Y)("p", {
                                    className: "text-lg",
                                    children:
                                      "155 S Fair Oaks Ave, Pasadena, CA 91105, United States",
                                  }),
                                ],
                              }),
                              (0, t.FD)("div", {
                                children: [
                                  (0, t.Y)("p", {
                                    className: "text-xl font-semibold mb-2",
                                    children: "Customer service:",
                                  }),
                                  (0, t.Y)("p", {
                                    className: "text-lg",
                                    children: "info@marketcall.com",
                                  }),
                                ],
                              }),
                              (0, t.FD)("div", {
                                children: [
                                  (0, t.Y)("p", {
                                    className: "text-xl font-semibold mb-2",
                                    children: "Customer support number:",
                                  }),
                                  (0, t.Y)("p", {
                                    className: "text-lg",
                                    children: "(833) 700-5847",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.Y)("div", {
                        children: (0, t.Y)(i.default, {
                          src: "https://ext.same-assets.com/3869182445/1763453405.webp",
                          alt: "Modern office environment",
                          width: 700,
                          height: 500,
                          className: "w-full rounded-2xl shadow-2xl",
                        }),
                      }),
                    ],
                  }),
                }),
              }),
              (0, t.Y)("footer", {
                className: "bg-white py-12",
                children: (0, t.FD)("div", {
                  className: "max-w-7xl mx-auto px-4",
                  children: [
                    (0, t.Y)("div", {
                      className: "text-center text-gray-600 mb-6 text-lg",
                      children:
                        "Copyright \xa9 2024 Airdesk365.com – All Rights Reserved",
                    }),
                    (0, t.FD)("div", {
                      className: "text-center space-x-6 mb-12",
                      children: [
                        (0, t.Y)(r(), {
                          href: "/privacy-policy",
                          className: "text-blue-600 hover:underline text-lg",
                          children: "Privacy Policy",
                        }),
                        (0, t.Y)("span", {
                          className: "text-gray-400",
                          children: "–",
                        }),
                        (0, t.Y)(r(), {
                          href: "/terms-of-conditions",
                          className: "text-blue-600 hover:underline text-lg",
                          children: "Terms of Conditions",
                        }),
                      ],
                    }),
                    (0, t.FD)("div", {
                      className:
                        "bg-gray-50 p-8 rounded-2xl text-sm text-gray-700",
                      children: [
                        (0, t.Y)("h4", {
                          className: "font-bold mb-4 text-lg",
                          children: "Disclaimer:",
                        }),
                        (0, t.FD)("div", {
                          className: "space-y-6",
                          children: [
                            (0, t.Y)("p", {
                              children:
                                "This website is operated by Airdesk365.com, located at 155 S Fair Oaks Ave, Pasadena, CA 91105, United States, a  and  specializing in the sale of flight tickets and related services. Airdesk365.com acts as intermediaries between customers and various airlines to facilitate the purchase, change, cancelation, or upgrade of flight tickets. Please note that we are not the airline itself, but rather a third-party service provider. We are an independent travel agency and are not affiliated, associated, endorsed by, or in any way officially connected with or any other airline. All airline names, logos, and trademarks are the property of their respective owners and are used for identification purposes only.",
                            }),
                            (0, t.FD)("div", {
                              children: [
                                (0, t.Y)("p", {
                                  className: "font-semibold mb-3",
                                  children: "Important Information:",
                                }),
                                (0, t.FD)("ul", {
                                  className:
                                    "list-disc list-inside space-y-2 text-xs",
                                  children: [
                                    (0, t.Y)("li", {
                                      children:
                                        "Airdesk365.com prioritize your privacy by only collecting essential information for ticket issuance (name, phone number, email), which we promptly delete after the ticket is issued, ensuring robust protection against unauthorized access or disclosure.",
                                    }),
                                    (0, t.Y)("li", {
                                      children:
                                        "Airdesk365.com strives to provide accurate and up-to-date information regarding flight schedules, fares, and policies, but we cannot guarantee the availability or accuracy of all details provided.",
                                    }),
                                    (0, t.Y)("li", {
                                      children:
                                        "Flight bookings made through this website are subject to the terms and conditions of the respective airlines, including their refund and change policies.",
                                    }),
                                    (0, t.Y)("li", {
                                      children:
                                        "Prices displayed on our website may include service fees and taxes in addition to the airline fare.",
                                    }),
                                    (0, t.Y)("li", {
                                      children:
                                        "Any changes, cancelations, or upgrades to your flight tickets may be subject to fees imposed by the airline and/or this travel agency.",
                                    }),
                                    (0, t.Y)("li", {
                                      children:
                                        "This travel agency is not responsible for any disruptions, delays, or cancellations of flights, which are solely the responsibility of the airlines.",
                                    }),
                                    (0, t.Y)("li", {
                                      children:
                                        "It's recommended to review the terms and conditions of your chosen airline before making any bookings or changes.",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, t.Y)("p", {
                              children:
                                "By using our services and purchasing flight tickets through this website, you acknowledge and agree to these terms & conditions and privacy policy.",
                            }),
                            (0, t.Y)("p", {
                              className: "mb-4",
                              children:
                                "Airdesk365 is a complimentary platform that helps travelers connect with independent travel agencies and booking services. All agencies operate independently, and AirDesk365 does not endorse, warrant, or guarantee any bookings, itineraries, or travel services provided. It is the sole responsibility of the traveler to ensure that the selected agency holds any necessary certifications, licenses, or insurance relevant to travel arrangements. AirDesk365 provides neutral recommendations and does not maintain affiliations with any specific airline or carrier. All individuals shown in photos or videos are models or actors and do not represent actual travel agents listed on Airdesk365.",
                            }),
                            (0, t.FD)("div", {
                              children: [
                                (0, t.Y)("p", {
                                  className: "font-semibold",
                                  children: "Company Information:",
                                }),
                                (0, t.Y)("p", { children: "Marketcall Inc." }),
                                (0, t.Y)("p", {
                                  children:
                                    "Address: 155 S Fair Oaks Ave, Pasadena, CA 91105, United States",
                                }),
                                (0, t.Y)("p", {
                                  children: "Email: info@marketcall.com",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.Y)("script", {
                dangerouslySetInnerHTML: {
                  __html:
                    "\n            (function (w,d,s,o,f,js,fjs) {\n              w[o] = w[o] || function () { (w[o].q = w[o].q || []).push(arguments) };\n              js = d.createElement(s), fjs = d.getElementsByTagName(s)[0];\n              js.id = o; js.src = f; js.async = 1;\n              fjs.parentNode.insertBefore(js, fjs);\n            }(window, document, 'script', 'mcc', 'https://marketcall.com/js/mc-calltracking.js'));\n            mcc('init', { site: 2128, serviceBaseUrl: '//www.marketcall.com' });\n            mcc('requestTrackingNumber', {\n              campaign:\"328426\",\n              selector:[{type:\"dom\",value:\"a[href^='tel:']\"}],\n              mask:\"(xxx) xxx-xx-xx\",\n              subid:\"\"\n            });\n          ",
                },
              }),
              (0, t.Y)("script", {
                async: !0,
                src: "https://www.googletagmanager.com/gtag/js?id=AW-736559341",
              }),
              (0, t.Y)("script", {
                dangerouslySetInnerHTML: {
                  __html:
                    "\n            window.dataLayer = window.dataLayer || [];\n            function gtag(){dataLayer.push(arguments);}\n            gtag('js', new Date());\n            gtag('config', 'AW-736559341');\n            gtag('config', 'AW-736559341/7h5aCOiN_voaEJfQwKMB', {\n              'phone_conversion_number': '(833) 700-5847'\n            });\n          ",
                },
              }),
              (0, t.Y)("script", {
                dangerouslySetInnerHTML: {
                  __html:
                    '\n            document.addEventListener("DOMContentLoaded", function() {\n              // Set default dates\n              const today = new Date();\n              const departureDate = new Date(today);\n              departureDate.setDate(today.getDate() + 7); // 1 week from today\n\n              const returnDate = new Date(departureDate);\n              returnDate.setDate(departureDate.getDate() + 7); // 1 week after departure\n\n              const departureDateInput = document.getElementById("departure-date");\n              const returnDateInput = document.getElementById("return-date");\n\n              if (departureDateInput) {\n                departureDateInput.value = departureDate.toISOString().split(\'T\')[0];\n                departureDateInput.min = today.toISOString().split(\'T\')[0]; // Can\'t select past dates\n              }\n\n              if (returnDateInput) {\n                returnDateInput.value = returnDate.toISOString().split(\'T\')[0];\n                returnDateInput.min = departureDate.toISOString().split(\'T\')[0];\n              }\n\n              // Update return date minimum when departure date changes\n              if (departureDateInput && returnDateInput) {\n                departureDateInput.addEventListener("change", function() {\n                  const selectedDeparture = new Date(this.value);\n                  const minReturn = new Date(selectedDeparture);\n                  minReturn.setDate(selectedDeparture.getDate() + 1); // Next day minimum\n\n                  returnDateInput.min = minReturn.toISOString().split(\'T\')[0];\n\n                  // If return date is before new minimum, update it\n                  if (new Date(returnDateInput.value) <= selectedDeparture) {\n                    const suggestedReturn = new Date(selectedDeparture);\n                    suggestedReturn.setDate(selectedDeparture.getDate() + 7);\n                    returnDateInput.value = suggestedReturn.toISOString().split(\'T\')[0];\n                  }\n                });\n              }\n\n              // Preserve URL parameters when navigating and update MarketCall\n              const urlParams = new URLSearchParams(window.location.search);\n              const subid = urlParams.get("subid");\n              const gclid = urlParams.get("gclid");\n\n              // Update MarketCall subid if available\n              if (subid && window.mcc) {\n                try {\n                  mcc(\'requestTrackingNumber\', {\n                    campaign:"328426",\n                    selector:[{type:"dom",value:"a[href^=\'tel:\']"}],\n                    mask:"(xxx) xxx-xx-xx",\n                    subid: subid\n                  });\n                } catch(e) {\n                  console.log(\'MarketCall update failed:\', e);\n                }\n              }\n\n              // Update all internal links to preserve parameters\n              if (subid || gclid) {\n                const internalLinks = document.querySelectorAll(\'a[href^="/"], a[href^="./"], a[href^="../"]\');\n                internalLinks.forEach(function(link) {\n                  const href = link.getAttribute("href");\n                  if (href && !href.includes("?")) {\n                    let params = [];\n                    if (subid) params.push("subid=" + encodeURIComponent(subid));\n                    if (gclid) params.push("gclid=" + encodeURIComponent(gclid));\n\n                    if (params.length > 0) {\n                      link.href = href + "?" + params.join("&");\n                    }\n                  }\n                });\n              }\n            });\n          ',
                },
              }),
            ],
          })
        );
      }
      function c() {
        return (0, t.Y)(s.Suspense, {
          fallback: (0, t.Y)("div", { children: "Loading..." }),
          children: (0, t.Y)(d, {}),
        });
      }
    },
  },
  (e) => {
    var a = (a) => e((e.s = a));
    e.O(0, [874, 910, 441, 684, 358], () => a(549)), (_N_E = e.O());
  },
]);
