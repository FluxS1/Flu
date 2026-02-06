import prisma from '../config/database.js';

export const getPublicSettings = async (req, res) => {
  const settings = await prisma.siteSettings.findMany({
    where: {
      category: {
        in: ['GENERAL', 'CONTACT', 'APPEARANCE']
      }
    }
  });

  const settingsObject = settings.reduce((acc, setting) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {});

  res.json({
    status: 'success',
    data: settingsObject
  });
};

export const getContactSettings = async (req, res) => {
  const settings = await prisma.siteSettings.findMany({
    where: {
      category: 'CONTACT'
    }
  });

  const contactInfo = settings.reduce((acc, setting) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {
    telegram: process.env.TELEGRAM_CONTACT,
    instagram: process.env.INSTAGRAM_CONTACT
  });

  res.json({
    status: 'success',
    data: contactInfo
  });
};
