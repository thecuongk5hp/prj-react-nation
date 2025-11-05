import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = React.useState(0); // Trang đầu tiên (index 0)

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentWrapper}>
        {/* Language selector ở góc trên bên phải */}
        <View style={styles.languageSelectorContainer}>
          <TouchableOpacity style={styles.languageButton} activeOpacity={0.8}>
            <Text style={styles.languageButtonText}>Tiếng Việt</Text>
            <Ionicons name="chevron-down" size={16} color="#9CA3AF" style={styles.chevronIcon} />
          </TouchableOpacity>
        </View>

        {/* Zalo Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Zalo</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Central Video Call Illustration */}
          <View style={styles.illustrationContainer}>
            <View style={styles.videoCallCircle}>
              {/* User profile on left */}
              <View style={styles.userProfileLeft}>
                <Ionicons name="person" size={40} color="#9CA3AF" />
              </View>

              {/* Central video call icon */}
              <View style={styles.centralVideoIcon}>
                <Ionicons name="videocam" size={32} color="#FFFFFF" />
                <View style={styles.phoneIcon}>
                  <Ionicons name="call" size={20} color="#FFFFFF" />
                </View>
                {/* Sound waves */}
                <View style={styles.soundWave1} />
                <View style={styles.soundWave2} />
                <View style={styles.soundWave3} />
              </View>

              {/* User profile on right */}
              <View style={styles.userProfileRight}>
                <Ionicons name="person" size={40} color="#9CA3AF" />
              </View>

              {/* Dashed circle around */}
              <View style={styles.dashedCircle} />
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Gọi video ổn định</Text>

          {/* Description */}
          <Text style={styles.description}>
            Trò chuyện thật đã với chất lượng video ổn định mọi lúc, mọi nơi
          </Text>

          {/* Pagination dots */}
          <View style={styles.pagination}>
            {[0, 1, 2, 3, 4].map((index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentPage && styles.dotActive,
                  index < 4 && styles.dotMargin,
                ]}
              />
            ))}
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => router.push("/(auth)/login" as any)}
              activeOpacity={0.8}
            >
              <Text style={styles.loginText}>Đăng nhập</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={() => router.push("/(auth)/register" as any)}
              activeOpacity={0.8}
            >
              <Text style={styles.registerText}>Tạo tài khoản mới</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Background cityscape elements */}
        <View style={styles.backgroundElements}>
          {/* Left building (pagoda/temple style) */}
          <View style={styles.leftBuilding}>
            <View style={styles.buildingBase} />
            <View style={styles.buildingTop} />
            <View style={styles.buildingRoof} />
          </View>

          {/* Right buildings (modern high-rises) */}
          <View style={styles.rightBuildings}>
            <View style={styles.building1} />
            <View style={styles.building2} />
            <View style={styles.building3} />
          </View>

          {/* Clouds */}
          <View style={styles.cloud1} />
          <View style={styles.cloud2} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  contentWrapper: {
    flex: 1,
    position: "relative",
  },
  languageSelectorContainer: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
  },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1F2937",
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  languageButtonText: {
    color: "#D1D5DB",
    fontSize: 14,
    fontWeight: "500",
  },
  chevronIcon: {
    marginLeft: 6,
  },
  logoContainer: {
    paddingTop: 60,
    alignItems: "center",
    marginBottom: 20,
    zIndex: 1,
  },
  logoText: {
    color: "#00A5FF",
    fontWeight: "700",
    fontSize: 32,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    zIndex: 1,
  },
  illustrationContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 32,
    marginTop: 20,
  },
  videoCallCircle: {
    width: 280,
    height: 280,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  userProfileLeft: {
    position: "absolute",
    left: 20,
    top: 110,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1F2937",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#374151",
  },
  userProfileRight: {
    position: "absolute",
    right: 20,
    top: 110,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1F2937",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#374151",
  },
  centralVideoIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#1F2937",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    borderWidth: 2,
    borderColor: "#374151",
  },
  phoneIcon: {
    position: "absolute",
    bottom: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#00A5FF",
    alignItems: "center",
    justifyContent: "center",
  },
  soundWave1: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: "#374151",
    borderStyle: "dashed",
  },
  soundWave2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: "#374151",
    borderStyle: "dashed",
  },
  soundWave3: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: "#374151",
    borderStyle: "dashed",
  },
  dashedCircle: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1.5,
    borderColor: "#4B5563",
    borderStyle: "dashed",
  },
  title: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  description: {
    textAlign: "center",
    color: "#D1D5DB",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 40,
    paddingHorizontal: 30,
  },
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#374151",
  },
  dotMargin: {
    marginRight: 8,
  },
  dotActive: {
    backgroundColor: "#00A5FF",
    width: 24,
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: 20,
  },
  loginButton: {
    backgroundColor: "#00A5FF",
    paddingVertical: 16,
    width: "100%",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  loginText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  registerButton: {
    backgroundColor: "#1F2937",
    paddingVertical: 16,
    width: "100%",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  registerText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  backgroundElements: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
    zIndex: 0,
  },
  leftBuilding: {
    position: "absolute",
    left: 20,
    bottom: 0,
    width: 60,
    height: 120,
  },
  buildingBase: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: 60,
    height: 80,
    borderWidth: 1,
    borderColor: "#1F2937",
    borderTopWidth: 0,
  },
  buildingTop: {
    position: "absolute",
    bottom: 80,
    left: 10,
    width: 40,
    height: 30,
    borderWidth: 1,
    borderColor: "#1F2937",
    borderBottomWidth: 0,
  },
  buildingRoof: {
    position: "absolute",
    bottom: 110,
    left: 5,
    width: 50,
    height: 10,
    borderWidth: 1,
    borderColor: "#1F2937",
    borderBottomWidth: 0,
  },
  rightBuildings: {
    position: "absolute",
    right: 20,
    bottom: 0,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  building1: {
    width: 30,
    height: 100,
    borderWidth: 1,
    borderColor: "#1F2937",
    borderTopWidth: 0,
    marginRight: 8,
  },
  building2: {
    width: 35,
    height: 140,
    borderWidth: 1,
    borderColor: "#1F2937",
    borderTopWidth: 0,
    marginRight: 8,
  },
  building3: {
    width: 28,
    height: 80,
    borderWidth: 1,
    borderColor: "#1F2937",
    borderTopWidth: 0,
  },
  cloud1: {
    position: "absolute",
    top: 40,
    left: 40,
    width: 60,
    height: 20,
    borderRadius: 30,
    backgroundColor: "#1F2937",
    opacity: 0.3,
  },
  cloud2: {
    position: "absolute",
    top: 60,
    right: 60,
    width: 50,
    height: 18,
    borderRadius: 25,
    backgroundColor: "#1F2937",
    opacity: 0.3,
  },
});

