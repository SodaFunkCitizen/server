import express from "express";

const router = express.Router();

const fallbackHeroes = {
  batman: {
    response: "success",
    results: [
      {
        id: "70",
        name: "Batman",
        powerstats: {
          intelligence: "100",
          strength: "26",
          speed: "27",
          durability: "50",
          power: "47",
          combat: "100"
        },
        biography: {
          "full-name": "Bruce Wayne",
          "alter-egos": "No alter egos found.",
          aliases: ["Matches Malone", "The Dark Knight"],
          "place-of-birth": "Crest Hill, Bristol Township; Gotham County",
          "first-appearance": "Detective Comics #27",
          publisher: "DC Comics",
          alignment: "good"
        },
        appearance: {
          gender: "Male",
          race: "Human",
          height: ["6'2", "188 cm"],
          weight: ["210 lb", "95 kg"],
          "eye-color": "blue",
          "hair-color": "black"
        },
        work: {
          occupation: "Businessman",
          base: "Gotham City"
        },
        connections: {
          "group-affiliation": "Batman Family, Justice League",
          relatives: "Thomas Wayne, Martha Wayne"
        },
        image: {
          url: "https://www.superherodb.com/pictures2/portraits/10/100/639.jpg"
        }
      }
    ]
  },
  superman: {
    response: "success",
    results: [
      {
        id: "644",
        name: "Superman",
        powerstats: {
          intelligence: "94",
          strength: "100",
          speed: "100",
          durability: "100",
          power: "100",
          combat: "85"
        },
        biography: {
          "full-name": "Clark Kent",
          "alter-egos": "No alter egos found.",
          aliases: ["Man of Steel", "Kal-El"],
          "place-of-birth": "Krypton",
          "first-appearance": "Action Comics #1",
          publisher: "DC Comics",
          alignment: "good"
        },
        appearance: {
          gender: "Male",
          race: "Kryptonian",
          height: ["6'3", "191 cm"],
          weight: ["225 lb", "101 kg"],
          "eye-color": "blue",
          "hair-color": "black"
        },
        work: {
          occupation: "Reporter",
          base: "Metropolis"
        },
        connections: {
          "group-affiliation": "Justice League",
          relatives: "Jor-El, Lara, Jonathan Kent, Martha Kent"
        },
        image: {
          url: "https://www.superherodb.com/pictures2/portraits/10/100/791.jpg"
        }
      }
    ]
  },
  joker: {
    response: "success",
    results: [
      {
        id: "370",
        name: "Joker",
        powerstats: {
          intelligence: "100",
          strength: "10",
          speed: "12",
          durability: "60",
          power: "43",
          combat: "70"
        },
        biography: {
          "full-name": "Unknown",
          "alter-egos": "No alter egos found.",
          aliases: ["Clown Prince of Crime"],
          "place-of-birth": "Unknown",
          "first-appearance": "Batman #1",
          publisher: "DC Comics",
          alignment: "bad"
        },
        appearance: {
          gender: "Male",
          race: "Human",
          height: ["6'5", "196 cm"],
          weight: ["192 lb", "86 kg"],
          "eye-color": "green",
          "hair-color": "green"
        },
        work: {
          occupation: "Criminal",
          base: "Gotham City"
        },
        connections: {
          "group-affiliation": "Injustice Gang",
          relatives: "Unknown"
        },
        image: {
          url: "https://www.superherodb.com/pictures2/portraits/10/100/719.jpg"
        }
      }
    ]
  }
};

function findFallbackHeroById(id) {
  const allHeroes = Object.values(fallbackHeroes).flatMap((entry) => entry.results);
  return allHeroes.find((hero) => hero.id === id);
}

router.get("/search/:name", async (req, res) => {
  const name = req.params.name.toLowerCase();
  const token = process.env.SUPERHERO_API_TOKEN;

  if (token) {
    const apiUrl = `https://superheroapi.com/api/${token}/search/${encodeURIComponent(req.params.name)}`;
    const apiResponse = await fetch(apiUrl);
    const data = await apiResponse.json();
    return res.status(200).json(data);
  }

  const fallback = fallbackHeroes[name];

  if (fallback) {
    return res.status(200).json(fallback);
  }

  res.status(404).json({
    response: "error",
    error: "No character found"
  });
});

router.get("/:id", async (req, res) => {
  const token = process.env.SUPERHERO_API_TOKEN;

  if (token) {
    const apiUrl = `https://superheroapi.com/api/${token}/${encodeURIComponent(req.params.id)}`;
    const apiResponse = await fetch(apiUrl);
    const data = await apiResponse.json();
    return res.status(200).json(data);
  }

  const fallbackHero = findFallbackHeroById(req.params.id);

  if (fallbackHero) {
    return res.status(200).json(fallbackHero);
  }

  res.status(404).json({
    response: "error",
    error: "Character not found"
  });
});

export default router;