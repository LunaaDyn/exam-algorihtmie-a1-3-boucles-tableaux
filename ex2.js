function convertirEnSecondes(heures, minutes) {
	let secondes = 0;
	secondes += minutes * 60;
	secondes += heures * 3600;
	return secondes;
}

console.log(convertirEnSecondes(1, 30)); // Résultat attendu : 5400
console.log(convertirEnSecondes(0, 45)); // Résultat attendu : 2700
console.log(convertirEnSecondes(2, 0)); // Résultat attendu : 7200
