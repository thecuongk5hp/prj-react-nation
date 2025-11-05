import { useAuth } from "@/contexts/AuthContext";
import { useRouter, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PasswordScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const params = useLocalSearchParams();
  const phone = (params.phone as string) || "";
  
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Format phone number for display (0966 109 687)
  const formatPhoneNumber = (phoneNumber: string) => {
    // Remove country code if present
    let cleaned = phoneNumber.replace(/^\+84/, "0");
    // Format: 0966 109 687
    if (cleaned.length === 10) {
      return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
    }
    return cleaned;
  };

  const handleContinue = async () => {
    if (!password || password.trim().length < 6) {
      Alert.alert("Lỗi", "Vui lòng nhập mật khẩu (tối thiểu 6 ký tự)");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call - trong thực tế sẽ gọi API thật để xác thực mật khẩu
      const mockUser = {
        id: 1,
        username: phone,
        phone: phone,
        fullname: "Người dùng",
        avatar: undefined,
      };

      await login(mockUser);
      // Navigation sẽ tự động chuyển đến trang tin nhắn nhờ RootLayoutNav
    } catch (error) {
      Alert.alert("Lỗi", "Mật khẩu không đúng. Vui lòng thử lại.");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const isContinueDisabled = !password || password.trim().length < 6;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>
            Nhập mật khẩu của tài khoản gần với số điện thoại
          </Text>
        </View>
        <View style={styles.backButtonPlaceholder} />
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Phone Number Display */}
        <Text style={styles.phoneNumber}>{formatPhoneNumber(phone)}</Text>

        {/* Password Input */}
        <View style={styles.passwordInputContainer}>
          <TextInput
            placeholder="Nhập mật khẩu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={styles.passwordInput}
            placeholderTextColor="#9CA3AF"
            autoFocus
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
            activeOpacity={0.8}
          >
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            isContinueDisabled && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          activeOpacity={0.8}
          disabled={isContinueDisabled || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text
              style={[
                styles.continueButtonText,
                isContinueDisabled && styles.continueButtonTextDisabled,
              ]}
            >
              Tiếp tục
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={() => console.log("Forgot password")}>
          <Text style={styles.forgotPasswordLink}>Quên mật khẩu?</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: "#000000",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  backButtonPlaceholder: {
    width: 40,
  },
  headerTitleContainer: {
    flex: 1,
    paddingHorizontal: 8,
  },
  headerTitle: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  phoneNumber: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 32,
  },
  passwordInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#00A5FF",
    borderRadius: 12,
    backgroundColor: "#1F2937",
    marginBottom: 24,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: "#FFFFFF",
    backgroundColor: "#1F2937",
  },
  eyeButton: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  continueButton: {
    backgroundColor: "#00A5FF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  continueButtonDisabled: {
    backgroundColor: "#1F2937",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  continueButtonTextDisabled: {
    color: "#6B7280",
  },
  footer: {
    alignItems: "center",
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  forgotPasswordLink: {
    color: "#00A5FF",
    fontSize: 14,
    fontWeight: "500",
  },
});

