class Spaceship extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, frame, pointValue, speed = game.settings.spaceshipSpeed) {
        super(scene, x, y, texture, frame)
        scene.add.existing(this)
        this.points = pointValue
        this.moveSpeed = speed//game.settings.spaceshipSpeed
        this.dir = Phaser.Math.RND.pick([1, -1]);

        //flip sprite
        if (this.dir === 1) {
            this.flipX = true
        }
    }

    update(time, delta) {
        //move left
        this.x += this.moveSpeed * delta * this.dir

        //wrap around edge
        if (this.dir === -1 && this.x <= 0 - this.width) {
            this.reset()
        } else if (this.dir === 1 && this.x >= game.config.width) {
            this.reset()
        }
    }

    reset() {
        if (this.dir === -1) {
            this.x = game.config.width;
        } else {
            this.x = 0 - this.width;
        }
    }
}