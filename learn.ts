let choice = "PLACEHOLDER";
type Status = "alive" | "dead";
type Player = {
  name: string;
  hp: number;
  status: Status;
  killed: number;
  damage: number;
  attack(target: Enemy): void;
};

type Enemy = {
  name: string;
  hp: number;
  damage: number;
  status: Status;
  attack(target: Player): void;
};

const goblin: Enemy = {
  name: "Goblin",
  hp: 65,
  damage: 15,
  status: "alive",
  attack(target: Player): void {
    target.hp = target.hp - this.damage;
  },
};

const zombie: Enemy = {
  name: "Zombie",
  hp: 30,
  damage: 10,
  status: "alive",
  attack(target: Player): void {
    target.hp = target.hp - this.damage;
  },
};

const bear: Enemy = {
  name: "Bear",
  hp: 80,
  damage: 40,
  status: "alive",
  attack(target: Player): void {
    target.hp = target.hp - this.damage;
  },
};

console.log("(1) Knight (2) Mage (3) Archer");
const char = prompt("Choose your Charecter:") ?? "0";

const knight: Player = {
  name: "Knight",
  hp: 100,
  status: "alive",
  killed: 0,
  damage: 25,
  attack(target: Enemy): void {
    target.hp = target.hp - this.damage;
  },
};

const mage: Player = {
  name: "Mage",
  hp: 100,
  status: "alive",
  killed: 0,
  damage: 35,
  attack(target: Enemy): void {
    target.hp = target.hp - this.damage;
  },
};

const archer: Player = {
  name: "Archer",
  hp: 100,
  status: "alive",
  killed: 0,
  damage: 30,
  attack(target: Enemy): void {
    target.hp = target.hp - this.damage;
  },
};

if (knight.hp <= 0) {
  console.log(`Username:${knight.name} HP:0`);
}

function end() {
  if (char === "0") {
    throw new Error("ERROR PLEASE ENTER A WHOLE NUMBER 1-3");
  }
}

end();

function gobcheck(goblin: Enemy) {
  if (choice === "1") {
    if (char === "1") {
      knight.attack(bear);
    }
    if (char === "2") {
      mage.attack(bear);
    }
    if (char === "3") {
      archer.attack(bear);
    }

    if (goblin.hp <= 0) {
      console.log(`Goblin HP: 0`);
      console.log("GOBLIN DEFEATED");
      goblin.status = "dead";
      if (char === "1") {
        knight.killed = knight.killed + 1;
      }
      if (char === "2") {
        mage.killed = mage.killed + 1;
      }
      if (char === "3") {
        archer.killed - archer.killed + 1;
      }
    } else {
      console.log("");
      console.log(`Goblin HP: ${goblin.hp}`);
      if (char === "1") {
        goblin.attack(knight);
      }
      if (char === "2") {
        goblin.attack(mage);
      }
      if (char === "3") {
        goblin.attack(archer);
      }
    }
  }
}

function zomcheck(zombie: Enemy) {
  if (choice === "2") {
    if (char === "1") {
      knight.attack(bear);
    }
    if (char === "2") {
      mage.attack(bear);
    }
    if (char === "3") {
      archer.attack(bear);
    }
    if (zombie.hp <= 0) {
      console.log(`Zombie HP: 0`);
      console.log("ZOMBIE DEAFEATED");
      zombie.status = "dead";
      if (char === "1") {
        knight.killed = knight.killed + 1;
      }
      if (char === "2") {
        mage.killed = mage.killed + 1;
      }
      if (char === "3") {
        archer.killed - archer.killed + 1;
      }
    } else {
      console.log("");
      console.log(`Zombie HP: ${zombie.hp}`);
      if (char === "1") {
        zombie.attack(knight);
      }
      if (char === "2") {
        zombie.attack(mage);
      }
      if (char === "3") {
        zombie.attack(archer);
      }
    }
  }
}

function bercheck(bear: Enemy) {
  if (choice === "3") {
    if (char === "1") {
      knight.attack(bear);
    }
    if (char === "2") {
      mage.attack(bear);
    }
    if (char === "3") {
      archer.attack(bear);
    }

    if (bear.hp < 0) {
      console.log(`Bear HP: 0`);
      console.log("BEAR DEFEATED");
      bear.status = "dead";
      if (char === "1") {
        knight.killed = knight.killed + 1;
      }
      if (char === "2") {
        mage.killed = mage.killed + 1;
      }
      if (char === "3") {
        archer.killed - archer.killed + 1;
      }
    } else {
      console.log("");
      console.log(`Bear HP: ${bear.hp}`);
      if (char === "1") {
        bear.attack(knight);
      }
      if (char === "2") {
        bear.attack(mage);
      }
      if (char === "3") {
        bear.attack(archer);
      }
    }
  }
}

function exit() {
  if (choice === "exit") {
    return true;
  }
}

function endscreen() {
  console.log("");
  console.log("Game Over, RESULTS:");
  console.log(`HP: ${knight.hp}`);
  console.log(`Enemys killed: ${knight.killed}`);
}

while (knight.hp > 0) {
  console.log("");
  choice =
    prompt("Who do you want to attack? (1) Goblin (2) Zombie (3) Bear") ?? "0";

  exit();

  if (exit() === true) {
    endscreen();
    break;
  }

  if (choice === "0") {
    throw new Error("ERROR Please enter a whole number ERROR");
  }

  zomcheck(zombie);
  gobcheck(goblin);
  bercheck(bear);

  if (knight.hp <= 0) {
    knight.hp = 0;
    endscreen();
    break;
  }

  console.log(`Username:${knight.name} HP:${knight.hp}`);
}
