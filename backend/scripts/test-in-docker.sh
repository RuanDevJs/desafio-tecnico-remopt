#!/bin/sh
set -eu

node ./scripts/prepare-test-database.mjs
node --import tsx -e "import './src/models/index.ts'; import { database } from './src/db/database.ts'; await database.sync(); await database.close();"
npm test
