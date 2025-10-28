'use client';

// استيراد المكتبات الأساسية للتطبيق
'use client'; // تعليمة خاصة بـ Next.js لتحديد أن هذا المكون يعمل على جانب العميل

// مكتبة React و hooks لإدارة الحالة
import React, { useState, useMemo } from 'react';

// مكتبة الرسوم المتحركة
import { motion, AnimatePresence } from 'framer-motion';

// استيراد الأيقونات من مكتبة Lucide React
import {
  // أيقونات أساسية لنظام التوقيع الرقمي
  Shield, // أيقونة الدرع للأمان
  Lock, // أيقونة القفل للتشفير
  CheckCircle, // أيقونة الموافقة للتوقيعات الصالحة
  AlertTriangle, // أيقونة التحذير للتوقيعات غير الصالحة
  Eye, // أيقونة العرض للتحقق من التوقيعات
  Download, // أيقونة التحميل لتصدير التقارير
  Upload, // أيقونة الرفع لتحميل الملفات
  FileText, // أيقونة الملف النصي للوثائق
  Calendar, // أيقونة التقويم للتواريخ
  User, // أيقونة المستخدم للمعلومات الشخصية
  Key, // أيقونة المفتاح لطرق التحقق
  Fingerprint, // أيقونة البصمة للتحقق البيومتري
  CreditCard, // أيقونة البطاقة الائتمانية للشهادات الرقمية
  Clock, // أيقونة الساعة للتوقيت
  Search, // أيقونة البحث للبحث في التوقيعات
  Filter, // أيقونة الفلترة لتصفية التوقيعات
  Plus, // أيقونة الإضافة لإنشاء توقيع جديد
  Check, // أيقونة الصح للتأكيد
  X, // أيقونة الإلغاء للرفض
  Scan, // أيقونة المسح للتحقق البيومتري
  Smartphone, // أيقونة الهاتف للتحقق عبر الهاتف
  Mail, // أيقونة البريد للتحقق عبر البريد الإلكتروني
  QrCode, // أيقونة رمز QR للتحقق السريع
  Hash, // أيقونة الهاشتاج للمعاملات الرقمية
  Database, // أيقونة قاعدة البيانات للتخزين الآمن
  Server, // أيقونة الخادم للخدمات السحابية
  Globe, // أيقونة الكرة الأرضية للشبكة العالمية
  Wifi, // أيقونة الواي فاي للاتصال بالإنترنت
  Settings, // أيقونة الإعدادات للتخصيص
  Users, // أيقونة المستخدمين للإدارة
  Building, // أيقونة المبنى للمؤسسات
  Award, // أيقونة الجائزة للاعتمادات
  AlertCircle, // أيقونة التنبيه للتحذيرات
  Info, // أيقونة المعلومات للتفاصيل
  RefreshCw, // أيقونة التحديث لإعادة التحقق
  Copy, // أيقونة النسخ لنسخ البيانات
  Share2, // أيقونة المشاركة لمشاركة التوقيعات
  Archive, // أيقونة الأرشيف للحفظ الآمن
  BarChart3, // أيقونة الرسم البياني للإحصائيات
  TrendingUp, // أيقونة الاتجاه الصاعد للتقارير
  Activity, // أيقونة النشاط للتتبع
  Zap // أيقونة البرق للعمليات السريعة
} from 'lucide-react';

// استيراد مكونات واجهة المستخدم الأساسية
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'; // مكون البطاقة
import { Badge } from '@/components/ui/badge'; // مكون الشارة
import { Button } from '@/components/ui/button'; // مكون الزر
import { Input } from '@/components/ui/input'; // مكون حقل الإدخال
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'; // مكون القائمة المنسدلة
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'; // مكون النافذة المنبثقة
import { Label } from '@/components/ui/label'; // مكون التسمية
import { Textarea } from '@/components/ui/textarea'; // مكون منطقة النص
import { Progress } from '@/components/ui/progress'; // مكون شريط التقدم
import { Alert, AlertDescription } from '@/components/ui/alert'; // مكون التنبيه
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'; // مكون التبويبات
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'; // مكون القائمة المنسدلة المتقدمة

// استيراد مكتبة التنبيهات
import { toast } from 'react-hot-toast';

