import "dotenv/config";
import { connectDB } from "../config/db.js";
import Community from "../models/community.js";
import { User } from "../models/user.js";

const DEFAULT_COMMUNITIES = [
  {
    name: "AskMyForum",
    about: "General community for anything and everything happening on MyForum.",
  },
  {
    name: "reactjs",
    about: "Discuss hooks, components, patterns, and everything about React.",
  },
  {
    name: "javascript",
    about: "News, tips, and help for modern JavaScript developers.",
  },
  {
    name: "technology",
    about: "Talk about the latest gadgets, software, science, and startups.",
  },
  {
    name: "gaming",
    about: "Share clips, memes, release news, and squad up with fellow gamers.",
  },
  {
    name: "movies",
    about: "Movie trailers, reviews, theory crafting, and popcorn talk.",
  },
];

const getAdminUsername = () => {
  const argPrefix = "--admin=";
  const cliArg = process.argv.find((arg) => arg.startsWith(argPrefix));
  if (cliArg) {
    return cliArg.replace(argPrefix, "").trim();
  }
  if (process.env.SEED_ADMIN_USERNAME) {
    return process.env.SEED_ADMIN_USERNAME.trim();
  }
  return "";
};

const seedCommunities = async () => {
  await connectDB();

  const existingCount = await Community.countDocuments();
  if (existingCount > 0) {
    console.log(
      `Communities already exist (count: ${existingCount}). Skipping seeding.`
    );
    process.exit(0);
  }

  const adminUsername = getAdminUsername();
  if (!adminUsername) {
    console.error(
      "Please provide an admin username via --admin=<username> or SEED_ADMIN_USERNAME."
    );
    process.exit(1);
  }

  const adminUser = await User.findOne({ username: adminUsername });
  if (!adminUser) {
    console.error(
      `No user found with username "${adminUsername}". Create the user before seeding.`
    );
    process.exit(1);
  }

  const payload = DEFAULT_COMMUNITIES.map((community) => ({
    ...community,
    admin: adminUser._id,
    subscribers: [adminUser._id],
  }));

  await Community.insertMany(payload);
  console.log(
    `Seeded ${payload.length} communities with "${adminUsername}" as the admin.`
  );
  process.exit(0);
};

seedCommunities().catch((error) => {
  console.error("Failed to seed communities:", error);
  process.exit(1);
});
