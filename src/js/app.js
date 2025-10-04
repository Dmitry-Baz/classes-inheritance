// TODO: write your code here
import sum from './basic';
import { Bowman, Swordsman, Magician } from './characters.js';

console.log('worked');

console.log(sum([1, 2]));

// Пример использования классов
const bowman = new Bowman('Legolas');
const swordsman = new Swordsman('Aragorn');
const magician = new Magician('Gandalf');

console.log(bowman);
console.log(swordsman);
console.log(magician);

// Тестирование методов
bowman.levelUp();
console.log('After level up:', bowman);

bowman.damage(30);
console.log('After damage:', bowman);
