function trouverPlusAge(tabPersonnes) {
	if (tabPersonnes == 0) return "Array mustn't be empty";

	let maxAgeID = { age: 0 };
	for (let i = 0; i < tabPersonnes.length; i++) {
		if (tabPersonnes[i].age > maxAgeID.age) {
			maxAgeID = tabPersonnes[i];
		}
	}
	return maxAgeID;
}

console.log(
	trouverPlusAge([
		{ prenom: "Alice", nom: "Martin", age: 30 },
		{ prenom: "Bob", nom: "Dupont", age: 25 },
		{ prenom: "Clara", nom: "Lefèvre", age: 42 },
	]),
);
// Résultat attendu : { prenom: "Clara", nom: "Lefèvre", age: 42 }

console.log(
	trouverPlusAge([
		{ prenom: "Luis", nom: "Garcia", age: 19 },
		{ prenom: "Diego", nom: "Lopez", age: 34 },
	]),
);
// Résultat attendu : { prenom: "Diego", nom: "Lopez", age: 34 }

console.log(trouverPlusAge([]));
