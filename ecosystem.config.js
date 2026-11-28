/** إعداد PM2 للتشغيل 24/7 مع إعادة تشغيل تلقائية */
module.exports = {
  apps: [
    {
      name: "adhkar-bot",
      script: "src/index.js",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "200M",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
