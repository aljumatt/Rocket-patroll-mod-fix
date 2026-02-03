//rocket prefab
class Rocket extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, frame) {
        super(scene, x, y, texture, frame)

        this.sfxShot = scene.sound.add('sfx-shot')

        //add to existing scene
        scene.add.existing(this)
        
        //add variables
        this.isFiring = false
        this.moveSpeed = 0.3

        //mouse controlls
        this.scene.input.on('pointerdown', (pointer) => {
            this.fire()
        })
    }

    update(time, delta) {
        //left right movement
        this.x = this.scene.input.activePointer.x
        //if(!this.isFiring) {
            //mouse movement
            //this.x = this.scene.input.activePointer.x

            //arrow movment
            //if(keyLEFT.isDown && this.x >= borderUISize + this.width) {
            //    this.x -= this.moveSpeed * delta
            //} else if (keyRIGHT.isDown && this.x <= game.config.width - borderUISize - this.width) {
            //    this.x += this.moveSpeed * delta
            //}
        //}

        //fire button
        if(Phaser.Input.Keyboard.JustDown(keyFIRE)) {
            this.fire()
        }
        //if fired, move up
        if(this.isFiring && this.y >= borderUISize * 3 + borderPadding) {
            this.y -= this.moveSpeed * delta
        }
        //reset on miss
        if(this.y <= borderUISize * 3 + borderPadding) {
            this.scene.clock.delay -= 3000;
            this.reset()
        }
    }

    fire() {
        if (!this.isFiring) {
            this.isFiring = true
            this.sfxShot.play()
        }
    }

    reset() {
        this.isFiring = false
        this.y = game.config.height - borderUISize - borderPadding
    }
}