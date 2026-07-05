import { prisma } from "../libs/prisma";
import { faker } from "@faker-js/faker";

export async function productSeeder() {
  // 1. Get all users so we can assign products to them
  const users = await prisma.user.findMany();

  if (users.length === 0) {
    console.log("No users found. Please seed users first!");
    return;
  }

  // 2. Define your colors (must match your Prisma Enum)
  const colors = ["RED", "GREEN", "BLUE"] as const;

  // 3. Create products in a loop
  for (let i = 0; i < 20; i++) {
    // Pick a random user
    const randomUser = users[Math.floor(Math.random() * users.length)];

    await prisma.product.create({
      data: {
        name: faker.commerce.productName(),
        price: faker.number.int({ min: 1000, max: 50000 }),
        color: faker.helpers.arrayElement(colors), // Randomly picks RED, GREEN, or BLUE
        content: faker.commerce.productDescription(),
        userId: randomUser.id, // Assign to one of the existing users
      },
    });
  }

  console.log("Product seeding complete! 🍀");
}
