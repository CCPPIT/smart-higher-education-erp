'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Lightbulb,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  DollarSign,
  Target,
  Filter,
  Search,
  MoreVertical,
  Eye,
  Calendar,
  Tag,
  Zap,
  AlertCircle,
  Check,
  X,
  RefreshCw,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription } from '@/components/ui/alert';

import { useMinisterOfficeStore } from '@/stores/minister-office';
import type { AISuggestion } from '@/stores/minister-office';
import { toast } from 'sonner';

interface AISuggestionsProps {
  className?: string;
}

const AISuggestions: React.FC<AISuggestionsProps> = ({ className }) => {
  // استخدام الـ store
  const storeState = useMinisterOfficeStore();
  
  const { aiSuggestions, loading } = useMemo(() => ({
    aiSuggestions: storeState.aiSuggestions,
    loading: storeState.loading,
  }), [storeState.aiSuggestions, storeState.loading]);

  const actions = useMemo(() => storeState.actions, [storeState.actions]);

  const {
    generateAISuggestions,
    approveAISuggestion,
    rejectAISuggestion,
    implementAISuggestion,
    removeAISuggestion,
    fetchAISuggestions,
  } = actions;

  // الحالات المحلية
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingSuggestion, setEditingSuggestion] = useState<AISuggestion | null>(null);
  const [newSuggestion, setNewSuggestion] = useState<Partial<AISuggestion>>({
    title: '',
    description: '',
    category: 'optimization',
    priority: 'medium',
    impact: 'medium',
    effort: 'moderate',
    timeframe: 'medium',
    tags: [],
  });

  // جلب البيانات الأولية
  useEffect(() => {
    fetchAISuggestions();
  }, [fetchAISuggestions]);

  // دوال المعالجة
  const handleGenerateSuggestions = async () => {
    setIsGenerating(true);
    try {
      await generateAISuggestions({
        context: 'تحسين أداء المكتب الوزاري',
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
        count: 5,
      });
      toast.success('تم توليد اقتراحات جديدة بنجاح');
    } catch (error) {
      toast.error('فشل في توليد الاقتراحات');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApproveSuggestion = (id: string) => {
    approveAISuggestion(id, 'المدير التنفيذي');
    toast.success('تمت الموافقة على الاقتراح');
  };

  const handleRejectSuggestion = (id: string) => {
    rejectAISuggestion(id, 'الاقتراح غير مناسب للوضع الحالي');
    toast.success('تم رفض الاقتراح');
  };

  const handleImplementSuggestion = (id: string) => {
    implementAISuggestion(id);
    toast.success('تم تنفيذ الاقتراح بنجاح');
  };

  const handleDeleteSuggestion = (id: string) => {
    removeAISuggestion(id);
    toast.success('تم حذف الاقتراح');
  };

  const handleAddSuggestion = () => {
    if (!newSuggestion.title || !newSuggestion.description) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const suggestion: AISuggestion = {
      id: `manual-${Date.now()}`,
      title: newSuggestion.title,
      description: newSuggestion.description,
      category: newSuggestion.category as any,
      priority: newSuggestion.priority as any,
      status: 'pending',
      aiGenerated: false,
      confidence: 0.8,
      impact: newSuggestion.impact as any,
      effort: newSuggestion.effort as any,
      timeframe: newSuggestion.timeframe as any,
      tags: newSuggestion.tags || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // TODO: إضافة دالة إضافة الاقتراح في الـ store
    // addAISuggestion(suggestion);

    setShowAddDialog(false);
    setNewSuggestion({
      title: '',
      description: '',
      category: 'optimization',
      priority: 'medium',
      impact: 'medium',
      effort: 'moderate',
      timeframe: 'medium',
      tags: [],
    });
    toast.success('تم إضافة الاقتراح بنجاح');
  };

  // دوال المساعدة
  const filteredSuggestions = useMemo(() => {
    return aiSuggestions.filter((suggestion: AISuggestion) => {
      const matchesSearch = suggestion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           suggestion.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || suggestion.category === selectedCategory;
      const matchesPriority = selectedPriority === 'all' || suggestion.priority === selectedPriority;
      const matchesStatus = selectedStatus === 'all' || suggestion.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
    });
  }, [aiSuggestions, searchTerm, selectedCategory, selectedPriority, selectedStatus]);

  const getSuggestionsByStatus = (status: string) => {
    return filteredSuggestions.filter((suggestion: AISuggestion) => suggestion.status === status);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'implemented': return 'bg-blue-100 text-blue-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'معلقة';
      case 'approved': return 'معتمدة';
      case 'rejected': return 'مرفوضة';
      case 'implemented': return 'منفذة';
      case 'archived': return 'مؤرشفة';
      default: return status;
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'critical': return 'حرجة';
      case 'high': return 'عالية';
      case 'medium': return 'متوسطة';
      case 'low': return 'منخفضة';
      default: return priority;
    }
  };

  const getCategoryText = (category: string) => {
    switch (category) {
      case 'decision': return 'قرار';
      case 'policy': return 'سياسة';
      case 'optimization': return 'تحسين';
      case 'innovation': return 'ابتكار';
      case 'efficiency': return 'كفاءة';
      default: return category;
    }
  };

  const getTabContent = () => {
    switch (activeTab) {
      case 'pending': return getSuggestionsByStatus('pending');
      case 'approved': return getSuggestionsByStatus('approved');
      case 'implemented': return getSuggestionsByStatus('implemented');
      case 'rejected': return getSuggestionsByStatus('rejected');
      default: return filteredSuggestions;
    }
  };

  return (
    <Card className={`h-full lg:min-h-[500px] ${className}`}>
      <CardContent className="p-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
      {/* رأس الصفحة */}
      <div className="bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 rounded-2xl p-6 lg:p-8 border border-purple-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl shadow-lg">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">اقتراحات الذكاء الاصطناعي</h1>
                <p className="text-gray-600 mt-1">نظام ذكي لتوليد وإدارة الاقتراحات التحسينية</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">{aiSuggestions.length} اقتراح متاح</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700 font-medium">{getSuggestionsByStatus('pending').length} معلقة</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 font-medium">{getSuggestionsByStatus('implemented').length} منفذة</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => setShowAddDialog(true)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              size="lg"
            >
              <Plus className="w-5 h-5 ml-2" />
              إضافة يدوي
            </Button>
            <Button
              onClick={handleGenerateSuggestions}
              {...((isGenerating || loading.aiSuggestions) ? { disabled: true } : {})}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              size="lg"
            >
              {isGenerating || loading.aiSuggestions ? (
                <RefreshCw className="w-5 h-5 ml-2 animate-spin" />
              ) : (
                <Brain className="w-5 h-5 ml-2" />
              )}
              توليد ذكي
            </Button>
          </div>
        </div>
      </div>

      {/* شريط البحث والفلترة */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="البحث في العناوين والأوصاف..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 border-gray-200 focus:border-purple-400 focus:ring-purple-400"
              />
            </div>
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="border-gray-200 focus:border-purple-400">
              <SelectValue placeholder="جميع الفئات" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الفئات</SelectItem>
              <SelectItem value="decision">قرارات</SelectItem>
              <SelectItem value="policy">سياسات</SelectItem>
              <SelectItem value="optimization">تحسين</SelectItem>
              <SelectItem value="innovation">ابتكار</SelectItem>
              <SelectItem value="efficiency">كفاءة</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedPriority} onValueChange={setSelectedPriority}>
            <SelectTrigger className="border-gray-200 focus:border-purple-400">
              <SelectValue placeholder="جميع الأولويات" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأولويات</SelectItem>
              <SelectItem value="critical">حرجة</SelectItem>
              <SelectItem value="high">عالية</SelectItem>
              <SelectItem value="medium">متوسطة</SelectItem>
              <SelectItem value="low">منخفضة</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="border-gray-200 focus:border-purple-400">
              <SelectValue placeholder="جميع الحالات" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الحالات</SelectItem>
              <SelectItem value="pending">معلقة</SelectItem>
              <SelectItem value="approved">معتمدة</SelectItem>
              <SelectItem value="implemented">منفذة</SelectItem>
              <SelectItem value="rejected">مرفوضة</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* تبويبات المحتوى */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-gray-100 p-1 rounded-lg">
          <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            الكل ({filteredSuggestions.length})
          </TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            المعلقة ({getSuggestionsByStatus('pending').length})
          </TabsTrigger>
          <TabsTrigger value="approved" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            المعتمدة ({getSuggestionsByStatus('approved').length})
          </TabsTrigger>
          <TabsTrigger value="implemented" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            المنفذة ({getSuggestionsByStatus('implemented').length})
          </TabsTrigger>
          <TabsTrigger value="rejected" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            المرفوضة ({getSuggestionsByStatus('rejected').length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          {getTabContent().length === 0 ? (
            <div className="text-center py-12">
              <Lightbulb className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد اقتراحات</h3>
              <p className="text-gray-500 mb-6">
                {activeTab === 'all'
                  ? 'قم بتوليد اقتراحات جديدة أو أضف اقتراحات يدوياً'
                  : 'قم بتغيير الفلاتر لعرض اقتراحات أخرى'
                }
              </p>
              <Button onClick={() => setShowAddDialog(true)}>
                <Plus className="w-4 h-4 ml-2" />
                إضافة اقتراح جديد
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              <AnimatePresence>
                {getTabContent().map((suggestion: AISuggestion) => (
                  <motion.div
                    key={suggestion.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow duration-200 border border-gray-200">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {suggestion.title}
                              </h3>
                              {suggestion.aiGenerated && (
                                <Badge className="bg-purple-100 text-purple-800">
                                  <Brain className="w-3 h-3 ml-1" />
                                  مولد بالذكاء الاصطناعي
                                </Badge>
                              )}
                            </div>

                            <p className="text-gray-600 mb-3 line-clamp-2">
                              {suggestion.description}
                            </p>

                            <div className="flex flex-wrap gap-1 mb-3">
                              {suggestion.tags.map((tag: string, index: number) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  <Tag className="w-3 h-3 ml-1" />
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div className="flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-green-600" />
                                <span>التحسن المتوقع: {suggestion.metrics?.expectedImprovement || 0}%</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-blue-600" />
                                <span>التكلفة: {(suggestion.metrics?.cost || 0).toLocaleString()} ريال</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Target className="w-4 h-4 text-purple-600" />
                                <span>العائد: {(suggestion.metrics?.roi || 0).toFixed(1)}x</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-orange-600" />
                                <span>الثقة: {Math.round((suggestion.confidence || 0) * 100)}%</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2 mr-4">
                            <div className="flex gap-2">
                              <Badge className={getStatusColor(suggestion.status)}>
                                {getStatusText(suggestion.status)}
                              </Badge>
                              <Badge className={getPriorityColor(suggestion.priority)}>
                                {getPriorityText(suggestion.priority)}
                              </Badge>
                            </div>

                            <span className="text-xs text-gray-500">
                              {formatDate(suggestion.createdAt)}
                            </span>

                            <div className="flex gap-1">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2">
                                      <Lightbulb className="w-5 h-5 text-purple-600" />
                                      تفاصيل الاقتراح
                                    </DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div>
                                      <h4 className="font-semibold mb-2">العنوان</h4>
                                      <p>{suggestion.title}</p>
                                    </div>
                                    <div>
                                      <h4 className="font-semibold mb-2">الوصف</h4>
                                      <p className="text-gray-600">{suggestion.description}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <h4 className="font-semibold mb-2">الفئة</h4>
                                        <Badge>
                                          {getCategoryText(suggestion.category)}
                                        </Badge>
                                      </div>
                                      <div>
                                        <h4 className="font-semibold mb-2">التأثير</h4>
                                        <Badge>
                                          {suggestion.impact === 'transformational' ? 'تحويلي' :
                                           suggestion.impact === 'high' ? 'عالي' :
                                           suggestion.impact === 'medium' ? 'متوسط' : 'منخفض'}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>

                              {suggestion.status === 'pending' && (
                                <>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleApproveSuggestion(suggestion.id)}
                                    className="text-green-600 hover:text-green-700"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleRejectSuggestion(suggestion.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                </>
                              )}

                              {suggestion.status === 'approved' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleImplementSuggestion(suggestion.id)}
                                  className="text-blue-600 hover:text-blue-700"
                                >
                                  <Check className="w-4 h-4" />
                                </Button>
                              )}

                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteSuggestion(suggestion.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* حوار إضافة اقتراح جديد */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-purple-600" />
              إضافة اقتراح جديد
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">عنوان الاقتراح</label>
              <Input
                value={newSuggestion.title || ''}
                onChange={(e) => setNewSuggestion(prev => ({ ...prev, title: e.target.value }))}
                placeholder="أدخل عنوان الاقتراح..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">وصف الاقتراح</label>
              <Textarea
                value={newSuggestion.description || ''}
                onChange={(e) => setNewSuggestion(prev => ({ ...prev, description: e.target.value }))}
                placeholder="أدخل وصف مفصل للاقتراح..."
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">الفئة</label>
                <Select
                  value={newSuggestion.category}
                  onValueChange={(value) => setNewSuggestion(prev => ({ ...prev, category: value as any }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="decision">قرارات</SelectItem>
                    <SelectItem value="policy">سياسات</SelectItem>
                    <SelectItem value="optimization">تحسين</SelectItem>
                    <SelectItem value="innovation">ابتكار</SelectItem>
                    <SelectItem value="efficiency">كفاءة</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">الأولوية</label>
                <Select
                  value={newSuggestion.priority}
                  onValueChange={(value) => setNewSuggestion(prev => ({ ...prev, priority: value as any }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="critical">حرجة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                إلغاء
              </Button>
              <Button onClick={handleAddSuggestion} className="bg-purple-600 hover:bg-purple-700">
                حفظ الاقتراح
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
        </motion.div>
      </CardContent>
    </Card>
  );
};

export default AISuggestions;