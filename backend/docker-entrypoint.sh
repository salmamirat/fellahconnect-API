#!/bin/sh
set -e
echo "Running migrations..."
npx sequelize-cli db:migrate
node scripts/seed-if-empty.js
exec npm start
