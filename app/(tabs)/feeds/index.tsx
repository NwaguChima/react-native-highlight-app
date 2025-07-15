import StorySection from '@/components/Story';
import { STORIES } from '@/constants/mock-data';
import { COLORS } from '@/constants/theme';
import { styles } from '@/styles/feed.styles';
import { useAuth } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function FeedsScreen() {
  const { signOut } = useAuth();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>spotlight</Text>

        <TouchableOpacity onPress={() => signOut()}>
          <Ionicons name="log-out-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          horizontal
          style={styles.storiesContainer}
        >
          {STORIES.map((story) => (
            <StorySection key={story.id} story={story} />
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}
