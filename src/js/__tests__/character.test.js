import Character from '../character.js';
import { Bowman, Swordsman, Magician, Daemon, Undead, Zombie } from '../characters.js';

describe('Character class', () => {
  test('should create character with valid name and type', () => {
    const character = new Bowman('Legolas');
    expect(character.name).toBe('Legolas');
    expect(character.type).toBe('Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
  });

  test('should throw error for invalid name length', () => {
    expect(() => new Bowman('A')).toThrow('Name must be a string with length between 2 and 10 characters');
    expect(() => new Bowman('VeryLongNameHere')).toThrow('Name must be a string with length between 2 and 10 characters');
  });

  test('should throw error for invalid type', () => {
    expect(() => new Character('Test', 'InvalidType')).toThrow('Invalid type. Must be one of: Bowman, Swordsman, Magician, Daemon, Undead, Zombie');
  });

  test('should set correct stats for Bowman', () => {
    const bowman = new Bowman('Legolas');
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
  });

  test('should set correct stats for Swordsman', () => {
    const swordsman = new Swordsman('Aragorn');
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
  });

  test('should set correct stats for Magician', () => {
    const magician = new Magician('Gandalf');
    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
  });

  test('should set correct stats for Daemon', () => {
    const daemon = new Daemon('Balrog');
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
  });

  test('should set correct stats for Undead', () => {
    const undead = new Undead('Nazgul');
    expect(undead.attack).toBe(25);
    expect(undead.defence).toBe(25);
  });

  test('should set correct stats for Zombie', () => {
    const zombie = new Zombie('Walker');
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
  });
});

describe('Character methods', () => {
  let character;

  beforeEach(() => {
    character = new Bowman('Legolas');
  });

  test('levelUp should increase level and stats', () => {
    character.levelUp();
    expect(character.level).toBe(2);
    expect(character.attack).toBe(30); // 25 * 1.2 = 30
    expect(character.defence).toBe(30); // 25 * 1.2 = 30
    expect(character.health).toBe(100);
  });

  test('levelUp should throw error for dead character', () => {
    character.health = 0;
    expect(() => character.levelUp()).toThrow('Cannot level up a dead character');
  });

  test('damage should reduce health correctly', () => {
    character.damage(40);
    // damage = 40 * (1 - 25/100) = 40 * 0.75 = 30
    expect(character.health).toBe(70);
  });

  test('damage should not reduce health below 0', () => {
    character.damage(200);
    expect(character.health).toBe(0);
  });

  test('damage should not affect dead character', () => {
    character.health = 0;
    character.damage(50);
    expect(character.health).toBe(0);
  });

  test('damage calculation with different defence', () => {
    const magician = new Magician('Gandalf');
    magician.damage(50);
    // damage = 50 * (1 - 40/100) = 50 * 0.6 = 30
    expect(magician.health).toBe(70);
  });
});
