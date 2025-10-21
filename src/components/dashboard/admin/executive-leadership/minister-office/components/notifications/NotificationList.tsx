import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle, Eye, Trash2, Tag } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Notification } from '@/types/notification';

interface NotificationListProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  formatDate: (dateString: string) => string;
  getTypeColor: (type: Notification['type']) => string;
  getTypeIcon: (type: Notification['type']) => React.ComponentType<any>;
  getTypeText: (type: Notification['type']) => string;
  getPriorityColor: (priority: Notification['priority']) => string;
  getPriorityText: (priority: Notification['priority']) => string;
  getStatusText: (status: Notification['status']) => string;
  getCategoryText: (category: Notification['category']) => string;
}

export const NotificationList: React.FC<NotificationListProps> = ({
  notifications,
  onMarkAsRead,
  onDelete,
  formatDate,
  getTypeColor,
  getTypeIcon,
  getTypeText,
  getPriorityColor,
  getPriorityText,
  getStatusText,
  getCategoryText,
}) => {
  return (
    <div className="space-y-6">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              className={`hover:shadow-lg transition-shadow duration-200 border ${
                notification.isRead ? 'border-gray-200' : 'border-blue-200 bg-blue-50/50'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {notification.title}
                      </h3>
                      <Badge className={getTypeColor(notification.type)}>
                        {React.createElement(getTypeIcon(notification.type), {
                          className: "w-3 h-3 ml-1"
                        })}
                        {getTypeText(notification.type)}
                      </Badge>
                      <Badge className={getPriorityColor(notification.priority)}>
                        {getPriorityText(notification.priority)}
                      </Badge>
                      {!notification.isRead && (
                        <Badge className="bg-red-100 text-red-800 animate-pulse">
                          جديد
                        </Badge>
                      )}
                    </div>

                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {notification.message}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {notification.metadata?.tags?.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs"
                        >
                          <Tag className="w-3 h-3 ml-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>إنشاء: {formatDate(notification.createdAt)}</span>
                      <span>بواسطة: {notification.createdBy}</span>
                      <Badge variant="outline" className="text-xs">
                        {getCategoryText(notification.category)}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 mr-4">
                    <div className="flex gap-1">
                      {!notification.isRead && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onMarkAsRead(notification.id)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}

                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(notification.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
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
  );
};
