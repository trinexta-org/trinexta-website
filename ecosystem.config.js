const { readFileSync } = require('node:fs')
const { join } = require('node:path')

// Chemin complet : sans lui, PM2 garde l'ancien Node au rechargement.
const interpreter = `/opt/node-${readFileSync(join(__dirname, '.nvmrc'), 'utf8').trim()}/bin/node`

module.exports = {
  apps: [
    {
      name: 'trinexta-staging',
      script: 'node_modules/.bin/next',
      interpreter,
      args: 'start',
      cwd: '/var/www/trinexta-website',
      env: {
        PORT: 3010,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3010,
      },
    },
    {
      name: 'trinexta-prod',
      script: 'node_modules/.bin/next',
      interpreter,
      args: 'start',
      cwd: '/var/www/trinexta-prod',
      env: {
        NODE_ENV: 'production',
        PORT: 3020,
      },
    },
  ],
}
