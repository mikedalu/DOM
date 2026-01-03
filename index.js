const animals = [
	{ name: "Cat", legs: 4, color: "white", whiskers: true, imgUrl: "./cat.jpeg" },
	{ name: "Dog", legs: 4, color: "Brown", whiskers: true, imgUrl: "./dog.jpeg" },
	{ name: "Chiken", legs: 2, color: "red", whiskers: false, imgUrl: "./chicken.jpeg" },
	{ name: "Cow", legs: 4, color: "Black", whiskers: false, imgUrl: "./cow.jpeg" },
	{ name: "Horse", legs: 4, color: "Gold", whiskers: false, imgUrl: "./horse.jpeg" },
	{ name: "Eagle", legs: 2, colors: "Black", whiskers: false, imgUrl: "./eagle.jpeg" },
];

const animalHTMLContainer = document.getElementById("animals");

animalHTMLContainer.innerHTML = animals
	.map(
		(animal) => `
      <div class="animal-card">
        <h3 class="card-title">${animal.name}</h3>
					<img class="card-img" src=${animal.imgUrl} alt=${animal.name} />
        <p>Legs: ${animal.legs}</p>
        <p>Color: ${animal.color}</p>
        <p>Whiskers: ${animal.whiskers ? "Yes" : "No"}</p>
      </div>
    `
	)
	.join("");
