import { COLORS } from '@/constants/theme';
import { Id } from '@/convex/_generated/dataModel';
import { styles } from '@/styles/notifications.styles';
import { Ionicons } from '@expo/vector-icons';
import { formatDistanceToNow } from 'date-fns';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type NotificationType = 'like' | 'comment' | 'follow';
export interface INotification {
  _id: Id<'notifications'>;
  _creationTime: number;
  postId?: Id<'posts'>;
  commentId?: Id<'comments'>;
  type: NotificationType;
  receiverId: Id<'users'>;
  senderId: Id<'users'>;
  sender: {
    _id: Id<'users'>;
    username: string;
    image?: string;
  };
  comment?: string;
  post: {
    _id: Id<'posts'>;
    _creationTime: number;
    imageUrl?: string;
    caption?: string;
    comments: number;
    likes: number;
    userId: Id<'users'>;
    storageId: Id<'_storage'>;
  } | null;
}

interface NotificationProp {
  notification: INotification;
}

export default function Notification({ notification }: NotificationProp) {
  return (
    <View style={styles.notificationItem}>
      <View style={styles.notificationContent}>
        <Link href={`/user/${notification.sender._id}`} asChild>
          <TouchableOpacity style={styles.avatarContainer}>
            <Image
              source={notification.sender.image}
              style={styles.avatar}
              contentFit="cover"
              transition={200}
            />

            <View style={styles.iconBadge}>
              {notification.type === 'like' ? (
                <Ionicons name="heart" size={14} color={COLORS.primary} />
              ) : notification.type === 'follow' ? (
                <Ionicons name="person-add" size={14} color="#8B5CF6" />
              ) : (
                <Ionicons name="chatbubble" size={14} color="#3B82F6" />
              )}
            </View>
          </TouchableOpacity>
        </Link>

        <View style={styles.notificationInfo}>
          <Link href={`/user/${notification.sender._id}`} asChild>
            <TouchableOpacity>
              <Text style={styles.username}>
                {notification.sender.username}
              </Text>
            </TouchableOpacity>
          </Link>

          <Text style={styles.action}>
            {notification.type === 'follow'
              ? 'started following you'
              : notification.type === 'like'
                ? 'liked your post'
                : `commented: "${notification.comment}"`}
          </Text>
          <Text style={styles.action}>
            {formatDistanceToNow(notification._creationTime, {
              addSuffix: true,
            })}
          </Text>
        </View>
      </View>

      {notification.post && (
        <Image
          source={notification.post.imageUrl}
          style={styles.postImage}
          contentFit="cover"
          transition={200}
        />
      )}
    </View>
  );
}
