export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    preload() {
        // 创建像素风玩家精灵
        this.add.graphics()
            .fillStyle(0x00ff00)
            .fillRect(0, 0, 32, 48)
            .generateTexture('player', 32, 48);
        
        // 创建地面平台
        this.add.graphics()
            .fillStyle(0x8B4513)
            .fillRect(0, 0, 400, 32)
            .generateTexture('ground', 400, 32);
            
        // 创建小平台
        this.add.graphics()
            .fillStyle(0x654321)
            .fillRect(0, 0, 200, 32)
            .generateTexture('platform', 200, 32);
            
        // 创建收集品
        this.add.graphics()
            .fillStyle(0xffff00)
            .fillCircle(16, 16, 12)
            .generateTexture('coin', 32, 32);
            
        // 创建敌人
        this.add.graphics()
            .fillStyle(0xff0000)
            .fillRect(0, 0, 32, 32)
            .generateTexture('enemy', 32, 32);
    }

    create() {
        // 创建平台组
        this.platforms = this.physics.add.staticGroup();
        
        // 地面
        this.platforms.create(400, 568, 'ground').setScale(2, 1).refreshBody();
        
        // 平台
        this.platforms.create(600, 400, 'platform');
        this.platforms.create(50, 250, 'platform');
        this.platforms.create(750, 220, 'platform');
        
        // 创建玩家
        this.player = this.physics.add.sprite(100, 450, 'player');
        this.player.setBounce(0.2);
        this.player.setCollideWorldBounds(true);
        this.player.setTint(0x00ff88);
        
        // 玩家碰撞
        this.physics.add.collider(this.player, this.platforms);
        
        // 创建收集品组
        this.coins = this.physics.add.group({
            key: 'coin',
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 }
        });
        
        this.coins.children.entries.forEach(child => {
            child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
        });
        
        this.physics.add.collider(this.coins, this.platforms);
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        
        // 创建敌人组
        this.enemies = this.physics.add.group();
        
        // 添加几个敌人
        const enemy1 = this.enemies.create(500, 400, 'enemy');
        const enemy2 = this.enemies.create(200, 200, 'enemy');
        
        this.enemies.children.entries.forEach(enemy => {
            enemy.setBounce(1);
            enemy.setCollideWorldBounds(true);
            enemy.setVelocity(Phaser.Math.Between(-200, 200), 20);
        });
        
        this.physics.add.collider(this.enemies, this.platforms);
        this.physics.add.collider(this.player, this.enemies, this.hitEnemy, null, this);
        
        // 键盘输入
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,S,A,D');
        
        // 分数系统
        this.score = 0;
        this.scoreText = this.add.text(16, 16, 'Score: 0', {
            fontSize: '32px',
            fill: '#ffffff',
            fontFamily: 'Courier New, monospace'
        });
        
        // 生命值
        this.lives = 3;
        this.livesText = this.add.text(16, 50, 'Lives: 3', {
            fontSize: '24px',
            fill: '#ff0000',
            fontFamily: 'Courier New, monospace'
        });
        
        // 返回菜单按钮
        const backButton = this.add.text(700, 16, 'MENU', {
            fontSize: '20px',
            fill: '#ffffff',
            fontFamily: 'Courier New, monospace'
        }).setInteractive();
        
        backButton.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
        
        backButton.on('pointerover', () => {
            backButton.setFill('#ffff00');
        });
        
        backButton.on('pointerout', () => {
            backButton.setFill('#ffffff');
        });
        
        // 摄像机设置
        this.cameras.main.setBounds(0, 0, 800, 600);
        this.cameras.main.startFollow(this.player);
        
        // 添加粒子效果
        this.createParticles();
    }

    update() {
        // 玩家移动控制
        if (this.cursors.left.isDown || this.wasd.A.isDown) {
            this.player.setVelocityX(-160);
        } else if (this.cursors.right.isDown || this.wasd.D.isDown) {
            this.player.setVelocityX(160);
        } else {
            this.player.setVelocityX(0);
        }

        if ((this.cursors.up.isDown || this.wasd.W.isDown) && this.player.body.touching.down) {
            this.player.setVelocityY(-530);
        }
        
        // 检查游戏结束条件
        if (this.lives <= 0) {
            this.gameOver();
        }
        
        // 检查胜利条件
        if (this.score >= 120) {
            this.gameWin();
        }
    }

    collectCoin(player, coin) {
        coin.disableBody(true, true);
        this.score += 10;
        this.scoreText.setText('Score: ' + this.score);
        
        // 收集音效 (这里用闪烁效果代替)
        this.cameras.main.flash(100, 255, 255, 0);
    }

    hitEnemy(player, enemy) {
        this.lives -= 1;
        this.livesText.setText('Lives: ' + this.lives);
        
        // 受伤效果
        this.cameras.main.shake(200, 0.02);
        this.player.setTint(0xff0000);
        
        this.time.delayedCall(500, () => {
            this.player.clearTint();
        });
        
        // 短暂无敌时间
        this.player.body.enable = false;
        this.time.delayedCall(1000, () => {
            this.player.body.enable = true;
        });
    }

    createParticles() {
        // 创建简单的粒子效果
        this.starParticles = this.add.particles(0, 0, 'coin', {
            scale: { start: 0.1, end: 0 },
            speed: { min: 50, max: 100 },
            lifespan: 1000,
            emitting: false
        });
    }

    gameOver() {
        this.add.text(400, 300, 'GAME OVER', {
            fontSize: '64px',
            fill: '#ff0000',
            fontFamily: 'Courier New, monospace'
        }).setOrigin(0.5);
        
        this.add.text(400, 350, 'Press SPACE to restart', {
            fontSize: '24px',
            fill: '#ffffff',
            fontFamily: 'Courier New, monospace'
        }).setOrigin(0.5);
        
        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.restart();
        });
        
        this.physics.pause();
    }

    gameWin() {
        this.add.text(400, 300, 'YOU WIN!', {
            fontSize: '64px',
            fill: '#00ff00',
            fontFamily: 'Courier New, monospace'
        }).setOrigin(0.5);
        
        this.add.text(400, 350, 'Press SPACE to restart', {
            fontSize: '24px',
            fill: '#ffffff',
            fontFamily: 'Courier New, monospace'
        }).setOrigin(0.5);
        
        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.restart();
        });
        
        this.physics.pause();
        
        // 胜利粒子效果
        this.starParticles.startFollow(this.player);
        this.starParticles.start();
    }
}