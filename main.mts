import { Unit, UnitFactory } from "./units.mjs";
import { FireFactory } from "./fireUnits.mjs";
import { FrostFactory } from "./frostUnits.mjs";
import { PoisonFactory } from "./poisonUnits.mjs";

function randomIndex(n: number): number {
  return Math.floor(Math.random() * n);
}

function makeRandomUnit(): Unit {
  const factories: UnitFactory[] = [
    new FireFactory(),
    new FrostFactory(),
    new PoisonFactory(),
  ];

  const randomFactory = factories[randomIndex(factories.length)];
  const randomUnitTypeIndex = randomIndex(3);

  switch (randomUnitTypeIndex) {
    case 0:
      return randomFactory!.makeWarrior();
    case 1:
      return randomFactory!.makeWizard();
    case 2:
      return randomFactory!.makeArcher();
    default:
      throw new Error(`Unexpected unit type index ${randomUnitTypeIndex}`);
  }
}

for (let i = 0; i < 10; i += 1) {
  const randomUnit = makeRandomUnit();
  console.log(`Юнит ${i + 1}: ${randomUnit.getDescription()}`);
}
