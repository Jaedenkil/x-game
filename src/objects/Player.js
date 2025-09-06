import { GAME_CONFIG } from '../utils/config.js';

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player');
        
        // 添加到场景
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        // 设置物理属性
        this.setBounce(0.2);
        this.setCollideWorldBounds(true);
        this.setTint(GAME_CONFIG.COLORS.PLAYER);
        
        // 玩家状态
        this.lives = GAME_CONFIG.PLAYER_LIVES;
        this.isInvulnerable = false;
        this.moveSpeed = GAME_CONFIG.PLAYER_SPEED;
        this.jumpForce = GAME_CONFIG.JUMP_FORCE;
        
        // 输入控制
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.wasd = scene.input.keyboard.addKeys('W,S,A,D');
    }
    
    update() {
        // 左右移动
        if (this.cursors.left.isDown || this.wasd.A.isDown) {
            this.setVelocityX(-this.moveSpeed);
            this.setFlipX(true);
        } else if (this.cursors.right.isDown || this.wasd.D.isDown) {
            this.setVelocityX(this.moveSpeed);
            this.setFlipX(false);
        } else {
            this.setVelocityX(0);
        }

        // 跳跃
        if ((this.cursors.up.isDown || this.wasd.W.isDown) && this.body.touching.down) {
            this.setVelocityY(-this.jumpForce);
        }
    }
    
    takeDamage() {
        if (this.isInvulnerable) return false;
        
        this.lives--;
        this.makeInvulnerable();
        
        // 受伤视觉效果
        this.scene.cameras.main.shake(200, 0.02);
        this.setTint(0xff0000);
        
        this.scene.time.delayedCall(500, () => {
            this.clearTint();
            this.setTint(GAME_CONFIG.COLORS.PLAYER);
        });
        
        return true;
    }
    
    makeInvulnerable() {
        this.isInvulnerable = true;
        this.body.enable = false;
        
        // 闪烁效果
        this.scene.tweens.add({
            targets: this,
            alpha: 0.3,
            duration: 100,
            yoyo: true,
            repeat: 9
        });
        
        this.scene.time.delayedCall(1000, () => {
            this.isInvulnerable = false;
            this.body.enable = true;
            this.setAlpha(1);
        });
    }
    
    reset(x, y) {
        this.setPosition(x, y);
        this.setVelocity(0, 0);
        this.lives = GAME_CONFIG.PLAYER_LIVES;
        this.isInvulnerable = false;
        this.clearTint();
        this.setTint(GAME_CONFIG.COLORS.PLAYER);
        this.setAlpha(1);
    }
}