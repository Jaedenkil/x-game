export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        // 创建简单的像素风按钮纹理
        this.add.graphics()
            .fillStyle(0x4a90e2)
            .fillRoundedRect(0, 0, 200, 50, 5)
            .generateTexture('button', 200, 50);
        
        // 创建像素风背景
        this.add.graphics()
            .fillStyle(0x1a1a1a)
            .fillRect(0, 0, 800, 600)
            .generateTexture('background', 800, 600);
    }

    create() {
        // 添加背景
        this.add.image(400, 300, 'background');

        // 游戏标题
        this.add.text(400, 200, 'X-GAME', {
            fontSize: '48px',
            fill: '#ffffff',
            fontFamily: 'Courier New, monospace',
            stroke: '#000000',
            strokeThickness: 2
        }).setOrigin(0.5);

        // 副标题
        this.add.text(400, 250, '2D Pixel Adventure', {
            fontSize: '16px',
            fill: '#cccccc',
            fontFamily: 'Courier New, monospace'
        }).setOrigin(0.5);

        // 开始按钮
        const startButton = this.add.image(400, 350, 'button')
            .setInteractive()
            .setScale(1);

        this.add.text(400, 350, 'START GAME', {
            fontSize: '18px',
            fill: '#ffffff',
            fontFamily: 'Courier New, monospace'
        }).setOrigin(0.5);

        // 设置按钮
        const settingsButton = this.add.image(400, 420, 'button')
            .setInteractive()
            .setScale(0.8);

        this.add.text(400, 420, 'SETTINGS', {
            fontSize: '16px',
            fill: '#ffffff',
            fontFamily: 'Courier New, monospace'
        }).setOrigin(0.5);

        // 按钮交互效果
        startButton.on('pointerover', () => {
            startButton.setScale(1.1);
            startButton.setTint(0xcccccc);
        });

        startButton.on('pointerout', () => {
            startButton.setScale(1);
            startButton.clearTint();
        });

        startButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        settingsButton.on('pointerover', () => {
            settingsButton.setScale(0.9);
            settingsButton.setTint(0xcccccc);
        });

        settingsButton.on('pointerout', () => {
            settingsButton.setScale(0.8);
            settingsButton.clearTint();
        });

        settingsButton.on('pointerdown', () => {
            console.log('Settings clicked - 功能待实现');
        });

        // 添加一些装饰性的像素效果
        this.createPixelStars();
    }

    createPixelStars() {
        for (let i = 0; i < 20; i++) {
            const x = Phaser.Math.Between(50, 750);
            const y = Phaser.Math.Between(50, 550);
            const star = this.add.rectangle(x, y, 2, 2, 0xffffff, 0.8);
            
            // 添加闪烁效果
            this.tweens.add({
                targets: star,
                alpha: 0.2,
                duration: Phaser.Math.Between(1000, 3000),
                yoyo: true,
                repeat: -1
            });
        }
    }
}