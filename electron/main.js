const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
// 修复开发环境检测
const isDev = !app.isPackaged || process.env.NODE_ENV === 'development';

let mainWindow = null;

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      webSecurity: true
    },
    // 暂时移除图标以避免文件不存在的问题
    // icon: path.join(__dirname, '../public/assets/icon.png'),
    show: false, // 先隐藏窗口，加载完成后显示
    titleBarStyle: 'default'
  });

  mainWindow = win;

  // 开发模式加载本地服务器，生产模式加载本地文件
  if (isDev) {
    console.log('Development mode: Loading from localhost:5173');
    win.loadURL('http://localhost:5173');
    win.webContents.openDevTools(); // 开发模式下打开调试工具
  } else {
    console.log('Production mode: Loading from dist folder');
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // 添加错误处理
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('Failed to load:', errorDescription, 'URL:', validatedURL);
    // 如果加载失败，等待一秒后重试
    setTimeout(() => {
      if (isDev && mainWindow && !mainWindow.isDestroyed()) {
        win.loadURL('http://localhost:5173');
      }
    }, 1000);
  });

  // 窗口加载完成后显示
  win.once('ready-to-show', () => {
    console.log('Window ready to show');
    win.show();
  });

  // 优化窗口关闭处理
  win.on('close', (event) => {
    console.log('Window is closing...');
    // 在开发模式下，确保清理资源
    if (isDev) {
      mainWindow = null;
    }
  });

  win.on('closed', () => {
    console.log('Window closed');
    mainWindow = null;
  });

  // 处理意外错误
  win.webContents.on('crashed', () => {
    console.error('Window crashed');
    mainWindow = null;
  });

  return win;
}

// 应用准备就绪
app.whenReady().then(() => {
  createWindow();

  // macOS应用激活时重新创建窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 优化应用退出处理
app.on('window-all-closed', () => {
  console.log('All windows closed');
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 处理应用退出前的清理
app.on('before-quit', (event) => {
  console.log('App is about to quit');
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.removeAllListeners();
  }
});

// 开发模式下的安全设置
if (isDev) {
  app.whenReady().then(() => {
    try {
      const { default: installExtension, REDUX_DEVTOOLS } = require('electron-devtools-installer');
      installExtension(REDUX_DEVTOOLS).catch(err => console.log('DevTools failed to install:', err));
    } catch (e) {
      console.log('DevTools installer not available');
    }
  });

  // 处理开发模式下的未捕获异常
  process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });
}