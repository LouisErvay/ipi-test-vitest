export function tdd_atelier_01(str) {
    // If the string is empty, return 0
    if (str === '') {
        return 0;
    }

    let delimiters = [',', '\n'];

    let numbersSection = str;
    // Detect and extract custom delimiters, possibly multiple/multichar
    if (str.startsWith('//')) {
        const delimiterPart = str.match(/^\/\/(.+)\n/)[1];
        numbersSection = str.slice(str.indexOf('\n') + 1);

        // Handle delimiters like //[***][%%]\n
        const delimiterMatches = [...delimiterPart.matchAll(/\[(.*?)\]/g)];
        if (delimiterMatches.length > 0) {
            // Multiple or single [] delimiters
            delimiters.push(...delimiterMatches.map(match => match[1]));
        } else {
            // Single char delimiter like //;\n
            delimiters.push(delimiterPart);
        }
    }

    // Build the delimiter regex, escaping special regex chars
    const delimiterPattern = delimiters
        .map(d => d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('|');
    const splitRegex = new RegExp(delimiterPattern, 'g');

    // Extract numbers using the constructed regex
    let numbers = numbersSection
        .replace(/^\[|\]$/g, '') // remove [] around the numbers if present
        .split(splitRegex)
        .filter(s => s !== '') // skip empty string splits
        .map(number => parseInt(number, 10));

    console.log(delimiters);
    console.log(numbers);

    // Check if there are any negative numbers
    const negatives = numbers.filter(number => number < 0);
    if (negatives.length > 0) {
        throw new Error(
            'Negative numbers not allowed' +
            (negatives.length > 1 ? ': ' + negatives.join(',') : '')
        );
    }

    // Filter out numbers greater than 1000
    numbers = numbers.filter(number => number <= 1000);

    // Sum the numbers and return the result
    return numbers.reduce((acc, curr) => acc + curr, 0);
}