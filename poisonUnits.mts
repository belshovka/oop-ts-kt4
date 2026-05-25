import { UnitFactory, Warrior, Wizard, Archer } from "./units.mjs";

export class PoisonFactory extends UnitFactory {
  makeWarrior(): Warrior {
    return new PoisonWarrior();
  }
  makeWizard(): Wizard {
    return new PoisonWizard();
  }
  makeArcher(): Archer {
    return new PoisonArcher();
  }
}

class PoisonWarrior extends Warrior {
  poisonDamage: number = 1;
  getDescription(): string {
    return `Ядовитый ${super.getDescription()} с периодическим уроном ${
      this.poisonDamage
    }/сек`;
  }
}

class PoisonWizard extends Wizard {
  poisonDamage: number = 3;
  getDescription(): string {
    return `Ядовитый ${super.getDescription()} с периодическим уроном ${
      this.poisonDamage
    }/сек`;
  }
}

class PoisonArcher extends Archer {
  poisonDamage: number = 2;
  getDescription(): string {
    return `Ядовитый ${super.getDescription()} с периодическим уроном ${
      this.poisonDamage
    }/сек`;
  }
}
