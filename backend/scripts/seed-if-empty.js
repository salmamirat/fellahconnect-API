// Runs the demo seeders ONLY on an empty database (first Docker boot).
// Seeders are not idempotent, so they must never run twice.
const { execSync } = require("child_process");
const sequelize = require("../config/database");

(async () => {
  try {
    const [rows] = await sequelize.query('SELECT COUNT(*)::int AS count FROM "roles"');
    if (rows[0].count === 0) {
      console.log("Empty database: running demo seeders (first boot only)...");
      execSync("npx sequelize-cli db:seed:all", { stdio: "inherit" });
    } else {
      console.log("Database already seeded: skipping seeders.");
    }
  } finally {
    await sequelize.close();
  }
})().catch((error) => {
  console.error("seed-if-empty failed:", error.message);
  process.exit(1);
});