// استيراد أنواع البيانات من ملف types.ts
import {
  DigitalSignatureProps, // خصائص مكون التوقيع الرقمي
  DigitalSignature as DigitalSignatureType // نوع بيانات التوقيع الرقمي
} from './types'; // استيراد أنواع البيانات

// تعريف مكون التوقيع الرقمي مع خصائص المدخلات
const DigitalSignature: React.FC<DigitalSignatureProps> = ({ decisionId, onSignatureComplete, className }) => {
  // ================================
  // إدارة حالة البيانات الأساسية
  // ================================

  // بيانات تجريبية حقيقية للتوقيعات الرقمية - تحتوي على توقيعات متنوعة ومفصلة
  const [digitalSignatures, setDigitalSignatures] = useState<DigitalSignatureType[]>([
    // توقيع إلكتروني بكلمة مرور - توقيع وزير التعليم العالي
    {
      id: 'sig-1',
      decisionId: decisionId || 'current-decision', // ربط التوقيع بالقرار المحدد
      signerId: 'minister-1', // معرف الموقع الفريد
      signerName: 'د. أحمد محمد علي', // اسم الموقع الكامل
      signerTitle: 'معالي وزير التعليم العالي والبحث العلمي', // المنصب الرسمي للموقع
      signatureType: 'electronic', // نوع التوقيع الإلكتروني
      signatureData: 'mock-signature-data-1', // بيانات التوقيع المشفرة
      timestamp: '2024-03-15T10:30:00Z', // طابع زمني للتوقيع بالتوقيت العالمي
      ipAddress: '192.168.1.100', // عنوان IP الخاص بجهاز الموقع
      deviceInfo: 'Chrome on Windows 11 - Secure Government Network', // معلومات الجهاز والمتصفح
      isVerified: true, // حالة التحقق من صحة التوقيع
      verificationMethod: 'password', // طريقة التحقق المستخدمة
      status: 'signed', // حالة التوقيع (موقع بالفعل)
      hashValue: 'sha256:a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef', // قيمة الهاشتاج للتحقق من التوقيع
      certificateAuthority: 'Saudi National Center for Digital Certification', // جهة إصدار الشهادة الرقمية
      validityPeriod: '2024-01-01T00:00:00Z to 2024-12-31T23:59:59Z', // فترة صلاحية التوقيع
      blockchainTransactionId: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890', // معرف المعاملة في البلوكشين
      location: 'الرياض، المملكة العربية السعودية', // موقع التوقيع الجغرافي
      witnessInfo: 'موثق من قبل نظام التوقيع الرقمي الحكومي', // معلومات الشهود الرقميين
      documentVersion: '1.0', // إصدار الوثيقة الموقعة
      securityLevel: 'high', // مستوى الأمان المطبق
      encryptionAlgorithm: 'RSA-4096 with AES-256', // خوارزمية التشفير المستخدمة
      auditTrail: 'تم التوقيع في جلسة آمنة محمية بتشفير متقدم' // سجل التدقيق للتوقيع
    },

    // توقيع بشهادة رقمية - توقيع نائبة الوزير
    {
      id: 'sig-2',
      decisionId: decisionId || 'current-decision',
      signerId: 'deputy-1',
      signerName: 'د. سارة أحمد محمد', // اسم نائبة الوزير
      signerTitle: 'سعادة نائبة وزير التعليم العالي للشؤون الأكاديمية',
      signatureType: 'certificate', // توقيع بشهادة رقمية
      signatureData: 'mock-signature-data-2',
      timestamp: '2024-03-15T14:20:00Z',
      ipAddress: '192.168.1.101',
      deviceInfo: 'Safari on macOS - Ministry Secure VPN',
      isVerified: true,
      verificationMethod: 'certificate', // التحقق عبر الشهادة الرقمية
      status: 'signed',
      hashValue: 'sha256:b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef',
      certificateAuthority: 'Ministry of Education Digital Certificate Authority',
      validityPeriod: '2024-01-01T00:00:00Z to 2024-12-31T23:59:59Z',
      blockchainTransactionId: '0x2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890',
      location: 'جدة، المملكة العربية السعودية',
      witnessInfo: 'مصدق من قبل نظام الشهادات الرقمية الحكومي',
      documentVersion: '1.0',
      securityLevel: 'high',
      encryptionAlgorithm: 'ECC-521 with ChaCha20',
      auditTrail: 'توقيع مصدق بشهادة رقمية رسمية'
    },

    // توقيع بيومتري - توقيع مدير الجامعة
    {
      id: 'sig-3',
      decisionId: decisionId || 'current-decision',
      signerId: 'university-director-1',
      signerName: 'د. محمد عبدالله السالم',
      signerTitle: 'مدير جامعة الملك سعود',
      signatureType: 'biometric', // توقيع بيومتري
      signatureData: 'mock-biometric-data-3',
      timestamp: '2024-03-15T16:45:00Z',
      ipAddress: '192.168.1.102',
      deviceInfo: 'Biometric Scanner - University Authentication System',
      isVerified: true,
      verificationMethod: 'biometric', // التحقق البيومتري
      status: 'signed',
      hashValue: 'sha256:c3d4e5f6789012345678901234567890abcdef1234567890abcdef',
      certificateAuthority: 'University Biometric Authentication Center',
      validityPeriod: '2024-01-01T00:00:00Z to 2024-12-31T23:59:59Z',
      blockchainTransactionId: '0x3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890',
      location: 'الرياض، جامعة الملك سعود',
      witnessInfo: 'مؤكد ببصمة الإصبع والتعرف على الوجه',
      documentVersion: '1.0',
      securityLevel: 'maximum', // أعلى مستوى أمان
      encryptionAlgorithm: 'Post-Quantum Cryptography',
      auditTrail: 'توقيع بيومتري آمن مع تشفير ما بعد الكم'
    },

    // توقيع إلكتروني بـ OTP - توقيع مسؤول الميزانية
    {
      id: 'sig-4',
      decisionId: decisionId || 'current-decision',
      signerId: 'finance-director-1',
      signerName: 'أ. فاطمة علي الزهراني',
      signerTitle: 'مديرة الإدارة المالية والميزانية',
      signatureType: 'electronic',
      signatureData: 'mock-otp-signature-data-4',
      timestamp: '2024-03-15T18:15:00Z',
      ipAddress: '192.168.1.103',
      deviceInfo: 'OTP Authenticated - Ministry Finance Portal',
      isVerified: true,
      verificationMethod: 'otp', // التحقق عبر رمز التحقق المؤقت
      status: 'signed',
      hashValue: 'sha256:d4e5f6789012345678901234567890abcdef1234567890abcdef',
      certificateAuthority: 'Ministry of Finance Digital Authority',
      validityPeriod: '2024-01-01T00:00:00Z to 2024-12-31T23:59:59Z',
      blockchainTransactionId: '0x4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890',
      location: 'الرياض، وزارة المالية',
      witnessInfo: 'مؤكد برمز التحقق المؤقت والمصادقة الثنائية',
      documentVersion: '1.0',
      securityLevel: 'high',
      encryptionAlgorithm: 'AES-256-GCM with HMAC',
      auditTrail: 'توقيع مصدق برمز التحقق المؤقت'
    }
  ]);

  // ================================
  // إدارة حالة واجهة المستخدم
  // ================================

  // حالة التحميل والعرض
  const [loading] = useState(false); // حالة التحميل (معطلة مؤقتاً)
  const [searchQuery, setSearchQuery] = useState(''); // نص البحث في التوقيعات
  const [statusFilter, setStatusFilter] = useState<string>('all'); // فلتر حالة التوقيع
  const [typeFilter, setTypeFilter] = useState<string>('all'); // فلتر نوع التوقيع

  // حالة النوافذ المنبثقة
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false); // نافذة إنشاء توقيع جديد
  const [selectedSignature, setSelectedSignature] = useState<DigitalSignatureType | null>(null); // التوقيع المحدد للعرض أو التحقق
  const [isVerifyDialogOpen, setIsVerifyDialogOpen] = useState(false); // نافذة التحقق من التوقيع

  // ================================
  // إدارة نموذج إنشاء التوقيع الجديد
  // ================================

  // حالة نموذج التوقيع الجديد
  const [newSignature, setNewSignature] = useState({
    signerName: '', // اسم الموقع الجديد
    signerTitle: '', // المنصب الرسمي للموقع الجديد
    signatureType: 'electronic' as 'electronic' | 'biometric' | 'certificate', // نوع التوقيع الجديد
    verificationMethod: 'password' as 'otp' | 'biometric' | 'certificate' | 'password', // طريقة التحقق الجديدة
    password: '', // كلمة المرور للتوقيع الإلكتروني
    otp: '', // رمز التحقق المؤقت
    certificate: null as File | null, // ملف الشهادة الرقمية
    biometricData: null as File | null, // بيانات التحقق البيومتري
    securityLevel: 'standard' as 'basic' | 'standard' | 'high' | 'maximum' // مستوى الأمان المطلوب
  });

  // ================================
  // دوال الفلترة والبحث المتقدمة
  // ================================

  // فلترة التوقيعات حسب معايير البحث والفلترة
  const filteredSignatures = useMemo(() => {
    return digitalSignatures.filter(sig => {
      // البحث في اسم الموقع والمنصب والتفاصيل الفنية
      const matchesSearch = sig.signerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           sig.signerTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           sig.verificationMethod.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           sig.signatureType.toLowerCase().includes(searchQuery.toLowerCase());

      // فلترة حسب الحالة
      const matchesStatus = statusFilter === 'all' || sig.status === statusFilter;

      // فلترة حسب نوع التوقيع
      const matchesType = typeFilter === 'all' || sig.signatureType === typeFilter;

      // إرجاع true إذا طابق جميع الشروط
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [digitalSignatures, searchQuery, statusFilter, typeFilter]); // تحديث الفلترة عند تغيير أي من هذه القيم

  // ================================
  // دوال إدارة التوقيعات (CRUD Operations)
  // ================================

  // دالة إنشاء توقيع رقمي جديد
  const handleCreateSignature = async () => {
    // التحقق من صحة البيانات المطلوبة قبل الإنشاء
    if (!newSignature.signerName || !newSignature.signerTitle) {
      toast.error('يرجى ملء جميع الحقول المطلوبة'); // رسالة خطأ للمستخدم
      return; // إيقاف التنفيذ في حالة عدم اكتمال البيانات
    }

    try {
      // إنشاء كائن التوقيع الجديد مع جميع البيانات المطلوبة
      const signature: DigitalSignatureType = {
        id: `sig-${Date.now()}`, // معرف فريد للتوقيع بناءً على الطابع الزمني
        decisionId: decisionId || 'current-decision', // ربط التوقيع بالقرار المحدد
        signerId: `user-${Date.now()}`, // معرف المستخدم الموقع
        signerName: newSignature.signerName, // اسم الموقع من النموذج
        signerTitle: newSignature.signerTitle, // المنصب من النموذج
        signatureType: newSignature.signatureType, // نوع التوقيع من النموذج
        signatureData: `mock-signature-data-${Date.now()}`, // بيانات التوقيع المشفرة
        timestamp: new Date().toISOString(), // طابع زمني للتوقيع بالتوقيت العالمي
        ipAddress: '192.168.1.1', // عنوان IP لجهاز الموقع
        deviceInfo: 'Current Browser - Secure Connection', // معلومات الجهاز والمتصفح
        isVerified: true, // حالة التحقق من صحة التوقيع
        verificationMethod: newSignature.verificationMethod, // طريقة التحقق المستخدمة
        status: 'signed', // حالة التوقيع (موقع بالفعل)
        hashValue: `sha256:${Math.random().toString(36).substring(7)}`, // قيمة الهاشتاج للتحقق
        certificateAuthority: 'Digital Signature Authority', // جهة إصدار الشهادة
        validityPeriod: '2024-01-01T00:00:00Z to 2024-12-31T23:59:59Z', // فترة صلاحية التوقيع
        blockchainTransactionId: `0x${Math.random().toString(16).substring(2)}`, // معرف المعاملة في البلوكشين
        location: 'المملكة العربية السعودية', // موقع التوقيع الجغرافي
        witnessInfo: 'موثق من قبل نظام التوقيع الرقمي', // معلومات الشهود الرقميين
        documentVersion: '1.0', // إصدار الوثيقة الموقعة
        securityLevel: newSignature.securityLevel, // مستوى الأمان المطبق
        encryptionAlgorithm: 'AES-256-GCM', // خوارزمية التشفير المستخدمة
        auditTrail: 'توقيع آمن مع تشفير متقدم' // سجل التدقيق للتوقيع
      };

      // إضافة التوقيع الجديد إلى قائمة التوقيعات
      setDigitalSignatures(prev => [...prev, signature]);

      // إعادة تعيين نموذج التوقيع الجديد إلى القيم الافتراضية
      setNewSignature({
        signerName: '',
        signerTitle: '',
        signatureType: 'electronic',
        verificationMethod: 'password',
        password: '',
        otp: '',
        certificate: null,
        biometricData: null,
        securityLevel: 'standard'
      });

      // إغلاق نافذة إنشاء التوقيع
      setIsCreateDialogOpen(false);

      // عرض رسالة نجاح للمستخدم
      toast.success('تم إنشاء التوقيع الرقمي بنجاح');

      // إشعار المكون الأب بإكمال التوقيع
      onSignatureComplete?.(signature);

    } catch (error) {
      // عرض رسالة خطأ في حالة فشل العملية
      toast.error('فشل في إنشاء التوقيع الرقمي');
    }
  };

  // دالة التحقق من التوقيع الرقمي
  const handleVerifySignature = async (signatureId: string) => {
    try {
      // البحث عن التوقيع المحدد للتحقق
      const signature = digitalSignatures.find(s => s.id === signatureId) || null;

      // تعيين التوقيع المحدد للعرض في نافذة التحقق
      setSelectedSignature(signature);

      // فتح نافذة التحقق من التوقيع
      setIsVerifyDialogOpen(true);

    } catch (error) {
      // عرض رسالة خطأ في حالة فشل التحقق
      toast.error('فشل في التحقق من التوقيع');
    }
  };

  // ================================
  // دوال مساعدة لتنسيق العرض والألوان
  // ================================

  // دالة إرجاع شارة حالة التوقيع مع اللون المناسب
  const getStatusBadge = (status: string) => {
    return (
      <Badge className={`${status === 'signed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} border-0`}>
        {status === 'signed' ? 'صالح' : 'غير صالح'} {/* ترجمة حالة التوقيع */}
      </Badge>
    );
  };

  // دالة إرجاع أيقونة طريقة التحقق
  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'electronic': return <Key className="w-4 h-4" />; // أيقونة المفتاح للتوقيع الإلكتروني
      case 'biometric': return <Fingerprint className="w-4 h-4" />; // أيقونة البصمة للتحقق البيومتري
      case 'certificate': return <CreditCard className="w-4 h-4" />; // أيقونة البطاقة للشهادات الرقمية
      case 'otp': return <Smartphone className="w-4 h-4" />; // أيقونة الهاتف لرقم التحقق المؤقت
      default: return <Shield className="w-4 h-4" />; // الأيقونة الافتراضية
    }
  };

  // دالة إرجاع اسم طريقة التحقق باللغة العربية
  const getMethodName = (method: string) => {
    switch (method) {
      case 'electronic': return 'توقيع إلكتروني'; // ترجمة التوقيع الإلكتروني
      case 'biometric': return 'توقيع بيومتري'; // ترجمة التوقيع البيومتري
      case 'certificate': return 'شهادة رقمية'; // ترجمة الشهادة الرقمية
      case 'otp': return 'رمز التحقق'; // ترجمة رمز التحقق المؤقت
      default: return 'غير محدد'; // الحالة الافتراضية
    }
  };

  // دالة إرجاع مستوى الأمان باللغة العربية
  const getSecurityLevelName = (level: string) => {
    switch (level) {
      case 'basic': return 'أساسي'; // ترجمة المستوى الأساسي
      case 'standard': return 'قياسي'; // ترجمة المستوى القياسي
      case 'high': return 'عالي'; // ترجمة المستوى العالي
      case 'maximum': return 'أقصى'; // ترجمة المستوى الأقصى
      default: return 'غير محدد'; // الحالة الافتراضية
    }
  };

  // دالة تنسيق تاريخ التوقيع
  const formatSignatureDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ar-SA', {
      year: 'numeric', // السنة بالأرقام
      month: 'long', // الشهر بالكامل
      day: 'numeric', // اليوم بالأرقام
      hour: '2-digit', // الساعة بتنسيق 2 رقم
      minute: '2-digit', // الدقيقة بتنسيق 2 رقم
      second: '2-digit' // الثانية بتنسيق 2 رقم
    });
  };

  // دالة نسخ قيمة الهاشتاج إلى الحافظة
  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text); // نسخ النص إلى الحافظة
      toast.success(`تم نسخ ${type} بنجاح`); // رسالة نجاح
    } catch (error) {
      toast.error('فشل في نسخ البيانات'); // رسالة خطأ في حالة الفشل
    }
  };

  // دالة تصدير تقرير التوقيعات
  const handleExportReport = (format: 'pdf' | 'excel' | 'json') => {
    const dataToExport = filteredSignatures.length > 0 ? filteredSignatures : digitalSignatures; // تحديد البيانات المراد تصديرها

    if (format === 'json') {
      // تصدير بتنسيق JSON
      const jsonContent = JSON.stringify(dataToExport, null, 2); // تحويل البيانات إلى JSON
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' }); // إنشاء ملف JSON
      const link = document.createElement('a'); // إنشاء رابط تحميل
      link.href = URL.createObjectURL(blob); // تعيين رابط الملف
      link.download = `تقرير-التوقيعات-${new Date().toISOString().split('T')[0]}.json`; // اسم الملف
      link.click(); // بدء التحميل
      URL.revokeObjectURL(link.href); // تنظيف الرابط

      toast.success(`تم تصدير ${dataToExport.length} توقيع بتنسيق JSON`); // رسالة نجاح
    } else {
      toast.success(`تصدير ${format.toUpperCase()} قيد التطوير`); // رسالة للتنسيقات الأخرى
    }
  };

  // دالة إعادة التحقق من التوقيع
  const handleReverifySignature = async (signatureId: string) => {
    try {
      // محاكاة عملية إعادة التحقق
      await new Promise(resolve => setTimeout(resolve, 2000)); // تأخير محاكاة لعملية التحقق

      // تحديث حالة التحقق للتوقيع
      setDigitalSignatures(prev => prev.map(sig =>
        sig.id === signatureId
          ? { ...sig, isVerified: true, verificationResult: { valid: true, timestamp: new Date().toISOString() } }
          : sig
      ));

      toast.success('تم إعادة التحقق من التوقيع بنجاح'); // رسالة نجاح
    } catch (error) {
      toast.error('فشل في إعادة التحقق من التوقيع'); // رسالة خطأ
    }
  };

  // ================================
  // عرض واجهة المستخدم الرئيسية
  // ================================

  // عرض مؤشر التحميل في حالة وجود عملية تحميل
  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // عرض واجهة المستخدم الرئيسية لنظام التوقيع الرقمي
  return (
    <div className={`space-y-6 ${className}`}>
      {/* رأس الصفحة مع العنوان والأزرار */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">نظام التوقيع الرقمي</h2>
          <p className="text-gray-600 mt-1">إدارة وتتبع التوقيعات الرقمية الآمنة</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 ml-2" />
            إضافة توقيع جديد
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Download className="w-4 h-4 ml-2" />
                تصدير التقرير
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => handleExportReport('json')}>
                تصدير JSON
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExportReport('pdf')}>
                تصدير PDF
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExportReport('excel')}>
                تصدير Excel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* شريط البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="البحث في التوقيعات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="الحالة" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الحالات</SelectItem>
              <SelectItem value="signed">صالح</SelectItem>
              <SelectItem value="pending">في الانتظار</SelectItem>
            </SelectContent>
          </Select>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="النوع" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأنواع</SelectItem>
              <SelectItem value="electronic">إلكتروني</SelectItem>
              <SelectItem value="biometric">بيومتري</SelectItem>
              <SelectItem value="certificate">شهادة رقمية</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* عرض التوقيعات */}
      <div className="grid gap-4">
        {filteredSignatures.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            لا توجد توقيعات متاحة
          </div>
        ) : (
          filteredSignatures.map((signature) => (
            <Card key={signature.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    {getMethodIcon(signature.verificationMethod)}
                    <div>
                      <CardTitle className="text-lg">{signature.signerName}</CardTitle>
                      <p className="text-sm text-gray-600">{signature.signerTitle}</p>
                    </div>
                  </div>
                  {getStatusBadge(signature.status)}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  <div>
                    <Label className="text-xs text-gray-500">نوع التوقيع</Label>
                    <p className="font-medium">{getMethodName(signature.verificationMethod)}</p>
                  </div>

                  <div>
                    <Label className="text-xs text-gray-500">تاريخ التوقيع</Label>
                    <p className="font-medium">{formatSignatureDate(signature.timestamp)}</p>
                  </div>

                  <div>
                    <Label className="text-xs text-gray-500">مستوى الأمان</Label>
                    <p className="font-medium">{getSecurityLevelName(signature.securityLevel)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleVerifySignature(signature.id)}
                  >
                    <Eye className="w-4 h-4 ml-1" />
                    التحقق
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(signature.hashValue, 'الهاشتاج')}
                  >
                    <Copy className="w-4 h-4 ml-1" />
                    نسخ الهاشتاج
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReverifySignature(signature.id)}
                  >
                    <RefreshCw className="w-4 h-4 ml-1" />
                    إعادة التحقق
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* نافذة إنشاء توقيع جديد */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>إضافة توقيع رقمي جديد</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="signerName">اسم الموقع *</Label>
                <Input
                  id="signerName"
                  value={newSignature.signerName}
                  onChange={(e) => setNewSignature(prev => ({ ...prev, signerName: e.target.value }))}
                  placeholder="أدخل اسم الموقع"
                />
              </div>

              <div>
                <Label htmlFor="signerTitle">المنصب الرسمي *</Label>
                <Input
                  id="signerTitle"
                  value={newSignature.signerTitle}
                  onChange={(e) => setNewSignature(prev => ({ ...prev, signerTitle: e.target.value }))}
                  placeholder="أدخل المنصب الرسمي"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="signatureType">نوع التوقيع</Label>
                <Select
                  value={newSignature.signatureType}
                  onValueChange={(value: any) => setNewSignature(prev => ({ ...prev, signatureType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electronic">توقيع إلكتروني</SelectItem>
                    <SelectItem value="biometric">توقيع بيومتري</SelectItem>
                    <SelectItem value="certificate">شهادة رقمية</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="securityLevel">مستوى الأمان</Label>
                <Select
                  value={newSignature.securityLevel}
                  onValueChange={(value: any) => setNewSignature(prev => ({ ...prev, securityLevel: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">أساسي</SelectItem>
                    <SelectItem value="standard">قياسي</SelectItem>
                    <SelectItem value="high">عالي</SelectItem>
                    <SelectItem value="maximum">أقصى</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                إلغاء
              </Button>
              <Button onClick={handleCreateSignature}>
                إنشاء التوقيع
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* نافذة التحقق من التوقيع */}
      <Dialog open={isVerifyDialogOpen} onOpenChange={setIsVerifyDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>التحقق من التوقيع الرقمي</DialogTitle>
          </DialogHeader>

          {selectedSignature && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">اسم الموقع</Label>
                    <p className="font-semibold">{selectedSignature.signerName}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-500">المنصب</Label>
                    <p>{selectedSignature.signerTitle}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-500">نوع التوقيع</Label>
                    <p>{getMethodName(selectedSignature.verificationMethod)}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-500">حالة التوقيع</Label>
                    <div className="mt-1">{getStatusBadge(selectedSignature.status)}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">تاريخ التوقيع</Label>
                    <p>{formatSignatureDate(selectedSignature.timestamp)}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-500">عنوان IP</Label>
                    <p className="font-mono text-sm">{selectedSignature.ipAddress}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-500">معلومات الجهاز</Label>
                    <p className="text-sm">{selectedSignature.deviceInfo}</p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-500">موقع التوقيع</Label>
                    <p>{selectedSignature.location}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">قيمة الهاشتاج</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <code className="flex-1 p-2 bg-gray-100 rounded text-xs font-mono break-all">
                        {selectedSignature.hashValue}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(selectedSignature.hashValue, 'الهاشتاج')}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-500">معرف المعاملة</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <code className="flex-1 p-2 bg-gray-100 rounded text-xs font-mono break-all">
                        {selectedSignature.blockchainTransactionId}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(selectedSignature.blockchainTransactionId, 'معرف المعاملة')}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button variant="outline" onClick={() => setIsVerifyDialogOpen(false)}>
                  إغلاق
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

// تصدير المكون الافتراضي
export default DigitalSignature;
