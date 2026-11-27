import { SlideCategory } from '../../types';

export const PRESENTATION_SLIDE_CATEGORIES: Array<{ value: SlideCategory; en: string; ar: string }> = [
  { value: 'CoverIntroduction', en: 'Cover & Introduction', ar: 'الغلاف والمقدمة' },
  { value: 'ExecutiveOverview', en: 'Executive Overview', ar: 'النظرة التنفيذية' },
  { value: 'CompanyProfile', en: 'Company Profile', ar: 'نبذة عن الشركة' },
  { value: 'TechnologyCapabilities', en: 'Technology Capabilities', ar: 'القدرات التكنولوجية' },
  { value: 'StrategicPartnershipVision', en: 'Strategic Partnership Vision', ar: 'رؤية الشراكة الاستراتيجية' },
  { value: 'PotentialSolutionAreas', en: 'Potential Solution Areas', ar: 'مجالات الحلول المقترحة' },
  { value: 'EducationRootacaSms', en: 'Education – ROOTACA SMS', ar: 'التعليم – نظام روتاكا لإدارة المدارس' },
  { value: 'EducationRootacaAcademy', en: 'Education – ROOTACA Academy', ar: 'التعليم – أكاديمية روتاكا' },
  { value: 'HealthcareManagement', en: 'Healthcare Management', ar: 'إدارة الخدمات الصحية' },
  { value: 'SmartAgriculture', en: 'Smart Agriculture – SmartAgri', ar: 'الزراعة الذكية – سمارت أجري' },
  { value: 'EnterpriseDigitalTransformation', en: 'Enterprise Digital Transformation', ar: 'التحول الرقمي للمؤسسات' },
  { value: 'PartnershipBusinessModel', en: 'Partnership Business Model', ar: 'نموذج العمل والشراكة' },
  { value: 'TargetMarketsCustomers', en: 'Target Markets & Customers', ar: 'الأسواق والعملاء المستهدفون' },
  { value: 'WhySmartDevCo', en: 'Why SmartDevCo', ar: 'لماذا SmartDevCo؟' },
  { value: 'ProposedNextSteps', en: 'Proposed Next Steps', ar: 'الخطوات القادمة المقترحة' },
  { value: 'ClosingContactInformation', en: 'Closing & Contact Information', ar: 'الختام وبيانات التواصل' }
];

const LEGACY_CATEGORY: Partial<Record<SlideCategory, SlideCategory>> = {
  CompanyOverview: 'CompanyProfile',
  SmartSchool: 'EducationRootacaSms',
  Academy: 'EducationRootacaAcademy',
  ValueProposition: 'PotentialSolutionAreas',
  Closing: 'ClosingContactInformation'
};

export const getSlideCategoryLabel = (category?: SlideCategory | string, lang: 'ar' | 'en' = 'ar') => {
  const canonical = LEGACY_CATEGORY[category as SlideCategory] || category;
  const found = PRESENTATION_SLIDE_CATEGORIES.find(item => item.value === canonical);
  return found ? found[lang] : (category || '');
};
