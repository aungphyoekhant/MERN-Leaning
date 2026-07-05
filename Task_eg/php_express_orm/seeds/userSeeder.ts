import { prisma } from "../libs/prisma";
import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";

export async function userSeeder() {
  const password = await bcrypt.hash("password", 10);

  console.log("User Seeding Start...");
  for (let i = 0; i < 20; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const name = `${firstName} ${lastName}`;
    const username = `${firstName}${lastName[0]}`.toLocaleLowerCase();
    const email = faker.internet.email();

    await prisma.user.upsert({
      where: { username },
      update: {},
      create: { name, username, email, password },
    });
  }
  console.log("User Seeding Done...");
}
