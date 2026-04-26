import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const adminPass = await bcrypt.hash('Admin@123', 12);
  const customerPass = await bcrypt.hash('Customer@123', 12);

  // ============ ADMIN USERS ============
  const admin1 = await prisma.user.upsert({
    where: { email: 'angelrepublic24@gmail.com' },
    update: { roles: ['ADMIN'], isActive: true, emailVerified: true },
    create: {
      name: 'Angel',
      lName: 'Republic',
      email: 'angelrepublic24@gmail.com',
      password: adminPass,
      roles: ['ADMIN'],
      isActive: true,
      emailVerified: true,
      preferredMode: 'BUSINESS',
      settings: { create: {} },
    },
  });

  const admin2 = await prisma.user.upsert({
    where: { email: 'stephanie.a@precisionopsco.com' },
    update: { roles: ['ADMIN'], isActive: true, emailVerified: true },
    create: {
      name: 'Stephanie',
      lName: 'A',
      email: 'stephanie.a@precisionopsco.com',
      password: adminPass,
      roles: ['ADMIN'],
      isActive: true,
      emailVerified: true,
      preferredMode: 'BUSINESS',
      settings: { create: {} },
    },
  });

  console.log('✅ Admin users created:');
  console.log(`   - ${admin1.email} (ADMIN)`);
  console.log(`   - ${admin2.email} (ADMIN)`);

  // ============ CUSTOMER USERS ============
  const customer1 = await prisma.user.upsert({
    where: { email: 'jessica.martinez@example.com' },
    update: { roles: ['CUSTOMER'], isActive: true, emailVerified: true },
    create: {
      name: 'Jessica',
      lName: 'Martinez',
      email: 'jessica.martinez@example.com',
      password: customerPass,
      roles: ['CUSTOMER'],
      isActive: true,
      emailVerified: true,
      preferredMode: 'BUSINESS',
      settings: { create: {} },
    },
  });

  const customer2 = await prisma.user.upsert({
    where: { email: 'david.chen@example.com' },
    update: { roles: ['CUSTOMER'], isActive: true, emailVerified: true },
    create: {
      name: 'David',
      lName: 'Chen',
      email: 'david.chen@example.com',
      password: customerPass,
      roles: ['CUSTOMER'],
      isActive: true,
      emailVerified: true,
      preferredMode: 'BUSINESS',
      settings: { create: {} },
    },
  });

  console.log('✅ Customer users created:');
  console.log(`   - ${customer1.email} (CUSTOMER) pass: Customer@123`);
  console.log(`   - ${customer2.email} (CUSTOMER) pass: Customer@123`);

  // ============ CLIENTS (Admin's CRM) ============
  const client1 = await prisma.client.upsert({
    where: { id: 'seed-client-1' },
    update: {},
    create: {
      id: 'seed-client-1',
      name: 'Sarah Johnson',
      email: 'sarah@johnsoncreative.com',
      company: 'Johnson Creative LLC',
      phone: '(555) 123-4567',
      notes: 'VIP client - branding project. Prefers morning calls.',
      userId: admin1.id,
    },
  });

  const client2 = await prisma.client.upsert({
    where: { id: 'seed-client-2' },
    update: {},
    create: {
      id: 'seed-client-2',
      name: 'Maria Lopez',
      email: 'maria@lopezconsulting.com',
      company: 'Lopez Consulting',
      phone: '(555) 987-6543',
      notes: 'Monthly retainer client. Tax season priority.',
      userId: admin1.id,
    },
  });

  const client3 = await prisma.client.upsert({
    where: { id: 'seed-client-3' },
    update: {},
    create: {
      id: 'seed-client-3',
      name: 'Rachel Kim',
      email: 'rachel@kimdesigns.com',
      company: 'Kim Designs Co',
      phone: '(555) 456-7890',
      notes: 'New client, onboarding in progress.',
      userId: admin1.id,
    },
  });

  // ============ PROJECTS (Admin's) ============
  const project1 = await prisma.project.upsert({
    where: { id: 'seed-project-1' },
    update: {},
    create: {
      id: 'seed-project-1',
      name: 'Website Redesign',
      description: 'Complete website overhaul for Johnson Creative',
      status: 'ACTIVE',
      color: '#3B82F6',
      userId: admin1.id,
      clientId: client1.id,
      dueDate: new Date('2026-05-15'),
    },
  });

  const project2 = await prisma.project.upsert({
    where: { id: 'seed-project-2' },
    update: {},
    create: {
      id: 'seed-project-2',
      name: 'Social Media Strategy',
      description: 'Q2 social media planning and content calendar',
      status: 'ACTIVE',
      color: '#10B981',
      userId: admin1.id,
      clientId: client2.id,
    },
  });

  await prisma.project.upsert({
    where: { id: 'seed-project-3' },
    update: {},
    create: {
      id: 'seed-project-3',
      name: 'Brand Identity Package',
      description: 'Logo, color palette, and brand guidelines',
      status: 'ACTIVE',
      color: '#8B5CF6',
      userId: admin1.id,
      clientId: client3.id,
      dueDate: new Date('2026-06-01'),
    },
  });

  // ============ TASKS ============
  await prisma.task.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'seed-task-1', title: 'Review client proposal',
        description: 'Review and finalize the proposal for Johnson Creative',
        status: 'TODO', priority: 'HIGH', category: 'CLIENT', mode: 'BUSINESS',
        dueDate: new Date('2026-04-15'), userId: admin1.id,
        projectId: project1.id, clientId: client1.id, order: 0,
      },
      {
        id: 'seed-task-2', title: 'Send invoice #1042',
        description: 'Monthly retainer invoice for Lopez Consulting',
        status: 'TODO', priority: 'MEDIUM', category: 'FOLLOW_UP', mode: 'BUSINESS',
        dueDate: new Date('2026-04-14'), userId: admin1.id,
        clientId: client2.id, order: 1,
      },
      {
        id: 'seed-task-3', title: 'Update SOPs document',
        description: 'Update the onboarding SOP with new steps',
        status: 'IN_PROGRESS', priority: 'LOW', category: 'INTERNAL', mode: 'BUSINESS',
        userId: admin1.id, order: 2,
      },
      {
        id: 'seed-task-4', title: 'Content calendar review',
        description: 'Review and approve next week content',
        status: 'TODO', priority: 'MEDIUM', category: 'CLIENT', mode: 'BUSINESS',
        dueDate: new Date('2026-04-16'), userId: admin1.id,
        projectId: project2.id, clientId: client2.id, order: 3,
      },
      {
        id: 'seed-task-5', title: 'Onboard Rachel Kim',
        description: 'Complete onboarding checklist for new client',
        status: 'TODO', priority: 'HIGH', category: 'CLIENT', mode: 'BUSINESS',
        dueDate: new Date('2026-04-18'), userId: admin1.id,
        clientId: client3.id, order: 4,
      },
      // Personal tasks
      {
        id: 'seed-task-p1', title: 'Grocery shopping',
        status: 'TODO', priority: 'MEDIUM', category: 'ERRAND', mode: 'PERSONAL',
        userId: admin1.id, order: 0,
      },
      {
        id: 'seed-task-p2', title: 'Kids dentist appointment',
        description: 'Dr. Smith at 2:30 PM',
        status: 'TODO', priority: 'HIGH', category: 'FAMILY', mode: 'PERSONAL',
        dueDate: new Date('2026-04-17'), userId: admin1.id, order: 1,
      },
    ],
  });

  // ============ NOTES ============
  await prisma.note.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'seed-note-1', title: 'Client Onboarding Checklist',
        content: '1. Send welcome email\n2. Schedule kickoff call\n3. Share project brief\n4. Set up project folder\n5. Send contract for signature',
        mode: 'BUSINESS', isPinned: true, color: '#DBEAFE', userId: admin1.id,
      },
      {
        id: 'seed-note-2', title: 'Weekly Meal Ideas',
        content: 'Monday: Chicken stir fry\nTuesday: Pasta night\nWednesday: Taco Tuesday\nThursday: Salmon & veggies\nFriday: Pizza night',
        mode: 'PERSONAL', color: '#FEF3C7', userId: admin1.id,
      },
    ],
  });

  // ============ CALENDAR EVENTS ============
  await prisma.calendarEvent.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'seed-event-1', title: 'Client Call - Sarah Johnson',
        startDate: new Date('2026-04-14T10:00:00'), endDate: new Date('2026-04-14T11:00:00'),
        eventType: 'MEETING', mode: 'BUSINESS', color: '#3B82F6', userId: admin1.id,
      },
      {
        id: 'seed-event-2', title: 'School Pick-up',
        startDate: new Date('2026-04-14T15:00:00'), endDate: new Date('2026-04-14T15:30:00'),
        eventType: 'FAMILY', mode: 'PERSONAL', color: '#10B981', userId: admin1.id,
      },
    ],
  });

  // ============ LISTS ============
  const groceryList = await prisma.list.upsert({
    where: { id: 'seed-list-1' },
    update: {},
    create: {
      id: 'seed-list-1', name: 'Grocery List', icon: '🛒', mode: 'PERSONAL', userId: admin1.id,
    },
  });
  await prisma.listItem.createMany({
    skipDuplicates: true,
    data: [
      { id: 'seed-li-1', content: 'Milk', listId: groceryList.id, order: 0 },
      { id: 'seed-li-2', content: 'Eggs', listId: groceryList.id, order: 1 },
      { id: 'seed-li-3', content: 'Bread', listId: groceryList.id, order: 2 },
    ],
  });

  // ============ CUSTOMER PROJECTS (Customer-submitted) ============
  await prisma.customerProject.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'seed-cp-1',
        title: 'Q1 Tax Filing 2026',
        description: 'Need help filing quarterly taxes for my LLC. All receipts and bank statements are uploaded.',
        serviceType: 'Tax Preparation',
        status: 'IN_PROGRESS',
        notes: 'Deadline April 15th',
        userId: customer1.id,
        adminNotes: 'Reviewed docs, missing W-2 from second employer. Reached out via email.',
      },
      {
        id: 'seed-cp-2',
        title: 'Monthly Bookkeeping - March',
        description: 'Monthly reconciliation for March 2026. Bank statements and invoices attached.',
        serviceType: 'Bookkeeping',
        status: 'SUBMITTED',
        userId: customer1.id,
      },
      {
        id: 'seed-cp-3',
        title: 'Business Plan Review',
        description: 'Need consulting on my business plan before seeking investors.',
        serviceType: 'Business Consulting',
        status: 'IN_REVIEW',
        notes: 'Would love feedback by end of month',
        userId: customer2.id,
        adminNotes: 'Solid plan, needs financial projections section.',
      },
      {
        id: 'seed-cp-4',
        title: 'Payroll Setup',
        description: 'Setting up payroll for 3 employees. Need W-4 processing and direct deposit setup.',
        serviceType: 'Payroll',
        status: 'COMPLETED',
        userId: customer2.id,
        adminNotes: 'All set up in Gusto. First payroll runs next Friday.',
      },
    ],
  });

  console.log('✅ Customer projects created for Jessica & David');
  console.log('🌱 Seeding completed!');
  console.log('');
  console.log('📋 Login credentials:');
  console.log('   Admin:    angelrepublic24@gmail.com / Admin@123');
  console.log('   Admin:    stephanie.a@precisionopsco.com / Admin@123');
  console.log('   Customer: jessica.martinez@example.com / Customer@123');
  console.log('   Customer: david.chen@example.com / Customer@123');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
