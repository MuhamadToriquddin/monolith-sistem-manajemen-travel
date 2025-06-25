import prisma from "@/lib/helper-function/prisma";

async function main() {
  await prisma.user.createMany({
    data:[
      {
        username:"user",
        password:"user",
        role:"user",
        created_at:new Date()
      },
      {
        username:"admin",
        password:"admin",
        role:"admin",
        created_at:new Date()
      },
    ]
  })
  console.log('Seeding completed!');
}

main()
  
