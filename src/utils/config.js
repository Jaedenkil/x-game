// 游戏常量配置
export const GAME_CONFIG = {
    // 游戏尺寸
    GAME_WIDTH: 800,
    GAME_HEIGHT: 600,
    
    // 物理引擎设置
    GRAVITY: 300,
    PLAYER_SPEED: 160,
    JUMP_FORCE: 530,
    
    // 游戏参数
    PLAYER_LIVES: 3,
    COIN_VALUE: 10,
    WIN_SCORE: 120,
    
    // 颜色配置
    COLORS: {
        BACKGROUND: '#2c3e50',
        PLAYER: 0x00ff88,
        GROUND: 0x8B4513,
        PLATFORM: 0x654321,
        COIN: 0xffff00,
        ENEMY: 0xff0000,
        UI_TEXT: '#ffffff',
        BUTTON: 0x4a90e2
    },
    
    // 字体配置
    FONTS: {
        MAIN: 'Courier New, monospace',
        SIZES: {
            TITLE: '48px',
            SUBTITLE: '24px',
            UI: '20px',
            SCORE: '32px'
        }
    }
};

// 键盘控制映射
export const CONTROLS = {
    MOVE_LEFT: ['LEFT', 'A'],
    MOVE_RIGHT: ['RIGHT', 'D'],
    JUMP: ['UP', 'W', 'SPACE'],
    RESTART: ['SPACE'],
    MENU: ['ESC', 'M']
};