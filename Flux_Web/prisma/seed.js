import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create admin credentials
  const adminCreds = await prisma.adminCredentials.create({
    data: {
      accessCode: process.env.ADMIN_ACCESS_CODE || 'okjwsd777@',
      isActive: true
    }
  });
  console.log('✅ Admin credentials created');

  // Create site settings
  const settings = [
    { key: 'site_name', value: 'Flux Store', category: 'GENERAL', description: 'Site name' },
    { key: 'site_description', value: 'Premium E-commerce Platform', category: 'GENERAL', description: 'Site description' },
    { key: 'telegram_contact', value: process.env.TELEGRAM_CONTACT || 'https://t.me/Flux_s', category: 'CONTACT', description: 'Telegram contact URL' },
    { key: 'instagram_contact', value: process.env.INSTAGRAM_CONTACT || 'https://instagram.com/flux__store', category: 'CONTACT', description: 'Instagram contact URL' }
  ];

  for (const setting of settings) {
    await prisma.siteSettings.upsert({
      where: { key: setting.key },
      update: setting,
      create: setting
    });
  }
  console.log('✅ Site settings created');

  // Create sample main categories
  const cybersecurityCategory = await prisma.category.create({
    data: {
      name: 'Cybersecurity',
      slug: 'cybersecurity',
      description: 'Professional cybersecurity products and services',
      displayOrder: 1,
      isActive: true
    }
  });

  const digitalProductsCategory = await prisma.category.create({
    data: {
      name: 'Digital Products',
      slug: 'digital-products',
      description: 'High-quality digital items and resources',
      displayOrder: 2,
      isActive: true
    }
  });

  const coursesCategory = await prisma.category.create({
    data: {
      name: 'Online Courses',
      slug: 'online-courses',
      description: 'Learn from expert instructors',
      displayOrder: 3,
      isActive: true
    }
  });

  const toolsCategory = await prisma.category.create({
    data: {
      name: 'Professional Tools',
      slug: 'professional-tools',
      description: 'Premium software and tools',
      displayOrder: 4,
      isActive: true
    }
  });

  console.log('✅ Main categories created');

  // Create subcategories
  await prisma.category.createMany({
    data: [
      {
        name: 'Security Courses',
        slug: 'security-courses',
        description: 'Learn cybersecurity fundamentals and advanced techniques',
        parentId: cybersecurityCategory.id,
        displayOrder: 1,
        isActive: true
      },
      {
        name: 'Security Tools',
        slug: 'security-tools',
        description: 'Professional security testing and monitoring tools',
        parentId: cybersecurityCategory.id,
        displayOrder: 2,
        isActive: true
      },
      {
        name: 'Consulting Services',
        slug: 'consulting-services',
        description: 'Expert cybersecurity consulting',
        parentId: cybersecurityCategory.id,
        displayOrder: 3,
        isActive: true
      }
    ]
  });

  console.log('✅ Subcategories created');

  // Create sample featured products
  const products = [
    {
      name: 'Advanced Penetration Testing Course',
      slug: 'advanced-penetration-testing-course',
      shortDescription: 'Master penetration testing techniques with hands-on labs',
      fullDescription: 'Comprehensive course covering network penetration testing, web application security, and exploit development. Includes lifetime access to labs and certification.',
      features: [
        '50+ hours of video content',
        'Hands-on lab environment',
        'Real-world scenarios',
        'Certificate of completion',
        'Lifetime access'
      ],
      price: 299.99,
      originalPrice: 499.99,
      images: [],
      categoryId: cybersecurityCategory.id,
      tags: ['penetration-testing', 'ethical-hacking', 'security'],
      isActive: true,
      isFeatured: true
    },
    {
      name: 'Web Development Masterclass',
      slug: 'web-development-masterclass',
      shortDescription: 'Complete web development bootcamp from zero to hero',
      fullDescription: 'Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build 10+ real projects and become a full-stack developer.',
      features: [
        '80+ hours of content',
        '10+ portfolio projects',
        'Modern tech stack',
        'Career guidance',
        'Community support'
      ],
      price: 199.99,
      categoryId: coursesCategory.id,
      tags: ['web-development', 'react', 'nodejs'],
      isActive: true,
      isFeatured: true
    },
    {
      name: 'Professional SEO Toolkit',
      slug: 'professional-seo-toolkit',
      shortDescription: 'Complete SEO tools suite for professionals',
      fullDescription: 'All-in-one SEO toolkit with keyword research, competitor analysis, backlink monitoring, and rank tracking capabilities.',
      features: [
        'Keyword research tools',
        'Competitor analysis',
        'Backlink monitoring',
        'Rank tracking',
        'Site audit features'
      ],
      price: 49.99,
      categoryId: toolsCategory.id,
      tags: ['seo', 'marketing', 'tools'],
      isActive: true,
      isFeatured: true
    },
    {
      name: 'Premium UI/UX Design Kit',
      slug: 'premium-ui-ux-design-kit',
      shortDescription: 'Professional design system with 500+ components',
      fullDescription: 'Complete design system including UI components, icons, illustrations, and templates. Compatible with Figma, Sketch, and Adobe XD.',
      features: [
        '500+ UI components',
        '100+ pre-made templates',
        'Icon library included',
        'Regular updates',
        'Commercial license'
      ],
      price: 79.99,
      categoryId: digitalProductsCategory.id,
      tags: ['design', 'ui', 'ux', 'figma'],
      isActive: true,
      isFeatured: true
    }
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log('✅ Sample products created');

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
