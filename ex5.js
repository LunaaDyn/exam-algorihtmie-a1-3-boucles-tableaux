const mentions = ["NE", "NA", "EC", "A1", "A2"]; // just made the array for convenience, not mandatory to the exercise

function mentionExam(note) {
	if (note >= 75) return mentions[4];
	else if (note >= 66) return mentions[3];
	else if (note >= 33) return mentions[2];
	else if (note >= 0) return mentions[1];
	else return mentions[0];
}

console.log(mentionExam(75)); // Résultat attendu : "A2"
console.log(mentionExam(68)); // Résultat attendu : "A1"
console.log(mentionExam(50)); // Résultat attendu : "EC"
console.log(mentionExam(32)); // Résultat attendu : "NA"
console.log(mentionExam(-7)); // Résultat attendu : "NE"
