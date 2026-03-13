let range = Array.from({ length: 100 }, (_, i) => i);
console.log(range);
const fizzBuzz = (range) => {
	return range.map(i => {
		if(i % 15 == 0) {
			return 'Fizz Buzz';
		}
		if(i % 3 == 0) {
			return 'Fizz';
		}
		if(i % 5 == 0) {
			return 'Buzz';
		}
		return i;
	});
};
console.log(fizzBuzz(range));
