import { COLORS } from '@/constants/theme';
import { Id } from '@/convex/_generated/dataModel';
import { styles } from '@/styles/feed.styles';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

type PostProps = {
  post: {
    _id: Id<'posts'>;
    imageUrl?: string;
    caption?: string;
    likes: number;
    comments: number;
    _creationTime: number;
    isLiked: boolean;
    isBookmarked: boolean;
    author: {
      _id: string;
      username: string;
      image?: string;
    };
  };
};
export function Post({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState();

  return (
    <View style={styles.post}>
      <View style={styles.postHeader}>
        <Link href={'/'}>
          <TouchableOpacity style={styles.postHeaderLeft}>
            <Image
              source={post.author.image}
              style={styles.postAvatar}
              contentFit="cover"
              transition={200}
              cachePolicy="memory-disk"
            />

            <Text style={styles.postUsername}>{post.author.username}</Text>
          </TouchableOpacity>
        </Link>

        {/* <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.white} />
        </TouchableOpacity> */}

        <TouchableOpacity>
          <Ionicons name="trash-outline" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <Image
        source={post.imageUrl}
        style={styles.postImage}
        contentFit="cover"
        transition={200}
        cachePolicy="memory-disk"
      />

      <View style={styles.postActions}>
        <View style={styles.postActionsLeft}>
          <PostAction name="heart-outline" />
          <PostAction name="chatbubble-outline" />
        </View>

        <PostAction name="bookmark-outline" />
      </View>

      <View style={styles.postInfo}>
        <Text style={styles.likesText}>Be the first to like</Text>

        {post.caption && (
          <View style={styles.captionContainer}>
            <Text style={styles.captionUsername}>{post.author.username}</Text>
            <Text style={styles.captionText}>{post.caption}</Text>
          </View>
        )}

        <TouchableOpacity>
          <Text style={styles.commentText}>View all 2 comments</Text>
        </TouchableOpacity>

        <Text style={styles.timeAgo}>2 hours ago</Text>
      </View>
    </View>
  );
}

interface PostActionProps {
  name: IoniconsName;
}

function PostAction({ name }: PostActionProps) {
  return (
    <TouchableOpacity>
      <Ionicons name={name} size={24} color={COLORS.white} />
    </TouchableOpacity>
  );
}
