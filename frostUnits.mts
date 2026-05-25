import { UnitFactory, Warrior, Wizard, Archer } from "./units.mjs";

export class FrostFactory extends UnitFactory {
  makeWarrior(): Warrior {
    return new FrostWarrior();
  }
  makeWizard(): Wizard {
    return new FrostWizard();
  }
  makeArcher(): Archer {
    return new FrostArcher();
  }
}

class FrostWarrior extends Warrior {
  slowdown: number = 10;
  getDescription(): string {
    return `Морозный ${super.getDescription()} с дополнительным замедлением ${
      this.slowdown
    }%`;
  }
}

class FrostWizard extends Wizard {
  slowdown: number = 30;
  getDescription(): string {
    return `Морозный ${super.getDescription()} с дополнительным замедлением ${
      this.slowdown
    }%`;
  }
}

class FrostArcher extends Wizard {
  slowdown: number = 20;
  getDescription(): string {
    return `Морозный ${super.getDescription()} с дополнительным замедлением ${
      this.slowdown
    }%`;
  }
}
