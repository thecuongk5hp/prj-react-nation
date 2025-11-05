import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RegisterScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true);
    try {
      // Simulate Google Sign In - trong thực tế sẽ tích hợp với Google Sign-In
      // Tạm thời mock user data từ Gmail
      const googleUser = {
        id: Date.now(),
        username: `user${Date.now()}@gmail.com`,
        phone: "",
        fullname: name.trim() || "Người dùng Gmail",
        avatar: undefined,
      };

      await login(googleUser);
      // Navigation sẽ tự động chuyển đến trang tin nhắn nhờ RootLayoutNav
    } catch (error) {
      Alert.alert("Lỗi", "Đăng ký bằng Gmail thất bại. Vui lòng thử lại.");
      console.error("Google sign up error:", error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleContinue = async () => {
    if (!name || name.trim().length < 2) {
      Alert.alert("Lỗi", "Tên phải có từ 2-40 ký tự");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call - trong thực tế sẽ gọi API thật để tạo tài khoản
      const newUser = {
        id: Date.now(), // Tạm thời dùng timestamp làm ID
        username: name.trim(),
        phone: "",
        fullname: name.trim(),
        avatar: undefined,
      };

      await login(newUser);
      // Navigation sẽ tự động chuyển đến trang tin nhắn nhờ RootLayoutNav
    } catch (error) {
      Alert.alert("Lỗi", "Đăng ký thất bại. Vui lòng thử lại.");
      console.error("Register error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header với border đỏ */}
      <View style={styles.headerContainer}>
        <View style={styles.leftBorder} />
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>{"<"}</Text>
          </TouchableOpacity>
          <Text style={styles.topTitle}>Tạo tài khoản</Text>
          <View style={styles.backBtnPlaceholder} />
        </View>
        <View style={styles.rightBorder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {/* Tiêu đề chính */}
          <Text style={styles.mainTitle}>Đăng ký bằng Gmail</Text>
          <Text style={styles.subtitle}>
            Sử dụng tài khoản Gmail của bạn để đăng ký nhanh chóng và dễ dàng
          </Text>

          {/* Nút đăng ký bằng Gmail */}
          <TouchableOpacity
            style={[styles.googleButton, isGoogleLoading && styles.buttonDisabled]}
            onPress={handleGoogleSignUp}
            activeOpacity={0.8}
            disabled={isGoogleLoading}
          >
            {isGoogleLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <View style={styles.googleIconContainer}>
                  <Text style={styles.googleIcon}>G</Text>
                </View>
                <Text style={styles.googleButtonText}>Đăng ký bằng Gmail</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>hoặc</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Trường nhập tên */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Tên Zalo (tùy chọn)</Text>
            <Text style={styles.hint}>Gồm 2-40 ký tự</Text>
            <TextInput
              placeholder="Nhập tên của bạn"
              value={name}
              onChangeText={setName}
              style={styles.input}
              maxLength={40}
            />
          </View>

          {/* Nút tiếp tục với tên */}
          <TouchableOpacity
            style={[styles.continueButton, isLoading && styles.buttonDisabled]}
            onPress={handleContinue}
            activeOpacity={0.8}
            disabled={isLoading || !name.trim()}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.continueButtonText}>Tiếp tục với tên</Text>
            )}
          </TouchableOpacity>

          {/* Phần Lưu ý */}
          <View style={styles.notesContainer}>
            <Text style={styles.notesTitle}>Lưu ý</Text>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Đăng ký bằng Gmail giúp bạn đăng nhập nhanh chóng và bảo mật hơn
              </Text>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <View style={styles.bulletTextContainer}>
                <Text style={styles.bulletText}>
                  Không vi phạm{" "}
                </Text>
                <TouchableOpacity onPress={() => console.log("Open rules")}>
                  <Text style={styles.link}>Quy định đặt tên trên Zalo</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Nên sử dụng tên thật giúp bạn bè dễ nhận ra bạn
              </Text>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              Tiếp tục nghĩa là bạn đồng ý với các{" "}
            </Text>
            <TouchableOpacity onPress={() => console.log("Open terms")}>
              <Text style={[styles.footerText, styles.link]}>
                điều khoản sử dụng Zalo
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  leftBorder: {
    width: 4,
    backgroundColor: "#ef2336",
    height: "100%",
  },
  rightBorder: {
    width: 4,
    backgroundColor: "#ef2336",
    height: "100%",
  },
  topBar: {
    flex: 1,
    height: 56,
    backgroundColor: "#00a5ff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  backBtn: {
    padding: 6,
    width: 40,
    alignItems: "flex-start",
  },
  backBtnPlaceholder: {
    width: 40,
  },
  backText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  topTitle: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  scrollContent: {
    flexGrow: 1,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 12,
    padding: 24,
    minHeight: 400,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 20,
  },
  googleButton: {
    backgroundColor: "#4285F4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 24,
    marginBottom: 24,
    shadowColor: "#4285F4",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  googleIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  googleIcon: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4285F4",
  },
  googleButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e6e6e6",
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: "#999",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  inputContainer: {
    marginBottom: 24,
  },
  hint: {
    color: "#999",
    fontSize: 12,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#fafafa",
  },
  continueButton: {
    backgroundColor: "#00a5ff",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#00a5ff",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  continueButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  notesContainer: {
    marginTop: 8,
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
    marginBottom: 12,
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: 10,
    alignItems: "flex-start",
  },
  bulletTextContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  bullet: {
    color: "#000",
    fontSize: 16,
    marginRight: 8,
    marginTop: 2,
  },
  bulletText: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },
  link: {
    color: "#00a5ff",
    textDecorationLine: "underline",
  },
  footerContainer: {
    marginTop: 32,
    paddingBottom: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#999",
    lineHeight: 18,
    textAlign: "center",
  },
});
