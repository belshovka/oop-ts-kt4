export abstract class Unit {
  abstract baseDamage: number;
  abstract getDescription(): string;
}

export abstract class UnitFactory {
  abstract makeWarrior(): Warrior;
  abstract makeWizard(): Wizard;
  abstract makeArcher(): Archer;
}

export class Warrior extends Unit {
  baseDamage: number = 15;
  getDescription(): string {
    return `воин, базовый урон ${this.baseDamage}`;
  }
}

export class Wizard extends Unit {
  baseDamage: number = 7;
  getDescription(): string {
    return `маг, базовый урон ${this.baseDamage}`;
  }
}

export class Archer extends Unit {
  baseDamage: number = 10;
  getDescription(): string {
    return `лучник, базовый урон ${this.baseDamage}`;
  }
}
