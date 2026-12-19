class Character {
    #health;

    constructor(name, health, attack) {
        this.name = name;
        this.#health = health;
        this.attackPower = attack;
    }

    get health() {
        return this.#health;
    }

    attack(target) {
        console.log(this.name + " attacking " + target.name);
        target.takeDamage(this.attackPower);
    }

    takeDamage(damage) {
        this.#health -= damage;

        if (this.#health < 0) {
            this.#health = 0;
        }
    }

    showStatus() {
        console.log(this.name + ": " + this.#health + " HP");
    }

    isAlive() {
        return this.#health > 0;
    }
}

class Player extends Character {
    constructor(name) {
        super(name, 3200, 350);
        this.inventory = ["Shiva`s Guard", "Black King Bar", "BloodStone"];
    }
}

class Monster extends Character {
    constructor(name) {
        super(name, 2545, 450);
    }
}

const player = new Player("tinker");
const monster = new Monster("antimage");

console.log("1x1 tinker x antimage");
console.log("inventory:", player.inventory);

while (player.isAlive() && monster.isAlive()) {
    player.attack(monster);
    monster.showStatus();

    if (monster.isAlive()) {
        monster.attack(player);
        player.showStatus();
    }

    console.log("================================");
}

if (player.isAlive()) {
    console.log("Victory! Tinker won!");
} else {
    console.log("Defeat! Tinker lost!");
}
