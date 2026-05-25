import { UnitFactory, Warrior, Wizard, Archer } from "./units.mjs";

export class FireFactory extends UnitFactory {
  makeWarrior(): Warrior {
    return new FireWarrior();
  }
  makeWizard(): Wizard {
    return new FireWizard();
  }
  makeArcher(): Archer {
    return new FireArcher();
  }
}

class FireWarrior extends Warrior {
  fireDamage: number = 10;
  getDescription(): string {
    return `Огненный ${super.getDescription()} с дополнительным уроном от огня ${
      this.fireDamage
    }`;
  }
}

class FireWizard extends Wizard {
  fireDamage: number = 10;
  getDescription(): string {
    return `Огненный ${super.getDescription()} с дополнительным уроном от огня ${
      this.fireDamage
    }`;
  }
}

class FireArcher extends Archer {
  fireDamage: number = 10;
  getDescription(): string {
    return `Огненный ${super.getDescription()} с дополнительным уроном от огня ${
      this.fireDamage
    }`;
  }
}
