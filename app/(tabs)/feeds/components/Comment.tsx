import { styles } from '@/styles/feed.styles';
import { formatDistanceToNow } from 'date-fns';
import React from 'react';
import { Image, Text, View } from 'react-native';

interface CommentProps {
  content: string;
  _createdTime: number;
  user: {
    fullname?: string;
    image?: string;
  };
}
export default function Comment({ comment }: { comment: CommentProps }) {
  return (
    <View style={styles.commentContainer}>
      <Image
        source={{ uri: comment.user.image }}
        style={styles.commentAvatar}
      />

      <View style={styles.commentContent}>
        <Text style={styles.commentUsername}>{comment.user.fullname}</Text>
        <Text style={styles.commentText}>{comment.content}</Text>
        <Text style={styles.commentTime}>
          {formatDistanceToNow(comment._createdTime, { addSuffix: true })}
        </Text>
      </View>
    </View>
  );
}
