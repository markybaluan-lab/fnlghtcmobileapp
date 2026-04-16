import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting comprehensive database seed...');

    // 0. Purge existing data (reverse order of dependencies)
    console.log('Purging existing data...');
    await prisma.prescription.deleteMany();
    await prisma.consultation.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.admission.deleteMany();
    await prisma.vitals.deleteMany();
    await prisma.diagnosis.deleteMany();
    await prisma.patient.deleteMany();
    await prisma.doctorProfile.deleteMany();
    await prisma.user.deleteMany();
    await prisma.inventory.deleteMany();
    await prisma.medicine.deleteMany();

    // 1. Seed Roles
    console.log('Seeding Roles...');
    const roles = ['ADMIN', 'DOCTOR', 'PATIENT', 'PHARMACIST'];
    for (const roleName of roles) {
        await prisma.role.upsert({
            where: { name: roleName },
            update: {},
            create: { name: roleName, description: `${roleName} role` }
        });
    }

    const adminRole = await prisma.role.findUnique({ where: { name: 'ADMIN' } });
    const doctorRole = await prisma.role.findUnique({ where: { name: 'DOCTOR' } });
    const patientRole = await prisma.role.findUnique({ where: { name: 'PATIENT' } });

    // 1.5. Create Test Admin
    console.log('Creating Test Admin...');
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@hospital.com' },
        update: {},
        create: {
            fullName: 'System Administrator',
            email: 'admin@hospital.com',
            passwordHash: hashedAdminPassword,
            roleId: adminRole!.id,
            mobileNumber: '09170000000',
        }
    });

    // 2. Create Test Doctor
    console.log('Creating Test Doctor...');
    const hashedDoctorPassword = await bcrypt.hash('password123', 10);
    const doctor = await prisma.user.upsert({
        where: { email: 'doctor@hospital.com' },
        update: {},
        create: {
            fullName: 'Dr. Jen Rose',
            email: 'doctor@hospital.com',
            passwordHash: hashedDoctorPassword,
            roleId: doctorRole!.id,
            doctorProfile: {
                create: {
                    specialization: 'Internal Medicine',
                    licenseNumber: 'DOC12345',
                }
            }
        }
    });

    // 3. Create Test Patient
    console.log('Creating Test Patient...');
    const hashedPatientPassword = await bcrypt.hash('password123', 10);
    const patientUser = await prisma.user.upsert({
        where: { email: 'juan@example.com' },
        update: {},
        create: {
            fullName: 'Juan Dela Cruz',
            email: 'juan@example.com',
            passwordHash: hashedPatientPassword,
            roleId: patientRole!.id,
            mobileNumber: '09171234567',
        }
    });

    const patient = await prisma.patient.upsert({
        where: { hospitalId: 'PAT-001' },
        update: {},
        create: {
            userId: patientUser.id,
            hospitalId: 'PAT-001',
            firstName: 'Juan',
            lastName: 'Dela Cruz',
            dateOfBirth: new Date('1990-01-01'),
            gender: 'Male',
            email: 'juan@example.com',
            contactNumber: '09171234567',
        }
    });

    // 4. Create Consultation
    console.log('Creating Consultation...');
    const consultation = await prisma.consultation.create({
        data: {
            patientId: patient.id,
            doctorId: doctor.id,
            consultationDate: new Date(),
            notes: 'Patient complains of mild hypertension and needs maintenance meds.',
        }
    });

    // 5. Seed Medicines (Philippine common meds)
    console.log('Seeding Medicines...');
    const medicinesData = [
        { genericName: 'Amlodipine Besylate', brandName: 'Norvasc / Generic', category: 'Antihypertensive', unit: 'Tablet', price: 3.5, stock: 1200 },
        { genericName: 'Metformin Hydrochloride', brandName: 'Glucophage / Generic', category: 'Antidiabetic', unit: 'Tablet', price: 5.0, stock: 1500 },
        { genericName: 'Paracetamol', brandName: 'Biogesic / Generic', category: 'Analgesic', unit: 'Tablet', price: 4.5, stock: 5000 },
        { genericName: 'Co-Amoxiclav', brandName: 'Augmentin / Generic', category: 'Antibiotic', unit: 'Tablet', price: 35.0, stock: 450 },
    ];

    const seededMeds = [];
    for (const med of medicinesData) {
        const m = await prisma.medicine.create({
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
        seededMeds.push(m);
    }

    // 6. Create Prescriptions for the patient
    console.log('Creating Prescriptions...');
    const prescriptionsData = [
        {
            medicineId: seededMeds[0].id, // Amlodipine
            dosage: '5mg',
            frequency: 'Once a day',
            duration: '30 days',
            instructions: 'Take in the morning for hypertension control.'
        },
        {
            medicineId: seededMeds[1].id, // Metformin
            dosage: '500mg',
            frequency: '2x a day',
            duration: '30 days',
            instructions: 'Take with or after meals.'
        }
    ];

    for (const p of prescriptionsData) {
        await prisma.prescription.create({
            data: {
                consultationId: consultation.id,
                medicineId: p.medicineId,
                dosage: p.dosage,
                frequency: p.frequency,
                duration: p.duration,
                instructions: p.instructions
            }
        });
    }

    console.log('✅ Comprehensive seed completed successfully!');
    console.log(`- Admin: ${admin.email} (Password: admin123)`);
    console.log(`- Doctor: ${doctor.email} (Password: password123)`);
    console.log(`- Patient: ${patientUser.email} (Password: password123)`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
