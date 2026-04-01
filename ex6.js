const categories = ["Enfant", "Adolescent", "Adulte", "Senior"]; // again, just made the array for convenience, not mandatory to the exercise

function categorieAge(age) {
	if (age < 13) return categories[0];
	else if (age < 18) return categories[1];
	else if (age < 65) return categories[2];
	else return categories[3];
}

console.log(categorieAge(8)); // Résultat attendu : "Enfant"
console.log(categorieAge(15)); // Résultat attendu : "Adolescent"
console.log(categorieAge(34)); // Résultat attendu : "Adulte"
console.log(categorieAge(70)); // Résultat attendu : "Senior"
