import type { Messages } from '../messages';

export const zhCN: Messages = {
  home: '首页',
  explore: '探索',
  componentExamples: __DEV__ ? '组件示例' : '',
  back: '返回',
  docs: '文档',
  welcome: '欢迎使用 Expo',
  getStarted: '快速开始',
  tryEditing: '试着编辑',
  devTools: '开发者工具',
  freshStart: '重置项目',
  browserDevTools: '使用浏览器的开发者工具',
  deviceDevTools: '摇晃设备，或在终端按 m',
  simulatorDevTools: (shortcut) => `按 ${shortcut}`,
  exploreDescription: '这个示例应用提供了帮助你上手的代码。',
  expoDocs: 'Expo 文档',
  learnMore: '了解更多',
  routing: '文件路由',
  routingScreens: 'src/app/(tabs) 中的路由入口加载 src/features/(tabs) 中的页面。',
  routingLayout: '根布局定义导航栈，src/app/(tabs) 下的布局定义标签栏。',
  platforms: '支持 Android、iOS 和 Web',
  platformsDescription:
    '你可以在 Android、iOS 和浏览器中打开此项目。在运行项目的终端按 w 即可打开网页版。',
  images: '图片',
  imagesDescription: '静态图片可以使用 @2x 和 @3x 后缀，为不同像素密度的屏幕提供对应的文件。',
  colorModes: '浅色与深色模式',
  colorModesDescription:
    '你可以在主题设置中选用浅色、深色或跟随系统。useTheme() 提供当前主题的配色。',
  animations: '动画',
  animationsDescription:
    'src/components/collapsible/index.tsx 组件使用 react-native-reanimated 实现展开动画。',
  preferences: '偏好设置',
  theme: '主题',
  themeModes: { system: '跟随系统', light: '浅色', dark: '深色' },
  language: '语言',
};
