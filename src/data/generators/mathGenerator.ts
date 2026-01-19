import type { Question, Difficulty, GradeLevel } from '../../types';

// Helper to get random int
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Helper to generate options and return the correct index
const generateOptionsWithAnswer = (correct: number): { options: string[], index: number } => {
    const opts = new Set<number>();
    opts.add(correct);

    while (opts.size < 4) {
        const offset = randomInt(-10, 10);
        if (offset !== 0) opts.add(correct + offset);
    }

    const sorted = Array.from(opts).sort((a, b) => a - b);
    const index = sorted.indexOf(correct);

    return {
        options: sorted.map(n => n.toString()),
        index: index
    };
};

export const generateMathQuestion = (_grade: GradeLevel, difficulty: Difficulty): Partial<Question> => {
    const isHard = difficulty === 'Hard';
    // Increase variety by checking difficulty
    const maxRange = isHard ? 100 : 20;

    let type = randomInt(1, 5);

    // Type 1: Basic Arithmetic / Algebra
    if (type === 1) {
        const a = randomInt(2, maxRange);
        const b = randomInt(2, maxRange);

        // Randomize operator
        const op = randomInt(0, 1) === 0 ? '+' : '-';
        // Ensure positive result for simple
        const val = op === '+' ? a + b : a - b;
        const { options, index } = generateOptionsWithAnswer(val);

        return {
            text: `Calculate: ${a} ${op} ${b}`,
            options,
            correctAnswer: index
        };
    }

    // Type 2: Algebra: Solve for x: ax + b = c
    if (type === 2) {
        const a = randomInt(2, 12);
        const x = randomInt(1, 15);
        const b = randomInt(1, 50);
        const c = a * x + b;
        const { options, index } = generateOptionsWithAnswer(x);
        return {
            text: `Solve for x: ${a}x + ${b} = ${c}`,
            options,
            correctAnswer: index
        };
    }

    // Type 3: Geometry
    if (type === 3) {
        const r = randomInt(2, 15);
        // Area of square or circle
        if (randomInt(0, 1) === 0) {
            const { options, index } = generateOptionsWithAnswer(r * r);
            return {
                text: `Calculate the area of a square with side length ${r}.`,
                options,
                correctAnswer: index
            };
        } else {
            // Perimeter
            const { options, index } = generateOptionsWithAnswer(r * 4);
            return {
                text: `Calculate the perimeter of a square with side length ${r}.`,
                options,
                correctAnswer: index
            };
        }
    }

    // Type 4: Percentages
    if (type === 4) {
        const total = randomInt(5, 50) * 10;
        const percent = isHard ? randomInt(1, 99) : 50;
        const ans = Math.round((total * percent) / 100);
        const { options, index } = generateOptionsWithAnswer(ans);

        return {
            text: `What is approximately ${percent}% of ${total}?`,
            options,
            correctAnswer: index
        };
    }

    // Fallback Type 5: Word Problem
    const notebooks = randomInt(3, 10);
    const cost = randomInt(5, 15);
    const totalCost = notebooks * cost;
    const { options, index } = generateOptionsWithAnswer(totalCost);

    return {
        text: `If one notebook costs ${cost}, how much do ${notebooks} notebooks cost?`,
        options,
        correctAnswer: index
    };
};

export const generatePhysicsQuestion = (): Partial<Question> => {
    // V = IR
    // F = ma
    const type = randomInt(1, 2);

    if (type === 1) {
        const i = randomInt(1, 15);
        const r = randomInt(5, 50);
        const v = i * r;
        // Manually map options for V suffix
        const { options, index } = generateOptionsWithAnswer(v);

        return {
            text: `According to Ohm's Law, calculate Voltage if Current is ${i}A and Resistance is ${r}Ω.`,
            options: options.map(n => n + " V"),
            correctAnswer: index
        };
    } else {
        const m = randomInt(2, 50);
        const a = randomInt(2, 20);
        const f = m * a;
        // Manually map options for N suffix
        const { options, index } = generateOptionsWithAnswer(f);

        return {
            text: `Calculate the Force required to accelerate a ${m}kg mass at ${a}m/s².`,
            options: options.map(n => n + " N"),
            correctAnswer: index
        };
    }
};
