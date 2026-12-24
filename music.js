// 更换默认音乐时，只需把获准公开使用的音频放在 assets 文件夹，更新下面的路径。
window.PINE_MUSIC = {
  file: "assets/noel.mp3", volume: 0.72, fadeSeconds: 0.85, loop: true,
  finale: "assets/finale.mp3", // 红豆，五颗星汇合时播放一次
  returnSeconds: 2.2,
  // 按竖屏中从上到下的顺序，分别对应五颗星星。
  stars: [
    "assets/star-1.mp3", // 当你
    "assets/star-2.mp3", // 愿与愁
    "assets/star-3.mp3", // 冻结
    "assets/star-4.mp3", // 那些你很冒险的梦
    "assets/star-5.mp3"  // 一千年以后
  ]
};
