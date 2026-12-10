let choice = "PLACEHOLDER";
type Status = "alive" | "dead";
type Player = {
    name: string;
    hp: number;
    status: Status;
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

const plyvar: Player = {
    name: prompt("Enter your name:") ?? "Person",
    hp: 100,
    status: "alive",
    damage: 25,
    attack(target: Enemy): void {
        target.hp = target.hp - this.damage;
    },
};

if (plyvar.hp <= 0) {
    console.log(`Username:${plyvar.name} HP:0`);
}

console.log(`Username:${plyvar.name} HP:${plyvar.hp}`);

function gobcheck(goblin: Enemy) {
    if (choice === "1") {
        plyvar.attack(goblin);

        if (goblin.hp <= 0) {
            console.log(`Goblin HP: 0`);
            console.log("GOBLIN DEFEATED");
            goblin.status = "dead";
        }
        else {
            console.log(`Goblin HP: ${goblin.hp}`);
            goblin.attack(plyvar);
        }
    }
}

function zomcheck(zombie: Enemy) {
    if (choice === "2") {
        plyvar.attack(zombie);

        if (zombie.hp <= 0) {
            console.log(`Zombie HP: 0`);
            console.log("ZOMBIE DEAFEATED");
            zombie.status = "dead";
        }
        else {
            console.log(`Zombie HP: ${zombie.hp}`);
            zombie.attack(plyvar);
        }
    }
}

function bercheck(bear: Enemy) {
    if (choice === "3") {
        plyvar.attack(bear);

        if (bear.hp < 0) {
            console.log(`Bear HP: 0`);
            console.log("BEAR DEFEATED");
            bear.status = "dead";
        }
        else {
            console.log(`Bear HP: ${bear.hp}`);
            bear.attack(plyvar);
        }
    }
}

function exit(){
    if (choice === "exit") {
        return true;
    }
}

while (plyvar.hp > 0) {
    zomcheck(zombie);
    gobcheck(goblin);
    bercheck(bear);
    exit();
    
    if (exit() === true) {
        break
    }

    if (plyvar.hp <= 0) {
        plyvar.hp = "0"
        console.log(`Username:${plyvar.name} HP:0`);
        break;
    }

    choice =
        prompt("Who do you want to attack? (1) Goblin (2) Zombie (3) Bear") ??
        "0";

    console.log(`Username:${plyvar.name} HP:${plyvar.hp}`);
}