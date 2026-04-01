function supprimerDoublons(tab) {
	let arr = [];
	for (let i = 0; i < tab.length; i++) {
		if (!arr.includes(tab[i])) {
			arr.push(tab[i]);
		}
	}
	return arr;
}

console.log(supprimerDoublons([1, 2, 2, 3, 1])); // Résultat attendu : [1, 2, 3]
console.log(supprimerDoublons(["chat", "chien", "chat"])); // Résultat attendu : ["chat", "chien"]
console.log(supprimerDoublons([5, 5, 5])); // Résultat attendu : [5]
