import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ConversationItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  icon: string;
  iconColor: string;
  hasBadge?: boolean;
  badgeCount?: number;
  isVerified?: boolean;
  isPinned?: boolean;
}

const conversations: ConversationItem[] = [
  {
    id: "cloud",
    title: "Cloud của tôi",
    subtitle: "Cuộc trò chuyện này đang được ghim",
    time: "",
    icon: "cloud",
    iconColor: "#00a5ff",
    isPinned: true,
  },
  {
    id: "mediabox",
    title: "Media Box",
    subtitle: "Zing MP3: [APP] Hãy để KAKA khai...",
    time: "5 giờ",
    icon: "cube",
    iconColor: "#007AFF",
    hasBadge: true,
    badgeCount: 1,
  },
  {
    id: "weather",
    title: "Thời Tiết",
    subtitle: "Chất lượng không khí Sài Gòn ở...",
    time: "T4",
    icon: "partly-sunny",
    iconColor: "#007AFF",
    hasBadge: true,
    badgeCount: 1,
    isVerified: true,
  },
  {
    id: "game",
    title: "Cộng đồng Game Online",
    subtitle: "Thư Giãn Sảng Khoái Cùng Crazy...",
    time: "T4",
    icon: "game-controller",
    iconColor: "#34C759",
    isVerified: true,
  },
  {
    id: "zalopay",
    title: "ZaloPay",
    subtitle: "Bạn có voucher Hóa đơn| Giảm 50K...",
    time: "T4",
    icon: "wallet",
    iconColor: "#007AFF",
    hasBadge: true,
    badgeCount: 1,
    isVerified: true,
  },
  {
    id: "sticker",
    title: "Zalo Sticker",
    subtitle: "ỦA ĐANG CHƠI DZUI TỰ NHIÊN KHIA?...",
    time: "T2",
    icon: "happy",
    iconColor: "#FFD700",
    isVerified: true,
  },
];

export default function MessagesScreen() {
  const pinnedItem = conversations.find((item) => item.isPinned);
  const regularItems = conversations.filter((item) => !item.isPinned);

  const renderIcon = (item: ConversationItem) => {
    if (item.icon === "cloud") {
      return (
        <View style={[styles.iconContainer, { backgroundColor: item.iconColor }]}>
          <Ionicons name="cloud" size={24} color="#fff" />
        </View>
      );
    }
    
    // Map icon names to valid Ionicons
    const iconMap: { [key: string]: string } = {
      cube: "cube",
      "partly-sunny": "partly-sunny",
      "game-controller": "game-controller",
      wallet: "wallet",
      happy: "happy",
    };
    
    const iconName = iconMap[item.icon] || item.icon;
    
    return (
      <View style={styles.iconWrapper}>
        <View style={[styles.iconContainer, { backgroundColor: item.iconColor }]}>
          <Ionicons name={iconName as any} size={24} color="#fff" />
        </View>
        {item.isVerified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark" size={10} color="#fff" />
          </View>
        )}
      </View>
    );
  };

  const renderConversationItem = (item: ConversationItem) => (
    <TouchableOpacity key={item.id} style={styles.conversationItem} activeOpacity={0.7}>
      {renderIcon(item)}
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <View style={styles.rightInfo}>
            {item.time && (
              <Text style={styles.timeText}>{item.time}</Text>
            )}
            {item.hasBadge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {item.badgeCount && item.badgeCount > 1 ? item.badgeCount : "N"}
                </Text>
              </View>
            )}
          </View>
        </View>
        <Text style={styles.conversationSubtitle} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header với border đỏ */}
      <View style={styles.headerContainer}>
        <View style={styles.leftBorder} />
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Ionicons name="search" size={20} color="#fff" />
            <Text style={styles.headerTitle}>Tìm kiếm</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="apps" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.rightBorder} />
      </View>

      {/* Content với border đỏ */}
      <View style={styles.contentContainer}>
        <View style={styles.leftBorder} />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Pinned Item */}
          {pinnedItem && (
            <TouchableOpacity style={styles.pinnedItem} activeOpacity={0.7}>
              <View style={[styles.iconContainer, { backgroundColor: pinnedItem.iconColor }]}>
                <Ionicons name="cloud" size={24} color="#fff" />
              </View>
              <View style={styles.pinnedContent}>
                <View style={styles.pinnedHeader}>
                  <Text style={styles.pinnedTitle}>{pinnedItem.title}</Text>
                  <TouchableOpacity>
                    <Ionicons name="create-outline" size={18} color="#999" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.pinnedSubtitle}>{pinnedItem.subtitle}</Text>
              </View>
            </TouchableOpacity>
          )}

          {/* Regular Conversations */}
          {regularItems.map(renderConversationItem)}
        </ScrollView>
        <View style={styles.rightBorder} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
  },
  leftBorder: {
    width: 4,
    backgroundColor: "#ef2336",
  },
  rightBorder: {
    width: 4,
    backgroundColor: "#ef2336",
  },
  header: {
    flex: 1,
    height: 56,
    backgroundColor: "#00a5ff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  headerIcon: {
    padding: 4,
  },
  contentContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  pinnedItem: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#f8f9fa",
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
  },
  pinnedContent: {
    flex: 1,
    marginLeft: 12,
  },
  pinnedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  pinnedTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  pinnedSubtitle: {
    fontSize: 13,
    color: "#999",
  },
  conversationItem: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  iconWrapper: {
    position: "relative",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#FFD700",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  conversationContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  conversationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  conversationTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  rightInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginLeft: 8,
  },
  timeText: {
    fontSize: 12,
    color: "#999",
  },
  badge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#ef2336",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  conversationSubtitle: {
    fontSize: 13,
    color: "#999",
  },
});
