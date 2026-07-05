import { userSeeder } from "./userSeeder";
import { productSeeder } from "./productSeeder";
import { prisma } from "../libs/prisma";

async function main() {
  try {
    await userSeeder();
    await productSeeder();
  } catch (e) {
    console.log(e);
    process.exit();
  } finally {
    await prisma.$disconnect();
  }
}
main();
