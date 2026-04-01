function trouverMinimum(tab) {
	if (tab.length == 0) return 0;

	let min = Infinity;
	for (let i = 0; i < tab.length; i++) {
		if (tab[i] < min) {
			min = tab[i];
		}
	}
	return min;
}

console.log(trouverMinimum([3, 1, 7, 2, 9])); // Résultat attendu : 1
console.log(trouverMinimum([10, -5, 3, 0])); // Résultat attendu : -5
console.log(trouverMinimum([42])); // Résultat attendu : 42
console.log(trouverMinimum([])); // Résultat attendu : 0
