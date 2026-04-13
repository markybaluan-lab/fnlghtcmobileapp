import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    datasourceUrl: process.env.DATABASE_URL
});

async function main() {
    console.log('Purging old pharmacy data...');
    await prisma.inventory.deleteMany();
    await prisma.medicine.deleteMany();

    console.log('Seeding comprehensive Philippine pharmacy data...');

    const medicines = [
        { genericName: 'Amlodipine Besylate', brandName: 'Norvasc / Generic', category: 'Antihypertensive', unit: 'Tablet', price: 3.5, stock: 1200 },
        { genericName: 'Losartan Potassium', brandName: 'Cozaar / Generic', category: 'Antihypertensive', unit: 'Tablet', price: 8.0, stock: 800 },
        { genericName: 'Metformin Hydrochloride', brandName: 'Glucophage / Generic', category: 'Antidiabetic', unit: 'Tablet', price: 5.0, stock: 1500 },
        { genericName: 'Gliclazide', brandName: 'Diamicron / Generic', category: 'Antidiabetic', unit: 'Tablet', price: 12.5, stock: 350 },
        { genericName: 'Paracetamol', brandName: 'Biogesic / Generic', category: 'Analgesic', unit: 'Tablet', price: 4.5, stock: 5000 },
        { genericName: 'Mefenamic Acid', brandName: 'Ponstan / Generic', category: 'NSAID', unit: 'Capsule', price: 6.0, stock: 2000 },
        { genericName: 'Amoxicillin', brandName: 'Amoxil / Generic', category: 'Antibiotic', unit: 'Capsule', price: 10.5, stock: 1500 },
        { genericName: 'Co-Amoxiclav', brandName: 'Augmentin / Generic', category: 'Antibiotic', unit: 'Tablet', price: 35.0, stock: 450 },
        { genericName: 'Cefuroxime', brandName: 'Zinnat / Generic', category: 'Antibiotic', unit: 'Tablet', price: 45.0, stock: 300 },
        { genericName: 'Salbutamol', brandName: 'Ventolin', category: 'Antiasthmatic', unit: 'Inhaler', price: 125.0, stock: 150 },
        { genericName: 'Cetirizine Hydrochloride', brandName: 'Alnix / Generic', category: 'Antihistamine', unit: 'Tablet', price: 12.0, stock: 600 },
        { genericName: 'Omeprazole', brandName: 'Losec / Generic', category: 'Antacid', unit: 'Capsule', price: 18.0, stock: 400 },
        { genericName: 'Simvastatin', brandName: 'Zocor / Generic', category: 'Cholesterol', unit: 'Tablet', price: 15.0, stock: 550 },
        { genericName: 'Multivitamins', brandName: 'Enervon / Generic', category: 'Vitamins', unit: 'Tablet', price: 7.5, stock: 2500 },
    ];

    for (const med of medicines) {
        await prisma.medicine.create({
            data: {
                genericName: med.genericName,
                brandName: med.brandName,
                category: med.category,
                unit: med.unit,
                price: med.price,
                inventory: {
                    create: {
                        quantityInStock: med.stock,
                        expirationDate: new Date('2026-12-31'),
                    }
                }
            }
        });
    }

    console.log('Seed completed successfully with 14 common Philippine medications.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
