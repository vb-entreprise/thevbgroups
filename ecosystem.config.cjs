module.exports = {
  apps: [
    {
      name: 'vb-frontend',
      script: 'simple-server.cjs',
      cwd: '/home/thevbgroups/public_html',
      env: {
        PORT: 8080,
        NODE_ENV: 'production'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      log_file: '/home/thevbgroups/public_html/logs/frontend.log',
      error_file: '/home/thevbgroups/public_html/logs/frontend-error.log',
      out_file: '/home/thevbgroups/public_html/logs/frontend-out.log'
    },
    {
      name: 'vb-email-service',
      script: 'emailService.js',
      cwd: '/home/thevbgroups/public_html/server',
      env: {
        NODE_ENV: 'production',
        PORT: 3001
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      log_file: '/home/thevbgroups/public_html/logs/email.log',
      error_file: '/home/thevbgroups/public_html/logs/email-error.log',
      out_file: '/home/thevbgroups/public_html/logs/email-out.log'
    }
  ]
}; 